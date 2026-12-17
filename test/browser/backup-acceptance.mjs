import assert from 'node:assert/strict';
import { join } from 'node:path';
import JSZip from 'jszip';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.DP_TEST_URL;
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport:{ width:1280,height:900 } });
const out = process.env.DP_EVIDENCE_DIR;
if (out) await ctx.tracing.start({ screenshots:true, snapshots:true });
try {
  const p = await ctx.newPage();
  await p.goto(base);
  await p.getByPlaceholder('Customer name').fill('Keep this synthetic drawing');
  await p.getByPlaceholder('Suburb').fill('Fixture');
  await p.getByRole('button',{name:'New project',exact:true}).click();
  await p.getByRole('button',{name:/^Keep this synthetic drawing/}).waitFor();
  await p.evaluate(async () => {
    const db = await new Promise(resolve => {const r=indexedDB.open('ductplanner');r.onsuccess=()=>resolve(r.result);});
    await new Promise((resolve,reject) => {
      const tx=db.transaction('files','readwrite');
      tx.objectStore('files').put({key:'same-key',name:'original',blob:new Blob(['original bytes'])});
      tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error);
    });
    db.close();
  });
  const snapshot = () => p.evaluate(async () => {
    const db = await new Promise(resolve => {const r=indexedDB.open('ductplanner');r.onsuccess=()=>resolve(r.result);});
    const rows = await Promise.all(['projects','plan_pages','files'].map(table => new Promise(resolve => {
      const r=db.transaction(table).objectStore(table).getAll();
      r.onsuccess=()=>resolve(r.result);
    })));
    db.close();
    rows[2] = await Promise.all(rows[2].map(async ({key,blob})=>[key,await blob.text()]));
    return rows;
  });
  const original = await snapshot();
  const fileInput = p.locator('input[accept=".zip,application/zip"]');
  const input = async (buffer) => fileInput.setInputFiles({name:'disposable.zip',mimeType:'application/zip',buffer});
  const fixture = async (entries, planKey) => {
    const zip = new JSZip();
    const manifest = {
      app:'Ductplanner', format:1, projects:[{Id:91,Name:'Imported synthetic drawing'}],
      pages:[{Id:91,Name:'Level 1',projectId_c:91,drawingJson_c:'[]',planFile_c:planKey?[{key:planKey}]:[]}],
      files:entries.map(([key])=>({key,path:'files/'+key,name:key,type:'image/jpeg'})),
    };
    zip.file('backup.json',JSON.stringify(manifest));
    for (const [key,value] of entries) zip.file('files/'+key,value);
    return zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'});
  };
  for (const [blob, message] of [
    [Buffer.from('invalid ordinary input'),/Invalid or unsupported backup archive/],
    [await fixture([['new-file','new bytes'],['same-key','different bytes']],'new-file'),/Conflicting backup attachment/],
    [await fixture([['new-file','new bytes']],'missing-file'),/Backup is missing referenced attachment/],
  ]) {
    await input(blob);
    await p.getByText(message).waitFor();
    assert.deepEqual(await snapshot(),original);
  }
  await input(await fixture([['same-key','original bytes'],['new-file','new bytes']],'new-file'));
  await p.getByText('Backup restored',{exact:true}).waitFor();
  await p.getByRole('button',{name:/^Imported synthetic drawing/}).waitFor();
  const result=await snapshot();
  assert.equal(result[0].length,original[0].length+1);
  assert.deepEqual(result[2].find(([key])=>key==='same-key'),['same-key','original bytes']);
  assert.deepEqual(result[2].find(([key])=>key==='new-file'),['new-file','new bytes']);
  console.log('PASS: invalid archive rejection, late collision/missing attachment rollback, compatible restore and same-content attachment reuse');
} finally {
  if (out) await ctx.tracing.stop({ path:join(out,'backup-trace.zip') });
  await browser.close();
}
