import test from 'node:test';
import assert from 'node:assert/strict';
import { ductLabelPosition, partPlacementAngle, placeConnectionTag, zoneAutomaticOffset } from '../src/lib/drawingAppearance.js';

test('new BTOs turn half a revolution relative to the plan', () => {
  assert.deepEqual([0, 90, 37, -37].map(angle => partPlacementAngle('bto', angle)), [180, 270, 217, 143]);
  assert.equal(partPlacementAngle('dbto', 37), 37);
});

test('duct size moves to the longest straight that clears the symbol', () => {
  const p = ductLabelPosition([{ x: 0, y: 0 }, { x: 120, y: 0 }], [{ x: 35, y: 0, r: 15 }], 28);
  assert.deepEqual(p, { x: 85, y: 0, ang: 0, len: 70 });
  assert.equal(ductLabelPosition([{ x: 0, y: 0 }, { x: 120, y: 0 }], [{ x: 60, y: 0, r: 80 }], 28), null);
});

test('inclined labels read upright and a vertical zone is named beside its duct', () => {
  const p = ductLabelPosition([{ x: 100, y: 100 }, { x: 0, y: 0 }], [], 30);
  assert.equal(p.ang, 45);
  const off = zoneAutomaticOffset(90, { uw: 26, uh: 18 }, 42, 10);
  assert.ok(Math.abs(off.dx) > 30);
  assert.ok(Math.abs(off.dy) < 0.001);
});

test('crowded duct tags retain essential size before optional length', () => {
  const pts = [{ x: 0, y: 0 }, { x: 45, y: 0 }];
  const tag = placeConnectionTag(pts, [], '250 diameter - 5.2m', '250', 10, 12);
  assert.equal(tag.text, '250');
  assert.ok(tag.position);
});

test('a short duct with an obstructed centre uses a clear outer label lane', () => {
  const pts = [{ x: 0, y: 0 }, { x: 50, y: 0 }];
  const tag = placeConnectionTag(pts, [{ x: 25, y: 0, r: 12 }], '250', '250', 10, 16);
  assert.equal(tag.text, '250');
  assert.ok(tag.position);
  assert.equal(Math.abs(tag.position.y), 18);
});