/* وحدة المنافسات — منصة إدارة المشاريع
 * تُحمَّل عند فتح «المنافسات» فقط. تعرض منافسات اعتماد المفتوحة، ومتابعتها كفريق،
 * والتحليلات، ونتائج الترسية، وتفضيلات التنبيهات بالبريد.
 * الواجهة: window.TN.mount(host, api) — تُستدعى بعد كل رسم للمنصة، وتحافظ على حالتها بين الرسمات.
 */
(() => {
'use strict';
const DAY = 864e5, HOUR = 36e5;
const ST = {
  watch: ['نتابعها', 'watch'], study: ['ندرسها', 'study'], prep: ['نجهّز العرض', 'prep'], submitted: ['قدّمنا', 'sub'],
  won: ['رُسيت علينا', 'won'], lost: ['لم تُرسَ علينا', 'lost'], skip: ['استبعدناها', 'skip']
};
const ACTIVE_ST = ['watch', 'study', 'prep', 'submitted'];
const FACETS = [
  {key: 'a', label: 'الجهة', get: t => [t.a]},
  {key: 'ac', label: 'النشاط', get: t => [t.ac]},
  {key: 'rg', label: 'المنطقة', get: t => t.rg || []},
  {key: 'ct', label: 'المدينة', get: t => t.ct || []},
  {key: 'ty', label: 'نوع المنافسة', get: t => [t.ty]},
  {key: 'cl', label: 'مجال التصنيف', get: t => t.cl ? t.cl.split(/,\s*/) : []}
];
const ETIMAD = i => 'https://tenders.etimad.sa/Tender/DetailsForVisitor?STenderId=' + encodeURIComponent(i || '');

/* ---------- أدوات ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norm = s => String(s ?? '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىی]/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
const asList = v => Array.isArray(v) ? v : (v ? [v] : []);
const ksa = s => s ? new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : s + '+03:00') : null;
const F = (o) => { try { return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', {timeZone: 'Asia/Riyadh', ...o}); } catch (e) { return null; } };
const FDT = F({day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit'}), FD = F({day: 'numeric', month: 'short'});
const fmtDT = d => d && FDT ? FDT.format(d) : '—', fmtD = d => d && FD ? FD.format(d) : '—';
const n = v => Number(v || 0).toLocaleString('en-US');
const money = v => v ? n(Math.round(v)) + ' ر.س' : 'مجاناً';
const pad = v => String(v).padStart(2, '0');
const nowISO = () => new Date().toISOString();
const left = d => d ? d - Date.now() : null;
const shortLeft = ms => { if (ms == null) return '—'; if (ms <= 0) return 'انتهى'; const d = Math.floor(ms / DAY), h = Math.floor(ms % DAY / HOUR); return d ? `${d} يوم ${h} س` : `${h} ساعة ${Math.floor(ms % HOUR / 6e4)} د`; };
const urgency = ms => ms == null ? '' : ms <= 0 ? 'over' : ms < 2 * DAY ? 'urgent' : ms < 7 * DAY ? 'soon' : '';
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }};
const ico = {
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>', chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.9-.9L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>', filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  dl: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>'
};
const svg = (k, cls = '') => `<svg class="tn-ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;

/* ---------- الحالة ---------- */
const T = {
  api: null, root: null, tab: 'browse', all: [], byRef: new Map(), meta: null, details: null, detailsP: null, awards: null, awardsP: null,
  state: {q: '', sort: 'deadline', quick: new Set(), sel: Object.fromEntries(FACETS.map(f => [f.key, new Set()]))},
  an: {per: 30, rg: '', ac: '', a: '', cmin: '', cmax: '', mine: false, sub: 'ov'}, anMine: new Set(),
  view: [], shown: 0, visible: new Set(), menus: [], loading: false, failed: false, board: {q: '', org: '', who: '', skip: false},
  aw: {q: '', ac: '', rg: '', shown: 60}
};
const PAGE = 30;

/* ---------- تحميل البيانات ---------- */
async function getJSON(name) {
  const bases = [T.api.dataBase].filter(Boolean);
  let last;
  for (const b of bases) {
    try { const r = await fetch(b + name, {cache: 'no-cache'}); if (r.ok) return await r.json(); last = new Error(r.status); } catch (e) { last = e; }
  }
  throw last || new Error('load');
}
let idxP = null;
function fetchIndex() {
  return idxP ||= getJSON('index.json').then(d => {
    T.meta = d; T.all = (d.tenders || []).map(t => {
      t._d = ksa(t.d); t._p = ksa(t.p);
      t._fv = Object.fromEntries(FACETS.map(f => [f.key, f.get(t).filter(Boolean)]));
      t._hay = norm([t.t, t.r, t.n, t.a, t.b, t.ac, t.pu, t.cl, ...(t.rg || []), ...(t.ct || [])].join(' '));
      T.byRef.set(t.r, t); return t;
    });
    return T.all;
  }).catch(e => { idxP = null; throw e; });
}
function loadIndex() {
  if ((T.all.length && T.built) || T.loading) return;
  T.loading = true; T.failed = false;
  fetchIndex().then(() => {
    T.loading = false; T.built = true; buildMenus(); applyURL(); apply(); paintAll();
    (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => loadDetails());
  }).catch(() => { T.loading = false; T.failed = true; paintAll(); });
}
const loadDetails = () => T.detailsP ||= getJSON('details.json').then(d => T.details = d).catch(() => T.details = {});
const loadAwards = () => T.awardsP ||= getJSON('awards.json').then(d => T.awards = d).catch(() => T.awards = {updatedAt: null, awards: {}});

/* ---------- الأدوار والمتابعات ---------- */
const me = () => T.api.me;
const scopeKey = tr => tr.orgRef || (tr.org ? 'o:' + tr.org : 'team');
function myTracks() { return T.api.tracks || []; }
function tracksOf(ref) { return myTracks().filter(x => x.ref === ref); }
function primaryTrack(ref) {
  const l = tracksOf(ref); if (!l.length) return null;
  if (T.api.isAssoc) return l[0];
  return l.find(x => x.assigneeId === me().id) || l.find(x => x.createdBy === me().id) || l[0];
}
const trackName = tr => tr.org || 'الفريق';

/* ---------- القائمة المنسدلة متعددة الاختيار ---------- */
let openMS = null;
class MultiSelect {
  constructor(facet, sel, onChange, countsFn) {
    Object.assign(this, {f: facet, sel, onChange, countsFn, filter: '', kb: -1});
    const el = this.el = document.createElement('div'); el.className = 'tn-ms';
    el.innerHTML = `<button class="tn-ms-btn" type="button" aria-haspopup="listbox" aria-expanded="false"><span class="lbl"></span><span class="n" hidden></span>${svg('down', 'chev')}</button>
      <div class="tn-ms-pop" role="dialog" aria-label="${esc(facet.label)}"><input type="search" placeholder="ابحث في ${esc(facet.label)}…" aria-label="ابحث في ${esc(facet.label)}">
      <div class="tn-ms-acts"><button type="button" data-a="clear">مسح الاختيار</button><button type="button" data-a="done">تم</button></div>
      <div class="tn-ms-list" role="listbox" aria-multiselectable="true" aria-label="${esc(facet.label)}"></div></div>`;
    this.btn = el.querySelector('.tn-ms-btn'); this.input = el.querySelector('input'); this.list = el.querySelector('.tn-ms-list');
    this.btn.onclick = () => this.isOpen() ? this.close() : this.open();
    this.input.oninput = () => { this.filter = norm(this.input.value.trim()); this.kb = -1; this.renderList(); };
    this.input.onkeydown = e => this.keys(e);
    el.querySelector('[data-a="clear"]').onclick = () => { this.sel.clear(); this.onChange(); };
    el.querySelector('[data-a="done"]').onclick = () => this.close(true);
    this.list.onclick = e => { const o = e.target.closest('.tn-ms-opt'); if (o) this.toggle(o.dataset.v); };
    this.renderBtn();
  }
  isOpen() { return this.el.classList.contains('open'); }
  open() { if (openMS && openMS !== this) openMS.close(); openMS = this; this.el.classList.add('open'); this.btn.setAttribute('aria-expanded', 'true'); this.renderList(); requestAnimationFrame(() => this.input.focus({preventScroll: true})); }
  close(focus) { this.el.classList.remove('open'); this.btn.setAttribute('aria-expanded', 'false'); this.input.value = ''; this.filter = ''; if (openMS === this) openMS = null; if (focus) this.btn.focus(); }
  toggle(v) { this.sel.has(v) ? this.sel.delete(v) : this.sel.add(v); this.onChange(); }
  keys(e) {
    const o = [...this.list.querySelectorAll('.tn-ms-opt')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); this.kb = Math.max(0, Math.min(o.length - 1, this.kb + (e.key === 'ArrowDown' ? 1 : -1))); o.forEach((x, i) => x.classList.toggle('kb', i === this.kb)); o[this.kb]?.scrollIntoView({block: 'nearest'}); }
    else if (e.key === 'Enter' && o[this.kb]) { e.preventDefault(); this.toggle(o[this.kb].dataset.v); }
    else if (e.key === 'Escape') { e.stopPropagation(); this.close(true); }
  }
  renderBtn() {
    const k = this.sel.size, b = this.el.querySelector('.n');
    this.el.querySelector('.lbl').textContent = k === 1 ? [...this.sel][0] : this.f.label;
    b.hidden = k < 2; b.textContent = k; this.el.classList.toggle('active', k > 0);
    this.btn.title = k ? [...this.sel].join('، ') : this.f.label;
  }
  renderList() {
    if (!this.isOpen()) return;
    const c = this.countsFn(this.f); let o = [...c.entries()];
    for (const v of this.sel) if (!c.has(v)) o.push([v, 0]);
    if (this.filter) o = o.filter(([v]) => norm(v).includes(this.filter));
    o.sort((a, b) => (this.sel.has(b[0]) - this.sel.has(a[0])) || (b[1] - a[1]) || a[0].localeCompare(b[0], 'ar'));
    this.list.innerHTML = o.length ? o.slice(0, 400).map(([v, k]) => `<div class="tn-ms-opt${k ? '' : ' zero'}" role="option" aria-selected="${this.sel.has(v)}" data-v="${esc(v)}"><span class="box" aria-hidden="true"></span><span class="t">${esc(v)}</span><span class="c">${n(k)}</span></div>`).join('') : '<div class="tn-ms-empty">لا نتائج</div>';
  }
}
document.addEventListener('pointerdown', e => { if (openMS && !openMS.el.contains(e.target)) openMS.close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && openMS) openMS.close(true); });

/* ---------- التصفية ---------- */
function passQuick(t, now) {
  const q = T.state.quick;
  return (!q.has('new') || (t._p && now - t._p < DAY)) && (!q.has('d3') || (t._d && t._d - now < 3 * DAY)) && (!q.has('d7') || (t._d && t._d - now < 7 * DAY))
    && (!q.has('noDirect') || t.ty !== 'شراء مباشر') && (!q.has('tracked') || tracksOf(t.r).length);
}
function passFacets(t, except, sel = T.state.sel) {
  for (const f of FACETS) { if (f === except) continue; const s = sel[f.key]; if (s.size && !t._fv[f.key].some(v => s.has(v))) return false; }
  return true;
}
let baseCache = null;
function base() {
  if (baseCache) return baseCache;
  const now = Date.now(), w = norm(T.state.q).split(/\s+/).filter(Boolean);
  return baseCache = T.all.filter(t => (!t._d || t._d > now) && passQuick(t, now) && w.every(x => t._hay.includes(x)));
}
function facetCounts(f) { const m = new Map(); for (const t of base()) if (passFacets(t, f)) for (const v of t._fv[f.key]) m.set(v, (m.get(v) || 0) + 1); return m; }
function apply() {
  baseCache = null;
  T.view = base().filter(t => passFacets(t, null));
  const s = T.state.sort;
  T.view.sort(s === 'newest' ? (a, b) => b._p - a._p : s === 'latest' ? (a, b) => b._d - a._d : s === 'price' ? (a, b) => (b.c || 0) - (a.c || 0) : (a, b) => a._d - b._d);
  const root = T.root; if (!root) return;
  const total = T.all.filter(t => !t._d || t._d > Date.now()).length;
  const cnt = root.querySelector('#tn-count'); if (cnt) cnt.innerHTML = `${n(T.view.length)} منافسة` + (T.view.length !== total ? ` <small>من ${n(total)}</small>` : '');
  const list = root.querySelector('#tn-list'); if (!list) return;
  list.querySelectorAll('.tn-card').forEach(c => io.unobserve(c)); T.visible.clear(); list.innerHTML = ''; T.shown = 0;
  if (!T.view.length) list.innerHTML = `<div class="tn-empty">لا توجد منافسات تطابق البحث.<br><button class="btn" data-tn="clear-all" style="margin-top:10px">مسح كل الفلاتر</button></div>`;
  else renderMore();
  T.menus.forEach(m => { m.renderBtn(); m.renderList(); });
  renderPills(); kpis(); syncURL();
}

/* ---------- البطاقات ---------- */
function trackChips(t) {
  const l = tracksOf(t.r); if (!l.length) return '';
  return `<div class="tn-tracks">${l.map(x => `<button class="tn-st st-${ST[x.status]?.[1] || 'watch'}" data-tn="track" data-ref="${esc(t.r)}" data-id="${esc(x.id)}">${T.api.isAssoc ? '' : esc(trackName(x)) + ': '}${esc(ST[x.status]?.[0] || '')}</button>`).join('')}</div>`;
}
function card(t) {
  const isNew = t._p && Date.now() - t._p < DAY, pt = primaryTrack(t.r);
  const place = [...(t.rg || []), ...(t.ct || [])];
  return `<article class="tn-card" data-r="${esc(t.r)}" data-d="${t._d ? +t._d : ''}">
  <div class="tn-c-top"><div>
    <h3 class="tn-name">${esc(t.t)}</h3>
    <div class="tn-agency">${esc(t.a)}${t.b ? ' · ' + esc(t.b) : ''}</div>
    <div class="tn-badges">${isNew ? '<span class="tn-badge new">جديدة</span>' : ''}${t.ty ? `<span class="tn-badge type">${esc(t.ty)}</span>` : ''}${t.ac ? `<span class="tn-badge">${esc(t.ac)}</span>` : ''}${place.map(p => `<span class="tn-badge">${esc(p)}</span>`).join('')}</div>
    ${trackChips(t)}
  </div>
  <div class="tn-clock" aria-label="الوقت المتبقي لتقديم العروض"><div class="tn-digits">${['يوم', 'ساعة', 'دقيقة', 'ثانية'].map(u => `<div class="u"><b>00</b><small>${u}</small></div>`).join('')}</div>
    <div class="when">آخر موعد: ${fmtDT(t._d)}${t.dh ? ` · ${esc(t.dh.split('-').reverse().join('/'))}هـ` : ''}</div></div></div>
  ${t.pu ? `<div class="tn-purpose">${esc(t.pu)}</div>` : ''}
  <div class="tn-facts"><div><span>الرقم المرجعي: </span>${esc(t.r)}</div>${t.n ? `<div><span>رقم المنافسة: </span>${esc(t.n)}</div>` : ''}
    <div><span>النشر: </span>${fmtD(t._p)}</div><div><span>آخر موعد للاستفسارات: </span>${fmtD(ksa(t.q))}</div><div><span>قيمة الكراسة: </span>${money(t.c)}</div>
    ${t.du ? `<div><span>مدة العقد: </span>${esc(t.du)}</div>` : ''}${t.g ? `<div><span>الضمان الابتدائي: </span>${esc(t.g)}</div>` : ''}${t.cl && t.cl !== 'غير مطلوب' ? `<div><span>التصنيف: </span>${esc(t.cl)}</div>` : ''}</div>
  <div class="tn-acts">
    <button class="tn-follow${pt ? ' on' : ''}" data-tn="${pt ? 'track' : 'follow'}" data-ref="${esc(t.r)}"${pt ? ` data-id="${esc(pt.id)}"` : ''}>${svg('star')}${pt ? 'متابَعة · ' + esc(ST[pt.status]?.[0] || '') : 'متابعة'}</button>
    ${t.x ? '<button class="btn tn-det-btn" data-tn="det" aria-expanded="false">كل التفاصيل</button>' : '<span class="tn-muted">التفاصيل الكاملة تُجلب في التحديث القادم</span>'}
    <button class="btn" data-tn="cal" data-ref="${esc(t.r)}">${svg('cal')}للتقويم</button>
    <button class="btn" data-tn="copy" data-ref="${esc(t.r)}">${svg('copy')}نسخ الرقم</button>
    <a class="btn" href="${ETIMAD(t.i)}" target="_blank" rel="noopener">${svg('ext')}فتح في اعتماد</a>
  </div>
  <div class="tn-det" hidden></div></article>`;
}
function renderMore() {
  const list = T.root.querySelector('#tn-list'), slice = T.view.slice(T.shown, T.shown + PAGE); if (!slice.length) return;
  const frag = document.createRange().createContextualFragment(slice.map(card).join(''));
  const cards = [...frag.querySelectorAll('.tn-card')]; list.appendChild(frag);
  const now = Date.now(); cards.forEach(c => { io.observe(c); tick(c, now); }); T.shown += slice.length;
}
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? T.visible.add(e.target) : T.visible.delete(e.target)));
const more = new IntersectionObserver(es => { if (es[0].isIntersecting && T.tab === 'browse' && T.shown < T.view.length) renderMore(); }, {rootMargin: '900px'});
function tick(c, now) {
  const d = +c.dataset.d, clock = c.querySelector('.tn-clock'); if (!d || !clock) return;
  const ms = d - now;
  if (ms <= 0) { if (!c.classList.contains('expired')) { c.classList.add('expired'); clock.className = 'tn-clock'; clock.innerHTML = '<div class="done">انتهى التقديم</div>'; } return; }
  const s = Math.floor(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60], bs = clock.querySelectorAll('.u b');
  v.forEach((x, i) => { const tx = i ? pad(x) : String(x); if (bs[i].textContent !== tx) bs[i].textContent = tx; });
  const cls = 'tn-clock' + (ms < 2 * DAY ? ' urgent' : ms < 7 * DAY ? ' soon' : '') + (ms < HOUR ? ' last' : '');
  if (clock.className !== cls) clock.className = cls;
}
setInterval(() => { if (!T.root || !T.root.isConnected) return; const now = Date.now(); T.visible.forEach(c => tick(c, now)); T.root.querySelectorAll('[data-left]').forEach(el => { const ms = +el.dataset.left - now; el.textContent = shortLeft(ms); el.className = 'tn-left ' + urgency(ms); }); }, 1000);

/* ---------- التفاصيل ---------- */
const GROUPS = [
  ['المعلومات الأساسية', ['الغرض من المنافسة', 'حالة المنافسة', 'مدة العقد', 'طريقة تقديم العروض', 'قيمة وثائق المنافسة', 'هل التأمين من متطلبات المنافسة', 'مطلوب ضمان الإبتدائي', 'عنوان الضمان الإبتدائى', 'الضمان النهائي']],
  ['المواعيد', ['بداية إرسال الأسئلة و الاستفسارات', 'آخر موعد لإستلام الإستفسارات', 'اقصى مدة للاجابة على الاستفسارات', 'آخر موعد لتقديم العروض', 'تاريخ فتح العروض', 'تاريخ فحص العروض', 'فترة التوقف', 'التاريخ المتوقع للترسية', 'تاريخ بدء الأعمال / الخدمات', 'مكان فتح العرض']],
  ['التصنيف ومكان التنفيذ', ['مجال التصنيف', 'نشاط المنافسة', 'تشمل المنافسة على بنود توريد', 'أعمال الإنشاء', 'أعمال الصيانة والتشغيل', 'التفاصيل']],
  ['المحتوى المحلي', ['آليات المحتوى المحلي المطبقة في المنافسة', 'الحد الادنى لخط الأساس', 'الحد الادنى لنسبة المحتوى المحلي المستهدفة']]
];
const SKIP = new Set(['اسم المنافسة', 'رقم المنافسة', 'الرقم المرجعي', 'نوع المنافسة', 'الجهة الحكوميه', 'الوقت المتبقى', 'مكان التنفيذ']);
function detailsHTML(t, d) {
  const used = new Set(), row = (k, v) => `<dt>${esc(k)}</dt><dd>${asList(v).map(esc).join('، ')}</dd>`; let h = '';
  for (const [title, keys] of GROUPS) {
    let rows = keys.filter(k => d[k] != null && !SKIP.has(k)).map(k => (used.add(k), row(k, d[k]))).join('');
    if (title === 'التصنيف ومكان التنفيذ' && (t.rg?.length || t.ct?.length)) rows = row('مكان التنفيذ', [...(t.rg || []), ...(t.ct || [])]) + rows;
    if (rows) h += `<h4>${title}</h4><dl>${rows}</dl>`;
  }
  const rest = Object.keys(d).filter(k => !used.has(k) && !SKIP.has(k)).map(k => row(k, d[k])).join('');
  if (rest) h += `<h4>معلومات أخرى</h4><dl>${rest}</dl>`;
  return h || '<div class="tn-muted">لا توجد تفاصيل إضافية.</div>';
}

/* ---------- التقويم (.ics ورابط Google) ---------- */
const icsDate = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
function eventsOf(x) { // x: منافسة من الفهرس أو لقطة متابعة
  const out = [], name = x.t, url = ETIMAD(x.i), d = ksa(x.d), q = ksa(x.q);
  const desc = `${x.a || ''}\nالرقم المرجعي: ${x.r || x.ref}\n${url}`;
  if (d) out.push({uid: (x.r || x.ref) + '-deadline', title: 'آخر موعد لتقديم العروض: ' + name, start: new Date(+d - HOUR), end: d, desc, url});
  if (q) out.push({uid: (x.r || x.ref) + '-enq', title: 'آخر موعد للاستفسارات: ' + name, start: new Date(+q - HOUR), end: q, desc, url});
  return out;
}
function icsFile(events, name) {
  const fold = l => { const o = []; let s = l; while (s.length > 70) { o.push(s.slice(0, 70)); s = ' ' + s.slice(70); } o.push(s); return o.join('\r\n'); };
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Contract PMO//Tenders//AR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + icsEsc(name)];
  const stamp = icsDate(new Date());
  events.forEach(e => lines.push('BEGIN:VEVENT', 'UID:' + e.uid + '@contracta.sa', 'DTSTAMP:' + stamp, 'DTSTART:' + icsDate(e.start), 'DTEND:' + icsDate(e.end), 'SUMMARY:' + icsEsc(e.title), 'DESCRIPTION:' + icsEsc(e.desc), 'URL:' + e.url,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'END:VALARM', 'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'END:VALARM', 'END:VEVENT'));
  lines.push('END:VCALENDAR');
  download(lines.map(fold).join('\r\n'), name + '.ics', 'text/calendar;charset=utf-8');
}
const gcal = e => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title) + '&dates=' + icsDate(e.start) + '/' + icsDate(e.end) + '&details=' + encodeURIComponent(e.desc) + '&ctz=Asia/Riyadh';
const olcal = e => 'https://outlook.live.com/calendar/0/deeplink/compose?subject=' + encodeURIComponent(e.title) + '&startdt=' + e.start.toISOString() + '&enddt=' + e.end.toISOString() + '&body=' + encodeURIComponent(e.desc);
function download(text, name, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function calMenu(x) {
  const ev = eventsOf(x); if (!ev.length) return T.api.toast('لا توجد مواعيد لهذه المنافسة', 'err');
  modal(`<h3>إضافة المواعيد إلى التقويم</h3><p class="tn-muted" style="margin-top:0">${esc(x.t)}</p>
  <div class="tn-calopts">${ev.map(e => `<div class="tn-calrow"><div><b>${esc(e.title.split(':')[0])}</b><small>${fmtDT(e.end)}</small></div>
    <a class="btn" href="${gcal(e)}" target="_blank" rel="noopener">Google</a><a class="btn" href="${olcal(e)}" target="_blank" rel="noopener">Outlook</a></div>`).join('')}</div>
  <div class="tn-mact"><button class="btn pri" data-m="ics">${svg('dl')}تنزيل ملف التقويم (.ics)</button><button class="btn" data-m="close">إغلاق</button></div>`, box => {
    box.querySelector('[data-m="ics"]').onclick = () => { icsFile(ev, 'منافسة-' + (x.r || x.ref)); T.api.toast('نُزّل ملف التقويم، افتحه لإضافته'); };
  });
}

/* ---------- نافذة منبثقة خفيفة ---------- */
function modal(html, init) {
  closeModal();
  const w = document.createElement('div'); w.className = 'tn-modal'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.innerHTML = `<div class="tn-modal-box" tabindex="-1">${html}</div>`;
  w.addEventListener('click', e => { if (e.target === w || e.target.closest('[data-m="close"]')) closeModal(); });
  document.body.appendChild(w); T.modal = w; T.modalFrom = document.activeElement;
  const box = w.querySelector('.tn-modal-box'); init && init(box);
  requestAnimationFrame(() => { w.classList.add('in'); (box.querySelector('select,input,textarea') || box).focus({preventScroll: true}); });
  return box;
}
function closeModal() { if (!T.modal) return; T.modal.remove(); T.modal = null; try { T.modalFrom && T.modalFrom.focus({preventScroll: true}); } catch (e) {} }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && T.modal && !openMS) closeModal(); });

/* ---------- المتابعة ---------- */
function snapshotOf(t) { return {t: t.t, a: t.a, d: t.d || null, q: t.q || null, i: t.i || '', c: t.c || 0, ty: t.ty || '', ac: t.ac || '', rg: t.rg || []}; }
function scopes() { // الجهات التي يمكن للمستخدم المتابعة لها
  const a = T.api;
  if (a.isAssoc) return [{key: 'self', label: a.me.org || 'جمعيتي', org: a.me.org || '', orgRef: a.me.orgRef || '', projectId: a.me.projectId || ''}];
  return [{key: 'team', label: 'الفريق (كونتراكت)', org: '', orgRef: '', projectId: ''}, ...a.orgs.map(o => ({key: o.id, label: o.name + (o.projectName ? ' — ' + o.projectName : ''), org: o.name, orgRef: o.id, projectId: o.projectId}))];
}
function followModal(ref, trackId) {
  const t = T.byRef.get(ref), tr = trackId ? myTracks().find(x => x.id === trackId) : null, snap = tr || (t && snapshotOf(t)) || {};
  const name = (t && t.t) || (tr && tr.t) || ref;
  const sc = scopes(), taken = new Set(tracksOf(ref).map(scopeKey));
  const users = T.api.users || [];
  const notes = (tr && tr.notes || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const canDel = tr && (T.api.isPMO || tr.createdBy === me().id);
  const box = modal(`<h3>${tr ? 'متابعة المنافسة' : 'متابعة منافسة جديدة'}</h3>
  <p class="tn-muted" style="margin:0 0 10px">${esc(name)}<br><small>${esc(snap.a || '')} · آخر موعد ${fmtDT(ksa(snap.d))}</small></p>
  <div class="tn-mdet-bar"><button class="btn sm tn-det-btn" type="button" data-m="det" aria-expanded="false" aria-controls="tn-mdet">${svg('search')}عرض التفاصيل</button>${snap.i ? `<a class="btn sm" href="${esc(ETIMAD(snap.i))}" target="_blank" rel="noopener">${svg('ext')}فتح في منصة اعتماد</a>` : ''}</div>
  <div class="tn-det tn-mdet" id="tn-mdet" hidden></div>
  <form class="tn-form" id="tn-ff">
    ${tr ? `<div class="tn-fld"><label>الجهة المتابِعة</label><div class="tn-ro">${esc(trackName(tr))}</div></div>`
      : sc.length > 1 ? `<div class="tn-fld"><label for="tn-scope">لمن هذه المتابعة؟</label><select id="tn-scope" required>${sc.map(s => `<option value="${esc(s.key)}"${taken.has(s.orgRef || (s.org ? 'o:' + s.org : 'team')) ? ' disabled' : ''}>${esc(s.label)}${taken.has(s.orgRef || (s.org ? 'o:' + s.org : 'team')) ? ' (متابَعة)' : ''}</option>`).join('')}</select></div>` : ''}
    <div class="tn-fld"><label>الحالة</label><div class="tn-stpick">${Object.entries(ST).map(([k, [l, c]]) => `<label class="st-${c}"><input type="radio" name="st" value="${k}"${(tr ? tr.status : 'watch') === k ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></div>
    <div class="tn-fld" id="tn-whyw"${(tr ? tr.status : 'watch') === 'lost' ? '' : ' hidden'}><label for="tn-why">سبب عدم الترسية</label><select id="tn-why"><option value="">— اختر —</option>${LOST_WHY.map(([k, l]) => `<option value="${k}"${tr && tr.lostWhy === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
    ${users.length ? `<div class="tn-fld"><label for="tn-who">المسؤول</label><select id="tn-who"><option value="">— بدون —</option>${users.map(u => `<option value="${esc(u.id)}"${tr && tr.assigneeId === u.id ? ' selected' : ''}>${esc(u.name)}</option>`).join('')}</select></div>` : ''}
    <div class="tn-fld"><label for="tn-val">القيمة التقديرية للعرض (ر.س)</label><input id="tn-val" type="number" min="0" step="1" inputmode="numeric" value="${tr && tr.bid ? esc(tr.bid) : ''}" placeholder="اختياري"></div>
    <div class="tn-fld"><label for="tn-note">${tr ? 'إضافة ملاحظة' : 'ملاحظة'}</label><textarea id="tn-note" rows="2" placeholder="مثال: تواصلنا مع الجهة، نحتاج شهادة تصنيف…"></textarea></div>
    ${notes.length ? `<div class="tn-notes">${notes.map(x => `<div><b>${esc(x.byName || '')}</b> <small>${fmtDT(new Date(x.at))}</small><p>${esc(x.t)}</p></div>`).join('')}</div>` : ''}
    <div class="tn-mact">
      <button class="btn pri" type="submit">${tr ? 'حفظ' : 'بدء المتابعة'}</button>
      ${tr && tr.status === 'won' && T.api.isPMO ? '<button class="btn" type="button" data-m="proj">إنشاء مشروع منها</button>' : ''}
      <button class="btn" type="button" data-m="cal">${svg('cal')}للتقويم</button>
      ${canDel ? '<button class="btn tn-danger" type="button" data-m="del">إلغاء المتابعة</button>' : ''}
      <button class="btn" type="button" data-m="close">إغلاق</button>
    </div>
  </form>`);
  box.querySelector('[data-m="cal"]').onclick = () => calMenu({...snap, r: ref});
  box.querySelectorAll('input[name="st"]').forEach(r => r.addEventListener('change', () => { box.querySelector('#tn-whyw').hidden = box.querySelector('input[name="st"]:checked')?.value !== 'lost'; }));
  const detB = box.querySelector('[data-m="det"]'), detBox = box.querySelector('#tn-mdet');
  detB.onclick = async () => {
    const open = detBox.hidden; detBox.hidden = !open; detB.setAttribute('aria-expanded', open);
    detB.lastChild.textContent = open ? 'إخفاء التفاصيل' : 'عرض التفاصيل';
    if (open && !detBox.dataset.done) {
      detBox.innerHTML = '<div class="tn-muted">جارٍ تحميل التفاصيل…</div>';
      try { await loadDetails(); } catch (er) {}
      const d = (T.details || {})[ref] || {}, base = t || {...snap, r: ref};
      detBox.innerHTML = Object.keys(d).length ? detailsHTML(base, d) : `<dl><dt>الجهة</dt><dd>${esc(snap.a || '—')}</dd><dt>نوع المنافسة</dt><dd>${esc(snap.ty || '—')}</dd><dt>النشاط</dt><dd>${esc(snap.ac || '—')}</dd><dt>المنطقة</dt><dd>${esc((snap.rg || []).join('، ') || '—')}</dd><dt>آخر موعد لتقديم العروض</dt><dd>${fmtDT(ksa(snap.d))}</dd><dt>الرقم المرجعي</dt><dd dir="ltr">${esc(ref)}</dd></dl><p class="tn-muted" style="margin:8px 0 0">التفاصيل الكاملة غير متاحة لهذه المنافسة بعد، وتُجلب في التحديث القادم.</p>`;
      detBox.dataset.done = 1;
    }
  };
  const del = box.querySelector('[data-m="del"]');
  if (del) del.onclick = async () => { if (!await T.api.confirm('إلغاء متابعة هذه المنافسة وحذف ملاحظاتها؟', 'إلغاء المتابعة')) return; await T.api.delTrack(tr.id); closeModal(); };
  const pj = box.querySelector('[data-m="proj"]');
  if (pj) pj.onclick = () => { closeModal(); T.api.newProject({name: snap.t, description: `منافسة اعتماد رقم ${ref} — ${snap.a || ''}\n${ETIMAD(snap.i)}`, budget: tr.bid || ''}); };
  box.querySelector('#tn-ff').onsubmit = async e => {
    e.preventDefault();
    const status = box.querySelector('input[name="st"]:checked')?.value || 'watch';
    const who = box.querySelector('#tn-who'), note = box.querySelector('#tn-note').value.trim(), bid = box.querySelector('#tn-val').value, lostWhy = status === 'lost' ? box.querySelector('#tn-why').value : '';
    const noteObj = note ? [{t: note, by: me().id, byName: me().name || '', at: nowISO()}] : [];
    let ok;
    if (tr) {
      const patch = {status, lostWhy, assigneeId: who ? who.value : (tr.assigneeId || ''), bid: bid ? +bid : null, notes: [...(tr.notes || []), ...noteObj], updatedAt: nowISO(), updatedBy: me().id};
      if (t) Object.assign(patch, snapshotOf(t));
      ok = await T.api.saveTrack(tr.id, patch, false, status !== tr.status ? `${ST[tr.status]?.[0]} ← ${ST[status][0]}` : '');
    } else {
      const s = sc.length > 1 ? sc.find(x => x.key === box.querySelector('#tn-scope').value) : sc[0];
      const id = (s.orgRef || (s.org ? 'o' + s.org.replace(/[^\p{L}\p{N}]+/gu, '') : 'team')) + '__' + ref;
      ok = await T.api.saveTrack(id, {ref, ...snapshotOf(t || snap), status, lostWhy, org: s.org, orgRef: s.orgRef, projectId: s.projectId, assigneeId: who ? who.value : '', bid: bid ? +bid : null,
        notes: noteObj, access: T.api.accessFor(s), createdBy: me().id, createdByName: me().name || '', createdAt: nowISO(), updatedAt: nowISO()}, true);
    }
    if (ok) closeModal();
  };
}

/* ---------- لوحة المتابعة ---------- */
function boardHTML() {
  const b = T.board, w = norm(b.q).split(/\s+/).filter(Boolean);
  let l = myTracks().filter(x => (!b.org || scopeKey(x) === b.org) && (!b.who || x.assigneeId === b.who) && w.every(k => norm([x.t, x.a, x.ref, x.org].join(' ')).includes(k)));
  const cols = ['watch', 'study', 'prep', 'submitted', 'won', 'lost', ...(b.skip ? ['skip'] : [])];
  const orgs = [...new Map(myTracks().map(x => [scopeKey(x), trackName(x)])).entries()];
  const users = T.api.users || [];
  const won = myTracks().filter(x => x.status === 'won').length, lost = myTracks().filter(x => x.status === 'lost').length;
  const head = `<div class="tn-bhead"><div class="tn-search sm">${svg('search')}<input id="tn-bq" type="search" placeholder="ابحث في المتابعات…" value="${esc(b.q)}"></div>
    ${!T.api.isAssoc && orgs.length > 1 ? `<select id="tn-borg" class="tn-sel"><option value="">كل الجهات</option>${orgs.map(([k, v]) => `<option value="${esc(k)}"${b.org === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>` : ''}
    ${users.length ? `<select id="tn-bwho" class="tn-sel"><option value="">كل المسؤولين</option>${users.map(u => `<option value="${esc(u.id)}"${b.who === u.id ? ' selected' : ''}>${esc(u.name)}</option>`).join('')}</select>` : ''}
    <label class="tn-chk"><input type="checkbox" id="tn-bskip"${b.skip ? ' checked' : ''}> إظهار المستبعدة</label>
    <span class="tn-grow"></span>
    ${won + lost ? `<span class="tn-winrate" title="نسبة الترسية من المنافسات التي ظهرت نتيجتها">نسبة الفوز ${Math.round(won * 100 / (won + lost))}% <small>(${won} من ${won + lost})</small></span>` : ''}
    <button class="btn" data-tn="board-ics">${svg('cal')}مواعيد المتابعات (.ics)</button><button class="btn" data-tn="board-csv">${svg('dl')}تصدير</button></div>`;
  if (!myTracks().length) return head + `<div class="tn-empty">${svg('star', 'big')}<p>لا توجد منافسات متابَعة بعد.</p><p class="tn-muted">اضغط «متابعة» على أي منافسة في تبويب المنافسات لتظهر هنا، مع حالتها ومسؤولها وملاحظات الفريق.</p><button class="btn pri" data-tn="tab" data-id="browse">تصفح المنافسات</button></div>`;
  const colHTML = k => {
    const its = l.filter(x => x.status === k).sort((a, c) => String(a.d || '9').localeCompare(String(c.d || '9')));
    return `<section class="tn-col st-${ST[k][1]}" data-st="${k}"><h4><span class="dot"></span>${ST[k][0]}<small>${its.length}</small></h4><div class="tn-col-list">${its.map(x => {
      const d = ksa(x.d), ms = left(d), last = (x.notes || []).slice(-1)[0];
      return `<article class="tn-bcard" draggable="true" data-id="${esc(x.id)}" data-ref="${esc(x.ref)}" tabindex="0" role="button" aria-label="${esc(x.t)}">
        <b>${esc(x.t)}</b><small>${esc(x.a || '')}</small>
        <div class="tn-bmeta">${!T.api.isAssoc ? `<span class="tn-badge">${esc(trackName(x))}</span>` : ''}${x.assigneeId ? `<span class="tn-badge">${esc((users.find(u => u.id === x.assigneeId) || {}).name || '')}</span>` : ''}
          ${ACTIVE_ST.includes(k) && d ? `<span class="tn-left ${urgency(ms)}" data-left="${+d}">${shortLeft(ms)}</span>` : ''}${x.bid ? `<span class="tn-badge">${money(x.bid)}</span>` : ''}</div>
        ${last ? `<p class="tn-lastnote">${esc(last.t)}</p>` : ''}</article>`; }).join('') || '<div class="tn-col-empty">اسحب بطاقة إلى هنا</div>'}</div></section>`;
  };
  return head + `<div class="tn-board">${cols.map(colHTML).join('')}</div>`;
}

/* ---------- التحليلات ---------- */
function bars(entries, total, cls = '') {
  const max = Math.max(1, ...entries.map(e => e[1]));
  return `<ul class="tn-bars ${cls}">${entries.map(([k, v, sub]) => `<li><span class="k" title="${esc(k)}">${esc(k)}</span><span class="bar"><i style="width:${(v * 100 / max).toFixed(1)}%"></i></span><span class="v">${n(v)}${sub ? `<small>${sub}</small>` : ''}</span></li>`).join('')}</ul>`;
}
function countBy(list, fn) { const m = new Map(); list.forEach(t => asList(fn(t)).filter(Boolean).forEach(v => m.set(v, (m.get(v) || 0) + 1))); return [...m.entries()].sort((a, b) => b[1] - a[1]); }
/* ---------- التحليلات (لوحة احترافية بفلاتر موحّدة) ---------- */
const AN_SUBS = [['ov', 'نظرة عامة'], ['mkt', 'السوق'], ['comp', 'المنافسة والترسية'], ['team', 'أداء فريقنا']];
const AN_PER = [[7, '7 أيام'], [30, '30 يوماً'], [90, '90 يوماً'], [0, 'الكل']];
const LOST_WHY = [['price', 'السعر أعلى من الفائز'], ['tech', 'لم نجتز الفحص الفني'], ['docs', 'نقص في المستندات أو التصنيف'], ['late', 'لم نلحق بموعد التقديم'], ['cancel', 'ألغت الجهة المنافسة'], ['other', 'سبب آخر']];
const WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
const pctTxt = (a, b) => { if (!b) return '0%'; const v = a * 100 / b; return v > 0 && v < 1 ? '&lt;1%' : (v < 10 && v % 1 ? v.toFixed(1) : Math.round(v)) + '%'; };
const pcSpan = (a, b) => `<span class="tn-pc"><bdi dir="ltr">${pctTxt(a, b)}</bdi></span>`;
const avg = l => l.length ? l.reduce((s, v) => s + v, 0) / l.length : 0;
const med = l => { if (!l.length) return 0; const s = l.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const ksaDay = ms => new Date(ms).toLocaleDateString('en-CA', {timeZone: 'Asia/Riyadh'});
const an = () => T.an;
function anActive() { const s = an(); return !!(s.rg || s.ac || s.a || s.cmin !== '' || s.cmax !== '' || s.mine); }
function anPass(t, skip) {
  const s = an();
  if (skip !== 'rg' && s.rg && !(t.rg || []).includes(s.rg)) return false;
  if (skip !== 'ac' && s.ac && t.ac !== s.ac) return false;
  if (skip !== 'a' && s.a && t.a !== s.a) return false;
  if (s.cmin !== '' && (+t.c || 0) < +s.cmin) return false;
  if (s.cmax !== '' && (+t.c || 0) > +s.cmax) return false;
  if (s.mine && !T.anMine.has(t.r)) return false;
  return true;
}
function anData() {
  const s = an(), now = Date.now(), per = s.per ? s.per * DAY : 0;
  T.anMine = s.mine && T.api.prefs ? new Set(prefsMatch(T.api.prefs).map(t => t.r)) : new Set();
  const all = T.all.filter(t => anPass(t));
  const open = all.filter(t => !t._d || t._d > now);
  const inPer = t => !per || (t._p && now - t._p <= per);
  const pub = all.filter(t => t._p && inPer(t)), prev = per ? all.filter(t => t._p && now - t._p > per && now - t._p <= 2 * per) : null;
  return {now, per, all, open, L: open.filter(inPer), pub, prev};
}
function spark(vals, cls = '') {
  if (!vals.length) return '';
  const w = 100, h = 28, mx = Math.max(1, ...vals), st = vals.length > 1 ? w / (vals.length - 1) : w;
  const pts = vals.map((v, i) => `${(w - i * st).toFixed(1)},${(h - 2 - v / mx * (h - 4)).toFixed(1)}`).join(' ');
  return `<svg class="tn-sk ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
}
function dailySeries(list, days, now) {
  const keys = []; for (let i = days - 1; i >= 0; i--) keys.push(ksaDay(now - i * DAY));
  const m = new Map(keys.map(k => [k, 0])); list.forEach(t => { const k = t._p ? ksaDay(+t._p) : ''; if (m.has(k)) m.set(k, m.get(k) + 1); });
  return [...m.entries()];
}
function kcard(val, label, extra = '', sk = '', tip = '') { return `<div class="tn-k an"${tip ? ` title="${esc(tip)}"` : ''}><div class="tn-k-top"><b>${val}</b>${extra}</div><span>${label}</span>${sk}</div>`; }
function cbars(entries, key, opts = {}) { // أشرطة قابلة للنقر: النقر يضيف فلتراً
  const max = Math.max(1, ...entries.map(e => e[1])), s = an();
  return `<ul class="tn-bars ${opts.cls || ''}${key ? ' click' : ''}${opts.total ? ' has-p' : ''}">${entries.map(([k, v, sub]) => { const on = key && s[key] === k; return `<li${on ? ' class="on"' : ''}>${key ? `<button type="button" class="tn-bk" data-tn="an-f" data-k="${key}" data-v="${esc(k)}" title="${on ? 'إلغاء الفلتر' : 'تصفية بـ'}: ${esc(k)}">` : ''}<span class="k" title="${esc(k)}">${esc(k)}</span><span class="bar"><i style="width:${(v * 100 / max).toFixed(1)}%"></i></span><span class="v">${opts.fmt ? opts.fmt(v) : n(v)}${sub ? `<small>${sub}</small>` : ''}</span>${opts.total ? pcSpan(v, opts.total) : ''}${key ? '</button>' : ''}</li>`; }).join('')}</ul>`;
}
function anToolbar() {
  const s = an(), base = T.all.filter(t => !t._d || t._d > Date.now());
  const opts = (key, fn, label) => { const l = countBy(base.filter(t => anPass(t, key)), fn).slice(0, key === 'a' ? 150 : 60); return `<select class="tn-sel" data-an="${key}" aria-label="${label}"><option value="">${label}: الكل</option>${l.map(([k, c]) => `<option value="${esc(k)}"${s[key] === k ? ' selected' : ''}>${esc(k)} (${n(c)})</option>`).join('')}${s[key] && !l.some(x => x[0] === s[key]) ? `<option selected value="${esc(s[key])}">${esc(s[key])}</option>` : ''}</select>`; };
  return `<section class="tn-antb" aria-label="فلاتر التحليلات">
    <div class="tn-anrow"><div class="tn-seg" role="group" aria-label="الفترة">${AN_PER.map(([v, l]) => `<button type="button" data-tn="an-per" data-id="${v}" aria-pressed="${s.per === v}">${l}</button>`).join('')}</div>
      ${opts('rg', t => t.rg, 'المنطقة')}${opts('ac', t => t.ac, 'النشاط')}${opts('a', t => t.a, 'الجهة')}
      <span class="tn-anrange"><input type="number" min="0" inputmode="numeric" data-an="cmin" placeholder="الكراسة من" value="${esc(s.cmin)}" aria-label="قيمة الكراسة من"><span>–</span><input type="number" min="0" inputmode="numeric" data-an="cmax" placeholder="إلى" value="${esc(s.cmax)}" aria-label="قيمة الكراسة إلى"></span>
      ${T.api.prefs ? `<button type="button" class="tn-chip" data-tn="an-mine" aria-pressed="${s.mine}" title="يطبّق شروط تفضيلات التنبيهات">★ مطابق لاهتماماتي</button>` : ''}
      ${anActive() ? '<button type="button" class="tn-clear" data-tn="an-clear">مسح الفلاتر</button>' : ''}</div>
    <div class="tn-anrow two"><nav class="tn-subs" role="tablist" aria-label="أقسام التحليلات">${AN_SUBS.map(([k, l]) => `<button role="tab" type="button" data-tn="an-sub" data-id="${k}" aria-selected="${s.sub === k}">${l}</button>`).join('')}</nav>
      <span class="tn-anx"><button class="btn sm" data-tn="an-browse">${svg('search')}عرض المنافسات المطابقة</button><button class="btn sm" data-tn="an-csv">${svg('dl')}Excel</button><button class="btn sm" data-tn="an-pdf">${svg('dl')}تقرير PDF</button></span></div>
  </section>`;
}
function statsHTML() {
  const s = an(); if (s.sub === 'comp' && !T.awards) loadAwards().then(() => { if (T.tab === 'stats') paintTab(); });
  const D = anData();
  const body = s.sub === 'mkt' ? anMarket(D) : s.sub === 'comp' ? anComp(D) : s.sub === 'team' ? anTeam(D) : anOverview(D);
  return anToolbar() + `<div class="tn-anbody">${body}</div>`;
}
function anOverview(D) {
  const {now, per, L, open, pub, prev} = D, days = per ? Math.min(per / DAY, 30) : 30;
  const ser = dailySeries(pub.length ? pub : D.all, days, now), sv = ser.map(x => x[1]).reverse();
  const paid = L.filter(t => t.c), dur = L.filter(t => t._p && t._d).map(t => (t._d - t._p) / DAY);
  const ag = countBy(L, t => t.a);
  const dl = [['خلال 3 أيام', 0, 'd3'], ['4 – 7 أيام', 0, 'd7'], ['8 – 14 يوماً', 0], ['15 – 30 يوماً', 0], ['أكثر من 30 يوماً', 0]];
  open.forEach(t => { const x = (t._d - now) / DAY; dl[x <= 3 ? 0 : x <= 7 ? 1 : x <= 14 ? 2 : x <= 30 ? 3 : 4][1]++; });
  const mx = Math.max(1, ...ser.map(x => x[1])), sTot = ser.reduce((a, x) => a + x[1], 0);
  const soon7 = open.filter(t => t._d && t._d - now <= 7 * DAY).length;
  return `<div class="tn-kgrid five">
    ${kcard(n(pub.length), per ? `نُشرت خلال ${per / DAY} ${per / DAY === 7 ? 'أيام' : 'يوماً'}` : 'منشورة (كل البيانات)', per ? `<em class="tn-dl">≈ ${n(Math.round(pub.length / (per / DAY)))} يومياً</em>` : '', spark(sv), 'الخط: النشر اليومي خلال الفترة')}
    ${kcard(n(open.length), 'مفتوحة الآن', `<em class="tn-dl warm">${pctTxt(soon7, open.length)} تنتهي خلال 7 أيام</em>`, '')}
    ${kcard(n(ag.length), 'جهة حكومية تطرح', ag.length ? `<em class="tn-dl">أكبرها ${pctTxt(ag[0][1], L.length)}</em>` : '', '', ag.length ? 'نصيب أكثر جهة طرحاً: ' + ag[0][0] : '')}
    ${kcard(n(Math.round(avg(paid.map(t => +t.c)))), 'متوسط الكراسة المدفوعة (ر.س)', `<em class="tn-dl">${pctTxt(L.length - paid.length, L.length)} مجانية</em>`)}
    ${kcard(dur.length ? Math.round(med(dur)) : '—', 'وسيط مدة الطرح (يوم)', dur.length ? `<em class="tn-dl">${pctTxt(dur.filter(x => x < 14).length, dur.length)} أقل من أسبوعين</em>` : '', '', 'عدد الأيام بين النشر وآخر موعد لتقديم العروض')}
  </div>
  <div class="tn-sgrid">
    <section class="tn-panel wide"><h4>النشر اليومي ${per ? '' : '(آخر 30 يوماً)'}<small class="tn-muted">مرّر على العمود لرؤية العدد</small></h4><div class="tn-spark tall">${ser.map(([d, v]) => `<div data-tip="${fmtD(ksa(d + 'T12:00'))}: ${n(v)} منافسة (${pctTxt(v, sTot).replace('&lt;', 'أقل من ')} من الفترة)"><i style="height:${(v * 100 / mx).toFixed(0)}%"></i><small>${d.slice(8)}</small></div>`).join('')}</div></section>
    <section class="tn-panel"><h4>المتبقي على آخر موعد <small class="tn-muted">للمفتوحة الآن</small></h4><ul class="tn-bars warm click has-p">${dl.map(([k, v, q]) => `<li>${q ? `<button type="button" class="tn-bk" data-tn="an-quick" data-id="${q}" title="عرض المنافسات">` : '<span class="tn-bk">'}<span class="k">${k}</span><span class="bar"><i style="width:${(v * 100 / Math.max(1, ...dl.map(x => x[1]))).toFixed(1)}%"></i></span><span class="v">${n(v)}</span>${pcSpan(v, open.length)}${q ? '</button>' : '</span>'}</li>`).join('')}</ul></section>
    <section class="tn-panel"><h4>حسب نوع المنافسة</h4>${cbars(countBy(L, t => t.ty), null, {total: L.length})}</section>
    ${(() => { const R = T.all.filter(t => (!t._d || t._d > now) && anPass(t, 'rg') && (!per || now - t._p <= per)), A = T.all.filter(t => (!t._d || t._d > now) && anPass(t, 'ac') && (!per || now - t._p <= per));
      return `<section class="tn-panel"><h4>حسب المنطقة <small class="tn-muted">النسبة من ${n(R.length)} منافسة · اضغط للتصفية</small></h4>${cbars(countBy(R, t => t.rg).slice(0, 13), 'rg', {total: R.length})}</section>
    <section class="tn-panel"><h4>أكثر الأنشطة طرحاً <small class="tn-muted">النسبة من ${n(A.length)} منافسة · اضغط للتصفية</small></h4>${cbars(countBy(A, t => t.ac).slice(0, 13), 'ac', {total: A.length})}</section>`; })()}
  </div>`;
}
function anMarket(D) {
  const {now, L} = D, s = an();
  // خريطة حرارية: المناطق × الأنشطة
  const R = countBy(L, t => t.rg).slice(0, 8).map(x => x[0]), A = countBy(L, t => t.ac).slice(0, 7).map(x => x[0]);
  const cell = new Map(); let cmax = 1; L.forEach(t => (t.rg || []).forEach(r => { const k = r + '|' + t.ac; const v = (cell.get(k) || 0) + 1; cell.set(k, v); if (R.includes(r) && A.includes(t.ac)) cmax = Math.max(cmax, v); }));
  const heat = R.length && A.length ? `<div class="tn-heatw"><table class="tn-heat"><thead><tr><th></th>${A.map(a => `<th scope="col"><span title="${esc(a)}">${esc(a)}</span></th>`).join('')}</tr></thead><tbody>${R.map(r => `<tr><th scope="row">${esc(r.replace(/^منطقة\s+/, ''))}</th>${A.map(a => { const v = cell.get(r + '|' + a) || 0; return `<td>${v ? `<button type="button" data-tn="an-cell" data-rg="${esc(r)}" data-ac="${esc(a)}"${v / cmax > .5 ? ' class="dk"' : ''} style="--h:${(0.12 + .88 * v / cmax).toFixed(2)}" data-tip="${esc(r)} · ${esc(a)}: ${n(v)}">${n(v)}</button>` : '<span>·</span>'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="tn-muted">لا توجد بيانات كافية.</p>';
  // أكبر الجهات
  const by = new Map(); L.forEach(t => { const o = by.get(t.a) || {n: 0, c: [], ac: new Map()}; o.n++; if (t.c) o.c.push(+t.c); o.ac.set(t.ac, (o.ac.get(t.ac) || 0) + 1); by.set(t.a, o); });
  const ags = [...by.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 15);
  // أيام الأسبوع والأسابيع
  const wd = WD.map(() => 0); D.pub.forEach(t => { const d = new Date(+t._p + 3 * HOUR); wd[d.getUTCDay()]++; });
  const wk = []; for (let i = 11; i >= 0; i--) { const end = now - i * 7 * DAY; wk.push([end, D.all.filter(t => t._p && end - t._p >= 0 && end - t._p < 7 * DAY).length]); }
  const wmax = Math.max(1, ...wk.map(x => x[1])), wdmax = Math.max(1, ...wd);
  const dur = L.filter(t => t._p && t._d).map(t => (t._d - t._p) / DAY), db = [['أقل من 7 أيام', 0], ['7 – 14 يوماً', 0], ['15 – 21 يوماً', 0], ['22 – 30 يوماً', 0], ['أكثر من 30 يوماً', 0]];
  dur.forEach(x => db[x < 7 ? 0 : x <= 14 ? 1 : x <= 21 ? 2 : x <= 30 ? 3 : 4][1]++);
  return `<div class="tn-sgrid">
    <section class="tn-panel wide"><h4>أين يتركز الطلب؟ المناطق × الأنشطة <small class="tn-muted">اضغط على خلية لعرض منافساتها</small></h4>${heat}</section>
    <section class="tn-panel wide"><h4>أكبر الجهات طرحاً <small class="tn-muted">اضغط على الجهة لعرض ملفها</small></h4>
      ${ags.length ? `<div class="tn-tblw"><table class="tn-tbl an"><thead><tr><th>الجهة</th><th>منافسات</th><th>متوسط الكراسة</th><th>النشاط الغالب</th></tr></thead><tbody>${ags.map(([a, o]) => { const top = [...o.ac.entries()].sort((x, y) => y[1] - x[1])[0]; return `<tr><td><button type="button" class="tn-lnk" data-tn="an-agency" data-v="${esc(a)}">${esc(a)}</button></td><td class="num">${n(o.n)}</td><td class="num">${o.c.length ? n(Math.round(avg(o.c))) : 'مجانية'}</td><td>${esc(top ? top[0] : '—')}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="tn-muted">—</p>'}</section>
    <section class="tn-panel"><h4>اتجاه النشر الأسبوعي <small class="tn-muted">آخر 12 أسبوعاً</small></h4><div class="tn-spark">${wk.map(([e, v]) => `<div data-tip="أسبوع ينتهي ${fmtD(new Date(e))}: ${n(v)}"><i style="height:${(v * 100 / wmax).toFixed(0)}%"></i><small>${fmtD(new Date(e)).split(' ')[0]}</small></div>`).join('')}</div><p class="tn-muted tn-fn">الأسابيع الأقدم قد تكون أقل اكتمالاً لأن المنصة تحتفظ بالمنافسات المغلقة لفترة محدودة.</p></section>
    <section class="tn-panel"><h4>أيام النشر في الأسبوع <small class="tn-muted">${s.per ? 'خلال الفترة' : 'كل البيانات'}</small></h4><div class="tn-spark">${wd.map((v, i) => `<div data-tip="${WD[i]}: ${n(v)}"><i style="height:${(v * 100 / wdmax).toFixed(0)}%"${v === wdmax ? ' class="hi"' : ''}></i><small>${['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'][i]}</small></div>`).join('')}</div><p class="tn-muted tn-fn">أكثر يوم نشراً: <b>${WD[wd.indexOf(wdmax)]}</b>${wdmax > 1 ? ` (${pct(wdmax, wd.reduce((a, b) => a + b, 0))}% من المنشور)` : ''}.</p></section>
    <section class="tn-panel"><h4>مدة الطرح <small class="tn-muted">من النشر إلى آخر موعد</small></h4>${cbars(db, null, {cls: 'warm'})}<p class="tn-muted tn-fn">الوسيط <b>${dur.length ? Math.round(med(dur)) : '—'}</b> يوماً${dur.length ? ` · ${pct(dur.filter(x => x < 14).length, dur.length)}% أقل من أسبوعين` : ''}. خطّطوا لإعداد العروض على هذا الأساس.</p></section>
    <section class="tn-panel"><h4>توزيع قيم الكراسات</h4>${cbars((() => { const b = [['مجانية', 0], ['حتى 500', 0], ['501 – 1,000', 0], ['1,001 – 3,000', 0], ['أكثر من 3,000', 0]]; L.forEach(t => { const c = +t.c || 0; b[!c ? 0 : c <= 500 ? 1 : c <= 1000 ? 2 : c <= 3000 ? 3 : 4][1]++; }); return b; })(), null, {cls: 'gold'})}</section>
  </div>`;
}
/* بيانات الترسية بعد الفلاتر (النشاط والجهة؛ المنطقة غير متاحة في بيانات الترسية) */
function awList() {
  const s = an(); const A = Object.entries((T.awards || {}).awards || {}).map(([r, x]) => ({r, ...x}));
  const per = s.per ? s.per * DAY : 0, now = Date.now();
  return A.filter(x => (!s.ac || x.ac === s.ac) && (!s.a || x.a === s.a) && (s.cmin === '' || (+x.c || 0) >= +s.cmin) && (s.cmax === '' || (+x.c || 0) <= +s.cmax) && (!per || !(x.at || x.d) || now - +ksa(x.at || x.d) <= per));
}
function awStats(L) {
  const withB = L.filter(x => x.b && x.b.length), multi = withB.filter(x => x.b.filter(b => +b[1] > 0).length >= 2);
  let lowWin = 0; const gaps = [], spreads = [];
  multi.forEach(x => {
    const prices = x.b.map(b => +b[1]).filter(v => v > 0).sort((a, b) => a - b), w = (x.w || [])[0];
    if (w && +w[1] <= prices[0] + 0.5) lowWin++;
    if (prices.length >= 2) { gaps.push((prices[1] - prices[0]) * 100 / prices[0]); spreads.push((prices[prices.length - 1] - prices[0]) * 100 / prices[0]); }
  });
  return {withB, multi, lowWin, gaps, spreads, avgB: withB.length ? avg(withB.map(x => x.b.length)) : 0};
}
function anComp(D) {
  if (!T.awards) return '<div class="tn-empty">جارٍ تحميل بيانات الترسية…</div>';
  const L = awList(), s = an();
  if (!L.length) return `<div class="tn-empty">${svg('trophy', 'big')}<p>لا توجد نتائج ترسية مطابقة للفلاتر.</p><p class="tn-muted">تتراكم بيانات الترسية يومياً من المنافسات المنتهية.</p></div>`;
  const st = awStats(L);
  const act = new Map(); st.withB.forEach(x => { const o = act.get(x.ac) || []; o.push(x.b.length); act.set(x.ac, o); });
  const inten = [...act.entries()].filter(([, v]) => v.length >= 2).map(([k, v]) => [k, +avg(v).toFixed(1), v.length + ' ترسية']).sort((a, b) => a[1] - b[1]);
  const wins = new Map(); L.forEach(x => (x.w || []).forEach(([nm, v]) => { const o = wins.get(nm) || {c: 0, v: 0, ac: new Map(), bids: 0}; o.c++; o.v += +v || 0; o.ac.set(x.ac, (o.ac.get(x.ac) || 0) + 1); wins.set(nm, o); }));
  L.forEach(x => (x.b || []).forEach(([nm]) => { const o = wins.get(nm); if (o) o.bids++; }));
  const top = [...wins.entries()].sort((a, b) => b[1].c - a[1].c || b[1].v - a[1].v).slice(0, 12);
  const sp = [['أقل من 10%', 0], ['10 – 25%', 0], ['25 – 50%', 0], ['50 – 100%', 0], ['أكثر من 100%', 0]]; st.spreads.forEach(v => sp[v < 10 ? 0 : v < 25 ? 1 : v < 50 ? 2 : v < 100 ? 3 : 4][1]++);
  const agA = countBy(L, x => x.a).slice(0, 10);
  const total = L.reduce((t, x) => t + (x.w || []).reduce((u, y) => u + (+y[1] || 0), 0), 0);
  return `<div class="tn-note">${svg('trophy')}محسوبة على ${n(L.length)} منافسة أُعلنت ترسيتها${s.per ? ' خلال الفترة' : ''}${s.ac || s.a ? ' ضمن الفلاتر' : ''}. فلتر المنطقة لا ينطبق هنا لأن اعتماد لا يذكر المنطقة في نتائج الترسية، وتزداد دقة التحليل مع تراكم النتائج يومياً.</div>
  <div class="tn-kgrid five">
    ${kcard(n(L.length), 'منافسة مُرسّاة')}
    ${kcard(st.avgB ? st.avgB.toFixed(1) : '—', 'متوسط عدد المتقدمين', '', '', 'كلما قلّ العدد زادت فرصة الفوز')}
    ${kcard(st.multi.length ? pct(st.lowWin, st.multi.length) + '%' : '—', 'رُسّيت على أقل عرض', '', '', 'من المنافسات التي فيها عرضان ماليان أو أكثر')}
    ${kcard(st.gaps.length ? Math.round(med(st.gaps)) + '%' : '—', 'الفارق بين أقل عرضين (وسيط)', '', '', 'هامش التسعير: كم كان العرض الأقل أرخص من الذي يليه')}
    ${kcard(n(Math.round(total)), 'إجمالي قيم الترسية (ر.س)')}
  </div>
  <div class="tn-sgrid">
    <section class="tn-panel"><h4>شدة المنافسة حسب النشاط <small class="tn-muted">الأقل ازدحاماً أولاً · اضغط للتصفية</small></h4>${inten.length ? cbars(inten.slice(0, 12), 'ac', {cls: 'gold', fmt: v => v.toFixed(1) + ' متقدم'}) : '<p class="tn-muted">تحتاج ترسيتين على الأقل لكل نشاط.</p>'}</section>
    <section class="tn-panel"><h4>تشتت الأسعار <small class="tn-muted">الفرق بين أعلى وأقل عرض</small></h4>${st.spreads.length ? cbars(sp, null, {cls: 'warm'}) + `<p class="tn-muted tn-fn">الوسيط <b>${Math.round(med(st.spreads))}%</b>. التشتت الكبير يعني أن تقدير التكلفة متفاوت بين المتنافسين، وفرصة الفوز بسعر مدروس أعلى.</p>` : '<p class="tn-muted">—</p>'}</section>
    <section class="tn-panel wide"><h4>${svg('trophy')} أكثر الشركات فوزاً: منافسوكم الفعليون</h4><div class="tn-tblw"><table class="tn-tbl an"><thead><tr><th>الشركة</th><th>ترسيات</th><th>نسبة الفوز</th><th>إجمالي المبالغ</th><th>متوسط الترسية</th><th>أبرز نشاط</th></tr></thead><tbody>${top.map(([k, o]) => { const ta = [...o.ac.entries()].sort((a, b) => b[1] - a[1])[0]; return `<tr><td>${esc(k)}</td><td class="num">${n(o.c)}</td><td class="num" title="فاز في ${o.c} من ${o.bids} تقدّم إليها">${o.bids ? pct(o.c, o.bids) + '%' : '—'}</td><td class="num">${money(o.v)}</td><td class="num">${money(o.v / o.c)}</td><td>${esc(ta ? ta[0] : '—')}</td></tr>`; }).join('')}</tbody></table></div></section>
    <section class="tn-panel"><h4>الجهات الأكثر ترسية <small class="tn-muted">اضغط لعرض ملف الجهة</small></h4><ul class="tn-bars click">${agA.map(([k, v]) => `<li><button type="button" class="tn-bk" data-tn="an-agency" data-v="${esc(k)}"><span class="k" title="${esc(k)}">${esc(k)}</span><span class="bar"><i style="width:${(v * 100 / Math.max(1, agA[0][1])).toFixed(1)}%"></i></span><span class="v">${n(v)}</span></button></li>`).join('')}</ul></section>
    <section class="tn-panel"><h4>أنواع المنافسات المُرسّاة</h4>${cbars(countBy(L, x => x.ty), null)}</section>
  </div>`;
}
function anTeam(D) {
  const tr = myTracks();
  if (!tr.length) return `<div class="tn-empty">${svg('star', 'big')}<p>لا توجد متابعات بعد.</p><p class="tn-muted">تابعوا المنافسات وحدّثوا حالتها (قدّمنا، رُسيت علينا، لم تُرسَ علينا) لتظهر هنا نسب التحويل والفوز.</p></div>`;
  const c = k => tr.filter(x => x.status === k).length;
  const reached = {watch: tr.length, study: 0, prep: 0, submitted: 0, won: c('won')};
  const ordr = ['watch', 'study', 'prep', 'submitted', 'won', 'lost'];
  tr.forEach(x => { const i = ordr.indexOf(x.status); if (i >= 1) reached.study++; if (i >= 2) reached.prep++; if (i >= 3) reached.submitted++; });
  const steps = [['watch', 'تابعناها'], ['study', 'درسناها'], ['prep', 'جهّزنا العرض'], ['submitted', 'قدّمنا'], ['won', 'فزنا']];
  const won = tr.filter(x => x.status === 'won'), lost = tr.filter(x => x.status === 'lost'), dec = won.length + lost.length;
  const aw = (T.awards || {}).awards || {};
  if (!T.awards) loadAwards().then(() => { if (T.tab === 'stats' && an().sub === 'team') paintTab(); });
  const cmp = [...won, ...lost, ...tr.filter(x => x.status === 'submitted')].map(x => { const a = aw[x.ref], w = a && (a.w || [])[0]; return {x, a, w, low: a && a.b ? Math.min(...a.b.map(b => +b[1]).filter(v => v > 0)) : null}; }).filter(o => o.a);
  const why = countBy(lost.filter(x => x.lostWhy), x => (LOST_WHY.find(w => w[0] === x.lostWhy) || [0, 'سبب آخر'])[1]);
  const fmax = Math.max(1, reached.watch);
  return `<div class="tn-kgrid five">
    ${kcard(n(tr.length), 'منافسة تابعناها')}
    ${kcard(n(reached.submitted), 'تقدّمنا لها', `<em class="tn-dl">${pct(reached.submitted, tr.length)}%</em>`)}
    ${kcard(dec ? pct(won.length, dec) + '%' : '—', 'نسبة الفوز', '', '', 'من المنافسات التي حُسمت نتيجتها (فزنا أو لم نفز)')}
    ${kcard(money(won.reduce((s, x) => s + (+x.bid || 0), 0)), 'قيمة ما رُسّي علينا')}
    ${kcard(n(tr.filter(x => ACTIVE_ST.includes(x.status) && x.d && ksa(x.d) > new Date()).length), 'قيد العمل الآن')}
  </div>
  <div class="tn-sgrid">
    <section class="tn-panel wide"><h4>قمع المتابعات</h4><ol class="tn-funnel">${steps.map(([k, l], i) => { const v = reached[k], prev = i ? reached[steps[i - 1][0]] : v; return `<li style="--w:${Math.max(8, v * 100 / fmax).toFixed(1)}%"><span class="fb"><b>${n(v)}</b>${l}</span>${i ? `<em>${pct(v, prev)}% من المرحلة السابقة</em>` : ''}</li>`; }).join('')}</ol>${lost.length ? `<p class="tn-muted tn-fn">لم تُرسَ علينا: <b>${n(lost.length)}</b> · استبعدناها: <b>${n(c('skip'))}</b></p>` : ''}</section>
    <section class="tn-panel"><h4>أسباب عدم الترسية</h4>${why.length ? cbars(why, null, {cls: 'warm'}) : `<p class="tn-muted">${lost.length ? 'حدّدوا سبب عدم الترسية من نافذة المتابعة عند اختيار «لم تُرسَ علينا» لتظهر الأسباب هنا.' : 'لا توجد منافسات خسرناها حتى الآن.'}</p>`}</section>
    <section class="tn-panel"><h4>متابعاتنا حسب الحالة</h4>${cbars(Object.keys(ST).map(k => [ST[k][0], c(k)]).filter(x => x[1]), null, {cls: 'gold'})}</section>
    <section class="tn-panel wide"><h4>مقارنة عروضنا بالفائز <small class="tn-muted">من نتائج الترسية المعلنة</small></h4>${cmp.length ? `<div class="tn-tblw"><table class="tn-tbl an"><thead><tr><th>المنافسة</th><th>حالتنا</th><th>عرضنا</th><th>أقل عرض</th><th>العرض الفائز</th><th>الفائز</th><th>الفرق</th></tr></thead><tbody>${cmp.map(({x, a, w, low}) => { const d = x.bid && w ? (x.bid - +w[1]) * 100 / +w[1] : null; return `<tr><td>${esc(x.t || a.t)}</td><td><span class="tn-badge st-${ST[x.status][1]}">${ST[x.status][0]}</span></td><td class="num">${x.bid ? money(x.bid) : '—'}</td><td class="num">${low && isFinite(low) ? money(low) : '—'}</td><td class="num">${w ? money(w[1]) : '—'}</td><td>${esc(w ? w[0] : '—')}</td><td class="num ${d == null ? '' : d > 0 ? 'c-up' : 'c-down'}">${d == null ? '—' : `<bdi dir="ltr">${(d > 0 ? '+' : '') + d.toFixed(1)}%</bdi>`}</td></tr>`; }).join('')}</tbody></table></div><p class="tn-muted tn-fn">الفرق الموجب يعني أن عرضنا كان أعلى من الفائز. أدخلوا «القيمة التقديرية للعرض» في المتابعة ليُحسب الفرق.</p>` : '<p class="tn-muted">تظهر المقارنة عند إعلان ترسية منافسات قدّمتم لها.</p>'}</section>
    ${!T.api.isAssoc ? `<section class="tn-panel"><h4>المتابعات حسب الجهة المتابِعة</h4>${cbars(countBy(tr, trackName).slice(0, 10), null, {cls: 'gold'})}</section>` : ''}
    <section class="tn-panel"><h4>المتابعات حسب المسؤول</h4>${(() => { const u = T.api.users || [], l = countBy(tr, x => (u.find(y => y.id === x.assigneeId) || {}).name || 'بدون مسؤول').slice(0, 10); return cbars(l, null); })()}</section>
  </div>`;
}
function agencyModal(a) {
  const now = Date.now(), open = T.all.filter(t => t.a === a && (!t._d || t._d > now)), all = T.all.filter(t => t.a === a);
  const L = Object.entries((T.awards || {}).awards || {}).map(([r, x]) => ({r, ...x})).filter(x => x.a === a), st = awStats(L);
  const wins = countBy(L.flatMap(x => (x.w || []).map(w => w[0])), v => v).slice(0, 6);
  const vals = L.flatMap(x => (x.w || []).map(w => +w[1] || 0)).filter(Boolean);
  const box = modal(`<h3>${svg('search')} ملف الجهة</h3><p class="tn-agname">${esc(a)}</p>
  <div class="tn-kgrid">${kcard(n(open.length), 'منافسة مفتوحة')}${kcard(n(all.length), 'في البيانات الحالية')}${kcard(n(L.length), 'ترسية معلنة')}${kcard(st.avgB ? st.avgB.toFixed(1) : '—', 'متوسط المتقدمين')}</div>
  <div class="tn-sgrid">
    <section class="tn-panel"><h4>ماذا تطرح؟</h4>${all.length ? cbars(countBy(all, t => t.ac).slice(0, 6), null) : '<p class="tn-muted">—</p>'}</section>
    <section class="tn-panel"><h4>لمن تُرسي؟</h4>${wins.length ? cbars(wins, null, {cls: 'gold'}) : '<p class="tn-muted">لا توجد ترسيات معلنة بعد.</p>'}${vals.length ? `<p class="tn-muted tn-fn">وسيط قيمة الترسية <b>${money(med(vals))}</b>${st.multi.length ? ` · ${pct(st.lowWin, st.multi.length)}% رُسّيت على أقل عرض` : ''}</p>` : ''}</section>
  </div>
  ${open.length ? `<h4 class="tn-agh">منافساتها المفتوحة</h4><ul class="tn-aglist">${open.sort((x, y) => x._d - y._d).slice(0, 8).map(t => `<li><b>${esc(t.t)}</b><small>${esc(t.ac || '')} · ينتهي ${fmtD(t._d)} · ${money(t.c)}</small></li>`).join('')}</ul>` : ''}
  <div class="tn-mact">${open.length ? `<button class="btn pri" type="button" data-m="go">${svg('search')}عرض منافساتها (${n(open.length)})</button>` : ''}<button class="btn" type="button" data-m="flt">تصفية التحليلات بهذه الجهة</button><button class="btn" type="button" data-m="close">إغلاق</button></div>`);
  box.classList.add('wide');
  const go = box.querySelector('[data-m="go"]'); if (go) go.onclick = () => { closeModal(); anBrowse({a}); };
  box.querySelector('[data-m="flt"]').onclick = () => { closeModal(); T.an.a = a; paintTab(); };
}
function anBrowse(over = {}) {
  const s = {...an(), ...over};
  T.state.q = ''; T.state.quick.clear(); FACETS.forEach(f => T.state.sel[f.key].clear());
  if (s.rg) T.state.sel.rg.add(s.rg); if (s.ac) T.state.sel.ac.add(s.ac); if (s.a) T.state.sel.a.add(s.a);
  if (over.quick) T.state.quick.add(over.quick);
  T.tab = 'browse'; paintTab(); T.root.querySelector('.tn-tools')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  const extra = (s.cmin !== '' || s.cmax !== '' || s.mine) ? ' (فلاتر القيمة والاهتمامات لا تنتقل لقائمة المنافسات)' : '';
  if (extra) T.api.toast('طُبّقت فلاتر المنطقة والنشاط والجهة' + extra);
}
function anFilterTxt() { const s = an(); return [s.per ? 'آخر ' + s.per + (s.per === 7 ? ' أيام' : ' يوماً') : 'كل الفترة', s.rg, s.ac, s.a, s.cmin !== '' || s.cmax !== '' ? `الكراسة ${s.cmin || 0}–${s.cmax || '∞'}` : '', s.mine ? 'مطابق للاهتمامات' : ''].filter(Boolean).join(' · '); }
function anCSV() {
  const D = anData(), s = an(), rows = [['تحليلات المنافسات', anFilterTxt()], ['تاريخ التصدير', new Date().toLocaleString('en-GB', {timeZone: 'Asia/Riyadh'})], []];
  const sec = (title, head, body) => { rows.push([title], head, ...body, []); };
  if (s.sub === 'comp') {
    const L = awList(), wins = new Map(); L.forEach(x => (x.w || []).forEach(([nm, v]) => { const o = wins.get(nm) || [0, 0]; o[0]++; o[1] += +v || 0; wins.set(nm, o); }));
    sec('أكثر الشركات فوزاً', ['الشركة', 'عدد الترسيات', 'إجمالي المبالغ'], [...wins.entries()].sort((a, b) => b[1][0] - a[1][0]).map(([k, [c, v]]) => [k, c, Math.round(v)]));
    sec('نتائج الترسية', ['الرقم المرجعي', 'المنافسة', 'الجهة', 'النشاط', 'عدد المتقدمين', 'الفائز', 'قيمة الترسية', 'أقل عرض'], L.map(x => [x.r, x.t, x.a, x.ac, (x.b || []).length, ((x.w || [])[0] || [])[0] || '', ((x.w || [])[0] || [])[1] || '', x.b && x.b.length ? Math.min(...x.b.map(b => +b[1]).filter(v => v > 0)) : '']));
  } else if (s.sub === 'team') {
    sec('متابعاتنا', ['الرقم المرجعي', 'المنافسة', 'الجهة', 'الحالة', 'سبب عدم الترسية', 'قيمة عرضنا', 'العرض الفائز', 'الفائز'], myTracks().map(x => { const a = ((T.awards || {}).awards || {})[x.ref], w = a && (a.w || [])[0]; return [x.ref, x.t, x.a, ST[x.status]?.[0] || '', (LOST_WHY.find(y => y[0] === x.lostWhy) || [0, ''])[1], x.bid || '', w ? w[1] : '', w ? w[0] : '']; }));
  } else {
    sec('حسب المنطقة', ['المنطقة', 'عدد المنافسات'], countBy(D.L, t => t.rg));
    sec('حسب النشاط', ['النشاط', 'عدد المنافسات'], countBy(D.L, t => t.ac));
    const by = new Map(); D.L.forEach(t => { const o = by.get(t.a) || [0, 0, 0]; o[0]++; if (t.c) { o[1] += +t.c; o[2]++; } by.set(t.a, o); });
    sec('الجهات', ['الجهة', 'عدد المنافسات', 'متوسط الكراسة'], [...by.entries()].sort((a, b) => b[1][0] - a[1][0]).map(([k, [c, sum, pc]]) => [k, c, pc ? Math.round(sum / pc) : 0]));
  }
  const cell = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  download('\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n'), `تحليلات-المنافسات-${AN_SUBS.find(x => x[0] === s.sub)[1]}.csv`, 'text/csv;charset=utf-8');
  T.api.toast('صُدّر ملف Excel (CSV)');
}
async function anPDF() {
  const pane = T.root.querySelector('.tn-anbody'); if (!pane) return;
  const w = window.open('', '_blank'); if (!w) { T.api.toast('اسمح بالنوافذ المنبثقة لإنشاء التقرير', 'err'); return; }
  w.document.write('<p dir="rtl" style="font-family:sans-serif;padding:24px">جارٍ إعداد التقرير…</p>');
  let B = {}; try { B = T.api.brand ? await T.api.brand() : {}; } catch (e) {}
  const css = getComputedStyle(document.documentElement), v = k => css.getPropertyValue(k).trim();
  const styles = [...document.querySelectorAll('link[rel=stylesheet][href*="fonts"]')].map(el => `<link rel="stylesheet" href="${esc(el.href)}">`).join('') + '<style>' + [...document.styleSheets].map(ss => { try { return [...ss.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n').replace(/<\/style/gi, '') + '</style>';
  const sub = AN_SUBS.find(x => x[0] === an().sub)[1], side = B.side || v('--side'), acc = B.accent || v('--gold');
  w.document.open();
  w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير تحليلات المنافسات — ${esc(sub)}</title>${styles}<style>
    :root{--side:${side};--gold:${acc}}body{background:#fff;padding:24px;margin:0}
    .rp-h{display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:3px solid ${acc};padding-bottom:12px;margin-bottom:16px}
    .rp-h img{max-height:58px;max-width:220px}.rp-h h1{margin:0;font-size:22px;color:${side}}.rp-h p{margin:4px 0 0;color:#666;font-size:12px}
    .tn-bk{pointer-events:none}.tn-lnk{all:unset}.tn-panel,.tn-k,tr{break-inside:avoid}.tn-sgrid{grid-template-columns:1fr 1fr!important}.tn-panel h4 small{display:none}
    .tn-anbody{animation:none}[data-tip]:hover::after{display:none}
    .rp-f{margin-top:18px;border-top:1px solid #ddd;padding-top:8px;color:#888;font-size:11px;display:flex;justify-content:space-between}
    @page{size:A4;margin:12mm}@media print{body{padding:0}.rp-tip{display:none}}
    .rp-tip{background:#fff7e6;border:1px solid #f1d9a6;padding:8px 12px;border-radius:8px;margin-bottom:12px;font-size:13px}
  </style></head><body><div class="tn"><div class="rp-tip">اختر «حفظ بتنسيق PDF» من نافذة الطباعة.</div><header class="rp-h"><div><h1>تقرير تحليلات المنافسات الحكومية · ${esc(sub)}</h1><p>${esc(anFilterTxt())} · المصدر: منصة اعتماد · ${esc(new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', {day: 'numeric', month: 'long', year: 'numeric'}))}</p></div>${B.logo ? `<img src="${esc(B.logo)}" alt="${esc(B.name || '')}">` : ''}</header>${pane.innerHTML}<footer class="rp-f"><span>${esc(B.name || '')}</span><span>منصة إدارة المشاريع</span></footer></div><script>addEventListener('load',()=>setTimeout(()=>print(),400))<\/script></body></html>`);
  w.document.close();
}

/* ---------- نتائج الترسية ---------- */
function awardsHTML() {
  if (!T.awards) { loadAwards().then(() => { if (T.tab === 'awards') paintTab(); }); return '<div class="tn-empty">جارٍ تحميل نتائج الترسية…</div>'; }
  const A = Object.entries(T.awards.awards || {}).map(([r, x]) => ({r, ...x}));
  if (!A.length) return `<div class="tn-empty">${svg('trophy', 'big')}<p>لم تُجمع نتائج ترسية بعد.</p><p class="tn-muted">يجمعها التحديث التلقائي للمنافسات التي انتهى موعد تقديمها، وتظهر هنا تدريجياً بعد إعلانها في اعتماد.</p></div>`;
  const s = T.aw, w = norm(s.q).split(/\s+/).filter(Boolean);
  const mine = new Set(myTracks().map(x => x.ref));
  const L = A.filter(x => (!s.ac || x.ac === s.ac) && (!s.rg || (x.rg || []).includes(s.rg)) && (!s.mine || mine.has(x.r)) && w.every(k => norm([x.t, x.a, x.r, ...(x.w || []).map(y => y[0]), ...(x.b || []).map(y => y[0])].join(' ')).includes(k)))
    .sort((a, b) => String(b.d || '').localeCompare(String(a.d || '')));
  const wins = new Map(); L.forEach(x => (x.w || []).forEach(([nm, v]) => { const o = wins.get(nm) || [0, 0]; o[0]++; o[1] += +v || 0; wins.set(nm, o); }));
  const top = [...wins.entries()].sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1]).slice(0, 10);
  const bidders = L.filter(x => x.b && x.b.length), avgB = bidders.length ? (bidders.reduce((t, x) => t + x.b.length, 0) / bidders.length).toFixed(1) : '—';
  const total = L.reduce((t, x) => t + (x.w || []).reduce((u, y) => u + (+y[1] || 0), 0), 0);
  const acts = countBy(A, x => x.ac).map(x => x[0]), regs = countBy(A, x => x.rg).map(x => x[0]);
  return `<div class="tn-bhead tn-awf"><div class="tn-search sm">${svg('search')}<input id="tn-aq" type="search" placeholder="ابحث باسم المنافسة أو الجهة أو المورد…" value="${esc(s.q)}"></div>
    <select id="tn-aac" class="tn-sel"><option value="">كل الأنشطة</option>${acts.map(a => `<option${s.ac === a ? ' selected' : ''}>${esc(a)}</option>`).join('')}</select>
    <select id="tn-arg" class="tn-sel"><option value="">كل المناطق</option>${regs.map(a => `<option${s.rg === a ? ' selected' : ''}>${esc(a)}</option>`).join('')}</select>
    ${mine.size ? `<label class="tn-chk"><input type="checkbox" id="tn-amine"${s.mine ? ' checked' : ''}> متابعاتنا فقط</label>` : ''}</div>
  <div class="tn-kgrid"><div class="tn-k"><b>${n(L.length)}</b><span>منافسة أُعلنت ترسيتها</span></div><div class="tn-k"><b>${avgB}</b><span>متوسط عدد المتقدمين</span></div>
    <div class="tn-k"><b>${n(Math.round(total))}</b><span>إجمالي قيم الترسية (ر.س)</span></div><div class="tn-k"><b>${n(wins.size)}</b><span>مورد فائز</span></div></div>
  <div class="tn-sgrid aw">
    <section class="tn-panel"><h4>${svg('trophy')} أكثر الموردين فوزاً${s.ac ? ' في ' + esc(s.ac) : ''}</h4>${top.length ? bars(top.map(([k, [c, v]]) => [k, c, money(v)]), L.length, 'gold') : '<p class="tn-muted">—</p>'}</section>
    <section class="tn-panel tn-awlist"><h4>آخر النتائج</h4>${L.slice(0, s.shown).map(x => `<details class="tn-aw${mine.has(x.r) ? ' mine' : ''}"><summary><b>${esc(x.t)}</b><small>${esc(x.a || '')} · ${fmtD(ksa(x.d))}${mine.has(x.r) ? ' · <span class="tn-badge type">من متابعاتنا</span>' : ''}</small>
      <span class="tn-awwin">${(x.w || []).map(y => `${esc(y[0])} <em>${money(y[1])}</em>`).join('، ') || '—'}</span></summary>
      ${x.b && x.b.length ? `<table class="tn-tbl"><thead><tr><th>المورد المتقدم</th><th>العرض المالي</th><th>الفحص الفني</th></tr></thead><tbody>${x.b.map(y => `<tr${(x.w || []).some(z => z[0] === y[0]) ? ' class="win"' : ''}><td>${esc(y[0])}</td><td>${money(y[1])}</td><td>${esc(y[2] || '—')}</td></tr>`).join('')}</tbody></table>` : ''}
      <a class="btn sm" href="${ETIMAD(x.i)}" target="_blank" rel="noopener">${svg('ext')}فتح في اعتماد</a></details>`).join('')}
      ${L.length > s.shown ? '<button class="btn" data-tn="aw-more">عرض المزيد</button>' : ''}</section>
  </div>`;
}

/* ---------- التنبيهات ---------- */
const FREQ = [['instant', 'فوري', 'مع كل تحديث للبيانات (3 مرات يومياً تقريباً)'], ['daily', 'يومي', 'ملخص واحد كل يوم في الوقت الذي تختاره'], ['weekly', 'أسبوعي', 'ملخص واحد كل أسبوع في اليوم والوقت المختارين']];
const WDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const hourLbl = h => { h = +h; const ap = h < 12 ? 'صباحاً' : 'مساءً', hh = h % 12 || 12; return `${hh}:00 ${ap}`; };
const seenKey = () => 'pmo-tn-seen-' + (me() || {}).id;
const appSeen = () => { try { return +localStorage.getItem(seenKey()) || 0; } catch (e) { return 0; } };
function prefsHTML() {
  const p = T.api.prefs || {}, f = p.filters || {}, email = me().email || '', freq = p.freq || 'daily', hour = p.hour == null ? 7 : +p.hour;
  const opts = key => { const m = new Map(); T.all.forEach(t => FACETS.find(x => x.key === key).get(t).filter(Boolean).forEach(v => m.set(v, (m.get(v) || 0) + 1))); return [...m.entries()].sort((a, b) => b[1] - a[1]); };
  const pick = (key, label, lim = 60, search) => { const sel = f[key] || [], all = opts(key), list = [...all.filter(([v]) => sel.includes(v)), ...all.filter(([v]) => !sel.includes(v))].slice(0, lim); return `<div class="tn-fld"><label>${label} <small class="tn-muted" data-cnt="${key}">${sel.length ? sel.length + ' مختارة' : 'الكل'}</small></label>${search ? `<input class="tn-pfind" data-for="${key}" type="search" placeholder="ابحث في ${label}…">` : ''}<div class="tn-pick" data-key="${key}">${list.map(([v, c]) => `<label><input type="checkbox" value="${esc(v)}"${sel.includes(v) ? ' checked' : ''}><span>${esc(v)} <small>${c}</small></span></label>`).join('')}</div></div>`; };
  const log = (p.log || []).slice().reverse().slice(0, 8);
  const newOnes = newMatches(p);
  return `<section class="tn-panel tn-prefs">
  <div class="tn-ph"><h4>${svg('bell')} تنبيهات المنافسات المطابقة</h4><label class="tn-switch"><input type="checkbox" id="tn-pon"${p.enabled ? ' checked' : ''}><span></span>تفعيل التنبيهات</label></div>
  ${p.enabled && p.inApp !== false && newOnes.length ? `<div class="tn-new"><div class="tn-new-h"><b>${svg('bell')} ${n(newOnes.length)} منافسة جديدة تطابق اهتماماتك منذ آخر زيارة</b><span class="tn-mact"><button class="btn sm" type="button" data-tn="wa-copy">${svg('copy') || ''}نسخ لواتساب</button><button class="btn sm" type="button" data-tn="seen">تعليم كمقروء</button></span></div><ul>${newOnes.slice(0, 6).map(t => `<li><a href="${ETIMAD(t.i)}" target="_blank" rel="noopener">${esc(t.t)}</a><small>${esc(t.a || '')} · آخر موعد ${fmtDT(t._d)}</small></li>`).join('')}</ul>${newOnes.length > 6 ? `<small class="tn-muted">و${n(newOnes.length - 6)} أخرى في تبويب المنافسات.</small>` : ''}</div>` : ''}
  <form id="tn-pf" class="tn-form tn-pf2">
    <fieldset class="tn-sec"><legend>${svg('send') || svg('bell')} طريقة الاستلام والتوقيت</legend>
      <div class="tn-ch">
        <div class="tn-chr"><b>البريد الإلكتروني</b><span class="tn-muted" dir="ltr">${esc(email)}</span><label class="tn-switch sm tn-eon"><input type="checkbox" id="tn-pmail"${p.emailOn !== false ? ' checked' : ''}><span></span><em id="tn-pmail-t">${p.emailOn !== false ? 'الإرسال إلى البريد مفعّل' : 'الإرسال إلى البريد متوقف'}</em></label></div>
        ${tgRowHTML(p)}
        <div class="tn-mailopts" id="tn-mailopts"${p.emailOn !== false || (p.tgChat && p.tgOn !== false) ? '' : ' hidden'}>
        <div class="tn-freq" role="radiogroup" aria-label="تكرار الإرسال">${FREQ.map(([k, l, d]) => `<label class="tn-fq"><input type="radio" name="tn-freq" value="${k}"${freq === k ? ' checked' : ''}><span><b>${l}</b><small>${d}</small></span></label>`).join('')}</div>
        <div class="tn-when" id="tn-when"${freq === 'instant' ? ' hidden' : ''}>
          <label class="tn-fld tn-wd" id="tn-wdw"${freq === 'weekly' ? '' : ' hidden'}><span>يوم الإرسال</span><select id="tn-pwd">${WDAYS.map((w, i) => `<option value="${i}"${(+p.wday || 0) === i ? ' selected' : ''}>${w}</option>`).join('')}</select></label>
          <label class="tn-fld"><span>وقت الإرسال (بتوقيت الرياض)</span><select id="tn-phr">${Array.from({length: 18}, (_, i) => i + 5).map(h => `<option value="${h}"${hour === h ? ' selected' : ''}>${hourLbl(h)}</option>`).join('')}</select></label>
        </div></div>
      </div>
      <label class="tn-chk tn-chb"><input type="checkbox" id="tn-papp"${p.inApp !== false ? ' checked' : ''}><span><b>إشعار داخل المنصة</b><small class="tn-muted">عدّاد على تبويب «المنافسات» وقائمة بالجديد المطابق منذ آخر زيارة</small></span></label>
      <div class="tn-chk tn-chb tn-wa"><span>${svg('chat') || ''}<b>واتساب سريع</b><small class="tn-muted">رسالة جاهزة بالمنافسات المطابقة المفتوحة الآن، تنسخها أو تفتحها في واتساب لترسلها لمن تريد</small></span><span class="tn-mact"><button class="btn sm" type="button" data-tn="wa-copy">نسخ الرسالة</button><button class="btn sm" type="button" data-tn="wa-open">فتح واتساب</button></span></div>
    </fieldset>
    <fieldset class="tn-sec"><legend>${svg('filter')} شروط المطابقة</legend>
      <div class="tn-pgrid">${pick('ac', 'الأنشطة')}${pick('rg', 'المناطق')}${pick('ty', 'نوع المنافسة')}</div>
      <div class="tn-pgrid two">${pick('a', 'الجهات الحكومية', 400, true)}
        <div class="tn-fld"><label>قيمة الكراسة (ر.س) <small class="tn-muted">رسوم وثائق المنافسة كما تنشرها اعتماد</small></label><div class="tn-range"><input id="tn-pvmin" inputmode="numeric" placeholder="من" value="${p.valMin ? esc(p.valMin) : ''}"><span>—</span><input id="tn-pvmax" inputmode="numeric" placeholder="إلى" value="${p.valMax ? esc(p.valMax) : ''}"></div>
          <label for="tn-pkw" style="margin-top:10px">كلمات مفتاحية <small class="tn-muted">(افصل بينها بفاصلة، وتُطابق الاسم أو الغرض)</small></label><input id="tn-pkw" value="${esc((p.kw || []).join('، '))}" placeholder="مثال: تدريب، استشارات، فعاليات">
          <label for="tn-pmin" style="margin-top:10px">أقل مدة متبقية على آخر موعد</label><select id="tn-pmin">${[[0, 'بدون حد'], [3, '3 أيام'], [7, '7 أيام'], [14, '14 يوماً']].map(([v, l]) => `<option value="${v}"${(+p.minDays || 0) === v ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
      </div>
    </fieldset>
    <fieldset class="tn-sec"><legend>${svg('clock')} التذكيرات والمتابعة</legend>
      <label class="tn-chk tn-chb"><input type="checkbox" id="tn-prem"${p.remind !== false ? ' checked' : ''}><span><b>تذكير قبل آخر موعد</b><small class="tn-muted">للمنافسات التي نتابعها، قبل 3 أيام وقبل يوم</small></span></label>
      <label class="tn-chk tn-chb"><input type="checkbox" id="tn-paw"${p.awards !== false ? ' checked' : ''}><span><b>نتائج الترسية</b><small class="tn-muted">عند إعلان ترسية منافسة نتابعها: من فاز وبكم، وعدد المتقدمين</small></span></label>
    </fieldset>
    <div class="tn-pmatch" id="tn-pmatch" aria-live="polite"></div>
    <div class="tn-mact tn-pfoot"><button class="btn pri" type="submit">حفظ التفضيلات</button>${T.api.isPMO ? `<button class="btn" type="button" data-tn="test" title="لمدير مكتب المشاريع: لاختبار عمل نظام البريد"${p.testAt && Date.now() - Date.parse(p.testAt) < 20 * 60e3 ? ' disabled' : ''}>${svg('mail') || ''}أرسل لي رسالة تجريبية</button>` : ''}
      <span class="tn-muted" id="tn-pnext">${p.enabled ? nextSendTxt(p) : 'التنبيهات متوقفة'}</span></div>
  </form>
  <details class="tn-log"${log.length ? '' : ' hidden'}><summary>${svg('clock')} سجل الرسائل المرسلة <small class="tn-muted">(${(p.log || []).length})</small></summary>
    <table class="tn-tbl"><thead><tr><th>التاريخ</th><th>النوع</th><th>جديدة</th><th>تذكيرات</th><th>ترسيات</th></tr></thead><tbody>${log.map(l => `<tr><td>${fmtDT(new Date(l.at))}</td><td>${esc({instant: 'فوري', daily: 'يومي', weekly: 'أسبوعي', test: 'تجريبية'}[l.kind] || l.kind || '')}${l.ch ? ` <small class="tn-muted">· ${esc(l.ch === 'tg' ? 'تليجرام' : l.ch === 'mail+tg' ? 'بريد وتليجرام' : 'بريد')}</small>` : ''}</td><td>${n(l.fresh)}</td><td>${n(l.soon)}</td><td>${n(l.aw)}</td></tr>`).join('')}</tbody></table></details>
  </section>`;
}
const TG_BOT = 'ContractAwardBot';
function tgPending(p) { return !!(p.tgCode && !p.tgChat && p.tgCodeAt && Date.now() - Date.parse(p.tgCodeAt) < DAY); }
function tgRowHTML(p) {
  const tgic = '<svg class="tn-tgi" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.4 4.3 18.3 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.5 13 2 11.6c-1-.3-1-1 .2-1.5L20 3.3c.8-.3 1.6.2 1.4 1Z"/></svg>';
  let body;
  if (p.tgChat) body = `<span class="tn-muted">مرتبط${p.tgName ? ': <b dir="auto">' + esc(p.tgName) + '</b>' : ''}</span><span class="tn-tgact"><label class="tn-switch sm tn-eon"><input type="checkbox" id="tn-ptg"${p.tgOn !== false ? ' checked' : ''}><span></span><em id="tn-ptg-t">${p.tgOn !== false ? 'الإرسال إلى تليجرام مفعّل' : 'الإرسال إلى تليجرام متوقف'}</em></label><button class="btn sm" type="button" data-tn="tg-unlink">إلغاء الربط</button></span>`;
  else if (tgPending(p)) body = `<span class="tn-muted tn-tgwait">بانتظار الضغط على «Start» في البوت، ويكتمل الربط خلال دقيقة تقريباً</span><span class="tn-tgact"><button class="btn sm" type="button" data-tn="tg-open">فتح البوت</button><button class="btn sm" type="button" data-tn="tg-unlink">إلغاء</button></span>`;
  else body = `<span class="tn-muted">تصلك التنبيهات نفسها في محادثة مع بوت <span dir="ltr">@${TG_BOT}</span></span><button class="btn sm pri" type="button" data-tn="tg-link">ربط حسابي</button>`;
  return `<div class="tn-chr tn-tgr" id="tn-tgrow"><b>${tgic}تليجرام</b>${body}</div>`;
}
function chanTxt(p) { const c = []; if (p.emailOn !== false) c.push('البريد'); if (p.tgChat && p.tgOn !== false) c.push('تليجرام'); return c.join(' و'); }
function nextSendTxt(p) {
  const ch = chanTxt(p);
  if (!ch) return 'الإرسال إلى البريد وتليجرام متوقف' + (p.inApp !== false ? '، وتصلك الإشعارات داخل المنصة' : '');
  const f = p.freq || 'daily', h = p.hour == null ? 7 : +p.hour, on = ` على ${ch}`;
  const last = p.lastSentAt ? ` · آخر رسالة ${fmtDT(new Date(p.lastSentAt))}` : '';
  if (f === 'instant') return 'تصلك رسالة' + on + ' عند نشر منافسات مطابقة جديدة' + last;
  if (f === 'weekly') return `تصلك${on} كل ${WDAYS[+p.wday || 0]} الساعة ${hourLbl(h)}` + last;
  return `تصلك${on} يومياً الساعة ${hourLbl(h)}` + last;
}
function prefsRead(box) {
  const filters = {}; box.querySelectorAll('.tn-pick').forEach(g => { filters[g.dataset.key] = [...g.querySelectorAll('input:checked')].map(i => i.value); });
  const kw = box.querySelector('#tn-pkw').value.split(/[,،\n]+/).map(s => s.trim()).filter(Boolean);
  const num = id => { const v = String(box.querySelector(id).value || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d.]/g, ''); return v ? +v : null; };
  return {enabled: box.querySelector('#tn-pon') ? box.querySelector('#tn-pon').checked : T.root.querySelector('#tn-pon').checked, filters, kw, minDays: +box.querySelector('#tn-pmin').value || 0, remind: box.querySelector('#tn-prem').checked,
    freq: (box.querySelector('input[name=tn-freq]:checked') || {}).value || 'daily', hour: +box.querySelector('#tn-phr').value, wday: +box.querySelector('#tn-pwd').value,
    emailOn: box.querySelector('#tn-pmail').checked, tgOn: box.querySelector('#tn-ptg') ? box.querySelector('#tn-ptg').checked : (T.api.prefs || {}).tgOn !== false, inApp: box.querySelector('#tn-papp').checked, awards: box.querySelector('#tn-paw').checked, valMin: num('#tn-pvmin'), valMax: num('#tn-pvmax')};
}
function prefsMatch(p) {
  const now = Date.now(), kw = (p.kw || []).map(norm), f = p.filters || {};
  return T.all.filter(t => (!t._d || t._d - now > (p.minDays || 0) * DAY) && Object.entries(f).every(([k, vs]) => !vs || !vs.length || (t._fv[k] || []).some(v => vs.includes(v))) && (!kw.length || kw.some(k => t._hay.includes(k)))
    && (p.valMin == null || (+t.c || 0) >= p.valMin) && (p.valMax == null || (+t.c || 0) <= p.valMax));
}
function newMatches(p) { if (!p || !T.all.length) return []; const s = appSeen() || (p.updatedAt ? Date.parse(p.updatedAt) : Date.now() - DAY); return prefsMatch(p).filter(t => t._p && +t._p > s).sort((a, b) => b._p - a._p); }
function waText(list) {
  const top = list.slice().sort((a, b) => a._d - b._d).slice(0, 10);
  return `*منافسات مطابقة من منصة اعتماد* (${n(list.length)})\n\n` + top.map((t, i) => `${i + 1}) ${t.t}\n${t.a || ''}${t.ac ? ' · ' + t.ac : ''}\nآخر موعد: ${fmtDT(t._d)}\n${ETIMAD(t.i)}`).join('\n\n') + (list.length > 10 ? `\n\nو${n(list.length - 10)} منافسة أخرى.` : '');
}
function paintPrefsMatch() {
  const box = T.root.querySelector('#tn-pf'); if (!box) return; const p = prefsRead(box), m = prefsMatch(p).sort((a, b) => a._d - b._d), el = box.querySelector('#tn-pmatch');
  const any = Object.values(p.filters).some(v => v.length) || p.kw.length || p.valMin != null || p.valMax != null;
  box.querySelectorAll('[data-cnt]').forEach(x => { const k = x.dataset.cnt, c = (p.filters[k] || []).length; x.textContent = c ? c + ' مختارة' : 'الكل'; });
  const wk = m.filter(t => t._p && Date.now() - t._p < 7 * DAY).length;
  el.innerHTML = `<div class="tn-pm-h"><span class="tn-pm-n"><b>${n(m.length)}</b><small>منافسة مفتوحة تطابق الآن</small></span><span class="tn-pm-n"><b>${n(wk)}</b><small>نُشرت آخر 7 أيام</small></span>${any ? '' : '<span class="tn-muted">بلا شروط ستصلك كل المنافسات الجديدة. اختر أنشطة أو مناطق أو جهات أو كلمات لتقليلها.</span>'}</div>
  ${m.length ? `<ul class="tn-pm-l">${m.slice(0, 5).map(t => `<li><a href="${ETIMAD(t.i)}" target="_blank" rel="noopener">${esc(t.t)}</a><small>${esc(t.a || '')} · آخر موعد ${fmtDT(t._d)}${t.c ? ' · الكراسة ' + n(t.c) + ' ر.س' : ''}</small></li>`).join('')}</ul>${m.length > 5 ? `<small class="tn-muted">معاينة لأقرب 5 مواعيد من ${n(m.length)}</small>` : ''}` : '<p class="tn-muted" style="margin:6px 0 0">لا توجد منافسات مفتوحة تطابق هذه الشروط الآن، وسيصلك الجديد عند نشره.</p>'}`;
  const tgLive = !!(T.api.prefs || {}).tgChat && p.tgOn;
  const mo = box.querySelector('#tn-mailopts'); if (mo) mo.hidden = !p.emailOn && !tgLive; const tt = box.querySelector('#tn-ptg-t'); if (tt) tt.textContent = p.tgOn ? 'الإرسال إلى تليجرام مفعّل' : 'الإرسال إلى تليجرام متوقف'; const mt = box.querySelector('#tn-pmail-t'); if (mt) mt.textContent = p.emailOn ? 'الإرسال إلى البريد مفعّل' : 'الإرسال إلى البريد متوقف';
  const fq = p.freq; const w = box.querySelector('#tn-when'); if (w) w.hidden = fq === 'instant'; const wd = box.querySelector('#tn-wdw'); if (wd) wd.hidden = fq !== 'weekly';
  const nx = box.querySelector('#tn-pnext'); if (nx) nx.textContent = p.enabled ? nextSendTxt({...(T.api.prefs || {}), ...p}) : 'التنبيهات متوقفة';
}
async function prefsAct(a, btn) {
  const box = T.root.querySelector('#tn-pf');
  const p = box ? prefsRead(box) : (T.api.prefs || {});
  if (a === 'wa-copy' || a === 'wa-open') {
    const list = btn.closest('.tn-new') ? newMatches(T.api.prefs || p) : prefsMatch(p);
    if (!list.length) { T.api.toast('لا توجد منافسات مطابقة الآن', 'err'); return; }
    const txt = waText(list);
    if (a === 'wa-open') { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener'); return; }
    try { await navigator.clipboard.writeText(txt); T.api.toast(`نُسخت رسالة واتساب بـ ${n(Math.min(10, list.length))} منافسة`); } catch (e) { T.api.toast('تعذّر النسخ، استخدم «فتح واتساب»', 'err'); }
  } else if (a === 'seen') {
    try { localStorage.setItem(seenKey(), String(Date.now())); } catch (e) {}
    T.api.onSeen && T.api.onSeen(); paintTab();
  } else if (a === 'tg-link' || a === 'tg-open') {
    const cur = T.api.prefs || {};
    const code = a === 'tg-open' && tgPending(cur) ? cur.tgCode : Array.from(crypto.getRandomValues(new Uint8Array(12)), b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
    window.open(`https://t.me/${TG_BOT}?start=${code}`, '_blank', 'noopener');
    if (a === 'tg-open' && tgPending(cur)) return;
    await T.api.savePrefs({...p, tgOn: true, tgCode: code, tgCodeAt: nowISO(), email: me().email || '', name: me().name || '', role: T.api.role, org: me().org || '', updatedAt: nowISO()}, 'tg');
    const row = T.root.querySelector('#tn-tgrow'); if (row) row.outerHTML = tgRowHTML({...(T.api.prefs || {}), tgCode: code, tgCodeAt: nowISO(), tgChat: null});
  } else if (a === 'tg-unlink') {
    await T.api.savePrefs({...p, tgOn: false, tgCode: null, tgCodeAt: null, tgChat: null, tgName: null, email: me().email || '', name: me().name || '', role: T.api.role, org: me().org || '', updatedAt: nowISO()}, 'tgoff');
    const row = T.root.querySelector('#tn-tgrow'); if (row) row.outerHTML = tgRowHTML({}); paintPrefsMatch();
  } else if (a === 'test') {
    if (!T.api.isPMO) return;
    if (!p.enabled) { T.api.toast('فعّل التنبيهات أولاً ثم احفظ', 'err'); return; }
    await T.api.savePrefs({...p, testAt: nowISO(), email: me().email || '', name: me().name || '', role: T.api.role, org: me().org || '', updatedAt: nowISO()}, 'test');
  }
}
/* عدد المنافسات الجديدة المطابقة، للعدّاد داخل المنصة */
async function countNew(api) {
  if (!T.api) T.api = api;
  const p = api.prefs; if (!p || !p.enabled || p.inApp === false) return 0;
  try { await fetchIndex(); } catch (e) { return 0; }
  return newMatches(p).length;
}

/* ---------- الهيكل والتبويبات ---------- */
const TABS = [['browse', 'المنافسات'], ['board', 'متابعاتنا'], ['stats', 'التحليلات'], ['awards', 'نتائج الترسية'], ['alerts', 'التنبيهات']];
function shellHTML() {
  return `<div class="tn">
  <header class="tn-hero"><div class="tn-hero-row"><div><h1>المنافسات الحكومية</h1><p id="tn-meta">منافسات منصة اعتماد المفتوحة، تُحدَّث تلقائياً مرتين يومياً</p></div></div>
    <div class="tn-kpis">
      <button class="tn-kpi" data-tn="kpi" data-id="all"><b id="tn-kAll">—</b><span>منافسة مفتوحة</span></button>
      <button class="tn-kpi" data-tn="kpi" data-id="new"><b id="tn-kNew">—</b><span>نُشرت خلال 24 ساعة</span></button>
      <button class="tn-kpi" data-tn="kpi" data-id="d3"><b id="tn-kSoon">—</b><span>تنتهي خلال 3 أيام</span></button>
      <button class="tn-kpi gold" data-tn="kpi" data-id="board"><b id="tn-kTr">—</b><span>متابَعة حالياً</span></button>
    </div></header>
  <nav class="tn-tabs" role="tablist">${TABS.map(([k, l]) => `<button role="tab" data-tn="tab" data-id="${k}" aria-selected="${T.tab === k}"${T.tab === k ? ' class="on"' : ''}>${l}${k === 'board' ? ' <span class="tn-cnt" id="tn-trn"></span>' : ''}</button>`).join('')}</nav>
  <div id="tn-pane"></div></div>`;
}
function browseHTML() {
  return `<section class="tn-tools" aria-label="البحث والتصفية">
    <div class="tn-row1"><div class="tn-search">${svg('search')}<input id="tn-q" type="search" placeholder="ابحث بالاسم أو الرقم المرجعي أو الجهة أو الغرض…" aria-label="بحث" autocomplete="off" value="${esc(T.state.q)}"></div>
      <select id="tn-sort" class="tn-sel" aria-label="الترتيب">${[['deadline', 'الأقرب انتهاءً'], ['newest', 'الأحدث نشراً'], ['latest', 'الأبعد انتهاءً'], ['price', 'الأعلى قيمة كراسة']].map(([v, l]) => `<option value="${v}"${T.state.sort === v ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="tn-dds" id="tn-dds"></div>
    <div class="tn-chips" role="group" aria-label="تصفية سريعة">
      ${[['new', 'نُشرت خلال 24 ساعة'], ['d3', 'تنتهي خلال 3 أيام'], ['d7', 'خلال 7 أيام'], ['noDirect', 'بدون الشراء المباشر'], ['tracked', '★ المتابَعة']].map(([k, l]) => `<button class="tn-chip" data-tn="quick" data-id="${k}" aria-pressed="${T.state.quick.has(k)}">${l}</button>`).join('')}
      <span class="tn-sep" id="tn-psep" hidden></span><span id="tn-pills" class="tn-chips" style="margin:0"></span><button class="tn-clear" data-tn="clear-all" id="tn-clear" hidden>مسح كل الفلاتر</button>
    </div></section>
  <div class="tn-bar"><div class="tn-count" id="tn-count" aria-live="polite"></div><div class="tn-bar-acts">
    <button class="btn" data-tn="share">${svg('link')}نسخ رابط البحث</button><button class="btn" data-tn="export">${svg('dl')}تصدير النتائج (Excel)</button></div></div>
  <div class="tn-list" id="tn-list">${T.failed ? '<div class="tn-empty">تعذّر تحميل المنافسات. تحقق من الاتصال ثم حدّث الصفحة.</div>' : '<div class="tn-skel"></div><div class="tn-skel"></div><div class="tn-skel"></div>'}</div>
  <div class="tn-sentinel" id="tn-sent"></div>`;
}
function paintTab() {
  const pane = T.root.querySelector('#tn-pane'); if (!pane) return;
  T.root.querySelectorAll('.tn-tabs [data-id]').forEach(b => { const on = b.dataset.id === T.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  if (T.tab === 'browse') {
    pane.innerHTML = browseHTML();
    const dds = pane.querySelector('#tn-dds'); T.menus.forEach(m => dds.appendChild(m.el));
    more.disconnect(); more.observe(pane.querySelector('#tn-sent'));
    if (T.all.length) apply();
  } else if (T.tab === 'board') pane.innerHTML = boardHTML();
  else if (T.tab === 'stats') pane.innerHTML = T.all.length ? statsHTML() : '<div class="tn-empty">جارٍ التحميل…</div>';
  else if (T.tab === 'awards') pane.innerHTML = awardsHTML();
  else if (T.tab === 'alerts') { pane.innerHTML = T.all.length ? prefsHTML() : '<div class="tn-empty">جارٍ التحميل…</div>'; if (T.all.length) paintPrefsMatch(); }
  kpis();
}
function paintAll() { if (!T.root) return; paintTab(); const m = T.root.querySelector('#tn-meta'); if (m && T.meta) m.textContent = `آخر تحديث: ${fmtDT(ksa(T.meta.updatedAt))} · المصدر: منصة اعتماد${T.meta.stats && T.meta.stats.blocked ? ' · ⚠️ التحديث الأخير توقف قبل اكتماله' : ''}`; }
function buildMenus() { if (T.menus.length) return; T.menus = FACETS.map(f => new MultiSelect(f, T.state.sel[f.key], apply, facetCounts)); }
function renderPills() {
  const r = T.root; if (!r || !r.querySelector('#tn-pills')) return;
  const p = []; for (const f of FACETS) for (const v of T.state.sel[f.key]) p.push(`<span class="tn-pill">${esc(v)}<button data-tn="pill" data-k="${f.key}" data-v="${esc(v)}" aria-label="إزالة ${esc(v)}">×</button></span>`);
  r.querySelector('#tn-pills').innerHTML = p.join('');
  r.querySelector('#tn-psep').hidden = !p.length; r.querySelector('#tn-clear').hidden = !(p.length || T.state.quick.size || T.state.q);
  r.querySelectorAll('[data-tn="quick"]').forEach(b => b.setAttribute('aria-pressed', T.state.quick.has(b.dataset.id)));
}
function kpis() {
  const r = T.root; if (!r) return; const now = Date.now(), open = T.all.filter(t => !t._d || t._d > now), set = (id, v) => { const e = r.querySelector('#' + id); if (e) e.textContent = v; };
  if (T.all.length) { set('tn-kAll', n(open.length)); set('tn-kNew', n(open.filter(t => t._p && now - t._p < DAY).length)); set('tn-kSoon', n(open.filter(t => t._d && t._d - now < 3 * DAY).length)); }
  const act = myTracks().filter(x => ACTIVE_ST.includes(x.status)).length; set('tn-kTr', n(act)); set('tn-trn', act ? n(act) : '');
}
function clearAll() { T.state.q = ''; T.state.quick.clear(); FACETS.forEach(f => T.state.sel[f.key].clear()); const q = T.root.querySelector('#tn-q'); if (q) q.value = ''; apply(); if (T.tab === 'stats') paintTab(); }
/* حالة البحث في رابط الصفحة: #tenders?q=...&rg=... */
function syncURL() {
  const p = new URLSearchParams(), s = T.state;
  if (s.q) p.set('q', s.q); if (s.sort !== 'deadline') p.set('sort', s.sort); if (s.quick.size) p.set('f', [...s.quick].join(','));
  for (const f of FACETS) if (s.sel[f.key].size) p.set(f.key, [...s.sel[f.key]].join('|'));
  const qs = p.toString(), h = '#tenders' + (qs ? '?' + qs : '');
  if (location.hash.startsWith('#tenders') && location.hash !== h) history.replaceState(null, '', h);
}
function applyURL() {
  const h = location.hash, i = h.indexOf('?'); if (!h.startsWith('#tenders') || i < 0) return;
  const p = new URLSearchParams(h.slice(i + 1)), s = T.state;
  s.q = p.get('q') || ''; s.sort = p.get('sort') || 'deadline'; s.quick = new Set((p.get('f') || '').split(',').filter(Boolean));
  for (const f of FACETS) { s.sel[f.key].clear(); (p.get(f.key) || '').split('|').filter(Boolean).forEach(v => s.sel[f.key].add(v)); }
  const q = T.root && T.root.querySelector('#tn-q'); if (q) q.value = s.q;
}

/* ---------- الأحداث ---------- */
function bind(root) {
  root.addEventListener('click', async e => {
    const b = e.target.closest('[data-tn]'); if (!b) { const bc = e.target.closest('.tn-bcard'); if (bc) followModal(bc.dataset.ref, bc.dataset.id); return; }
    const k = b.dataset.tn, ref = b.dataset.ref || b.closest('.tn-card')?.dataset.r;
    if (['wa-copy', 'wa-open', 'seen', 'test', 'tg-link', 'tg-open', 'tg-unlink'].includes(k)) { prefsAct(k, b); return; }
    if (k === 'tab') { T.tab = b.dataset.id; paintTab(); }
    else if (k === 'kpi') { if (b.dataset.id === 'board') { T.tab = 'board'; paintTab(); return; } T.state.quick.clear(); if (b.dataset.id !== 'all') T.state.quick.add(b.dataset.id); T.tab = 'browse'; paintTab(); root.querySelector('.tn-tools')?.scrollIntoView({behavior: 'smooth', block: 'start'}); }
    else if (k === 'quick') { const s = T.state.quick, id = b.dataset.id; s.has(id) ? s.delete(id) : s.add(id); if (id === 'd3' && s.has('d3')) s.delete('d7'); if (id === 'd7' && s.has('d7')) s.delete('d3'); apply(); }
    else if (k === 'pill') { T.state.sel[b.dataset.k].delete(b.dataset.v); apply(); }
    else if (k === 'clear-all') clearAll();
    else if (k === 'follow') followModal(ref);
    else if (k === 'track') followModal(ref, b.dataset.id);
    else if (k === 'cal') { const t = T.byRef.get(ref); if (t) calMenu(t); }
    else if (k === 'copy') { try { await navigator.clipboard.writeText(ref); T.api.toast('نُسخ الرقم المرجعي'); } catch (er) { T.api.toast(ref); } }
    else if (k === 'det') {
      const c = b.closest('.tn-card'), box = c.querySelector('.tn-det'), open = box.hidden, t = T.byRef.get(c.dataset.r);
      box.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'إخفاء التفاصيل' : 'كل التفاصيل';
      if (open && !box.dataset.done) { box.innerHTML = '<div class="tn-muted">جارٍ تحميل التفاصيل…</div>'; await loadDetails(); box.innerHTML = detailsHTML(t, (T.details || {})[t.r] || {}); box.dataset.done = 1; }
    }
    else if (k === 'share') { try { await navigator.clipboard.writeText(location.href); T.api.toast('نُسخ رابط البحث (يفتحه أعضاء المنصة فقط)'); } catch (er) { T.api.toast('انسخ الرابط من شريط العنوان'); } }
    else if (k === 'export') exportCSV(T.view, 'منافسات-اعتماد');
    else if (k === 'board-csv') exportTracks();
    else if (k === 'board-ics') { const ev = myTracks().filter(x => ACTIVE_ST.includes(x.status)).flatMap(x => eventsOf({...x, r: x.ref})).filter(e => e.end > new Date()); if (!ev.length) return T.api.toast('لا توجد مواعيد قادمة في المتابعات', 'err'); icsFile(ev, 'مواعيد-المنافسات-المتابعة'); T.api.toast(`نُزّل ملف بـ ${ev.length} موعداً`); }
    else if (k === 'aw-more') { T.aw.shown += 60; paintTab(); }
    else if (k === 'an-per') { T.an.per = +b.dataset.id; paintTab(); }
    else if (k === 'an-sub') { T.an.sub = b.dataset.id; paintTab(); }
    else if (k === 'an-f') { const key = b.dataset.k; T.an[key] = T.an[key] === b.dataset.v ? '' : b.dataset.v; paintTab(); }
    else if (k === 'an-cell') { anBrowse({rg: b.dataset.rg, ac: b.dataset.ac}); }
    else if (k === 'an-quick') { anBrowse({quick: b.dataset.id}); }
    else if (k === 'an-mine') { T.an.mine = !T.an.mine; paintTab(); }
    else if (k === 'an-clear') { Object.assign(T.an, {rg: '', ac: '', a: '', cmin: '', cmax: '', mine: false}); paintTab(); }
    else if (k === 'an-browse') anBrowse();
    else if (k === 'an-agency') { if (!T.awards) await loadAwards(); agencyModal(b.dataset.v); }
    else if (k === 'an-csv') { if (T.an.sub !== 'ov' && T.an.sub !== 'mkt' && !T.awards) await loadAwards(); anCSV(); }
    else if (k === 'an-pdf') anPDF();
  });
  let qt;
  root.addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'tn-q') { clearTimeout(qt); qt = setTimeout(() => { T.state.q = e.target.value.trim(); apply(); }, 180); }
    else if (id === 'tn-bq') { clearTimeout(qt); qt = setTimeout(() => { T.board.q = e.target.value; repaintKeepFocus('tn-bq'); }, 200); }
    else if (id === 'tn-aq') { clearTimeout(qt); qt = setTimeout(() => { T.aw.q = e.target.value; T.aw.shown = 60; repaintKeepFocus('tn-aq'); }, 250); }
    else if (e.target.classList.contains('tn-pfind')) { const q = norm(e.target.value.trim()), box = root.querySelector(`.tn-pick[data-key="${e.target.dataset.for}"]`); box && box.querySelectorAll('label').forEach(l => { l.hidden = !!q && !norm(l.textContent).includes(q) && !l.querySelector('input').checked; }); }
    else if (e.target.closest('#tn-pf')) paintPrefsMatch();
  });
  root.addEventListener('change', e => {
    const id = e.target.id;
    if (id === 'tn-sort') { T.state.sort = e.target.value; apply(); }
    else if (id === 'tn-borg') { T.board.org = e.target.value; paintTab(); }
    else if (id === 'tn-bwho') { T.board.who = e.target.value; paintTab(); }
    else if (id === 'tn-bskip') { T.board.skip = e.target.checked; paintTab(); }
    else if (id === 'tn-aac') { T.aw.ac = e.target.value; T.aw.shown = 60; paintTab(); }
    else if (id === 'tn-arg') { T.aw.rg = e.target.value; T.aw.shown = 60; paintTab(); }
    else if (id === 'tn-amine') { T.aw.mine = e.target.checked; paintTab(); }
    else if (e.target.dataset.an) { const key = e.target.dataset.an, v = e.target.value; T.an[key] = /^cm/.test(key) ? (v === '' ? '' : String(Math.max(0, +v))) : v; paintTab(); }
    else if (e.target.closest('#tn-pf') || e.target.id === 'tn-pon') paintPrefsMatch();
  });
  root.addEventListener('submit', async e => {
    if (e.target.id !== 'tn-pf') return; e.preventDefault();
    const p = prefsRead(e.target);
    await T.api.savePrefs({...p, email: me().email || '', name: me().name || '', role: T.api.role, org: me().org || '', updatedAt: nowISO()});
  });
  root.addEventListener('keydown', e => { const bc = e.target.closest('.tn-bcard'); if (bc && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); followModal(bc.dataset.ref, bc.dataset.id); } });
  // السحب والإفلات بين أعمدة المتابعة
  root.addEventListener('dragstart', e => { const c = e.target.closest('.tn-bcard'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.id); e.dataTransfer.effectAllowed = 'move'; c.classList.add('drag'); });
  root.addEventListener('dragend', e => { e.target.closest?.('.tn-bcard')?.classList.remove('drag'); root.querySelectorAll('.tn-col.over').forEach(c => c.classList.remove('over')); });
  root.addEventListener('dragover', e => { const col = e.target.closest('.tn-col'); if (!col) return; e.preventDefault(); root.querySelectorAll('.tn-col.over').forEach(c => c !== col && c.classList.remove('over')); col.classList.add('over'); });
  root.addEventListener('drop', async e => {
    const col = e.target.closest('.tn-col'); if (!col) return; e.preventDefault(); col.classList.remove('over');
    const id = e.dataTransfer.getData('text/plain'), tr = myTracks().find(x => x.id === id), st = col.dataset.st;
    if (!tr || tr.status === st) return;
    await T.api.saveTrack(id, {status: st, updatedAt: nowISO(), updatedBy: me().id}, false, `${ST[tr.status]?.[0]} ← ${ST[st][0]}`);
  });
}
function repaintKeepFocus(id) { const el = T.root.querySelector('#' + id), pos = el ? el.selectionStart : null; paintTab(); const n2 = T.root.querySelector('#' + id); if (n2) { n2.focus(); try { n2.setSelectionRange(pos, pos); } catch (e) {} } }
function exportCSV(rows, name) {
  const cols = [['الرقم المرجعي', 'r'], ['رقم المنافسة', 'n'], ['اسم المنافسة', 't'], ['الجهة', 'a'], ['الفرع', 'b'], ['النوع', 'ty'], ['النشاط', 'ac'], ['المنطقة', t => (t.rg || []).join(' | ')], ['المدينة', t => (t.ct || []).join(' | ')],
    ['مجال التصنيف', 'cl'], ['تاريخ النشر', 'p'], ['آخر موعد للاستفسارات', 'q'], ['آخر موعد للعروض', 'd'], ['آخر موعد (هجري)', 'dh'], ['قيمة الكراسة', 'c'], ['مدة العقد', 'du'], ['طريقة تقديم العروض', 'sm'], ['الضمان الابتدائي', 'g'], ['الغرض', 'pu'],
    ['المتابعة', t => tracksOf(t.r).map(x => (T.api.isAssoc ? '' : trackName(x) + ': ') + (ST[x.status]?.[0] || '')).join(' | ')], ['الرابط', t => ETIMAD(t.i)]];
  csv(cols, rows, name); T.api.toast(`صُدّرت ${n(rows.length)} منافسة`);
}
function exportTracks() {
  const users = T.api.users || [], uname = id => (users.find(u => u.id === id) || {}).name || '';
  const cols = [['الرقم المرجعي', 'ref'], ['اسم المنافسة', 't'], ['الجهة الحكومية', 'a'], ['الجهة المتابِعة', x => trackName(x)], ['الحالة', x => ST[x.status]?.[0] || ''], ['المسؤول', x => uname(x.assigneeId)],
    ['آخر موعد للعروض', 'd'], ['القيمة التقديرية', 'bid'], ['آخر ملاحظة', x => ((x.notes || []).slice(-1)[0] || {}).t || ''], ['أنشأها', 'createdByName'], ['الرابط', x => ETIMAD(x.i)]];
  csv(cols, myTracks(), 'متابعات-المنافسات'); T.api.toast('صُدّرت المتابعات');
}
function csv(cols, rows, name) {
  const cell = v => { v = String(v ?? '').replace('T', ' '); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  download('\ufeff' + [cols.map(c => c[0]).join(','), ...rows.map(t => cols.map(([, k]) => cell(typeof k === 'function' ? k(t) : t[k])).join(','))].join('\r\n'), `${name}-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8');
}

/* ---------- الواجهة العامة ---------- */
window.TN = {
  mount(host, api) {
    const prevTracks = T.api && T.api.tracks, prevPrefs = T.api && T.api.prefs;
    T.api = api;
    if (!T.root) { const w = document.createElement('div'); w.innerHTML = shellHTML(); T.root = w.firstElementChild; bind(T.root); paintTab(); }
    if (T.root.parentNode !== host) host.replaceChildren(T.root);
    if (!T.built && !T.loading && !T.failed) loadIndex();
    // تحديث ما يعتمد على المتابعات فقط عند تغيّرها، دون إعادة بناء القائمة
    if (prevTracks !== api.tracks) {
      if (T.tab === 'board' || T.tab === 'stats') paintTab();
      else if (T.tab === 'browse') T.root.querySelectorAll('.tn-card').forEach(c => { const t = T.byRef.get(c.dataset.r); if (!t) return; const old = c.querySelector('.tn-tracks'), html = trackChips(t), f = c.querySelector('.tn-follow'), pt = primaryTrack(t.r);
        if (old) old.outerHTML = html || ''; else if (html) c.querySelector('.tn-badges').insertAdjacentHTML('afterend', html);
        if (f) { f.classList.toggle('on', !!pt); f.dataset.tn = pt ? 'track' : 'follow'; if (pt) f.dataset.id = pt.id; else delete f.dataset.id; f.innerHTML = svg('star') + (pt ? 'متابَعة · ' + esc(ST[pt.status]?.[0] || '') : 'متابعة'); } });
      kpis();
    }
    if (prevPrefs !== api.prefs && T.tab === 'alerts') {
      if (!T.root.contains(document.activeElement)) paintTab();
      else if ((prevPrefs || {}).tgChat !== (api.prefs || {}).tgChat) { const row = T.root.querySelector('#tn-tgrow'); if (row) { row.outerHTML = tgRowHTML(api.prefs || {}); paintPrefsMatch(); } if ((api.prefs || {}).tgChat) api.toast('تم ربط تليجرام بنجاح'); }
    }
  },
  setTab(k) { T.tab = k; if (T.root) paintTab(); },
  countNew,
  ready: true
};
})();
