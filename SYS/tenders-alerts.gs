/**
 * تنبيهات المنافسات بالبريد — منصة إدارة المشاريع
 * ------------------------------------------------
 * يرسل كل صباح لكل مستخدم فعّل التنبيهات (من المنصة ← المنافسات ← التنبيهات):
 *   1) المنافسات الجديدة في اعتماد التي تطابق اهتماماته (الأنشطة، المناطق، النوع، الكلمات المفتاحية).
 *   2) تذكيراً بالمنافسات التي يتابعها هو أو جمعيته وينتهي موعدها خلال 3 أيام.
 *
 * التركيب (مرة واحدة، من حساب Google المالك لمشروع Firebase «pmo-db15c»):
 *   1) script.google.com ← مشروع جديد ← الصق هذا الملف مكان Code.gs.
 *   2) إعدادات المشروع (الترس) ← فعّل «عرض ملف البيان appsscript.json» ← الصق محتوى tenders-alerts.appsscript.json.
 *   3) اختر الدالة setup واضغط «تشغيل» ووافق على الصلاحيات. تُنشأ جدولة يومية الساعة 7 صباحاً بتوقيت الرياض.
 *   4) للتجربة: شغّل الدالة testMe فتصلك رسالة تجريبية على بريدك بتفضيلاتك.
 *
 * الأمان: يقرأ السكربت قاعدة البيانات بصلاحية مالك المشروع (OAuth)، ولا يملك رابطاً عاماً،
 * ولا يرسل إلا للبريد المحفوظ في تفضيلات كل مستخدم، والذي تفرض قواعد الأمان أن يطابق بريد حسابه.
 */
const PROJECT_ID = 'pmo-db15c';
const APP_NAME = 'منصة إدارة المشاريع';
const APP_URL = 'https://contracta.sa/SYS/#tenders';
const DATA_URL = 'https://raw.githubusercontent.com/Aboagab2010/contracta-landing2/tenders-data/index.json';
const FS = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents/';
const ACTIVE = ['watch', 'study', 'prep', 'submitted'];
const ST = {watch: 'نتابعها', study: 'ندرسها', prep: 'نجهّز العرض', submitted: 'قدّمنا'};
const DAY = 864e5;
const MAX_NEW = 40;

function setup() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'dailyDigest').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyDigest').timeBased().atHour(7).everyDays(1).inTimezone('Asia/Riyadh').create();
  Logger.log('تمت الجدولة: كل يوم الساعة 7 صباحاً. عدد المستخدمين المفعّلين الآن: ' + listDocs('tprefs').filter(p => p.enabled).length);
}

/** رسالة تجريبية لصاحب السكربت فقط، بتفضيلاته المحفوظة، دون تحديث «آخر إرسال» */
function testMe() {
  const email = Session.getActiveUser().getEmail().toLowerCase();
  const p = listDocs('tprefs').find(x => String(x.email || '').toLowerCase() === email);
  if (!p) throw new Error('لا توجد تفضيلات محفوظة للبريد ' + email + '. احفظها أولاً من المنصة ← المنافسات ← التنبيهات.');
  const r = buildDigest(p, loadTenders(), listDocs('tendertrack'), Date.now() - 3 * DAY, true);
  if (!r) { Logger.log('لا توجد منافسات مطابقة الآن.'); return; }
  MailApp.sendEmail({to: email, subject: '[تجربة] ' + r.subject, htmlBody: r.html, name: APP_NAME});
  Logger.log('أُرسلت رسالة تجريبية إلى ' + email);
}

function dailyDigest() {
  const tenders = loadTenders(), tracks = listDocs('tendertrack'), now = Date.now();
  let sent = 0;
  listDocs('tprefs').filter(p => p.enabled && p.email).forEach(p => {
    try {
      const since = p.lastSentAt ? Date.parse(p.lastSentAt) : now - 1.1 * DAY;
      const r = buildDigest(p, tenders, tracks, since, false);
      if (r) { MailApp.sendEmail({to: p.email, subject: r.subject, htmlBody: r.html, name: APP_NAME}); sent++; }
      patchDoc('tprefs/' + p.id, {lastSentAt: new Date(now).toISOString()});
    } catch (e) { console.error('tprefs/' + p.id, e); }
  });
  console.log('أُرسلت ' + sent + ' رسالة. المتبقي من حصة البريد اليوم: ' + MailApp.getRemainingDailyQuota());
}

/* ---------- المطابقة وبناء الرسالة ---------- */
function norm(s) { return String(s || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىی]/g, 'ي'); }
function ksa(s) { return s ? Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : s + '+03:00') : NaN; }
const FACET = {ac: t => [t.ac], rg: t => t.rg || [], ty: t => [t.ty], a: t => [t.a], cl: t => t.cl ? t.cl.split(/,\s*/) : []};

function buildDigest(p, tenders, tracks, since, test) {
  const now = Date.now(), f = p.filters || {}, kw = (p.kw || []).map(norm), minMs = (+p.minDays || 0) * DAY;
  const fresh = tenders.filter(t => ksa(t.p) > since && ksa(t.d) - now > minMs
    && Object.keys(f).every(k => !(f[k] || []).length || (FACET[k] ? FACET[k](t) : []).some(v => f[k].indexOf(v) >= 0))
    && (!kw.length || kw.some(k => norm([t.t, t.pu, t.ac, t.a].join(' ')).indexOf(k) >= 0)))
    .sort((a, b) => ksa(a.d) - ksa(b.d));
  let soon = [];
  if (p.remind !== false) {
    soon = tracks.filter(x => ACTIVE.indexOf(x.status) >= 0 && x.d && visibleTo(p, x)).filter(x => { const l = ksa(x.d) - now; return l > 0 && l <= 3 * DAY; })
      .sort((a, b) => ksa(a.d) - ksa(b.d));
  }
  if (!fresh.length && !soon.length) return null;
  const parts = [];
  if (soon.length) parts.push(soon.length + ' منافسة متابَعة تنتهي قريباً');
  if (fresh.length) parts.push(fresh.length + ' منافسة جديدة تطابق اهتماماتك');
  return {subject: 'المنافسات: ' + parts.join(' و'), html: html(p, fresh, soon)};
}
function visibleTo(p, x) {
  if (p.role === 'assoc') return x.org && x.org === p.org;
  if (p.role === 'pmo') return x.createdBy === p.id || x.assigneeId === p.id;
  return (x.access || []).indexOf(p.id) >= 0;
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]); }
function fmt(s) { const d = new Date(ksa(s)); return Utilities.formatDate(d, 'Asia/Riyadh', 'yyyy/MM/dd HH:mm'); }
function left(s) { const ms = ksa(s) - Date.now(), d = Math.floor(ms / DAY), h = Math.floor(ms % DAY / 36e5); return d > 0 ? d + ' يوم و' + h + ' ساعة' : h + ' ساعة'; }
function etimad(i) { return 'https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=' + encodeURIComponent(i || ''); }
function html(p, fresh, soon) {
  const row = (t, extra) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e3e6ee">
    <a href="${etimad(t.i)}" style="color:#17345e;font-weight:600;text-decoration:none">${esc(t.t)}</a>
    <div style="color:#5d6679;font-size:13px;margin-top:2px">${esc(t.a || '')}${t.ac ? ' · ' + esc(t.ac) : ''}${(t.rg || []).length ? ' · ' + esc(t.rg.join('، ')) : ''}</div>
    ${extra || ''}</td>
    <td style="padding:10px 12px;border-bottom:1px solid #e3e6ee;white-space:nowrap;font-size:13px;color:#14223a">${fmt(t.d)}<div style="color:#b45309;font-weight:600">متبقٍ ${left(t.d)}</div></td></tr>`;
  const table = (title, rows) => `<h3 style="font-size:16px;color:#17345e;margin:22px 0 8px">${title}</h3>
    <table role="presentation" style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e3e6ee;border-radius:10px">${rows}</table>`;
  let body = '';
  if (soon.length) body += table('⏰ منافسات تتابعونها تنتهي خلال 3 أيام', soon.map(x => row(x, `<div style="font-size:12px;margin-top:4px;color:#8a6d2c">${esc(x.org || 'الفريق')} · ${esc(ST[x.status] || '')}</div>`)).join(''));
  if (fresh.length) body += table('منافسات جديدة تطابق اهتماماتك', fresh.slice(0, MAX_NEW).map(t => row(t, t.c ? `<div style="font-size:12px;margin-top:4px;color:#5d6679">قيمة الكراسة: ${Math.round(t.c).toLocaleString('en-US')} ر.س</div>` : '')).join(''))
    + (fresh.length > MAX_NEW ? `<p style="color:#5d6679;font-size:13px">و${fresh.length - MAX_NEW} منافسة أخرى في المنصة.</p>` : '');
  return `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;background:#f4f5f8;padding:24px;color:#14223a">
  <div style="max-width:680px;margin:0 auto">
    <div style="background:#17345e;color:#fff;border-radius:12px 12px 0 0;padding:18px 22px;border-bottom:3px solid #b19452">
      <div style="font-size:13px;opacity:.85">${APP_NAME}</div><div style="font-size:20px;font-weight:700;margin-top:4px">تنبيهات المنافسات</div></div>
    <div style="background:#fff;padding:6px 22px 22px;border-radius:0 0 12px 12px">
      <p style="margin:16px 0 0">مرحباً ${esc(p.name || '')}،</p>${body}
      <p style="margin:22px 0 0"><a href="${APP_URL}" style="background:#17345e;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;display:inline-block">فتح المنافسات في المنصة</a></p>
      <p style="color:#5d6679;font-size:12px;margin-top:18px">وصلتك هذه الرسالة لأنك فعّلت التنبيهات. لتعديل اهتماماتك أو إيقافها: المنصة ← المنافسات ← التنبيهات.</p>
    </div></div></div>`;
}

/* ---------- البيانات ---------- */
function loadTenders() {
  const r = UrlFetchApp.fetch(DATA_URL, {muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error('تعذّر تحميل المنافسات: ' + r.getResponseCode());
  return JSON.parse(r.getContentText()).tenders || [];
}
function auth() { return {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()}; }
function listDocs(col) {
  const out = []; let token = '';
  do {
    const r = UrlFetchApp.fetch(FS + col + '?pageSize=300' + (token ? '&pageToken=' + encodeURIComponent(token) : ''), {headers: auth(), muteHttpExceptions: true});
    if (r.getResponseCode() !== 200) throw new Error(col + ': ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 200));
    const j = JSON.parse(r.getContentText());
    (j.documents || []).forEach(d => out.push(Object.assign({id: d.name.split('/').pop()}, decode({mapValue: {fields: d.fields || {}}}))));
    token = j.nextPageToken || '';
  } while (token);
  return out;
}
function patchDoc(path, obj) {
  const fields = {}, mask = Object.keys(obj).map(k => 'updateMask.fieldPaths=' + encodeURIComponent(k)).join('&');
  Object.keys(obj).forEach(k => { fields[k] = {stringValue: String(obj[k])}; });
  const r = UrlFetchApp.fetch(FS + path + '?' + mask, {method: 'patch', contentType: 'application/json', headers: auth(), payload: JSON.stringify({fields}), muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error(path + ': ' + r.getResponseCode());
}
function decode(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(decode);
  if ('mapValue' in v) { const o = {}; Object.keys(v.mapValue.fields || {}).forEach(k => { o[k] = decode(v.mapValue.fields[k]); }); return o; }
  return null;
}
