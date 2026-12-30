/**
 * تنبيهات المنافسات بالبريد وتليجرام — منصة إدارة المشاريع (الإصدار 3)
 * ------------------------------------------------
 * يعمل كل 15 دقيقة، ويرسل لكل مستخدم فعّل التنبيهات (المنصة ← المنافسات ← التنبيهات) حسب اختياره:
 *   • فوري: عند كل تحديث لبيانات اعتماد فيه منافسات جديدة مطابقة.
 *   • يومي: مرة كل يوم في الساعة التي اختارها (بتوقيت الرياض).
 *   • أسبوعي: مرة كل أسبوع في اليوم والساعة المختارين.
 * وتشمل الرسالة: المنافسات الجديدة المطابقة (الأنشطة، المناطق، النوع، الجهات، قيمة الكراسة، الكلمات)،
 * وتذكيراً بالمنافسات المتابَعة التي تنتهي خلال 3 أيام (مرة في اليوم)، ونتائج ترسية المنافسات المتابَعة.
 * ويرسل «رسالة تجريبية» عند طلبها من المنصة خلال 15 دقيقة.
 *
 * تليجرام (بوت @ContractAwardBot):
 *   • ضع توكن البوت مرة واحدة: إعدادات المشروع (⚙) ← خصائص السكربت ← أضف خاصية باسم TG_TOKEN وقيمتها التوكن من BotFather.
 *   • ثم شغّل setup. تُنشأ جدولة tgPoll كل دقيقة لاستقبال طلبات الربط (/start) والإلغاء (/stop).
 *   • يربط المستخدم حسابه من المنصة بزر «ربط حسابي»، فيفتح البوت برمز خاص به، ويضغط Start.
 *   • تصله التنبيهات نفسها (بنفس التكرار والوقت والشروط) إذا كان مفتاح تليجرام مفعّلاً، حتى لو أوقف البريد.
 *
 * التركيب أو التحديث (من حساب Google المالك لمشروع Firebase «pmo-db15c»):
 *   1) افتح مشروع Apps Script الخاص بالتنبيهات، والصق هذا الملف مكان الكود القديم كاملاً، واحفظ.
 *   2) اختر الدالة setup واضغط «تشغيل» (Run). تُحذف الجدولة القديمة وتُنشأ جدولة كل 15 دقيقة.
 *   3) للتجربة: شغّل الدالة testMe فتصلك رسالة تجريبية على بريدك بتفضيلاتك.
 *
 * الأمان: يقرأ السكربت قاعدة البيانات بصلاحية مالك المشروع (OAuth)، ولا يملك رابطاً عاماً،
 * ولا يرسل إلا للبريد المحفوظ في تفضيلات كل مستخدم، والذي تفرض قواعد الأمان أن يطابق بريد حسابه.
 */
const PROJECT_ID = 'pmo-db15c';
const APP_NAME = 'منصة إدارة المشاريع';
const APP_URL = 'https://contracta.sa/SYS/#tenders';
const DATA_BASE = 'https://raw.githubusercontent.com/Aboagab2010/contracta-landing2/tenders-data/';
const DATA_URL = DATA_BASE + 'index.json';
const FS = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents/';
const ACTIVE = ['watch', 'study', 'prep', 'submitted'];
const ST = {watch: 'نتابعها', study: 'ندرسها', prep: 'نجهّز العرض', submitted: 'قدّمنا'};
const DAY = 864e5;
const MAX_NEW = 40;
const TZ = 'Asia/Riyadh';
const TG_BOT = 'ContractAwardBot';
const TG_MAX = 15;

function setup() {
  ScriptApp.getProjectTriggers().filter(t => ['dailyDigest', 'tick'].indexOf(t.getHandlerFunction()) >= 0).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'tgPoll').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(15).create();
  const prefs = listDocs('tprefs');
  Logger.log('تمت الجدولة: كل 15 دقيقة. المفعّلون بالبريد الآن: ' + prefs.filter(p => p.enabled && p.emailOn !== false).length + '، وبتليجرام: ' + prefs.filter(p => p.enabled && p.tgChat && p.tgOn !== false).length);
  if (!tgToken()) { Logger.log('تليجرام غير مفعّل: أضف خاصية السكربت TG_TOKEN ثم شغّل setup مرة أخرى.'); return; }
  const me = tg('getMe', {});
  if (!me.ok) throw new Error('توكن تليجرام غير صحيح: ' + (me.description || ''));
  tg('deleteWebhook', {drop_pending_updates: false});
  tg('setMyCommands', {commands: [{command: 'start', description: 'ربط حسابك (افتح الرابط من المنصة)'}, {command: 'stop', description: 'إيقاف التنبيهات وإلغاء الربط'}]});
  ScriptApp.newTrigger('tgPoll').timeBased().everyMinutes(1).create();
  Logger.log('تليجرام يعمل: @' + me.result.username + '، واستقبال طلبات الربط كل دقيقة.');
}

/** رسالة تجريبية لصاحب السكربت فقط، بتفضيلاته المحفوظة */
function testMe() {
  const email = Session.getActiveUser().getEmail().toLowerCase();
  const p = listDocs('tprefs').find(x => String(x.email || '').toLowerCase() === email);
  if (!p) throw new Error('لا توجد تفضيلات محفوظة للبريد ' + email + '. احفظها أولاً من المنصة ← المنافسات ← التنبيهات.');
  const data = loadData(true), r = buildDigest(p, data, listDocs('tendertrack'), Date.now() - 3 * DAY, {test: true, remind: true});
  if (!r) { Logger.log('لا توجد منافسات مطابقة الآن.'); return; }
  send(Object.assign({}, p, {email: email}), '[تجربة] ' + r.subject, r.html);
  Logger.log('أُرسلت الرسالة التجريبية إلى ' + email);
}

/** للتوافق مع الجدولة القديمة */
function dailyDigest() { tick(); }

function tick() {
  const prefs = listDocs('tprefs').filter(p => p.enabled && p.email);
  if (!prefs.length) return;
  const now = Date.now(), hr = +Utilities.formatDate(new Date(now), TZ, 'H'), wd = +Utilities.formatDate(new Date(now), TZ, 'u') % 7, today = Utilities.formatDate(new Date(now), TZ, 'yyyy-MM-dd');
  let data = null, tracks = null, sent = 0;
  const need = () => { if (!data) { data = loadData(prefs.some(p => p.awards !== false)); tracks = listDocs('tendertrack'); } };
  prefs.forEach(p => {
    try {
      const ld = String(p.lastDigest || '').split('|'), lastStamp = ld[0] || '', lastDay = ld[1] || '', remDay = ld[2] || '';
      const testReq = !!p.testAt && now - Date.parse(p.testAt) < DAY;
      const mailOn = p.emailOn !== false, tgOn = !!(p.tgChat && p.tgOn !== false && tgToken());
      if (!mailOn && !tgOn && !testReq) return; // أوقف المستخدم البريد وتليجرام
      const freq = p.freq || 'daily', hour = p.hour == null ? 7 : +p.hour;
      let due = false;
      if (freq === 'instant') { need(); due = data.stamp && data.stamp !== lastStamp; }
      else if (freq === 'weekly') due = wd === (+p.wday || 0) && hr === hour && lastDay !== today;
      else due = hr === hour && lastDay !== today;
      if (!due && !testReq) return;
      need();
      const since = testReq && !due ? now - 3 * DAY : (p.lastSentAt ? Date.parse(p.lastSentAt) : now - (freq === 'weekly' ? 7.1 : 1.1) * DAY);
      const r = buildDigest(p, data, tracks, since, {test: testReq && !due, remind: remDay !== today || (testReq && !due)});
      const patch = {};
      if (due) { patch.lastSentAt = new Date(now).toISOString(); patch.lastDigest = [data.stamp || '', today, r && r.soonN ? today : remDay].join('|'); }
      if (testReq) patch.testAt = null;
      const isTest = testReq && !due, toMail = mailOn || (isTest && !tgOn);
      const deliver = (subject, htmlBody, text) => {
        const ch = [];
        if (toMail) { send(p, subject, htmlBody); ch.push('mail'); }
        if (tgOn) { const ok = tgSendText(p.tgChat, text); if (ok === 'blocked') { patch.tgChat = null; patch.tgOn = false; patch.tgName = null; } else if (ok) ch.push('tg'); }
        return ch.join('+');
      };
      // ملخص السوق: في الرسالة الأسبوعية، وفي رسالة الأحد للملخص اليومي
      const mkt = due && (freq === 'weekly' || (freq === 'daily' && wd === 0)) ? mktOf(p, data) : null;
      if (r) {
        const ch = deliver((isTest ? '[تجربة] ' : '') + r.subject, mkt ? html(p, r.fresh, r.soon, r.aw, '', mkt) : r.html, tgText(p, r.fresh, r.soon, r.aw, '', isTest, mkt)); sent++;
        const log = (Array.isArray(p.log) ? p.log : []).concat([{at: new Date(now).toISOString(), kind: isTest ? 'test' : freq, ch: ch, fresh: r.freshN, soon: r.soonN, aw: r.awN}]).slice(-30);
        patch.log = log;
        if (r.awRefs.length && !(testReq && !due)) patch.awSeen = String([p.awSeen || '', r.awRefs.join(',')].filter(Boolean).join(',')).split(',').slice(-400).join(',');
      } else if (mkt) {
        const ch = deliver('ملخص سوق المنافسات هذا الأسبوع', html(p, [], [], [], 'لا توجد منافسات جديدة تطابق اهتماماتك منذ آخر رسالة. هذا ملخص حركة السوق خلال الأسبوع.', mkt), tgText(p, [], [], [], 'لا توجد منافسات جديدة تطابق اهتماماتك منذ آخر رسالة.', false, mkt)); sent++;
        patch.log = (Array.isArray(p.log) ? p.log : []).concat([{at: new Date(now).toISOString(), kind: freq, ch: ch, fresh: 0, soon: 0, aw: 0}]).slice(-30);
      } else if (testReq) {
        const note = 'لا توجد الآن منافسات جديدة مطابقة لتفضيلاتك خلال آخر 3 أيام، لكن الإعداد يعمل وستصلك الرسائل عند نشر الجديد.';
        const ch = deliver('[تجربة] تنبيهات المنافسات تعمل', html(p, [], [], [], note), tgText(p, [], [], [], note, true)); sent++;
        patch.log = (Array.isArray(p.log) ? p.log : []).concat([{at: new Date(now).toISOString(), kind: 'test', ch: ch, fresh: 0, soon: 0, aw: 0}]).slice(-30);
      }
      if (Object.keys(patch).length) patchDoc('tprefs/' + p.id, patch);
    } catch (e) { console.error('tprefs/' + p.id, e); }
  });
  if (sent) console.log('أُرسلت ' + sent + ' رسالة. المتبقي من حصة البريد اليوم: ' + MailApp.getRemainingDailyQuota());
}

/* ---------- المطابقة وبناء الرسالة ---------- */
function norm(s) { return String(s || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىی]/g, 'ي'); }
function ksa(s) { return s ? Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : s + '+03:00') : NaN; }
const FACET = {ac: t => [t.ac], rg: t => t.rg || [], ty: t => [t.ty], a: t => [t.a], cl: t => t.cl ? t.cl.split(/,\s*/) : []};

/** ملخص السوق الأسبوعي: ما نُشر خلال 7 أيام، وما يطابق اهتمامات المستخدم منه */
function mktOf(p, data) {
  const now = Date.now(), f = p.filters || {}, kw = (p.kw || []).map(norm);
  const vmin = p.valMin == null || p.valMin === '' ? null : +p.valMin, vmax = p.valMax == null || p.valMax === '' ? null : +p.valMax;
  const wk = data.tenders.filter(t => now - ksa(t.p) <= 7 * DAY);
  if (!wk.length) return null;
  const mine = wk.filter(t => Object.keys(f).every(k => !(f[k] || []).length || (FACET[k] ? FACET[k](t) : []).some(v => f[k].indexOf(v) >= 0))
    && (!kw.length || kw.some(k => norm([t.t, t.pu, t.ac, t.a].join(' ')).indexOf(k) >= 0)) && (vmin == null || (+t.c || 0) >= vmin) && (vmax == null || (+t.c || 0) <= vmax));
  const base = mine.length ? mine : wk;
  const top = fn => { const m = {}; base.forEach(t => [].concat(fn(t) || []).forEach(v => { if (v) m[v] = (m[v] || 0) + 1; })); return Object.keys(m).map(k => [k, m[k]]).sort((a, b) => b[1] - a[1]).slice(0, 3); };
  const dur = base.map(t => (ksa(t.d) - ksa(t.p)) / DAY).filter(v => v > 0).sort((a, b) => a - b);
  const filtered = Object.keys(f).some(k => (f[k] || []).length) || kw.length || vmin != null || vmax != null;
  return {all: wk.length, mine: mine.length, filtered: filtered, ac: top(t => t.ac), rg: top(t => t.rg), a: top(t => t.a), dur: dur.length ? Math.round(dur[dur.length >> 1]) : 0};
}
function mktHtml(m, C) {
  if (!m) return '';
  const li = (t, l) => l.length ? `<div style="margin-top:6px"><span style="color:#5d6679">${t}:</span> ${l.map(x => esc(x[0]) + ' <b>(' + x[1] + ')</b>').join('، ')}</div>` : '';
  return `<h3 style="font-size:16px;color:${C};margin:22px 0 8px">📊 ملخص السوق هذا الأسبوع</h3><div style="background:#f4f5f8;border-radius:10px;padding:12px 14px;font-size:14px">
    نُشرت <b>${m.all}</b> منافسة خلال آخر 7 أيام${m.filtered ? `، منها <b>${m.mine}</b> تطابق اهتماماتك` : ''}.${li(m.filtered && m.mine ? 'أكثر الأنشطة في اهتماماتك' : 'أكثر الأنشطة طرحاً', m.ac)}${li('أكثر المناطق', m.rg)}${li('أكثر الجهات طرحاً', m.a)}${m.dur ? `<div style="margin-top:6px"><span style="color:#5d6679">وسيط مدة الطرح:</span> <b>${m.dur}</b> يوماً</div>` : ''}</div>`;
}
function buildDigest(p, data, tracks, since, o) {
  o = o || {};
  const now = Date.now(), f = p.filters || {}, kw = (p.kw || []).map(norm), minMs = (+p.minDays || 0) * DAY;
  const vmin = p.valMin == null || p.valMin === '' ? null : +p.valMin, vmax = p.valMax == null || p.valMax === '' ? null : +p.valMax;
  const fresh = data.tenders.filter(t => ksa(t.p) > since && ksa(t.d) - now > minMs
    && Object.keys(f).every(k => !(f[k] || []).length || (FACET[k] ? FACET[k](t) : []).some(v => f[k].indexOf(v) >= 0))
    && (!kw.length || kw.some(k => norm([t.t, t.pu, t.ac, t.a].join(' ')).indexOf(k) >= 0))
    && (vmin == null || (+t.c || 0) >= vmin) && (vmax == null || (+t.c || 0) <= vmax))
    .sort((a, b) => ksa(a.d) - ksa(b.d));
  const mine = tracks.filter(x => visibleTo(p, x));
  let soon = [];
  if (p.remind !== false && o.remind) soon = mine.filter(x => ACTIVE.indexOf(x.status) >= 0 && x.d).filter(x => { const l = ksa(x.d) - now; return l > 0 && l <= 3 * DAY; }).sort((a, b) => ksa(a.d) - ksa(b.d));
  let aw = [];
  if (p.awards !== false && data.awards) {
    const seen = String(p.awSeen || '').split(','), refs = {};
    mine.forEach(x => { refs[x.ref] = x; });
    aw = Object.keys(data.awards).filter(r => refs[r] && (o.test || seen.indexOf(r) < 0)).map(r => Object.assign({}, data.awards[r], {r: r, track: refs[r]}));
  }
  if (!fresh.length && !soon.length && !aw.length) return null;
  const parts = [];
  if (aw.length) parts.push(aw.length + ' نتيجة ترسية لمنافسات تتابعونها');
  if (soon.length) parts.push(soon.length + ' منافسة متابَعة تنتهي قريباً');
  if (fresh.length) parts.push(fresh.length + ' منافسة جديدة تطابق اهتماماتك');
  return {subject: 'المنافسات: ' + parts.join(' و'), html: html(p, fresh, soon, aw), fresh: fresh, soon: soon, aw: aw, freshN: fresh.length, soonN: soon.length, awN: aw.length, awRefs: aw.map(x => x.r)};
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
/* هوية الرسالة: ألوان وشعار الثيم الذي يراه المستخدم في المنصة (تحفظه المنصة في تفضيلاته) */
function brandOf(p) {
  const b = p.brand || {}, hex = v => /^#[0-9a-f]{6}$/i.test(String(v || '')) ? String(v) : '';
  const side = hex(b.side) || '#17345e', accent = hex(b.accent) || '#b19452';
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const ink = lum(side) > .45 ? '#14223a' : '#ffffff';
  let logo = null;
  const m = String(b.logo || '').match(/^data:image\/(png|jpeg);base64,(.+)$/);
  if (m) { try { logo = Utilities.newBlob(Utilities.base64Decode(m[2]), 'image/' + m[1], 'logo.' + (m[1] === 'png' ? 'png' : 'jpg')); } catch (e) { logo = null; } }
  return {side: side, accent: accent, ink: ink, name: String(b.name || ''), logo: logo};
}
function send(p, subject, htmlBody) {
  const b = brandOf(p), o = {to: p.email, subject: subject, htmlBody: htmlBody, name: b.name ? b.name + ' · ' + APP_NAME : APP_NAME};
  if (b.logo) o.inlineImages = {brandlogo: b.logo};
  MailApp.sendEmail(o);
}
function html(p, fresh, soon, aw, note, mkt) {
  const B = brandOf(p), C = B.side;
  aw = aw || [];
  const row = (t, extra) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e3e6ee">
    <a href="${etimad(t.i)}" style="color:${C};font-weight:600;text-decoration:none">${esc(t.t)}</a>
    <div style="color:#5d6679;font-size:13px;margin-top:2px">${esc(t.a || '')}${t.ac ? ' · ' + esc(t.ac) : ''}${(t.rg || []).length ? ' · ' + esc(t.rg.join('، ')) : ''}</div>
    ${extra || ''}</td>
    <td style="padding:10px 12px;border-bottom:1px solid #e3e6ee;white-space:nowrap;font-size:13px;color:#14223a">${fmt(t.d)}<div style="color:#b45309;font-weight:600">متبقٍ ${left(t.d)}</div></td></tr>`;
  const table = (title, rows) => `<h3 style="font-size:16px;color:${C};margin:22px 0 8px">${title}</h3>
    <table role="presentation" style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e3e6ee;border-radius:10px">${rows}</table>`;
  let body = note ? `<p style="margin:16px 0 0;padding:12px 14px;background:#f4f5f8;border-radius:10px">${esc(note)}</p>` : '';
  const money = v => v ? Math.round(v).toLocaleString('en-US') + ' ر.س' : '—';
  body += mktHtml(mkt, C);
  if (aw.length) body += table('🏆 نتائج ترسية منافسات تتابعونها', aw.map(x => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e3e6ee" colspan="2">
    <a href="${etimad(x.i)}" style="color:${C};font-weight:600;text-decoration:none">${esc(x.t || '')}</a>
    <div style="color:#5d6679;font-size:13px;margin-top:2px">${esc(x.a || '')} · ${esc(x.track.org || 'الفريق')}</div>
    <div style="margin-top:6px;font-size:13px">الفائز: <b>${(x.w || []).map(w => esc(w[0]) + ' (' + money(w[1]) + ')').join('، ') || '—'}</b>${(x.b || []).length ? ` · عدد المتقدمين: ${x.b.length}` : ''}</div></td></tr>`).join(''));
  if (soon.length) body += table('⏰ منافسات تتابعونها تنتهي خلال 3 أيام', soon.map(x => row(x, `<div style="font-size:12px;margin-top:4px;color:${B.accent}">${esc(x.org || 'الفريق')} · ${esc(ST[x.status] || '')}</div>`)).join(''));
  if (fresh.length) body += table('منافسات جديدة تطابق اهتماماتك', fresh.slice(0, MAX_NEW).map(t => row(t, t.c ? `<div style="font-size:12px;margin-top:4px;color:#5d6679">قيمة الكراسة: ${Math.round(t.c).toLocaleString('en-US')} ر.س</div>` : '')).join(''))
    + (fresh.length > MAX_NEW ? `<p style="color:#5d6679;font-size:13px">و${fresh.length - MAX_NEW} منافسة أخرى في المنصة.</p>` : '');
  return `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;background:#f4f5f8;padding:24px;color:#14223a">
  <div style="max-width:680px;margin:0 auto">
    <div style="background:${C};color:${B.ink};border-radius:12px 12px 0 0;padding:18px 22px;border-bottom:4px solid ${B.accent}">
      <table role="presentation" style="width:100%;border-collapse:collapse"><tr>
        <td style="vertical-align:middle"><div style="font-size:13px;opacity:.85">${esc(B.name || APP_NAME)}</div><div style="font-size:20px;font-weight:700;margin-top:4px">تنبيهات المنافسات</div></td>
        ${B.logo ? `<td style="vertical-align:middle;text-align:left;width:190px"><img src="cid:brandlogo" alt="${esc(B.name)}" style="max-height:56px;max-width:180px;display:inline-block;border:0"></td>` : ''}
      </tr></table></div>
    <div style="background:#fff;padding:6px 22px 22px;border-radius:0 0 12px 12px">
      <p style="margin:16px 0 0">مرحباً ${esc(p.name || '')}،</p>${body}
      <p style="margin:22px 0 0"><a href="${APP_URL}" style="background:${C};color:${B.ink};padding:10px 18px;border-radius:8px;text-decoration:none;display:inline-block">فتح المنافسات في المنصة</a></p>
      <p style="color:#5d6679;font-size:12px;margin-top:18px">وصلتك هذه الرسالة لأنك فعّلت التنبيهات. لتعديل اهتماماتك أو إيقافها: المنصة ← المنافسات ← التنبيهات.</p>
    </div></div></div>`;
}

/* ---------- تليجرام ---------- */
function tgToken() { return PropertiesService.getScriptProperties().getProperty('TG_TOKEN') || ''; }
function tg(method, payload) {
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + tgToken() + '/' + method, {method: 'post', contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true});
  try { return JSON.parse(r.getContentText()); } catch (e) { return {ok: false, error_code: r.getResponseCode(), description: 'bad response'}; }
}
function tgEsc(s) { return String(s == null ? '' : s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c]); }
/** يرسل نصاً (يُقسَّم إن طال). يعيد true عند النجاح، و'blocked' إن حظر المستخدم البوت */
function tgSendText(chat, text) {
  const chunks = [], lines = String(text).split('\n'); let cur = '';
  lines.forEach(l => { if ((cur + '\n' + l).length > 3800) { chunks.push(cur); cur = l; } else cur = cur ? cur + '\n' + l : l; });
  if (cur) chunks.push(cur);
  for (let i = 0; i < chunks.length; i++) {
    const last = i === chunks.length - 1, o = {chat_id: chat, text: chunks[i], parse_mode: 'HTML', link_preview_options: {is_disabled: true}};
    if (last) o.reply_markup = {inline_keyboard: [[{text: 'فتح المنافسات في المنصة', url: APP_URL}]]};
    const r = tg('sendMessage', o);
    if (!r.ok) { console.error('telegram', chat, r.error_code, r.description); return r.error_code === 403 || r.error_code === 400 && /chat not found/i.test(r.description || '') ? 'blocked' : false; }
  }
  return true;
}
function tgText(p, fresh, soon, aw, note, test, mkt) {
  const B = brandOf(p), money = v => v ? Math.round(v).toLocaleString('en-US') + ' ر.س' : '—', a = t => `<a href="${etimad(t.i)}">${tgEsc(t.t || '')}</a>`;
  const out = [(test ? '🧪 <b>[تجربة]</b> ' : '🔔 ') + '<b>تنبيهات المنافسات</b>' + (B.name ? ' · ' + tgEsc(B.name) : ''), 'مرحباً ' + tgEsc(p.name || '') + '،'];
  if (note) out.push('', tgEsc(note));
  if (mkt) { const l = x => x.map(y => tgEsc(y[0]) + ' (' + y[1] + ')').join('، '); out.push('', '📊 <b>ملخص السوق هذا الأسبوع</b>', 'نُشرت ' + mkt.all + ' منافسة' + (mkt.filtered ? '، منها ' + mkt.mine + ' تطابق اهتماماتك' : '') + '.'); if (mkt.ac.length) out.push('الأنشطة: ' + l(mkt.ac)); if (mkt.rg.length) out.push('المناطق: ' + l(mkt.rg)); if (mkt.dur) out.push('وسيط مدة الطرح: ' + mkt.dur + ' يوماً'); }
  if (aw.length) { out.push('', `🏆 <b>نتائج ترسية منافسات تتابعونها</b> (${aw.length})`); aw.forEach(x => out.push('• ' + a(x), '   الفائز: ' + ((x.w || []).map(w => tgEsc(w[0]) + ' (' + money(w[1]) + ')').join('، ') || '—') + ((x.b || []).length ? ' · المتقدمون: ' + x.b.length : ''))); }
  if (soon.length) { out.push('', `⏰ <b>منافسات تتابعونها تنتهي خلال 3 أيام</b> (${soon.length})`); soon.forEach(x => out.push('• ' + a(x), '   ' + tgEsc(x.org || 'الفريق') + ' · ينتهي ' + fmt(x.d) + ' (متبقٍ ' + left(x.d) + ')')); }
  if (fresh.length) {
    out.push('', `🆕 <b>منافسات جديدة تطابق اهتماماتك</b> (${fresh.length})`);
    fresh.slice(0, TG_MAX).forEach((t, i) => out.push((i + 1) + '. ' + a(t), '   ' + tgEsc(t.a || '') + ' · ينتهي ' + fmt(t.d) + (t.c ? ' · الكراسة ' + money(t.c) : '')));
    if (fresh.length > TG_MAX) out.push('', 'و' + (fresh.length - TG_MAX) + ' منافسة أخرى في المنصة.');
  }
  return out.join('\n');
}
/** يعمل كل دقيقة: يستقبل /start <رمز> لربط الحساب، و/stop لإلغائه */
function tgPoll() {
  if (!tgToken()) return;
  const lock = LockService.getScriptLock(); if (!lock.tryLock(1000)) return;
  try {
    const props = PropertiesService.getScriptProperties(), offset = +(props.getProperty('TG_OFFSET') || 0);
    const r = tg('getUpdates', {offset: offset, timeout: 0, allowed_updates: ['message']});
    if (!r.ok || !(r.result || []).length) return;
    let prefs = null; const all = () => prefs || (prefs = listDocs('tprefs'));
    r.result.forEach(u => {
      props.setProperty('TG_OFFSET', String(u.update_id + 1));
      const m = u.message; if (!m || !m.chat || !m.text) return;
      const chat = String(m.chat.id), txt = m.text.trim();
      if (m.chat.type !== 'private') return;
      try {
        const st = txt.match(/^\/start(?:@\w+)?\s+([a-z0-9]{8,32})$/i);
        if (st) {
          const p = all().find(x => x.tgCode === st[1] && x.tgCodeAt && Date.now() - Date.parse(x.tgCodeAt) < DAY);
          if (!p) { tg('sendMessage', {chat_id: chat, text: 'رابط الربط غير صالح أو انتهت صلاحيته. افتح المنصة ← المنافسات ← التنبيهات واضغط «ربط حسابي» مرة أخرى.'}); return; }
          all().filter(x => x.id !== p.id && x.tgChat === chat).forEach(x => patchDoc('tprefs/' + x.id, {tgChat: null, tgOn: false, tgName: null}));
          const nm = [m.from && m.from.first_name, m.from && m.from.last_name].filter(Boolean).join(' ') + (m.from && m.from.username ? ' (@' + m.from.username + ')' : '');
          patchDoc('tprefs/' + p.id, {tgChat: chat, tgName: nm || null, tgAt: new Date().toISOString(), tgCode: null, tgCodeAt: null, tgOn: true});
          p.tgChat = chat; p.tgCode = null;
          tg('sendMessage', {chat_id: chat, parse_mode: 'HTML', text: '✅ تم ربط حسابك في ' + tgEsc(APP_NAME) + (p.name ? ' باسم <b>' + tgEsc(p.name) + '</b>' : '') + '.\nستصلك هنا تنبيهات المنافسات المطابقة لتفضيلاتك' + (p.enabled ? '' : ' بعد تفعيل التنبيهات من المنصة') + '.\nلإيقافها أرسل /stop أو عطّل مفتاح تليجرام في المنصة.', reply_markup: {inline_keyboard: [[{text: 'فتح التنبيهات في المنصة', url: APP_URL}]]}});
        } else if (/^\/stop/i.test(txt)) {
          const mine = all().filter(x => x.tgChat === chat);
          mine.forEach(x => { patchDoc('tprefs/' + x.id, {tgChat: null, tgOn: false, tgName: null}); x.tgChat = null; });
          tg('sendMessage', {chat_id: chat, text: mine.length ? 'تم إيقاف التنبيهات وإلغاء ربط حسابك. يمكنك الربط مجدداً من المنصة متى شئت.' : 'هذه المحادثة غير مرتبطة بأي حساب.'});
        } else {
          const linked = all().some(x => x.tgChat === chat);
          tg('sendMessage', {chat_id: chat, text: linked ? 'حسابك مرتبط، وستصلك التنبيهات هنا تلقائياً. لإيقافها أرسل /stop.' : 'لربط حسابك: افتح المنصة ← المنافسات ← التنبيهات، واضغط «ربط حسابي» بجانب تليجرام.'});
        }
      } catch (e) { console.error('tgPoll', chat, e); }
    });
  } finally { lock.releaseLock(); }
}

/* ---------- البيانات ---------- */
function loadData(withAwards) {
  const r = UrlFetchApp.fetch(DATA_URL, {muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error('تعذّر تحميل المنافسات: ' + r.getResponseCode());
  const j = JSON.parse(r.getContentText()), out = {tenders: j.tenders || [], stamp: String(j.updatedAt || ''), awards: null};
  if (withAwards) { try { const a = UrlFetchApp.fetch(DATA_BASE + 'awards.json', {muteHttpExceptions: true}); if (a.getResponseCode() === 200) out.awards = JSON.parse(a.getContentText()).awards || {}; } catch (e) {} }
  return out;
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
  Object.keys(obj).forEach(k => { fields[k] = enc(obj[k]); });
  const r = UrlFetchApp.fetch(FS + path + '?' + mask, {method: 'patch', contentType: 'application/json', headers: auth(), payload: JSON.stringify({fields}), muteHttpExceptions: true});
  if (r.getResponseCode() !== 200) throw new Error(path + ': ' + r.getResponseCode());
}
function enc(v) {
  if (v == null) return {nullValue: null};
  if (Array.isArray(v)) return {arrayValue: {values: v.map(enc)}};
  if (typeof v === 'number') return Number.isInteger(v) ? {integerValue: String(v)} : {doubleValue: v};
  if (typeof v === 'boolean') return {booleanValue: v};
  if (typeof v === 'object') { const f = {}; Object.keys(v).forEach(k => { f[k] = enc(v[k]); }); return {mapValue: {fields: f}}; }
  return {stringValue: String(v)};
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
