#!/usr/bin/env python3
"""
جالب منافسات اعتماد (الصفحات العامة للزوار)
------------------------------------------------
يجلب قائمة المنافسات من مسار JSON العام، ويحتفظ بالمنافسات المفتوحة فقط
(آخر موعد لتقديم العروض لم يمض بعد)، ثم يجلب تفاصيل كل منافسة جديدة من
صفحات التفاصيل العامة، ويحفظ النتيجة في data/tenders.json و data/tenders.csv
(داخل SYS/tenders/ افتراضياً، ويمكن تغييره بالمتغير TENDERS_DATA_DIR).

المبادئ:
- طلب واحد في كل مرة مع مهلة بين الطلبات (لا ضغط على المنصة).
- إذا ردّت المنصة بصفحة تحقق (CAPTCHA) أو بغير JSON يتوقف الجالب ويحفظ ما جمعه،
  ولا يحاول تجاوز التحقق.
- التفاصيل تُجلب مرة واحدة لكل منافسة، وبحد أقصى لكل تشغيل (يكمل الباقي في التشغيل التالي).

الإعدادات عبر متغيرات البيئة (كلها اختيارية):
  LOOKBACK_DAYS   كم يوماً للخلف نبحث في تاريخ النشر (الافتراضي 120)
  MAX_PAGES       حد أعلى لصفحات القائمة (الافتراضي 1500)
  MAX_DETAILS     حد أعلى لجلب التفاصيل في التشغيل الواحد (الافتراضي 600)
  DELAY           ثوانٍ بين الطلبات (الافتراضي 2.5)
  REFRESH_DETAILS_DAYS  إعادة جلب تفاصيل المنافسة بعد هذه المدة (الافتراضي 7)
"""
from __future__ import annotations

import csv
import json
import os
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote

import requests
from bs4 import BeautifulSoup, NavigableString

BASE = "https://tenders.etimad.sa"
LIST_URL = BASE + "/Tender/AllSupplierTendersForVisitorAsync"
DETAIL_PAGES = {
    "basic": BASE + "/Tender/DetailsForVisitor?STenderId={id}",
    "dates": BASE + "/Tender/GetTenderDatesViewComponenet?tenderIdStr={id}",
    "relations": BASE + "/Tender/GetRelationsDetailsViewComponenet?tenderIdStr={id}",
    "localContent": BASE + "/Tender/GetLocalContentDetailsViewComponenet?tenderIdStr={id}",
}
PUBLIC_DETAILS_URL = BASE + "/Tender/DetailsForVisitor?STenderId={id}"

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / os.getenv("TENDERS_DATA_DIR", "SYS/tenders/data")
JSON_PATH = DATA_DIR / "tenders.json"
CSV_PATH = DATA_DIR / "tenders.csv"

KSA = timezone(timedelta(hours=3))
LOOKBACK_DAYS = int(os.getenv("LOOKBACK_DAYS", "120"))
MAX_PAGES = int(os.getenv("MAX_PAGES", "1500"))
MAX_DETAILS = int(os.getenv("MAX_DETAILS", "600"))
DELAY = float(os.getenv("DELAY", "2.5"))
REFRESH_DETAILS_DAYS = int(os.getenv("REFRESH_DETAILS_DAYS", "7"))
MAX_AWARDS = int(os.getenv("MAX_AWARDS", "250"))           # حد فحص نتائج الترسية في التشغيل الواحد
AWARD_WINDOW_DAYS = int(os.getenv("AWARD_WINDOW_DAYS", "75"))  # نتابع المنافسة المنتهية بحثاً عن ترسيتها هذه المدة
AWARD_KEEP_DAYS = int(os.getenv("AWARD_KEEP_DAYS", "180"))     # مدة الاحتفاظ بنتائج الترسية
AWARD_RECHECK_DAYS = 3
AWARD_SCAN_PAGES = int(os.getenv("AWARD_SCAN_PAGES", "15"))  # صفحات من قائمة اعتماد للمنافسات المنتهية والمرساة (الأحدث أولاً)
AWARD_GROUPS_URL = BASE + "/Tender/GetAwardingTenderGroupsForVisitorViewComponent"
AWARD_RESULTS_URL = BASE + "/Tender/GetAwardingResultsForVisitorViewComponenet"
PAGE_SIZE = 24

# الحقول التي نحتفظ بها من القائمة
LIST_FIELDS = [
    "tenderId", "tenderIdString", "referenceNumber", "tenderNumber", "tenderName",
    "agencyName", "branchName", "tenderTypeId", "tenderTypeName",
    "tenderActivityId", "tenderActivityName", "tenderStatusId",
    "submitionDate", "lastEnqueriesDate", "lastOfferPresentationDate", "offersOpeningDate",
    "lastEnqueriesDateHijri", "lastOfferPresentationDateHijri", "offersOpeningDateHijri",
    "condetionalBookletPrice", "financialFees", "buyingCost", "invitationCost",
    "insideKSA", "hasInvitations",
]


# حقول متغيرة لحظة الجلب فلا فائدة من حفظها
SKIP_LABELS = {"الوقت المتبقى", "الوقت المتبقي"}


class Blocked(Exception):
    """المنصة ردّت بصفحة تحقق أو حظر؛ نتوقف ولا نحاول التجاوز."""


# ---------------------------------------------------------------- HTTP
session = requests.Session()
session.headers.update({
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/131.0 Safari/537.36 PMO-TendersSync/1.0",
    "Accept-Language": "ar,en;q=0.8",
    "Referer": BASE + "/Tender/AllTendersForVisitor",
})


def looks_blocked(text: str) -> bool:
    t = text[:4000].lower()
    return any(s in t for s in ("captcha", "what code is in the image", "support id",
                                "request rejected", "access denied"))


def get(url: str, *, want_json: bool = False, params=None):
    last_err = None
    wait = DELAY
    for attempt in range(6):
        time.sleep(wait)
        wait = DELAY * (2 ** (attempt + 1))
        try:
            headers = {"X-Requested-With": "XMLHttpRequest"}
            headers["Accept"] = "application/json" if want_json else "text/html,*/*"
            r = session.get(url, params=params, headers=headers, timeout=40)
        except requests.RequestException as e:
            last_err = e
            continue
        if r.status_code == 429:
            # المنصة تطلب الإبطاء: ننتظر المدة التي تحددها (أو دقيقة فأكثر) ثم نعيد
            try:
                retry_after = int(r.headers.get("Retry-After", "0"))
            except ValueError:
                retry_after = 0
            wait = max(retry_after, 60 * (attempt + 1))
            print(f"المنصة طلبت الإبطاء (429)، انتظار {wait} ثانية", flush=True)
            last_err = RuntimeError("HTTP 429")
            continue
        if r.status_code == 403:
            raise Blocked(f"HTTP {r.status_code} من {url}")
        if r.status_code >= 500:
            last_err = RuntimeError(f"HTTP {r.status_code}")
            continue
        if r.status_code != 200:
            raise RuntimeError(f"HTTP {r.status_code} من {url}")
        if want_json:
            try:
                return r.json()
            except ValueError:
                if looks_blocked(r.text):
                    raise Blocked("ردّت المنصة بصفحة تحقق بدلاً من JSON")
                last_err = RuntimeError("الرد ليس JSON")
                continue
        if looks_blocked(r.text) and "tender" not in r.url.lower():
            raise Blocked("ردّت المنصة بصفحة تحقق")
        if "/Home/Error" in r.url:
            return None
        return r.text
    if str(last_err) == "HTTP 429":
        raise Blocked(f"المنصة ما زالت تطلب الإبطاء (429) بعد عدة محاولات: {url}")
    raise RuntimeError(f"فشل الطلب بعد عدة محاولات: {url} ({last_err})")


# ---------------------------------------------------------------- تحويل
def parse_dt(s):
    """يحوّل تاريخ اعتماد (توقيت الرياض بلا منطقة) إلى datetime."""
    if not s or s.startswith("0001-"):
        return None
    s = re.sub(r"(\.\d{6})\d+", r"\1", s)  # بعض القيم فيها 7 خانات للكسور
    try:
        d = datetime.fromisoformat(s)
    except ValueError:
        return None
    return d if d.tzinfo else d.replace(tzinfo=KSA)


def clean(text: str) -> str:
    text = text.replace("\u200f", "").replace("\u200e", "").replace("\xa0", " ")
    for junk in ("...عرض المزيد...", "...عرض الأقل...", "عرض المزيد", "عرض الأقل"):
        text = text.replace(junk, " ")
    text = re.sub(r"\s+", " ", text).strip()
    # النص المختصر يسبق النص الكامل في الصفحة: نحتفظ بالكامل فقط
    if len(text) > 40:
        k = text.find(text[:20], 1)
        if k > 0:
            text = text[k:]
    return text


def own_text(tag) -> str:
    """نص العنصر نفسه دون نصوص القوائم المتداخلة داخله."""
    parts = []
    for c in tag.children:
        if isinstance(c, NavigableString):
            parts.append(str(c))
        elif c.name not in ("ul", "ol"):
            parts.append(c.get_text(" "))
    return clean(" ".join(parts))


def parse_value(el):
    """يعيد نصاً، أو قائمة نصوص إذا كانت القيمة قائمة (مثل المناطق والمدن)."""
    items = el.find_all("li")
    if not items:
        return clean(el.get_text(" "))
    out = []
    head = "" if el.name in ("ul", "ol") else own_text(el)
    if head:
        out.append(head)
    for li in items:
        t = own_text(li)
        if t and t not in out:
            out.append(t)
    return out


def parse_pairs(html: str) -> dict:
    """يستخرج أزواج (العنوان: القيمة) من صفحات تفاصيل اعتماد.
    لا يعتمد على أسماء الأصناف CSS، بل على البنية: عنصر قائمة فيه عنوان ثم قيمة."""
    soup = BeautifulSoup(html, "html.parser")
    for bad in soup(["script", "style", "noscript", "header", "footer", "nav"]):
        bad.decompose()
    out: dict = {}
    for li in soup.find_all("li"):
        box = li
        # انزل إلى أول عنصر له ابنان أو أكثر
        for _ in range(3):
            kids = [c for c in box.children if getattr(c, "name", None)]
            if len(kids) == 1:
                box = kids[0]
            else:
                break
        kids = [c for c in box.children if getattr(c, "name", None)]
        if len(kids) < 2 or kids[0].name in ("ul", "ol"):
            continue
        label = clean(kids[0].get_text(" "))
        if not label or len(label) > 80 or label in out:
            continue
        if len(kids) == 2:
            value = parse_value(kids[1])
        else:
            value = clean(" ".join(k.get_text(" ") for k in kids[1:]))
        if value in ("", []) or label in SKIP_LABELS:
            continue
        out[label] = value
    return out


def fetch_details(id_string: str) -> dict:
    details = {}
    enc = quote(id_string, safe="")
    for key, tpl in DETAIL_PAGES.items():
        html = get(tpl.format(id=enc))
        if html:
            details.update(parse_pairs(html))
    return details


def slim(item: dict) -> dict:
    return {k: item.get(k) for k in LIST_FIELDS}


# ---------------------------------------------------------------- التشغيل
def load_existing() -> dict:
    if JSON_PATH.exists():
        data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
        return {t["referenceNumber"]: t for t in data.get("tenders", [])}
    return {}


# مفاتيح ملف الفهرس المختصرة (تقلل الحجم الذي تنزّله الصفحة)
#  r الرقم المرجعي، n رقم المنافسة، t الاسم، a الجهة، b الفرع، ty النوع، ac النشاط،
#  p تاريخ النشر، q آخر موعد للاستفسارات، d آخر موعد للعروض، dh نفسه بالهجري،
#  o فتح العروض، c قيمة الكراسة، i معرّف اعتماد، f أول ظهور، rg المناطق، ct المدن،
#  cl مجال التصنيف، du مدة العقد، sm طريقة تقديم العروض، g الضمان الابتدائي،
#  pu الغرض (مختصر)، x هل للتفاصيل الكاملة ملف
NON_CITY = {"داخل المملكة", "خارج المملكة"}
REGIONS = [  # (كلمة البحث، الاسم المعروض)
    ("الرياض", "منطقة الرياض"), ("مكة", "منطقة مكة المكرمة"), ("المدينة المنورة", "منطقة المدينة المنورة"),
    ("القصيم", "منطقة القصيم"), ("الشرقية", "المنطقة الشرقية"), ("عسير", "منطقة عسير"),
    ("تبوك", "منطقة تبوك"), ("حائل", "منطقة حائل"), ("الحدود الشمالية", "منطقة الحدود الشمالية"),
    ("جازان", "منطقة جازان"), ("جيزان", "منطقة جازان"), ("نجران", "منطقة نجران"),
    ("الباحة", "منطقة الباحة"), ("الجوف", "منطقة الجوف"),
]


def short_dt(s):
    """2026-12-20T11:59:08.4302534 ← 2026-12-20T11:59"""
    return s[:16] if s and not s.startswith("0001-") else None


def clean_details(d: dict) -> dict:
    out = {}
    for k, v in (d or {}).items():
        if k in SKIP_LABELS:
            continue
        if isinstance(v, list):
            v = [clean(x) for x in v if clean(x)]
        elif isinstance(v, str):
            v = clean(v)
        if v not in ("", []):
            out[k] = v
    return out


def as_list(v):
    return v if isinstance(v, list) else ([v] if v else [])


def index_row(t: dict) -> dict:
    d = t.get("details") or {}
    place = [x for x in as_list(d.get("مكان التنفيذ")) if x not in NON_CITY]
    region_items = [x for x in place if "منطقة" in x]
    regions = []
    for item in region_items:
        for key, name in REGIONS:
            if key in item and name not in regions:
                regions.append(name)
    cities = [x for x in place if "منطقة" not in x and "المملكة" not in x]
    purpose = d.get("الغرض من المنافسة") or ""
    if isinstance(purpose, list):
        purpose = " ".join(purpose)
    row = {
        "r": t.get("referenceNumber"), "n": t.get("tenderNumber"), "t": clean(t.get("tenderName") or ""),
        "a": t.get("agencyName"), "b": t.get("branchName") if t.get("branchName") != t.get("agencyName") else None,
        "ty": t.get("tenderTypeName"), "ac": clean(t.get("tenderActivityName") or ""),
        "p": short_dt(t.get("submitionDate")), "q": short_dt(t.get("lastEnqueriesDate")),
        "d": short_dt(t.get("lastOfferPresentationDate")), "dh": t.get("lastOfferPresentationDateHijri"),
        "o": short_dt(t.get("offersOpeningDate")), "c": t.get("condetionalBookletPrice") or 0,
        "i": t.get("tenderIdString"), "f": (t.get("firstSeenAt") or "")[:16] or None,
        "rg": regions, "ct": cities,
        "cl": ", ".join(as_list(d.get("مجال التصنيف"))) or None,
        "du": d.get("مدة العقد"), "sm": d.get("طريقة تقديم العروض"),
        "g": d.get("مطلوب ضمان الإبتدائي"),
        "pu": purpose[:280] if purpose and purpose != t.get("tenderName") else None,
        "x": 1 if d else 0,
    }
    # حذف الحقول الفارغة لتصغير الملف
    return {k: v for k, v in row.items() if v not in (None, "", [], 0) or k == "c"}


def dump(path: Path, obj, pretty=False):
    tmp = path.with_suffix(path.suffix + ".tmp")
    txt = json.dumps(obj, ensure_ascii=False, indent=1) if pretty else \
        json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    tmp.write_text(txt, encoding="utf-8")
    tmp.replace(path)


def save(tenders: dict, stats: dict):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    for t in tenders.values():
        if t.get("details"):
            t["details"] = clean_details(t["details"])
    rows = sorted(tenders.values(), key=lambda t: t.get("lastOfferPresentationDate") or "")
    updated = datetime.now(KSA).isoformat(timespec="seconds")

    # 1) الملف الكامل: حالة الجالب نفسه (لا تنزّله الصفحة)
    dump(JSON_PATH, {"updatedAt": updated, "source": BASE + "/Tender/AllTendersForVisitor",
                     "count": len(rows), "stats": stats, "tenders": rows})
    # 2) الفهرس الخفيف: كل ما تحتاجه الصفحة للعرض والبحث والفلاتر
    dump(DATA_DIR / "index.json", {"updatedAt": updated, "count": len(rows),
                                   "stats": {k: stats.get(k) for k in ("blocked", "pendingDetails")},
                                   "tenders": [index_row(t) for t in rows]})
    # 3) التفاصيل الكاملة: تُحمَّل في الخلفية بعد ظهور الصفحة
    dump(DATA_DIR / "details.json", {t["referenceNumber"]: t["details"] for t in rows if t.get("details")})

    # 4) ملف Excel (CSV): الأعمدة الأساسية وحقول التفاصيل الشائعة فقط
    cols = ["referenceNumber", "tenderNumber", "tenderName", "agencyName", "branchName",
            "tenderTypeName", "tenderActivityName", "submitionDate",
            "lastEnqueriesDate", "lastOfferPresentationDate", "offersOpeningDate",
            "condetionalBookletPrice", "url"]
    counts: dict = {}
    for t in rows:
        for k in (t.get("details") or {}):
            counts[k] = counts.get(k, 0) + 1
    with_details = max(1, sum(1 for t in rows if t.get("details")))
    detail_keys = [k for k, c in sorted(counts.items(), key=lambda kv: -kv[1]) if c >= with_details * 0.05]
    with CSV_PATH.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(cols + detail_keys)
        for t in rows:
            d = t.get("details") or {}
            w.writerow([t.get(c, "") for c in cols] +
                       [" | ".join(v) if isinstance(v, list) else v for v in (d.get(k, "") for k in detail_keys)])


def to_num(v):
    try:
        return float(re.sub(r"[^\d.]", "", v or "") or 0)
    except ValueError:
        return 0


def parse_award_tables(html: str):
    """يعيد (المتقدمون، الفائزون) من صفحة نتائج الترسية، أو None إن لم تُعلن بعد."""
    soup = BeautifulSoup(html, "html.parser")
    text = clean(soup.get_text(" "))
    if "لم يتم اعلان نتائج الترسية" in text or "لم يتم إعلان نتائج الترسية" in text:
        return None
    bidders, winners = [], []
    for h in soup.find_all(["h4", "h5"]):
        title = clean(h.get_text(" "))
        table = h.find_next("table")
        if not table:
            continue
        rows = []
        for tr in table.find_all("tr"):
            cells = [clean(td.get_text(" ")) for td in tr.find_all("td")]
            if cells and cells[0]:
                rows.append(cells)
        if "المتقدمين" in title:
            bidders = [[r[0], to_num(r[1]) if len(r) > 1 else 0, r[2] if len(r) > 2 else ""] for r in rows]
        elif "المرسى" in title or "الفائز" in title:
            winners = [[r[0], to_num(r[2] if len(r) > 2 else (r[1] if len(r) > 1 else "0"))] for r in rows]
    if not winners and not bidders:
        return None
    return bidders, winners


def fetch_award(id_string: str):
    """نتائج الترسية لكل مجموعات المنافسة، أو None إن لم تُعلن."""
    groups_html = get(AWARD_GROUPS_URL, params={"tenderIdStr": id_string})
    if not groups_html:
        return None
    gids = re.findall(r'data-id="(\d+)"', groups_html)[:5] or ["0"]
    bidders, winners = [], []
    for gid in gids:
        html = get(AWARD_RESULTS_URL, params={"tenderIdStr": id_string, "groupId": gid})
        res = parse_award_tables(html or "")
        if res:
            bidders += res[0]
            winners += res[1]
    if not winners:
        return None
    return {"b": bidders[:40], "w": winners[:20]}


def closed_row(t: dict) -> dict:
    r = index_row(t)
    return {k: r.get(k) for k in ("r", "t", "a", "ac", "rg", "ty", "d", "c", "i") if r.get(k) not in (None, "", [])}


def update_awards(closed: dict, awards: dict, now, stats) -> None:
    """يفحص المنافسات المنتهية حديثاً بحثاً عن نتائج ترسيتها، بحد أقصى في كل تشغيل."""
    due = []
    for ref, row in closed.items():
        if ref in awards:
            continue
        d = parse_dt(row.get("d"))
        if not d or now - d < timedelta(days=2) or now - d > timedelta(days=AWARD_WINDOW_DAYS):
            continue
        last = parse_dt(row.get("k"))
        if last and now - last < timedelta(days=AWARD_RECHECK_DAYS):
            continue
        due.append(row)
    due.sort(key=lambda r: r.get("k") or "")  # ما لم يُفحص أبداً أولاً
    found = 0
    for i, row in enumerate(due[:MAX_AWARDS], 1):
        try:
            res = fetch_award(row["i"])
        except Blocked:
            raise
        except Exception as e:
            print(f"تعذّر فحص ترسية {row['r']}: {e}", file=sys.stderr)
            res = None
        row["k"] = now.isoformat(timespec="minutes")
        if res:
            awards[row["r"]] = {**{k: v for k, v in row.items() if k != "k"}, **res, "at": now.isoformat(timespec="minutes")}
            found += 1
        if i % 50 == 0:
            print(f"الترسية: فُحصت {i}/{min(len(due), MAX_AWARDS)}، وُجدت {found}", flush=True)
    stats["awardsChecked"] = min(len(due), MAX_AWARDS)
    stats["awardsFound"] = found
    stats["awardsPending"] = max(0, len(due) - MAX_AWARDS)


def load_json(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default
    except ValueError:
        return default


def main() -> int:
    now = datetime.now(KSA)
    cutoff = now - timedelta(days=LOOKBACK_DAYS)
    existing = load_existing()
    seen_open: dict = {}
    stats = {"pages": 0, "listed": 0, "open": 0, "newDetails": 0, "blocked": False, "error": None}

    # 1) القائمة: الأحدث نشراً أولاً، نتوقف عند تجاوز مدة البحث
    try:
        for page in range(1, MAX_PAGES + 1):
            data = get(LIST_URL, want_json=True,
                       params={"PageSize": PAGE_SIZE, "PageNumber": page, "TenderCategory": 2})  # 2 = المنافسات المفتوحة في اعتماد
            items = (data or {}).get("data") or []
            stats["pages"] = page
            if not items:
                break
            oldest = None
            for it in items:
                stats["listed"] += 1
                pub = parse_dt(it.get("submitionDate"))
                oldest = pub if (pub and (oldest is None or pub < oldest)) else oldest
                deadline = parse_dt(it.get("lastOfferPresentationDate"))
                if deadline and deadline >= now and it.get("referenceNumber"):
                    rec = slim(it)
                    rec["url"] = PUBLIC_DETAILS_URL.format(id=quote(it["tenderIdString"], safe=""))
                    old = existing.get(rec["referenceNumber"], {})
                    for k in ("details", "detailsFetchedAt", "firstSeenAt"):
                        if k in old:
                            rec[k] = old[k]
                    rec.setdefault("firstSeenAt", now.isoformat(timespec="seconds"))
                    seen_open[rec["referenceNumber"]] = rec
            if page % 25 == 0:
                print(f"صفحة {page}: {len(seen_open)} منافسة مفتوحة حتى الآن", flush=True)
            if oldest and oldest < cutoff:
                break
    except Blocked as e:
        stats["blocked"] = True
        stats["error"] = str(e)
        print(f"⚠️ توقف الجالب: {e}", file=sys.stderr)
        # لا نحذف المنافسات السابقة إذا لم نكمل القائمة
        for ref, t in existing.items():
            dl = parse_dt(t.get("lastOfferPresentationDate"))
            if ref not in seen_open and dl and dl >= now:
                seen_open[ref] = t

    stats["open"] = len(seen_open)

    # 2) التفاصيل: للجديد أولاً، ثم ما مضى على جلبه أكثر من REFRESH_DETAILS_DAYS
    if not stats["blocked"]:
        refresh_before = now - timedelta(days=REFRESH_DETAILS_DAYS)

        def needs(t):
            f = parse_dt(t.get("detailsFetchedAt"))
            return f is None or f < refresh_before

        queue = sorted((t for t in seen_open.values() if needs(t)),
                       key=lambda t: (t.get("detailsFetchedAt") is not None,
                                      t.get("lastOfferPresentationDate") or ""))
        for i, t in enumerate(queue[:MAX_DETAILS], 1):
            try:
                t["details"] = fetch_details(t["tenderIdString"])
                t["detailsFetchedAt"] = datetime.now(KSA).isoformat(timespec="seconds")
                stats["newDetails"] += 1
            except Blocked as e:
                stats["blocked"] = True
                stats["error"] = str(e)
                print(f"⚠️ توقف جلب التفاصيل: {e}", file=sys.stderr)
                break
            except Exception as e:  # منافسة واحدة لا توقف الباقي
                print(f"تعذّر جلب تفاصيل {t['referenceNumber']}: {e}", file=sys.stderr)
            if i % 50 == 0:
                print(f"التفاصيل: {i}/{min(len(queue), MAX_DETAILS)}", flush=True)
                save(seen_open, stats)  # حفظ مرحلي
        stats["pendingDetails"] = max(0, len(queue) - MAX_DETAILS)

    # 3) المنافسات المنتهية ونتائج ترسيتها
    closed = load_json(DATA_DIR / "closed.json", {}).get("tenders", {})
    aw_doc = load_json(DATA_DIR / "awards.json", {})
    awards = aw_doc.get("awards", {})
    for ref, t in existing.items():
        if ref not in seen_open and ref not in closed and t.get("tenderIdString"):
            closed[ref] = closed_row(t)
    for ref in [r for r, row in closed.items() if (lambda d: not d or now - d > timedelta(days=AWARD_WINDOW_DAYS + 5))(parse_dt(row.get("d")))]:
        del closed[ref]
    for ref in [r for r, a in awards.items() if (lambda d: d and now - d > timedelta(days=AWARD_KEEP_DAYS))(parse_dt(a.get("d")))]:
        del awards[ref]
    if not stats["blocked"] and MAX_AWARDS > 0:
        try:
            # إضافة أحدث المنافسات المنتهية والمرساة في اعتماد (الفئة 5)، لتشمل النتائج ما لم نرصده مفتوحاً
            for page in range(1, AWARD_SCAN_PAGES + 1):
                data = get(LIST_URL, want_json=True, params={"PageSize": PAGE_SIZE, "PageNumber": page, "TenderCategory": 5})
                items = (data or {}).get("data") or []
                if not items:
                    break
                for it in items:
                    ref = it.get("referenceNumber")
                    if ref and ref not in closed and ref not in awards and it.get("tenderIdString"):
                        closed[ref] = {k: v for k, v in {
                            "r": ref, "t": clean(it.get("tenderName") or ""), "a": it.get("agencyName"),
                            "ac": clean(it.get("tenderActivityName") or ""), "ty": it.get("tenderTypeName"),
                            "d": short_dt(it.get("lastOfferPresentationDate")), "c": it.get("condetionalBookletPrice") or 0,
                            "i": it.get("tenderIdString")}.items() if v not in (None, "")}
            update_awards(closed, awards, now, stats)
        except Blocked as e:
            stats["blocked"] = True
            stats["error"] = str(e)
            print(f"⚠️ توقف فحص الترسية: {e}", file=sys.stderr)
    stats["closedTracked"] = len(closed)
    stats["awards"] = len(awards)
    dump(DATA_DIR / "closed.json", {"updatedAt": now.isoformat(timespec="seconds"), "tenders": closed})
    dump(DATA_DIR / "awards.json", {"updatedAt": now.isoformat(timespec="seconds"), "count": len(awards), "awards": awards})

    save(seen_open, stats)
    print(json.dumps(stats, ensure_ascii=False))
    return 2 if stats["blocked"] and not seen_open else 0


if __name__ == "__main__":
    sys.exit(main())
