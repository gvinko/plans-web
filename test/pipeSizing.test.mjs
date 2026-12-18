import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { PAIR_COILS, UNIT_COIL } from '../src/data/pipeSizing.js';
import { PIPE_CHECKED, PIPE_DOCS, PIPE_WITHHELD, pipeSource } from '../src/data/pipeSources.js';

const size = (model) => PAIR_COILS[UNIT_COIL[model]].split(' - ')[0].replace(/'/g, '');

// Typed here from the makers' pages, not read from pipeSources.js, so one slip can't hide the other.
const CORRECTED = {
  'Lifefstyle ASTG09KMTC - 2.5kW R32': '1/4 x 3/8',
  'Lifefstyle ASTG12KMTC - 3.5kW R32': '1/4 x 3/8',
  'Lifefstyle ASTH18KMTD - 5kW R32': '1/4 x 1/2',
  'ARTH24KHTA 7.1kW High static Single Phase R32': '1/4 x 1/2',
  'ARTH30KHTA 8.5kW High static Single Phase R32': '3/8 x 5/8',
  'ARTH45KHTA 12.5kW High static Single Phase R32': '3/8 x 5/8',
  'ARTH60KHTA 15.5kW High static Single Phase R32': '3/8 x 5/8',
  'ARTH30KHTA-HP 8.5kW High Static Single Phase (HP) R32': '3/8 x 5/8',
  'ARTH45KHTA-HP 12.5kW High Static Single Phase (HP) R32': '3/8 x 5/8',
  'ARTH60KHTB 16kW High Static Single Phase (HP) R32': '3/8 x 5/8',
  'ARTH45KHTA-3PH 12.5kW High Static 3 Phase R32': '3/8 x 5/8',
  'ARTH60KHTA-3PH 15.5kW High Static 3 Phase R32': '3/8 x 5/8',
  'Fujitsu ARTH24KMTAP 7.1kW Mid Static Slimline Ducted R32': '1/4 x 1/2',
  'Fujitsu ARTH30KMTAP 8.5kW Mid Static Slimline Ducted R32': '3/8 x 5/8',
  'Fujitsu ARTH45KMTAP 12.5kW Mid Static Slimline Ducted R32': '3/8 x 5/8',
  'Actron Advance CRV13BS / EVV13BS - 13.0kW (1Ph)': '3/8 x 3/4',
  'Actron Advance CRV15BS / EVV15BS - 14.6kW (1Ph)': '3/8 x 3/4',
  'Actron Advance CRV13BT / EVV13BS - 13.0kW (3Ph)': '3/8 x 3/4',
  'Actron Advance CRV15BT / EVV15BS - 14.6kW (3Ph)': '3/8 x 3/4',
};

test('the 19 corrected models give the size in the maker’s document', () => {
  assert.equal(Object.keys(CORRECTED).length, 19);
  for (const [model, want] of Object.entries(CORRECTED)) {
    assert.equal(size(model), want, model);
    assert.ok(pipeSource(model), `${model} has a source`);
  }
});

// Corrected 18 Dec 2026. Typed here from the makers' pages, not read from pipeSources.js.
const CORRECTED_2 = {
  'Lifefstyle ASTH22KMTD - 6kW R32': '1/4 x 1/2',
  'Lifefstyle ASTH24KMTD - 7.1kW R32': '1/4 x 1/2',
  'Comfort ASTH24KNTA - 7.1kW R32': '1/4 x 1/2',
  'Comfort ASTH30KNTA - 8.5kW R32': '3/8 x 5/8',
  'ARTH24KMTAP-HP 7.1kW Mid Static Slimline (HP) R32': '1/4 x 1/2',
  'ARTH30KMTAP-HP 8.5kW Mid Static Slimline (HP) R32': '3/8 x 5/8',
  'Fujitsu ARTG36LHTA 10.5kW Single Phase R410a (OLD STOCK)': '3/8 x 5/8',
  'Fujitsu ARTG45LHTA 12.5kW Single Phase R410a (OLD STOCK)': '3/8 x 5/8',
  'Fujitsu ARTG45LHTAC COMPACT 12.5kW Single Phase R410a (OLD STOCK)': '3/8 x 5/8',
  'Daikin FDYAN85A-C2V 8.5kW Standard Single Phase': '3/8 x 5/8',
  'Daikin FDYAN125A-C2V 12.5kW Standard Single Phase': '3/8 x 5/8',
  'Daikin FDYAN160A-C2V 15.5kW Standard Single Phase': '3/8 x 5/8',
  'Daikin FDYAN85A-C2Y 8.5kW Standard 3 Phase': '3/8 x 5/8',
  'Daikin FDYAN125A-C2Y 12.5kW Standard 3 Phase': '3/8 x 5/8',
  'Daikin FDYAN160A-C2Y 15.5kW Standard 3 Phase': '3/8 x 5/8',
  'Daikin FDYA85A9-C2V 8.5kW Premium Single Phase': '3/8 x 5/8',
  'Daikin FDYA125A9-C2V 12.5kW Premium Single Phase': '3/8 x 5/8',
  'Daikin FDYA160A9-C2V 16.0kW Premium Single Phase': '3/8 x 5/8',
  'Daikin FBA85B-CC2V 8.5kW Slimline Single Phase': '3/8 x 5/8',
  'Daikin FBA85B-CC2Y 8.5kW Slimline 3 Phase': '3/8 x 5/8',
  'Daikin FBA85B-VC2V 8.5kW Premium Slimline Single Phase': '3/8 x 5/8',
  'Daikin FBA125B-VF2V 12.5kW Premium Slimline Single Phase': '3/8 x 5/8',
  'Daikin FBA85B-VC2Y 8.5kW Premium Slimline 3 Phase': '3/8 x 5/8',
  'Daikin FBA125B-VF2Y 12.5kW Premium Slimline 3 Phase': '3/8 x 5/8',
  'Daikin FDYBA71A-G2V 7.1kW Bulkhead Ducted': '1/4 x 1/2',
  'Mitsubishi PEAD-M60JAAD 6.0kW Low Profile Ducted (1Ph)': '1/4 x 5/8',
  'Mitsubishi PEA-M125YGAA 12.5kW Power Inverter (3Ph)': '3/8 x 5/8',
  'Mitsubishi PEA-M160YHAA 16.0kW Power Inverter (3Ph)': '3/8 x 3/4',
};
// The maker's size is not one of the coils (or only half known): the app must fill in nothing.
const NO_SIZE = [
  'Fujitsu ARTG65LHTA 18kW 3 Phase R410a', // 1/2 x 1
  'Mitsubishi PEA-M200YLAA 20.0kW Power Inverter (3Ph)', // 3/8 x 7/8
  'Mitsubishi PEA-M250YLAA 24.5kW Power Inverter (3Ph)', // 1/2 x 7/8
  'Actron Advance CRV19BT / EVV19BS - 19.0kW (3Ph)', // 3/8 x 7/8
  'Actron UltraSlim LRC100 / LRE100 - 10.5kW', // 3/8 liquid; gas not stated per model
];

test('the 28 models corrected on 18 Dec give the size in the maker’s document', () => {
  assert.equal(Object.keys(CORRECTED_2).length, 28);
  for (const [model, want] of Object.entries(CORRECTED_2)) {
    assert.equal(size(model), want, model);
    assert.ok(pipeSource(model), `${model} has a source`);
  }
});

test('where no coil matches the maker, no coil is filled in and the reason is recorded', () => {
  for (const model of NO_SIZE) {
    assert.ok(Object.hasOwn(UNIT_COIL, model), `${model} still listed, so saved drawings keep the name`);
    assert.equal(UNIT_COIL[model], null, model);
    assert.ok(PIPE_CHECKED[model]?.noCoil || PIPE_WITHHELD[model], model);
  }
  assert.equal(Object.values(UNIT_COIL).filter((v) => v === null).length, NO_SIZE.length);
});

test('every checked model has a source, and its mm sizes match the coil the app picks', () => {
  const inch = { 6.35: '1/4', 9.52: '3/8', 12.7: '1/2', 15.88: '5/8', 19.05: '3/4', 22.22: '7/8', 25.4: '1' };
  const web = ['fgComfort', 'fgLifestyleNext', 'fgAssist', 'meAP'];
  assert.equal(Object.keys(PIPE_CHECKED).length, 125);
  for (const [model, c] of Object.entries(PIPE_CHECKED)) {
    if (c.noCoil) assert.equal(UNIT_COIL[model], null, model);
    else assert.equal(size(model), `${inch[c.liquid]} x ${inch[c.gas]}`, model);
    assert.ok(PIPE_DOCS[c.doc]?.maker && PIPE_DOCS[c.doc].url.startsWith('https://'), model);
    assert.ok(c.indoor, model);
    assert.ok(c.page > 0 || web.includes(c.doc), `${model} has a page number`); // a web page has none
  }
});

test('the other 107 models are flagged as unchecked and their sizes are untouched', () => {
  const rest = Object.entries(UNIT_COIL).filter(([model]) => !pipeSource(model) && !PIPE_WITHHELD[model]);
  assert.equal(rest.length, 107);
  // Fingerprint of those 107 names and sizes; each is exactly as on main 091086e (checked 18 Dec 2026).
  // When a model is checked, add it to PIPE_CHECKED and update this and the count.
  assert.equal(createHash('sha256').update(JSON.stringify(rest)).digest('hex'), 'f117e10cf6cb04b53fd970f13aae9fdea252ac219dd8a2269164e4c579ad752b');
});

test('saved drawings still open on the same coils and model names', () => {
  // Drawings store the coil as its position in this list, and the unit by its full name.
  assert.deepEqual(PAIR_COILS.map((c) => c.split(' - ')[0]), ["1/4'' x 3/8''", "1/4'' x 1/2''", "1/4'' x 5/8''", "3/8'' x 5/8''", "3/8'' x 3/4''"]);
  assert.equal(Object.keys(UNIT_COIL).length, 233);
});

test('an unknown, blank or odd model name has no source', () => {
  for (const m of [undefined, null, '', 'toString', 'ARTH99']) assert.equal(pipeSource(m), '');
});

test('Mitsubishi MSZ-AP sizes from the maker’s spec table (18 Dec, evening): 42, 60, 71 and 80 corrected', () => {
  const want = { 25: '1/4 x 3/8', 35: '1/4 x 3/8', 42: '1/4 x 3/8', 50: '1/4 x 1/2', 60: '1/4 x 1/2', 71: '1/4 x 1/2', 80: '1/4 x 1/2' };
  for (const [n, sz] of Object.entries(want)) {
    const model = Object.keys(UNIT_COIL).find((m) => m.startsWith(`Mitsubishi MSZ-AP${n}VGKD2`));
    assert.equal(size(model), sz, model);
    assert.ok(pipeSource(model));
  }
  assert.equal(pipeSource('Mitsubishi MSZ-AP20VGD2 - 2.0kW AP Series'), '', 'not on the maker’s page, so still unchecked');
});
