// Opens a drawing saved before the pipe-size correction and checks what the app makes of it.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
import assert from 'node:assert/strict';
const base = process.env.DP_TEST_URL || 'http://127.0.0.1:18749';
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const browser = await chromium.launch({ headless: true, ...(process.env.DP_BROWSER_EXE ? { executablePath: process.env.DP_BROWSER_EXE } : {}) });
try {
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1050 } });
  await ctx.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base);
  const job = 'Pipe size synthetic test';
  await page.getByPlaceholder('Customer name').fill(job);
  await page.getByPlaceholder('Suburb').fill('Test');
  await page.getByRole('button', { name: 'New project', exact: true }).click();
  const open = () => page.getByRole('button', { name: new RegExp(`^${job}`) }).click();
  await open();
  await page.getByRole('button', { name: 'Save drawing', exact: true }).waitFor();

  const store = (drawing) => page.evaluate(async (text) => {
    const db = await new Promise((r) => { const q = indexedDB.open('ductplanner'); q.onsuccess = () => r(q.result); });
    const rows = await new Promise((r) => { const q = db.transaction('plan_pages').objectStore('plan_pages').getAll(); q.onsuccess = () => r(q.result); });
    if (text) await new Promise((res, rej) => { const tx = db.transaction('plan_pages', 'readwrite'); tx.objectStore('plan_pages').put({ ...rows[0], drawingJson_c: text }); tx.oncomplete = res; tx.onerror = rej; });
    db.close();
    return text || rows[0].drawingJson_c;
  }, drawing);

  const pair = (n, model, y) => [
    { id: `in${n}`, type: 'indoor', cx: 700, cy: y, rot: 0, spec: { model } },
    { id: `out${n}`, type: 'outdoor', cx: 300, cy: y, rot: 0, spec: {} },
  ];
  const run = (n, extra = {}) => ({ id: `run${n}`, type: 'pipe', from: { itemId: `in${n}`, portId: 'ref' }, to: { itemId: `out${n}`, portId: 'ref' }, ...extra });
  const saved = JSON.stringify({
    items: [
      ...pair(1, 'ARTH45KHTA 12.5kW High static Single Phase R32', 150), // was 1/4 x 3/8
      ...pair(2, 'Mitsubishi MSZ-AP20VGD2 - 2.0kW AP Series', 400), // not checked (MSZ-AP71 was checked 18 Dec)
      ...pair(3, 'ARTH45KHTA 12.5kW High static Single Phase R32', 650), // coil picked by hand
      ...pair(4, 'Mitsubishi PEA-M200YLAA 20.0kW Power Inverter (3Ph)', 900), // maker's 3/8 x 7/8 is not a coil: none filled in
    ],
    connections: [run(1), run(2), run(3, { coil: 1 }), run(4)], joins: [], sketch: [], scale: { pxPerM: 50 },
  });
  await store(saved);
  await page.reload();
  await open();
  await page.locator('path[stroke="#7c2d12"]').nth(3).waitFor();

  const labels = (await page.locator('svg text').allTextContents()).map((t) => t.trim());
  const sizes = labels.filter((t) => /^\d\/\d"x\d\/\d"/.test(t)).map((t) => t.split(' ')[0]).sort();
  assert.deepEqual(sizes, ['1/4"x1/2"', '1/4"x3/8"', '3/8"x5/8"']);
  console.log('PASS: a checked unit takes the corrected coil; a coil picked by hand is kept');
  assert.equal(await store(), saved);
  console.log('PASS: opening the drawing does not change what was saved');

  const text = () => page.locator('body').innerText();
  const pick = async (n) => { await page.locator('path[stroke="transparent"][stroke-width="18"]').nth(n).dispatchEvent('pointerdown', { button: 0, pointerType: 'mouse', isPrimary: true }); await page.getByText('Pair coil', { exact: true }).waitFor(); };
  await pick(0);
  assert.match(await text(), /Size from Fujitsu General, .*page 24\./);
  assert.doesNotMatch(await text(), /Not checked against the maker/);
  await pick(1);
  await page.getByText('Not checked against the maker’s manual.', { exact: false }).waitFor();
  if (process.env.DP_EVIDENCE_DIR) await page.screenshot({ path: `${process.env.DP_EVIDENCE_DIR}/pipe-unchecked.png` });
  await pick(2);
  assert.doesNotMatch(await text(), /Not checked against the maker|Size from Fujitsu/);
  await pick(3);
  assert.match(await text(), /No coil filled in\. Mitsubishi Electric.*: 3\/8 x 7\/8\..*25\.4 mm/s);
  assert.doesNotMatch(await text(), /Not checked against the maker/);
  if (process.env.DP_EVIDENCE_DIR) await page.screenshot({ path: `${process.env.DP_EVIDENCE_DIR}/pipe-no-coil.png` });
  console.log('PASS: the run panel names the source, says the size is not checked, or says why no coil is filled in');

  await page.keyboard.press('Escape');
  await page.mouse.click(5, 1040);
  const tabs = page.getByRole('button', { name: /^(Checks|Equipment|List|Parts list|BOM)/ });
  const seen = [];
  for (let i = 0; i < await tabs.count(); i++) { await tabs.nth(i).click().catch(() => {}); seen.push(await text()); }
  const all = seen.join('\n');
  assert.equal((all.match(/: confirm the pipe size/g) || []).length > 0, true, 'Checks lists the unchecked size');
  assert.match(all, /confirm size in the unit manual: MSZ-AP20VGD2/);
  assert.match(all, /Pair coil — size unknown/);
  console.log('PASS: Checks and the equipment list ask for the unchecked size to be confirmed');
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
