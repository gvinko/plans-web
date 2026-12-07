const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
import assert from 'node:assert/strict';
const base = process.env.DP_TEST_URL || 'http://127.0.0.1:18749';
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const browser = await chromium.launch({ headless:true, ...(process.env.DP_BROWSER_EXE ? { executablePath:process.env.DP_BROWSER_EXE } : {}) });
try {
  const ctx = await browser.newContext({viewport:{width:1600,height:1050}});
  await ctx.route('**/*', r=>r.request().url().startsWith(base)?r.continue():r.abort());
  const page = await ctx.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.__testPrintInvoked=false;window.print=()=>{window.__testPrintInvoked=true;};});
  await page.goto(base);
  await page.getByPlaceholder('Customer name').fill('Drawing usability synthetic test');
  await page.getByPlaceholder('Suburb').fill('Test');
  await page.getByRole('button',{name:'New project',exact:true}).click();
  await page.getByRole('button',{name:/^Drawing usability synthetic test/}).click();
  await page.getByRole('button',{name:'Save drawing',exact:true}).waitFor();
  const plenum = page.getByRole('button', { name: 'S/A Plenum', exact: true }).first();
  const thumbnail = plenum.locator('[data-editor-fitting="plenum-2"]');
  assert.ok(await thumbnail.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
  await plenum.click();
  const size = page.locator('aside select').filter({
    has: page.getByRole('option', { name: '3 x 14" (350mm)', exact: true }),
  });
  await size.selectOption('3 x 14" (350mm)');
  const selectedIcon = page.locator('img[width="32"][data-editor-fitting="plenum-3"]');
  assert.ok(await selectedIcon.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
  await size.selectOption('2 x 14" (350mm)');
  await page.locator('img[width="32"][data-editor-fitting="plenum-2"]').waitFor();
  await size.selectOption('1 x 14" (350mm)');
  assert.equal(await page.locator('img[width="32"][data-editor-fitting^="plenum"]').count(), 0);
  console.log('PASS: plenum picker and selection show the correct photo-based variants');
  await page.getByRole('button',{name:'BTO',exact:true}).first().click();
  await page.getByRole('button',{name:'Save drawing',exact:true}).click();
  const readDrawing=()=>page.evaluate(async()=>{
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('ductplanner');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    const rows=await new Promise((resolve,reject)=>{const r=db.transaction('plan_pages').objectStore('plan_pages').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
    db.close();
    return rows.map(r=>JSON.parse(r.drawingJson_c||'{}')).find(r=>r.items?.some(i=>i.type==='bto'));
  });
  let drawing;
  for(let i=0;i<20;i++){ drawing=await readDrawing(); if(drawing) break; await page.waitForTimeout(250); }
  assert.ok(drawing,'new BTO saved');
  assert.equal(drawing.items.find(i=>i.type==='bto').rot,180);
  const symbol=page.getByRole('button',{name:'BTO',exact:true}).first().locator('[data-editor-fitting="bto"]');
  assert.ok(await symbol.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }));
  console.log('PASS: new BTO uses 180 degrees and coloured catalogue icon; saved successfully');
  await page.reload();
  await page.getByRole('button',{name:/^Drawing usability synthetic test/}).click();
  await page.getByRole('button',{name:/^BTO1 BTO$/}).waitFor();
  assert.equal((await readDrawing()).items.find(i=>i.type==='bto').rot,180);
  // Seed only this disposable browser's drawing, then use actual pointer input
  // to snap the motor onto the run and verify the persisted network and labels.
  await page.evaluate(async()=>{
    const db=await new Promise(r=>{const q=indexedDB.open('ductplanner');q.onsuccess=()=>r(q.result)});
    const rows=await new Promise(r=>{const q=db.transaction('plan_pages').objectStore('plan_pages').getAll();q.onsuccess=()=>r(q.result)});
    const row=rows[0], d=JSON.parse(row.drawingJson_c);
    const bto=d.items.find(i=>i.type==='bto');
    d.items=[{...bto,id:'fixture-left',cx:300,cy:300,rot:0},{...bto,id:'fixture-right',cx:900,cy:300,rot:0},{id:'fixture-zone',type:'zone',cx:600,cy:470,rot:0,spec:{zone:'Zone 2'}}];
    d.connections=[{id:'fixture-run',type:'flex',material:'flex',size:250,from:{itemId:'fixture-left',portId:'e'},to:{itemId:'fixture-right',portId:'w'}}];
    d.joins=[]; d.sketch=[]; d.scale={pxPerM:50}; d.showFab=false;
    await new Promise((resolve,reject)=>{const tx=db.transaction('plan_pages','readwrite');tx.objectStore('plan_pages').put({...row,drawingJson_c:JSON.stringify(d)});tx.oncomplete=resolve;tx.onerror=reject});
    db.close();
  });
  await page.reload();
  await page.getByRole('button',{name:/^Drawing usability synthetic test/}).click();
  const a=page.getByRole('button',{name:'BTO1 BTO',exact:true}), b=page.getByRole('button',{name:'BTO2 BTO',exact:true});
  const zone=page.getByRole('button',{name:/^ZM1 Zone Motor$/});
  await zone.waitFor();
  const [ab,bb,zb]=await Promise.all([a.boundingBox(),b.boundingBox(),zone.boundingBox()]);
  const target={x:(ab.x+ab.width/2+bb.x+bb.width/2)/2,y:(ab.y+ab.height/2+bb.y+bb.height/2)/2};
  await page.mouse.move(zb.x+zb.width/2,zb.y+zb.height/2);
  await page.mouse.down(); await page.mouse.move(target.x,target.y,{steps:12}); await page.mouse.up();
  await page.getByRole('button',{name:'Save drawing',exact:true}).click();
  let snapped;
  for(let i=0;i<20;i++){snapped=await readDrawing();if(snapped?.connections?.length===2)break;await page.waitForTimeout(250);}
  assert.equal(snapped.connections.length,2,'snap splits the run into two');
  assert.ok(snapped.connections.every(c=>c.from.itemId==='fixture-zone'||c.to.itemId==='fixture-zone'));
  await page.getByText('Zone 2',{exact:true}).first().waitFor();
  const labels=await page.locator('svg text').allTextContents(); console.log('Drawing SVG labels:',labels.map(x=>x.trim()).filter(Boolean));
  assert.equal(labels.filter(t=>/250\u00d8$/.test(t.trim())).length,1,'same size only displayed once across snapped zone');
  console.log('PASS: actual zone drag split and saved the duct, retained zone name, and removed duplicate size tags');
  await page.mouse.move(10,10);
  await page.getByRole('button',{name:'Export PDF',exact:true}).click();
  await page.getByRole('button',{name:'Make PDF',exact:true}).click();
  await page.waitForFunction(()=>window.__testPrintInvoked);
  const pdf=await page.pdf({printBackground:true,preferCSSPageSize:true});
  assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
  assert.ok(pdf.length>5000,'print output should contain the drawing');
  console.log('PASS: Export PDF opens the print workflow and creates a PDF');
  assert.deepEqual(errors,[]);
  console.log('PASS: saved BTO survives reload; no uncaught application errors');
} finally { await browser.close(); }