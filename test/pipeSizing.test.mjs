import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { PAIR_COILS, UNIT_COIL } from '../src/data/pipeSizing.js';
import { PIPE_CHECKED, PIPE_DOCS, pipeSource } from '../src/data/pipeSources.js';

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

test('every checked model has a source, and its mm sizes match the coil the app picks', () => {
  const inch = { 6.35: '1/4', 9.52: '3/8', 12.7: '1/2', 15.88: '5/8', 19.05: '3/4' };
  assert.equal(Object.keys(PIPE_CHECKED).length, 37);
  for (const [model, c] of Object.entries(PIPE_CHECKED)) {
    assert.equal(size(model), `${inch[c.liquid]} x ${inch[c.gas]}`, model);
    assert.ok(PIPE_DOCS[c.doc]?.maker && PIPE_DOCS[c.doc].url.startsWith('https://'), model);
    assert.ok(c.indoor, model);
    assert.ok(c.page > 0 || c.doc === 'fgComfort', `${model} has a page number`); // a web page has none
  }
});

test('the other 196 models are flagged as unchecked and their sizes are untouched', () => {
  const rest = Object.entries(UNIT_COIL).filter(([model]) => !pipeSource(model));
  assert.equal(rest.length, 196);
  // Fingerprint of those 196 names and sizes as they were before the correction (main 091086e).
  // When a model is checked, add it to PIPE_CHECKED and update this and the count.
  assert.equal(createHash('sha256').update(JSON.stringify(rest)).digest('hex'), '11c56637fabc3ca0942776a6a080cfdacc1999d54e148e75a2f86a617793e9d8');
});

test('saved drawings still open on the same coils and model names', () => {
  // Drawings store the coil as its position in this list, and the unit by its full name.
  assert.deepEqual(PAIR_COILS.map((c) => c.split(' - ')[0]), ["1/4'' x 3/8''", "1/4'' x 1/2''", "1/4'' x 5/8''", "3/8'' x 5/8''", "3/8'' x 3/4''"]);
  assert.equal(Object.keys(UNIT_COIL).length, 233);
});

test('an unknown, blank or odd model name has no source', () => {
  for (const m of [undefined, null, '', 'toString', 'ARTH99']) assert.equal(pipeSource(m), '');
});
