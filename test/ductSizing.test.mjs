import test from 'node:test';
import assert from 'node:assert/strict';
import { assessDuctSizing, smSuggest } from '../src/lib/ductSizing.js';

test('production sizing and warning use the actual section area', () => {
  const rect = assessDuctSizing(450, { w: 300, h: 300 });
  const spiral = assessDuctSizing(450, { w: 300 }, 'standard', true);
  assert.equal(rect.v, 5);
  assert.ok(Math.abs(spiral.v - 6.3661977237) < 1e-9);
  assert.equal(spiral.over, true);
  assert.ok(spiral.pa > rect.pa);
  const [recommendation] = smSuggest(450, 'standard', { round: true });
  assert.ok(recommendation.w > 300);
  assert.equal(recommendation.w, recommendation.h);
  assert.equal(assessDuctSizing(450, recommendation, 'standard', true).over, false);
  assert.ok(smSuggest(450).some(({ w, h }) => w !== h));
  assert.equal(assessDuctSizing(Infinity, { w: 300 }, 'standard', true), null);
});
