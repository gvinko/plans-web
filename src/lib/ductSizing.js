// Straight-duct estimate only. Fitting losses and available fan pressure are separate.
export const SM_SIZING = {
  standard: { label: 'Standard (1.0 Pa/m, max 6 m/s)', pa: 1.0, vmax: 6 },
  quiet: { label: 'Quiet (0.8 Pa/m, max 4 m/s)', pa: 0.8, vmax: 4 },
};

export function rectangularEquivalentDiameter(w, h) {
  return Math.round(1.3 * (w * h) ** 0.625 / (w + h) ** 0.25);
}

export function ductDimensionsLabel({ w, h }, round) {
  return round ? 'Ø' + w : w + '/' + h;
}

export function assessDuctSizing(lps, { w, h }, mode = 'standard', round = false) {
  const q = Number(lps) / 1000;
  if (!Number.isFinite(q) || q <= 0 || !Number.isFinite(w) || w <= 0
      || (!round && (!Number.isFinite(h) || h <= 0))) return null;
  const area = round ? Math.PI * (w / 1000) ** 2 / 4 : w * h / 1e6;
  // Preserve the rectangular friction approximation. A round duct uses its actual diameter.
  const d = (round ? w : rectangularEquivalentDiameter(w, h)) / 1000;
  const velocity = q / area;
  const equivalentVelocity = q / (Math.PI * d * d / 4);
  const re = equivalentVelocity * d / 1.5e-5;
  const f = 0.11 * (0.00009 / d + 68 / re) ** 0.25;
  const fr = f >= 0.018 ? f : 0.85 * f + 0.0028;
  const pa = fr / d * (1.2 * equivalentVelocity ** 2 / 2);
  const rule = SM_SIZING[mode] || SM_SIZING.standard;
  return { v: velocity, pa, over: velocity > rule.vmax || pa > rule.pa * 1.15 };
}

export function smSuggest(lps, mode = 'standard', { round = false } = {}) {
  const rule = SM_SIZING[mode] || SM_SIZING.standard;
  const accepts = (result) => result && result.pa <= rule.pa && result.v <= rule.vmax;
  if (round) {
    for (let w = 100; w <= 1200; w += 50) {
      const result = assessDuctSizing(lps, { w }, mode, true);
      if (accepts(result)) return [{ w, h: w, ...result }];
    }
    return [];
  }
  return [200, 250, 300, 350, 400, 450, 500, 600].flatMap((h) => {
    for (let w = Math.max(100, Math.ceil(h / 100) * 50); w <= h * 4; w += 50) {
      const result = assessDuctSizing(lps, { w, h }, mode);
      if (accepts(result)) return [{ w, h, ...result }];
    }
    return [];
  });
}
