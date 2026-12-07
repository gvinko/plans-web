import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.DP_TEST_URL;
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true, acceptDownloads: true });
const out = process.env.DP_EVIDENCE_DIR;
if (out) {
  await mkdir(out, { recursive: true });
  await ctx.tracing.start({ screenshots: true, snapshots: true });
}
try {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (/violates the following content security policy/i.test(message.text())) errors.push(message.text());
  });
  await page.addInitScript(() => {
    window.printCount = 0;
    window.print = () => { window.printCount++; };
  });
  const initial = await page.goto(base);
  assert.ok(initial.headers()['content-security-policy']);
  for (const [asset, type] of [['favicon.svg', 'image/svg+xml'], ['thumbnail.png', 'image/png']]) {
    const response = await page.request.get(base + '/' + asset);
    assert.equal(response.status(), 200);
    assert.match(response.headers()['content-type'], new RegExp('^' + type.replace('+','[+]')));
  }
  await page.getByPlaceholder('Customer name').fill('Synthetic repair acceptance');
  await page.getByPlaceholder('Suburb').fill('Fixture');
  await page.getByRole('button', { name: 'New project', exact: true }).click();
  const project = page.getByRole('button', { name: /^Synthetic repair acceptance/ });
  await project.waitFor();
  await page.evaluate(async () => {
    const db = await new Promise(resolve => { const r = indexedDB.open('ductplanner'); r.onsuccess = () => resolve(r.result); });
    const fixture = {
      items: [{ id: 'transition', type: 'transition', cx: 630, cy: 330, rot: 0 }],
      connections: [], joins: [], scale: { pxPerM: 50 }, showFab: true,
      sketch: [
        { id:'round',kind:'smduct',w:300,h:300,ls:450,mat:'spiral',pts:[{x:100,y:100},{x:350,y:100}] },
        { id:'rect',kind:'smduct',w:300,h:300,ls:450,mat:'sheet',pts:[{x:100,y:220},{x:350,y:220}] },
        { id:'shoe',kind:'smduct',w:250,h:150,mat:'sheet',a:{kind:'side',id:'rect',seg:0,t:0.5},pts:[{x:225,y:220},{x:225,y:350}] },
      ],
    };
    await new Promise((resolve,reject) => {
      const tx = db.transaction('plan_pages','readwrite');
      const store = tx.objectStore('plan_pages');
      const rows = store.getAll();
      rows.onsuccess = () => { const [row] = rows.result; store.put({ ...row, drawingJson_c:JSON.stringify(fixture) }); };
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error);
    });
    db.close();
  });
  await page.reload();
  await project.click();
  const save = page.getByRole('button',{name:'Save drawing',exact:true});
  const pick = page.getByRole('button',{name:'Pick slip',exact:true});
  for (const button of [save,pick]) {
    await button.waitFor();
    const box = await button.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= 768, 'tablet toolbar remains inside the viewport');
  }
  if (out) await page.screenshot({path:join(out,'tablet-768.png')});
  await pick.click();
  await page.getByRole('dialog').getByText('Pick slip',{exact:true}).waitFor();
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 1600, height: 1000 });
  const round = page.getByRole('button',{name:'Sheet metal run 300Ø',exact:true});
  await round.focus();
  await page.keyboard.press('Enter');
  await page.getByText('Ø300 at 450 L/s:',{exact:false}).waitFor();
  assert.match(await page.getByText('6.4 m/s',{exact:false}).first().textContent(), /6\.4 m\/s/);
  const suggestion = page.getByRole('button',{name:/^Use Ø[3-9]\d\d/});
  await suggestion.waitFor();
  await page.getByRole('button',{name:/^Checks/}).click();
  await page.getByText(/Ø300 at 450 L\/s exceeds sizing limits/).waitFor();
  await page.getByText(/300\/300 at 450 L\/s.*5\.0 m\/s/).waitFor();
  if (out) await page.screenshot({path:join(out,'duct-sizing-checks.png')});
  await round.focus();
  await page.keyboard.press('Enter');
  await suggestion.click();
  assert.equal(await round.count(),0);
  await page.getByRole('button',{name:'Save drawing',exact:true}).click();

  const job = page.waitForEvent('download');
  await page.getByRole('button',{name:'DXF',exact:true}).click();
  const dxf = await job;
  const { readFile } = await import('node:fs/promises');
  const text = await readFile(await dxf.path(),'utf8');
  assert.match(text, /TR1 [^\n]+ -> [^\n]+/);
  assert.doesNotMatch(text, /[^\x00-\x7F]/);
  assert.equal((text.match(/\nLINE\n8\nDUCT-SM-FIT\n/g)||[]).length,4);

  for (const [action, variant] of [['Make PDF','drafting'],['Customer plan','soft']]) {
    const before = await page.evaluate(() => window.printCount);
    await page.getByRole('button',{name:'Export PDF',exact:true}).click();
    await page.getByRole('button',{name:action,exact:true}).click();
    await page.waitForFunction((n) => window.printCount > n,before);
    if (action === 'Customer plan') {
      await page.emulateMedia({ media: 'print' });
      await page.getByText('No new equipment, outlets or zones are listed for this drawing.', { exact: true }).waitFor();
      await page.emulateMedia({ media: 'screen' });
    }
    assert.equal(await page.locator('[aria-pressed="true"][aria-label^="Sheet metal run"]').count(),0);
    const symbol=page.locator('[data-fitting-icon="'+variant+'-reducer"]');
    await symbol.evaluate(node => node.decode());
    assert.ok(await symbol.evaluate(node => node.naturalWidth > 0));
    const pdf=await page.pdf({ printBackground:true, preferCSSPageSize:true });
    assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
    if (out) await writeFile(join(out,variant+'-print.pdf'),pdf);
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: preview headers, tablet controls, round sizing and recommendation, inferred DXF shoe and both approved print legends');
} finally {
  if (out) await ctx.tracing.stop({ path:join(out,'repair-trace.zip') });
  await browser.close();
}
