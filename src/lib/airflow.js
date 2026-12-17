// Airflow stage 2: work out each sheet metal run's L/s from the outlets and grilles it feeds.
// The duct system is treated as a tree rooted at its unit (or fan). A run carries the sum of
// the terminals downstream of it — at its upstream end, which is what sizes the run.
// Pure functions, no React, so they can be tested on their own.

function explicitFlow(value) {
  if (value == null || (typeof value === 'string' && !value.trim())) return null;
  if (typeof value !== 'number' && typeof value !== 'string') return NaN;
  const lps = Number(value);
  return Number.isFinite(lps) && lps >= 0 ? lps : NaN;
}

const TERMINAL = new Set(['supplyTerm', 'returnTerm', 'exhaustTerm']);
const ROOT_ROLES = new Set(['unit', 'section']);
const ROOT_TYPES = new Set(['exhfan']);

// Room shares come from the load at a rule-of-thumb L/s per kW. The units on the plan set the
// real airflow, so scale the shares to it (same split the auto layout uses).
export function unitScale(unitsLps, loadKw, lpsPerKw) {
  const base = loadKw * lpsPerKw;
  return unitsLps > 0 && base > 0 ? unitsLps / base : 1;
}

/**
 * @param {{ sketch:any[], items:any[], connections?:any[], joins?:any[] }} d
 * @param {{ roleOf:(type:string)=>string, roomLps?:(item:any)=>number|null, unitLps?:(item:any)=>number }} o
 * @returns {{ runs: Map<string,{lps:number|null, outlets:number, missing:number, from:'auto'|'unresolved'}>, terminals: Map<string,{lps:number, source:'typed'|'room'|'unit'|null}>, allocationIssues:object[] }}
 */
export function networkAirflow({ sketch, items, connections = [], joins = [] }, { roleOf, roomLps, unitLps }) {
  const isService = (c) => c && (c.type === 'pipe' || c.type === 'drain' || c.type === 'power');
  const byId = new Map(items.map((i) => [i.id, i]));
  const adj = new Map();
  const link = (a, b) => {
    if (!a || !b || a === b) return;
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a).add(b);
    adj.get(b).add(a);
  };
  const runs = sketch.filter((s) => s.kind === 'smduct');
  const runsById = new Map(runs.map((s) => [s.id, s]));
  runs.forEach((s) => {
    const r = `r:${s.id}`;
    if (!adj.has(r)) adj.set(r, new Set());
    ['a', 'b'].forEach((k) => {
      const l = s[k];
      if (!l) return;
      if (l.kind === 'port' && byId.has(l.itemId)) link(r, `i:${l.itemId}`);
      else if ((l.kind === 'run' || l.kind === 'side') && runsById.has(l.id)) link(r, `r:${l.id}`);
    });
  });
  items.forEach((it) => { if (it.onRun?.id && runsById.has(it.onRun.id)) link(`r:${it.onRun.id}`, `i:${it.id}`); });
  connections.forEach((c) => { if (!isService(c) && !c.remove) link(`i:${c.from?.itemId}`, `i:${c.to?.itemId}`); });
  joins.forEach((j) => link(`i:${j.a?.itemId}`, `i:${j.b?.itemId}`));

  // Each terminal's own airflow: typed on the part, else its share of the room's load.
  const terminals = new Map();
  const allocationIssues = [];
  items.forEach((it) => {
    if (it.remove || !TERMINAL.has(roleOf(it.type))) return;
    const typed = explicitFlow(it.airflow);
    if (Number.isNaN(typed)) {
      allocationIssues.push({ code: 'invalid-flow', detail: 'Terminal airflow must be a finite, non-negative value.', itemId: it.id });
    }
    if (Number.isFinite(typed)) { terminals.set(it.id, { lps: typed, source: 'typed' }); return; }
    const share = roleOf(it.type) === 'supplyTerm' && roomLps ? Number(roomLps(it)) : 0;
    terminals.set(it.id, Number.isFinite(share) && share > 0 ? { lps: share, source: 'room' } : { lps: 0, source: null });
  });

  const out = new Map();
  const seen = new Set();
  // Walk each connected system once, from its root.
  const comps = [];
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const comp = [];
    const q = [start];
    seen.add(start);
    while (q.length) {
      const n = q.shift();
      comp.push(n);
      adj.get(n).forEach((m) => { if (!seen.has(m)) { seen.add(m); q.push(m); } });
    }
    comps.push(comp);
  }
  comps.forEach((comp) => {
    if (!comp.some((n) => n.startsWith('r:'))) return;
    const isRoot = (n) => {
      if (!n.startsWith('i:')) return false;
      const it = byId.get(n.slice(2));
      return it && !it.remove && (ROOT_ROLES.has(roleOf(it.type)) || ROOT_TYPES.has(it.type));
    };
    const roots = comp.filter(isRoot);
    const root = roots.find((n) => ROOT_ROLES.has(roleOf(byId.get(n.slice(2)).type))) || roots[0];
    if (!root) return; // no unit or fan in this system: can't tell which way air flows
    const flowOf = (n) => (n.startsWith('i:') ? terminals.get(n.slice(2)) : null);
    const roleAt = (n) => (n.startsWith('i:') ? roleOf(byId.get(n.slice(2))?.type) : null);
    const sumRole = (role) => comp.reduce((t, n) => t + (roleAt(n) === role ? flowOf(n)?.lps || 0 : 0), 0);
    const hasUnit = ROOT_ROLES.has(roleAt(root));
    let invalidCapacity = false;
    // Return grilles left blank share what the unit moves (else what's being supplied).
    if (hasUnit) {
      const blank = comp.filter((n) => roleAt(n) === 'returnTerm' && flowOf(n) && !flowOf(n).source);
      const capacities = roots.filter((n) => ROOT_ROLES.has(roleAt(n))).map((n) => explicitFlow(unitLps?.(byId.get(n.slice(2)))));
      invalidCapacity = capacities.some(Number.isNaN);
      if (invalidCapacity) allocationIssues.push({ code: 'invalid-flow', detail: 'Unit airflow must be finite and non-negative.', itemId: root.slice(2) });
      const moved = Math.max(0, ...capacities.filter(Number.isFinite));
      const left = (moved || sumRole('supplyTerm')) - sumRole('returnTerm');
      if (blank.length && left > 0) blank.forEach((n) => terminals.set(n.slice(2), { lps: left / blank.length, source: 'unit' }));
    }
    // A unit's louvre brings in what is supplied but not returned. Balanced, it's a design choice,
    // so there's no figure to give. A fan's louvre or cowl carries everything the fan moves.
    const total = hasUnit
      ? Math.max(0, sumRole('supplyTerm') - sumRole('returnTerm'))
      : comp.reduce((t, n) => t + (flowOf(n)?.lps || 0), 0);
    // Depth-first from the root; subtree sums give each run's flow.
    const parent = new Map([[root, null]]);
    const order = [];
    const stack = [root];
    while (stack.length) {
      const n = stack.pop();
      order.push(n);
      adj.get(n).forEach((m) => { if (!parent.has(m)) { parent.set(m, n); stack.push(m); } });
    }
    const sum = new Map();
    const count = new Map();
    const miss = new Map();
    const open = new Map(); // Outside-air intake or fan discharge downstream of each run.
    const containsExhaust = new Map();
    const containsOtherTerminal = new Map();
    const isOpen = (n) => n.startsWith('i:') && !byId.get(n.slice(2))?.remove && roleAt(n) === 'anyTerm';
    for (const n of order.slice().reverse()) {
      const outlets = isOpen(n) ? [n] : [];
      let otherTerminal = !!flowOf(n);
      let exhaust = n.startsWith('r:') && runsById.get(n.slice(2))?.air === 'exhaust';
      const children = [...adj.get(n)].filter((ch) => parent.get(ch) === n);
      for (const ch of children) {
        outlets.push(...open.get(ch));
        exhaust ||= containsExhaust.get(ch);
        otherTerminal ||= containsOtherTerminal.get(ch);
      }
      open.set(n, outlets);
      containsExhaust.set(n, exhaust);
      containsOtherTerminal.set(n, otherTerminal);
    }
    const outlets = open.get(root);
    const allocation = new Map();
    const inputs = new Map(outlets.map((n) => [n, [explicitFlow(byId.get(n.slice(2)).airflow)].filter((v) => v !== null)]));
    const issue = (code, detail) => allocationIssues.push({ code, detail, itemId: root.slice(2) });
    let unresolved = false;
    const mixedExhaust = hasUnit && comp.some((n) => (roleAt(n) === 'exhaustTerm' && flowOf(n)) || (containsExhaust.get(n) && open.get(n).length && n.startsWith('r:')));
    const cyclic = comp.reduce((edges, n) => edges + adj.get(n).size, 0) / 2 >= comp.length;
    const unknownBalance = invalidCapacity || !Number.isFinite(total) || comp.some((n) => flowOf(n) && (!flowOf(n).source || Number.isNaN(explicitFlow(byId.get(n.slice(2)).airflow))));
    if (outlets.length && hasUnit && sumRole('returnTerm') > sumRole('supplyTerm') && !unknownBalance) {
      unresolved = true;
      issue('reversed-balance', 'The connected return exceeds supply. Verify design flows before assigning outside air.');
    } else if (outlets.length && unknownBalance) {
      unresolved = true;
      issue('unresolved-balance', 'Complete the supply, return or exhaust terminal inputs before deriving branch airflow.');
    } else if (outlets.length && (roots.length !== 1 || cyclic || mixedExhaust)) {
      unresolved = true;
      issue('unresolved-network', 'Separate mixed exhaust and outside air, multiple sources, or looped ducts before calculating automatic branch airflow.');
    } else if (outlets.length) {
      let flagged = false;
      const aggregates = [];
      for (const n of comp) {
        if (!n.startsWith('r:') || !open.get(n).length || containsOtherTerminal.get(n)) continue;
        const flow = explicitFlow(runsById.get(n.slice(2)).ls);
        // A saved run value of zero is the editor's existing automatic-flow sentinel.
        if (flow === null || flow === 0) continue;
        if (open.get(n).length === 1) inputs.get(open.get(n)[0]).push(flow);
        else aggregates.push([open.get(n), flow]);
      }
      const unknown = [];
      const tolerance = 0.000001;
      for (const n of outlets) {
        const values = inputs.get(n);
        if (!values.length) { unknown.push(n); continue; }
        if (values.some((v) => !Number.isFinite(v) || Math.abs(v - values[0]) > tolerance)) {
          issue('invalid-flow', 'A branch has conflicting or invalid outlet/run airflow inputs.');
          flagged = true;
          continue;
        }
        allocation.set(n, values[0]);
      }
      const known = [...allocation.values()].reduce((a, b) => a + b, 0);
      const remainder = total - known;
      if (remainder < -tolerance) {
        issue('excess-flow', `Branch inputs total ${known.toFixed(1)} L/s, above the ${total.toFixed(1)} L/s balance.`);
        flagged = true;
      } else if (unknown.length === 1 && !flagged && total > 0) {
        allocation.set(unknown[0], Math.max(0, remainder));
      } else if (unknown.length && total > 0) {
        issue('unresolved-flow', `${unknown.length} branches need design inputs. Unallocated balance: ${Math.max(0, remainder).toFixed(1)} L/s.`);
        unresolved = true;
      } else if (!unknown.length && remainder > tolerance) {
        issue('insufficient-flow', `Branch inputs leave ${remainder.toFixed(1)} L/s below the required balance.`);
        flagged = true;
      }
      for (const [descendants, flow] of aggregates) {
        const confirmed = descendants.reduce((lps, n) => lps + (allocation.get(n) ?? 0), 0);
        if (!Number.isFinite(flow) || flow > total + tolerance || flow < confirmed - tolerance
          || (descendants.every((n) => allocation.has(n)) && Math.abs(confirmed - flow) > tolerance)) {
          issue('inconsistent-flow', 'A shared duct airflow disagrees with its branches or the system balance.');
          flagged = true;
        }
      }
      if (flagged) {
        allocation.clear(); // Keep entered values in the drawing, but do not publish derived values.
        unresolved = true;
      }
    }
    for (let k = order.length - 1; k >= 0; k -= 1) {
      const n = order[k];
      const f = flowOf(n);
      let s = f?.lps || 0;
      let c = f ? 1 : 0;
      let m = f && !(f.lps > 0) ? 1 : 0;
      adj.get(n).forEach((ch) => {
        if (parent.get(ch) !== n) return;
        s += sum.get(ch) || 0;
        c += count.get(ch) || 0;
        m += miss.get(ch) || 0;
      });
      sum.set(n, s);
      count.set(n, c);
      miss.set(n, m);
      if (n.startsWith('r:')) {
        if (c) out.set(n.slice(2), { lps: Math.round(s), outlets: c, missing: m, from: 'auto' });
        else if (open.get(n).length) {
          const downstream = open.get(n);
          if (downstream.every((end) => allocation.has(end))) {
            out.set(n.slice(2), { lps: downstream.reduce((value, end) => value + allocation.get(end), 0), outlets: downstream.length, missing: 0, from: 'auto' });
          } else if (unresolved) {
            out.set(n.slice(2), { lps: null, outlets: downstream.length, missing: downstream.filter((end) => !allocation.has(end)).length, from: 'unresolved' });
          }
        }
      }
    }
  });
  return { runs: out, terminals, allocationIssues };
}
