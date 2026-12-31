/**
 * رفع التسليمات إلى Google Drive — منصة إدارة المشاريع
 * ------------------------------------------------------------
 * يُنشر هذا الملف في Google Apps Script (script.google.com) من حساب Google الذي تريد حفظ التسليمات في درايفه.
 * يستقبل الملف من المنصة ويحفظه في:
 *   تسليمات المنصة / <رمز المشروع - اسم المشروع> / <اسم الجهة> / <التاريخ - عنوان التسليم - اسم الملف>
 * ويضيف سطراً في جدول «سجل التسليمات» داخل مجلد المشروع.
 *
 * الحماية:
 *  - يقبل الطلب فقط من مستخدم مسجّل الدخول في المنصة بحساب مفعّل (يُتحقق بقراءة ملفه من Firestore بمفتاح دخوله نفسه).
 *  - الجمعية أو الجهة الشريكة لا تستطيع الرفع إلا باسم جهتها ولمشروعها؛ الاسم يُقرأ من قاعدة البيانات لا من الطلب.
 *  - اسم المشروع يُقرأ من قاعدة البيانات بصلاحيات المستخدم، فلا يرفع أحد لمشروع لا يراه.
 *  - الحد الأقصى لحجم الملف MAX_MB.
 *
 * طريقة النشر (مرة واحدة):
 *  1) script.google.com ← New project ← الصق هذا الملف كاملاً مكان المحتوى ← احفظ.
 *  2) من القائمة العلوية اختر الدالة authorize ثم Run، ووافق على الصلاحيات (درايف والجداول والاتصال بالإنترنت).
 *  3) Deploy ← New deployment ← النوع: Web app
 *       Execute as: Me      Who has access: Anyone
 *     ثم Deploy وانسخ رابط Web app (ينتهي بـ /exec) وأرسله لتضعه في config.js في driveHook.
 *  4) عند تعديل الكود لاحقاً: Deploy ← Manage deployments ← تعديل ← Version: New version (يبقى الرابط نفسه).
 *
 * كلمات المرور المؤقتة للجمعيات (action: 'setpw'):
 *  - يطلبها مدير المكتب أو مدير المشروع لجمعية في مشروعه؛ الجمعية والبريد يُقرآن من قاعدة البيانات بصلاحياته لا من الطلب.
 *  - يُنشأ الحساب إن لم يوجد، أو تُضبط كلمة مروره إن وُجد، ويُرفض إن كان البريد لحساب ليس لهذه الجمعية (موظف أو جمعية أخرى).
 *  - يحتاج صلاحية cloud-platform في appsscript.json (لإدارة حسابات Firebase)، ثم تشغيل authorize مرة والموافقة، ثم نشر نسخة جديدة.
 */
const PROJECT_ID = 'pmo-db15c';
const ROOT_NAME = 'تسليمات المنصة';
const MAX_MB = 25;
const SHARE_ANYONE_WITH_LINK = true; // ليفتح مدير المشروع الملف من المنصة دون طلب صلاحية
const ACTIVE = ['pmo', 'pm', 'exec', 'member', 'partner', 'assoc', 'consultant'];
const FS = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents/';

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const tok = String(b.idToken || '');
    if (!tok) return out({ok: false, error: 'سجّل الدخول أولاً'});
    const claims = jwtClaims(tok);
    if (!claims || claims.aud !== PROJECT_ID) return out({ok: false, error: 'مفتاح الدخول غير صالح'});
    const uid = claims.user_id || claims.sub;
    const me = getDoc('users/' + uid, tok);
    if (!me) return out({ok: false, error: 'انتهت جلسة الدخول، حدّث الصفحة وحاول مجدداً'});
    const role = val(me, 'role');
    if (ACTIVE.indexOf(role) < 0) return out({ok: false, error: 'الحساب غير مفعّل'});

    if (b.action === 'setpw') return out(setPw(b, tok, uid, role));
    const isOrgUser = role === 'assoc' || role === 'partner';
    const pid = role === 'assoc' ? val(me, 'projectId') : String(b.projectId || '');
    if (!/^[A-Za-z0-9_-]{4,64}$/.test(pid)) return out({ok: false, error: 'المشروع غير محدد'});
    const p = getDoc('projects/' + pid, tok);
    if (!p) return out({ok: false, error: 'لا تملك صلاحية على هذا المشروع'});
    const org = clean(isOrgUser ? val(me, 'org') : (b.org || 'تسليمات الفريق')) || 'بدون جهة';

    const data = String(b.data || '');
    if (!data) return out({ok: false, error: 'لم يصل الملف'});
    const bytes = Utilities.base64Decode(data);
    if (bytes.length > MAX_MB * 1024 * 1024) return out({ok: false, error: 'حجم الملف أكبر من ' + MAX_MB + ' م.ب'});

    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    let projFolder, orgFolder;
    try {
      projFolder = child(root(), clean([val(p, 'code'), val(p, 'name')].filter(String).join(' - ')) || pid);
      orgFolder = child(projFolder, org);
    } finally { lock.releaseLock(); }

    const day = Utilities.formatDate(new Date(), 'Asia/Riyadh', 'yyyy-MM-dd');
    const fname = clean(String(b.fileName || 'ملف'));
    const title = clean(String(b.title || ''));
    const name = [day, title, fname].filter(String).join(' - ').slice(0, 200);
    const file = orgFolder.createFile(Utilities.newBlob(bytes, String(b.mimeType || 'application/octet-stream'), name));
    file.setDescription('رُفع من المنصة بواسطة ' + (val(me, 'name') || '') + ' <' + (val(me, 'email') || '') + '>' + (title ? '\nالتسليم: ' + title : '') + (b.note ? '\nملاحظات: ' + String(b.note).slice(0, 500) : ''));
    if (SHARE_ANYONE_WITH_LINK) { try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {} }

    try { logRow(projFolder, [new Date(), org, title, fname, Math.round(bytes.length / 1024) + ' KB', val(me, 'name') || '', val(me, 'email') || '', file.getUrl()]); } catch (err) {}

    return out({ok: true, id: file.getId(), url: file.getUrl(), name: name, size: bytes.length, folderUrl: orgFolder.getUrl()});
  } catch (err) {
    return out({ok: false, error: String(err && err.message || err)});
  }
}

/* مجلد الجذر: يُنشأ مرة ويُحفظ معرّفه */
function root() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('ROOT_ID');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  const it = DriveApp.getRootFolder().getFoldersByName(ROOT_NAME);
  const f = it.hasNext() ? it.next() : DriveApp.getRootFolder().createFolder(ROOT_NAME);
  props.setProperty('ROOT_ID', f.getId());
  return f;
}
function child(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
/* جدول سجل التسليمات داخل مجلد المشروع */
function logRow(projFolder, row) {
  const it = projFolder.getFilesByName('سجل التسليمات');
  let ss;
  if (it.hasNext()) ss = SpreadsheetApp.open(it.next());
  else {
    ss = SpreadsheetApp.create('سجل التسليمات');
    DriveApp.getFileById(ss.getId()).moveTo(projFolder);
    const sh = ss.getSheets()[0];
    sh.setRightToLeft(true);
    sh.appendRow(['التاريخ', 'الجهة', 'التسليم', 'اسم الملف', 'الحجم', 'رفعه', 'البريد', 'الرابط']);
    sh.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#17345e').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  ss.getSheets()[0].appendRow(row);
}

/* ---------- كلمة مرور مؤقتة لحساب جمعية ---------- */
function setPw(b, tok, uid, role) {
  if (role !== 'pmo' && role !== 'pm') return {ok: false, error: 'هذه العملية لمدير المشروع أو مدير المكتب فقط'};
  const oid = String(b.orgId || '');
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(oid)) return {ok: false, error: 'الجمعية غير محددة'};
  const o = getDoc('orgs/' + oid, tok); if (!o) return {ok: false, error: 'لا تملك صلاحية على هذه الجمعية'};
  const pid = val(o, 'projectId'), p = pid && getDoc('projects/' + pid, tok);
  if (!p) return {ok: false, error: 'لا تملك صلاحية على مشروع هذه الجمعية'};
  if (role === 'pm' && val(p, 'managerId') !== uid) return {ok: false, error: 'لست مدير هذا المشروع'};
  const email = String(val(o, 'email')).trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return {ok: false, error: 'بريد الجمعية غير صحيح'};
  const at = ScriptApp.getOAuthToken(), API = 'https://identitytoolkit.googleapis.com/v1/projects/' + PROJECT_ID;
  const call = (path, body) => { const r = UrlFetchApp.fetch(API + path, {method: 'post', contentType: 'application/json', payload: JSON.stringify(body), headers: {Authorization: 'Bearer ' + at, 'X-Goog-User-Project': PROJECT_ID}, muteHttpExceptions: true}); let j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) {} return {code: r.getResponseCode(), j: j}; };
  const lk = call('/accounts:lookup', {email: [email]});
  if (lk.code !== 200) { console.error('lookup', lk.code, JSON.stringify(lk.j)); return {ok: false, error: 'تعذّر الوصول إلى حسابات المنصة (' + lk.code + ')'}; }
  const pw = tmpPw(), u = (lk.j.users || [])[0];
  let created = false;
  if (u) {
    const r = UrlFetchApp.fetch(FS + 'users/' + u.localId, {headers: {Authorization: 'Bearer ' + at}, muteHttpExceptions: true});
    if (r.getResponseCode() === 200) {
      const ud = JSON.parse(r.getContentText()), ur = val(ud, 'role'), uo = val(ud, 'orgRef');
      if (['assoc', 'pending', 'disabled'].indexOf(ur) < 0 || (ur === 'assoc' && uo && uo !== oid)) return {ok: false, error: 'هذا البريد مرتبط بحساب ليس لهذه الجمعية، فلا يمكن تغيير كلمة مروره من هنا'};
    }
    const up = call('/accounts:update', {localId: u.localId, password: pw, disableUser: false});
    if (up.code !== 200) { console.error('update', up.code, JSON.stringify(up.j)); return {ok: false, error: 'تعذّر ضبط كلمة المرور (' + up.code + ')'}; }
  } else {
    const cr = call('/accounts', {email: email, password: pw});
    if (cr.code !== 200) { console.error('create', cr.code, JSON.stringify(cr.j)); return {ok: false, error: 'تعذّر إنشاء الحساب (' + cr.code + ')'}; }
    created = true;
  }
  console.log('setpw', email, 'by', uid, created ? 'created' : 'updated');
  return {ok: true, pw: pw, created: created, email: email};
}
function tmpPw() {
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Date.now() + Math.random());
  let s = ''; for (let i = 0; i < 8; i++) s += A[(d[i] + 256) % A.length];
  return s.slice(0, 4) + '-' + s.slice(4);
}
function clean(s) { return String(s || '').replace(/[\\/:*?"<>|#\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
function jwtClaims(t) {
  const p = t.split('.')[1]; if (!p) return null;
  const pad = p + '==='.slice((p.length + 3) % 4);
  return JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(pad)).getDataAsString());
}
/* قراءة الوثيقة بمفتاح المستخدم نفسه: Firestore يتحقق من صحة المفتاح ومن قواعد الأمان */
function getDoc(path, tok) {
  const r = UrlFetchApp.fetch(FS + path, {headers: {Authorization: 'Bearer ' + tok}, muteHttpExceptions: true});
  return r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : null;
}
function val(doc, f) { const x = (doc.fields || {})[f]; return x ? (x.stringValue !== undefined ? x.stringValue : '') : ''; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* تشغيل مرة واحدة من المحرر لمنح الصلاحيات وإنشاء مجلد الجذر */
function authorize() {
  root();
  UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/projects/' + PROJECT_ID + '/accounts:lookup', {method: 'post', contentType: 'application/json', payload: JSON.stringify({email: ['nobody@example.com']}), headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Goog-User-Project': PROJECT_ID}, muteHttpExceptions: true});
  SpreadsheetApp.create('اختبار الصلاحية').getId && DriveApp.getFilesByName('اختبار الصلاحية').next().setTrashed(true);
  UrlFetchApp.fetch('https://www.google.com', {muteHttpExceptions: true});
}
/* للتحقق من صلاحية إدارة الحسابات: يبحث عن بريد مدير المكتب (قراءة فقط) ويعرض النتيجة في السجل */
function checkAuthApi() {
  const r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/projects/' + PROJECT_ID + '/accounts:lookup', {method: 'post', contentType: 'application/json', payload: JSON.stringify({email: ['aboagab2010@gmail.com']}), headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Goog-User-Project': PROJECT_ID}, muteHttpExceptions: true});
  const j = JSON.parse(r.getContentText() || '{}');
  Logger.log('الحالة: ' + r.getResponseCode() + (r.getResponseCode() === 200 ? ' · صلاحية إدارة الحسابات تعمل · وُجد الحساب: ' + ((j.users || []).length ? 'نعم' : 'لا') : ' · ' + (j.error && j.error.message)));
}
/* للتحقق: يعرض في السجل (Execution log) رابط مجلد التسليمات */
function info() { Logger.log(root().getUrl()); }
