/**
 * إشعار القبول بالبريد — منصة إدارة المشاريع
 * ------------------------------------------------
 * يُنشر هذا الملف في Google Apps Script (script.google.com) من حساب Gmail الذي تريد الإرسال منه.
 * يرسل رسالة قبول للمستخدم عندما يفعّل مدير مكتب المشاريع حسابه.
 *
 * الحماية:
 *  - يقبل الطلب فقط إذا أرفق معه مفتاح دخول (ID token) صالح من Firebase لمستخدم دوره «مدير مكتب المشاريع».
 *    التحقق يتم بقراءة ملف المرسل من Firestore بنفس المفتاح، فلا يمكن تزوير الهوية.
 *  - عنوان المستلم واسمه ودوره تُقرأ من قاعدة البيانات، لا من الطلب، فلا يمكن استخدامه لإرسال بريد لأي عنوان.
 *  - لا يرسل للمستخدم نفسه أكثر من مرة كل 10 دقائق.
 */
const PROJECT_ID = 'pmo-db15c';
const APP_NAME = 'منصة إدارة المشاريع';
const APP_URL = 'https://contracta.sa/SYS/';
const ROLES = {pmo: 'مدير مكتب المشاريع', pm: 'مدير مشروع', member: 'عضو فريق', partner: 'جهة شريكة', assoc: 'جمعية مستفيدة', exec: 'الإدارة العليا'};
const FS = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents/';

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const tok = String(body.idToken || ''), target = String(body.uid || '');
    if (!tok || !/^[A-Za-z0-9_-]{6,64}$/.test(target)) return out({ok: false, error: 'طلب غير صالح'});
    const claims = jwtClaims(tok);
    if (!claims || claims.aud !== PROJECT_ID) return out({ok: false, error: 'مفتاح الدخول غير صالح'});
    const me = getDoc('users/' + (claims.user_id || claims.sub), tok);
    if (!me || val(me, 'role') !== 'pmo') return out({ok: false, error: 'غير مصرّح'});
    const u = getDoc('users/' + target, tok);
    if (!u) return out({ok: false, error: 'المستخدم غير موجود'});
    const email = val(u, 'email'), name = val(u, 'name') || '', role = val(u, 'role');
    if (!email || role === 'pending' || !ROLES[role]) return out({ok: false, error: 'الحساب غير مفعّل بعد'});
    const cache = CacheService.getScriptCache(), key = 'sent_' + target;
    if (cache.get(key)) return out({ok: true, skipped: true});
    MailApp.sendEmail({to: email, subject: 'تم قبول حسابك في ' + APP_NAME, name: APP_NAME, htmlBody: html(name, ROLES[role])});
    cache.put(key, '1', 600);
    return out({ok: true});
  } catch (err) {
    return out({ok: false, error: String(err && err.message || err)});
  }
}

function html(name, role) {
  return '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e3e6ee;border-radius:14px;overflow:hidden">'
    + '<div style="background:#17345e;color:#fff;padding:18px 22px;border-bottom:4px solid #b19452"><b style="font-size:18px">' + APP_NAME + '</b><br><span style="opacity:.8;font-size:13px">Project Management Platform</span></div>'
    + '<div style="padding:22px;color:#14223a;line-height:1.9;font-size:15px">'
    + '<p style="margin-top:0">مرحباً ' + esc(name) + '،</p>'
    + '<p>يسعدنا إبلاغك بأن حسابك في <b>' + APP_NAME + '</b> قد فُعّل، وصلاحيتك: <b>' + esc(role) + '</b>.</p>'
    + '<p>تستطيع الدخول الآن بنفس الطريقة التي سجّلت بها:</p>'
    + '<p style="text-align:center;margin:24px 0"><a href="' + APP_URL + '" style="background:#17345e;color:#fff;text-decoration:none;padding:12px 28px;border-radius:10px;font-weight:bold;display:inline-block">الدخول إلى المنصة</a></p>'
    + '<p style="color:#5d6679;font-size:13px">إن لم تطلب هذا الحساب، تجاهل هذه الرسالة.</p></div>'
    + '<div style="background:#f4f5f8;color:#5d6679;font-size:12px;padding:12px 22px;text-align:center">Contract Award · كونتراكت</div></div>';
}

function jwtClaims(t) {
  const p = t.split('.')[1]; if (!p) return null;
  const pad = p + '==='.slice((p.length + 3) % 4);
  return JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(pad)).getDataAsString());
}
function getDoc(path, tok) {
  const r = UrlFetchApp.fetch(FS + path, {headers: {Authorization: 'Bearer ' + tok}, muteHttpExceptions: true});
  return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null;
}
function val(doc, f) { const x = (doc.fields || {})[f]; return x ? (x.stringValue !== undefined ? x.stringValue : '') : ''; }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* لتجربة صلاحية الإرسال مرة واحدة من المحرر: اختر الدالة authorize ثم Run */
function authorize() { MailApp.getRemainingDailyQuota(); UrlFetchApp.fetch('https://www.google.com', {muteHttpExceptions: true}); }
