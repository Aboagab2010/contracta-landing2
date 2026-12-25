import {initializeTestEnvironment, assertSucceeds, assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc, setDoc, getDoc, updateDoc, deleteDoc, collection, query, where, getDocs} from 'firebase/firestore';
const env = await initializeTestEnvironment({projectId: 'pmo-db15c', firestore: {rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8085}});
await env.withSecurityRulesDisabled(async c => {
  const db = c.firestore();
  const U = {pmo: {role: 'pmo'}, pm1: {role: 'pm'}, pm2: {role: 'pm'}, cons: {role: 'consultant'}, as1: {role: 'assoc', org: 'جمعية أ', projectId: 'P1', orgRef: 'O1'}, as2: {role: 'assoc', org: 'جمعية ب', projectId: 'P1', orgRef: 'O2'}, mem: {role: 'member'}, ex: {role: 'exec'}};
  for (const [k, v] of Object.entries(U)) await setDoc(doc(db, 'users', k), {name: k, email: k + '@x.sa', ...v});
  await setDoc(doc(db, 'projects', 'P1'), {name: 'P1', managerId: 'pm1', memberIds: ['cons'], coManagerIds: []});
  await setDoc(doc(db, 'tendertrack', 'O1__R1'), {ref: 'R1', org: 'جمعية أ', orgRef: 'O1', projectId: 'P1', status: 'watch', access: ['pm1', 'cons'], createdBy: 'as1', notes: []});
  await setDoc(doc(db, 'tendertrack', 'team__R2'), {ref: 'R2', org: '', orgRef: '', projectId: '', status: 'study', access: ['pm2'], createdBy: 'pm2', notes: []});
});
const as = (u, email) => env.authenticatedContext(u, {email: (email || u + '@x.sa')}).firestore();
const R = [];
const t = async (name, p) => { try { await p; R.push(['PASS', name]); } catch (e) { R.push(['FAIL', name, e.message.slice(0, 160)]); } };
const T = (ref, extra) => ({ref, status: 'watch', notes: [], ...extra});
// قراءة
await t('assoc reads own org track', assertSucceeds(getDoc(doc(as('as1'), 'tendertrack', 'O1__R1'))));
await t('other assoc cannot read', assertFails(getDoc(doc(as('as2'), 'tendertrack', 'O1__R1'))));
await t('assoc query by own org', assertSucceeds(getDocs(query(collection(as('as1'), 'tendertrack'), where('org', '==', 'جمعية أ')))));
await t('assoc query other org fails', assertFails(getDocs(query(collection(as('as1'), 'tendertrack'), where('org', '==', 'جمعية ب')))));
await t('pm1 reads via access', assertSucceeds(getDoc(doc(as('pm1'), 'tendertrack', 'O1__R1'))));
await t('pm1 query access', assertSucceeds(getDocs(query(collection(as('pm1'), 'tendertrack'), where('access', 'array-contains', 'pm1')))));
await t('pm2 cannot read other project', assertFails(getDoc(doc(as('pm2'), 'tendertrack', 'O1__R1'))));
await t('consultant reads via access', assertSucceeds(getDoc(doc(as('cons'), 'tendertrack', 'O1__R1'))));
await t('member cannot read', assertFails(getDoc(doc(as('mem'), 'tendertrack', 'O1__R1'))));
await t('exec cannot read', assertFails(getDoc(doc(as('ex'), 'tendertrack', 'O1__R1'))));
await t('pmo reads all', assertSucceeds(getDocs(collection(as('pmo'), 'tendertrack'))));
await t('pm cannot list all', assertFails(getDocs(collection(as('pm1'), 'tendertrack'))));
// إنشاء
await t('assoc creates own', assertSucceeds(setDoc(doc(as('as1'), 'tendertrack', 'O1__R3'), T('R3', {org: 'جمعية أ', orgRef: 'O1', projectId: 'P1', access: ['pm1', 'cons', 'as1'], createdBy: 'as1'}))));
await t('assoc cannot create for other org', assertFails(setDoc(doc(as('as1'), 'tendertrack', 'O2__R3'), T('R3', {org: 'جمعية ب', orgRef: 'O2', projectId: 'P1', access: [], createdBy: 'as1'}))));
await t('assoc cannot create other project', assertFails(setDoc(doc(as('as1'), 'tendertrack', 'O1__R4'), T('R4', {org: 'جمعية أ', orgRef: 'O1', projectId: 'P9', access: [], createdBy: 'as1'}))));
await t('assoc cannot spoof createdBy', assertFails(setDoc(doc(as('as1'), 'tendertrack', 'O1__R5'), T('R5', {org: 'جمعية أ', orgRef: 'O1', projectId: 'P1', access: [], createdBy: 'pm1'}))));
await t('pm1 creates for assoc in own project', assertSucceeds(setDoc(doc(as('pm1'), 'tendertrack', 'O2__R6'), T('R6', {org: 'جمعية ب', orgRef: 'O2', projectId: 'P1', access: ['pm1', 'cons'], createdBy: 'pm1'}))));
await t('pm2 cannot create in P1', assertFails(setDoc(doc(as('pm2'), 'tendertrack', 'O2__R7'), T('R7', {org: 'جمعية ب', orgRef: 'O2', projectId: 'P1', access: ['pm2'], createdBy: 'pm2'}))));
await t('pm creates team track', assertSucceeds(setDoc(doc(as('pm2'), 'tendertrack', 'team__R8'), T('R8', {org: '', orgRef: '', projectId: '', access: ['pm2', 'pmo'], createdBy: 'pm2'}))));
await t('pm team track must include self in access', assertFails(setDoc(doc(as('pm2'), 'tendertrack', 'team__R9'), T('R9', {org: '', orgRef: '', projectId: '', access: ['pmo'], createdBy: 'pm2'}))));
await t('consultant creates in own project', assertSucceeds(setDoc(doc(as('cons'), 'tendertrack', 'O1__R10'), T('R10', {org: 'جمعية أ', orgRef: 'O1', projectId: 'P1', access: ['pm1', 'cons'], createdBy: 'cons'}))));
await t('member cannot create', assertFails(setDoc(doc(as('mem'), 'tendertrack', 'team__R11'), T('R11', {org: '', orgRef: '', projectId: '', access: ['mem'], createdBy: 'mem'}))));
await t('bad status rejected', assertFails(setDoc(doc(as('pmo'), 'tendertrack', 'team__R12'), T('R12', {status: 'hacked', org: '', projectId: '', access: [], createdBy: 'pmo'}))));
// تحديث
await t('assoc updates status', assertSucceeds(updateDoc(doc(as('as1'), 'tendertrack', 'O1__R1'), {status: 'study'})));
await t('assoc cannot move to other org', assertFails(updateDoc(doc(as('as1'), 'tendertrack', 'O1__R1'), {org: 'جمعية ب'})));
await t('assoc cannot change access', assertFails(updateDoc(doc(as('as1'), 'tendertrack', 'O1__R1'), {access: ['as1']})));
await t('pm1 updates via access', assertSucceeds(updateDoc(doc(as('pm1'), 'tendertrack', 'O1__R1'), {status: 'submitted', notes: [{t: 'x'}]})));
await t('as2 cannot update as1', assertFails(updateDoc(doc(as('as2'), 'tendertrack', 'O1__R1'), {status: 'skip'})));
// حذف
await t('creator deletes', assertSucceeds(deleteDoc(doc(as('as1'), 'tendertrack', 'O1__R3'))));
await t('non-creator pm cannot delete', assertFails(deleteDoc(doc(as('pm1'), 'tendertrack', 'O1__R1'))));
await t('pmo deletes any', assertSucceeds(deleteDoc(doc(as('pmo'), 'tendertrack', 'team__R2'))));
// التفضيلات
const pref = u => ({enabled: true, filters: {ac: []}, kw: [], minDays: 0, remind: true, email: u + '@x.sa', name: u, role: 'pm', org: '', updatedAt: 'x', lastSentAt: null});
await t('user writes own prefs', assertSucceeds(setDoc(doc(as('pm1'), 'tprefs', 'pm1'), pref('pm1'))));
await t('assoc writes own prefs', assertSucceeds(setDoc(doc(as('as1'), 'tprefs', 'as1'), pref('as1'))));
await t('cannot write others prefs', assertFails(setDoc(doc(as('pm1'), 'tprefs', 'pm2'), pref('pm1'))));
await t('cannot redirect email', assertFails(setDoc(doc(as('pm1'), 'tprefs', 'pm1'), {...pref('pm1'), email: 'evil@x.com'})));
await t('uppercase token email ok', assertSucceeds(setDoc(doc(env.authenticatedContext('pm2', {email: 'PM2@X.SA'}).firestore(), 'tprefs', 'pm2'), pref('pm2'))));
await t('member cannot write prefs', assertFails(setDoc(doc(as('mem'), 'tprefs', 'mem'), pref('mem'))));
await t('extra keys rejected', assertFails(setDoc(doc(as('pm1'), 'tprefs', 'pm1'), {...pref('pm1'), admin: true})));
await t('other user cannot read prefs', assertFails(getDoc(doc(as('pm2'), 'tprefs', 'pm1'))));
await t('pmo reads prefs', assertSucceeds(getDoc(doc(as('pmo'), 'tprefs', 'pm1'))));
await env.cleanup();
R.forEach(r => console.log(r.join(' | ')));
console.log(R.filter(r => r[0] === 'FAIL').length ? 'SOME FAILED' : 'ALL ' + R.length + ' PASSED');
process.exit(0);
