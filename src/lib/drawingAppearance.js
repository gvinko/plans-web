import { normDeg, rotatePt } from './angle.js';

// Architectural linework stays neutral so HVAC symbols and ducts stand out.
export const DRAWING_INK = '#334155';

export function zoneAreaStyle(selected = false) {
  return {
    backgroundColor: 'transparent',
    border: selected ? '3px dashed #2563eb' : '2px dashed #94a3b8',
  };
}

export function roomDraftStyle() {
  return { fill: 'none', stroke: DRAWING_INK, strokeWidth: 3, strokeDasharray: '8 5' };
}

export function ductCornerRadius({ width = 0, inv = 1, isSheet = false, scaled = false, isFlex = false, hasBends = false } = {}) {
  // A scaled sheet-metal run must retain square engineered corners.
  if (isSheet && scaled) return 0;
  if (!isFlex) return hasBends ? 6 : 10;
  const viewScale = Number.isFinite(inv) && inv > 0 ? inv : 1;
  const ductWidth = Number.isFinite(width) && width > 0 ? width : 0;
  return Math.max(10 * viewScale, Math.min(ductWidth * 1.5, 45 * viewScale));
}

export function partPlacementAngle(type, planAngle) {
  return type === 'zonearea' ? 0 : normDeg(planAngle + (type === 'bto' ? 180 : 0));
}

export function zoneAutomaticOffset(angle, box, labelWidth, fontSize) {
  let [nx, ny] = rotatePt(0, 1, angle);
  // Prefer below horizontal ducts and to the right of vertical ducts.
  if (ny < -0.001 || (Math.abs(ny) <= 0.001 && nx < 0)) {
    nx = -nx;
    ny = -ny;
  }
  const distance = box.uh / 2 + Math.abs(nx) * labelWidth / 2 + Math.abs(ny) * fontSize / 2 + 5;
  return { dx: nx * distance, dy: ny * distance };
}

// Middle of the longest stretch of a run that no fitted part (fan, damper...) covers, for its size label.
// Blocks describe the occupied space around each symbol or annotation.
export function ductLabelPosition(pts, blocks, minLength, offset = 0) {
  let best = null;
  for (let i = 1; i < pts.length; i += 1) {
    const a = pts[i - 1];
    const b = pts[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (!len) continue;
    const ux = (b.x - a.x) / len;
    const uy = (b.y - a.y) / len;
    let ang = (Math.atan2(uy, ux) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    const [ox, oy] = rotatePt(0, offset, ang);
    const x = a.x + ox;
    const y = a.y + oy;
    const cuts = blocks
      .map((k) => ({ t: (k.x - x) * ux + (k.y - y) * uy, off: Math.abs(-(k.x - x) * uy + (k.y - y) * ux), r: k.r }))
      .filter((k) => k.off < k.r + 1 && k.t > -k.r && k.t < len + k.r)
      .map((k) => [Math.max(0, k.t - k.r), Math.min(len, k.t + k.r)])
      .sort((p, q) => p[0] - q[0]);
    let at = 0;
    const gaps = [];
    cuts.forEach(([c0, c1]) => { if (c0 > at) gaps.push([at, c0]); at = Math.max(at, c1); });
    if (at < len) gaps.push([at, len]);
    gaps.forEach(([g0, g1]) => {
      if (g1 - g0 >= minLength && (!best || g1 - g0 > best.len)) {
        const m = (g0 + g1) / 2;
        best = { len: g1 - g0, x: x + ux * m, y: y + uy * m, ang };
      }
    });
  }
  return best;
}

// Keep essential size/status visible on short or crowded runs without putting
// the text over a fitting. Try the centre first, then the clear outer lanes.
export function placeConnectionTag(pts, blocks, text, compactText, fontSize, ductWidth, detailed = false) {
  const width = (label) => label.length * fontSize * 0.65 + fontSize;
  const outer = ductWidth / 2 + fontSize;
  const labels = detailed
    ? [[text, 0], [text, -outer], [text, outer], [compactText, 0], [compactText, -outer], [compactText, outer]]
    : [[text, 0], [compactText, 0], [compactText, -outer], [compactText, outer]];
  for (const [label, offset] of labels) {
    const position = ductLabelPosition(pts, blocks, width(label), offset);
    if (position) return { text: label, position };
  }
  return { text: compactText, position: null };
}