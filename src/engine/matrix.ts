/**
 * Two-player, two-action games in normal form.
 *
 * A[i][j] is the row player's payoff and B[i][j] the column player's payoff when
 * the row player picks row i and the column player picks column j.
 * p = probability that the row player picks row 0; q = probability that the column player picks column 0.
 */
export type M2 = [[number, number], [number, number]];
export interface Game {
  A: M2;
  B: M2;
}

export const EPS = 1e-9;
const sgn = (x: number) => (x > EPS ? 1 : x < -EPS ? -1 : 0);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function isValid(g: Game): boolean {
  return [...g.A.flat(), ...g.B.flat()].every((x) => Number.isFinite(x));
}

/** Expected payoffs [row, column] under independent mixing. */
export function expected(g: Game, p: number, q: number): [number, number] {
  const w = [
    [p * q, p * (1 - q)],
    [(1 - p) * q, (1 - p) * (1 - q)],
  ];
  let u = 0;
  let v = 0;
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++) {
      u += w[i][j] * g.A[i][j];
      v += w[i][j] * g.B[i][j];
    }
  return [u, v];
}

/** Row player's payoff advantage of row 0 over row 1 when the column player mixes q. */
export const rowAdvantage = (g: Game, q: number) => q * (g.A[0][0] - g.A[1][0]) + (1 - q) * (g.A[0][1] - g.A[1][1]);
/** Column player's payoff advantage of column 0 over column 1 when the row player mixes p. */
export const colAdvantage = (g: Game, p: number) => p * (g.B[0][0] - g.B[0][1]) + (1 - p) * (g.B[1][0] - g.B[1][1]);

export interface BestResponses {
  /** row[j] = rows that are best responses to column j (ties give both). */
  row: [number[], number[]];
  /** col[i] = columns that are best responses to row i. */
  col: [number[], number[]];
}

export function bestResponses(g: Game): BestResponses {
  const pick = (x: number, y: number) => (sgn(x - y) > 0 ? [0] : sgn(x - y) < 0 ? [1] : [0, 1]);
  return {
    row: [pick(g.A[0][0], g.A[1][0]), pick(g.A[0][1], g.A[1][1])],
    col: [pick(g.B[0][0], g.B[0][1]), pick(g.B[1][0], g.B[1][1])],
  };
}

/** Every pure-strategy Nash equilibrium as [row, column]; weak (tied) equilibria are included. */
export function pureNash(g: Game): [number, number][] {
  const br = bestResponses(g);
  const out: [number, number][] = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (br.row[j].includes(i) && br.col[i].includes(j)) out.push([i, j]);
  return out;
}

/** A pure equilibrium is strict when each player's action is the unique best response. */
export function isStrict(g: Game, i: number, j: number): boolean {
  const br = bestResponses(g);
  return br.row[j].length === 1 && br.row[j][0] === i && br.col[i].length === 1 && br.col[i][0] === j;
}

export type DominanceKind = 'strict' | 'weak' | 'equivalent' | 'none';
export interface Dominance {
  kind: DominanceKind;
  /** The dominant action (0 or 1) when kind is 'strict' or 'weak'. */
  action?: number;
}

function dominance(x0: number, x1: number, y0: number, y1: number): Dominance {
  // (x0, x1) are the payoffs of action 0 against the opponent's two actions; (y0, y1) those of action 1.
  const d0 = sgn(x0 - y0);
  const d1 = sgn(x1 - y1);
  if (d0 === 0 && d1 === 0) return { kind: 'equivalent' };
  if (d0 > 0 && d1 > 0) return { kind: 'strict', action: 0 };
  if (d0 < 0 && d1 < 0) return { kind: 'strict', action: 1 };
  if (d0 >= 0 && d1 >= 0) return { kind: 'weak', action: 0 };
  if (d0 <= 0 && d1 <= 0) return { kind: 'weak', action: 1 };
  return { kind: 'none' };
}

export function dominanceOf(g: Game): { row: Dominance; col: Dominance } {
  return {
    row: dominance(g.A[0][0], g.A[0][1], g.A[1][0], g.A[1][1]),
    col: dominance(g.B[0][0], g.B[1][0], g.B[0][1], g.B[1][1]),
  };
}

export interface MixedCandidate {
  /** Column mix that makes the ROW player indifferent (undefined when the denominator is zero). */
  q?: number;
  /** Row mix that makes the COLUMN player indifferent. */
  p?: number;
  qDenominatorZero: boolean;
  pDenominatorZero: boolean;
  /** True when both values exist and lie strictly inside (0, 1): a fully mixed equilibrium. */
  interior: boolean;
}

/**
 * The textbook indifference formulas. They are candidates only: `equilibria` decides
 * what is actually an equilibrium, including every degenerate case.
 */
export function mixedCandidate(g: Game): MixedCandidate {
  const [[a, b], [c, d]] = g.A;
  const [[e, f], [gg, h]] = g.B;
  const dq = a - b - c + d;
  const dp = e - f - gg + h;
  const q = sgn(dq) === 0 ? undefined : (d - b) / dq;
  const p = sgn(dp) === 0 ? undefined : (h - gg) / dp;
  const inside = (x?: number) => x !== undefined && x > EPS && x < 1 - EPS;
  return { q, p, qDenominatorZero: q === undefined, pDenominatorZero: p === undefined, interior: inside(q) && inside(p) };
}

export interface Pt {
  p: number;
  q: number;
}
export type Component =
  | { type: 'point'; at: Pt; pure: boolean }
  | { type: 'segment'; from: Pt; to: Pt }
  /** Every strategy profile is an equilibrium (both players are always indifferent). */
  | { type: 'all' };

type Interval = [number, number] | null;

/** {x in [0,1] : x*m1 + (1-x)*m0 >= 0} for a linear function with value m1 at x=1 and m0 at x=0. */
function geInterval(m1: number, m0: number): Interval {
  const s1 = sgn(m1);
  const s0 = sgn(m0);
  if (s1 >= 0 && s0 >= 0) return [0, 1];
  if (s1 < 0 && s0 < 0) return null;
  const root = clamp01(m0 / (m0 - m1));
  return s1 > 0 ? [root, 1] : s0 > 0 ? [0, root] : s1 === 0 ? [1, 1] : [0, 0];
}

type Zero = { kind: 'all' } | { kind: 'none' } | { kind: 'at'; x: number };
function zeroSet(m1: number, m0: number): Zero {
  const s1 = sgn(m1);
  const s0 = sgn(m0);
  if (s1 === 0 && s0 === 0) return { kind: 'all' };
  if (s1 === 0) return { kind: 'at', x: 1 };
  if (s0 === 0) return { kind: 'at', x: 0 };
  if (s1 === s0) return { kind: 'none' };
  return { kind: 'at', x: m0 / (m0 - m1) };
}

const intersect = (a: Interval, b: Interval): Interval => {
  if (!a || !b) return null;
  const lo = Math.max(a[0], b[0]);
  const hi = Math.min(a[1], b[1]);
  return lo > hi + EPS ? null : [lo, Math.max(lo, hi)];
};
/** Best-response set of a player who strictly prefers action 0 when adv > 0. As an interval of the probability of action 0. */
const brInterval = (adv: number): Interval => (sgn(adv) > 0 ? [1, 1] : sgn(adv) < 0 ? [0, 0] : [0, 1]);

/**
 * The complete set of Nash equilibria of a 2x2 game, by support enumeration:
 * isolated points, line segments of equilibria, or the whole strategy square.
 * A finite game always has at least one equilibrium, so the result is never empty.
 */
export function equilibria(g: Game): Component[] {
  const [[a, b], [c, d]] = g.A;
  const [[e, f], [gg, h]] = g.B;
  const zr = zeroSet(a - c, b - d); // q values at which the row player is indifferent
  const zc = zeroSet(e - f, gg - h); // p values at which the column player is indifferent
  if (zr.kind === 'all' && zc.kind === 'all') return [{ type: 'all' }];

  const segs: { from: Pt; to: Pt }[] = [];
  const pts: Pt[] = [];
  const add = (from: Pt, to: Pt) => {
    if (Math.abs(from.p - to.p) + Math.abs(from.q - to.q) < 1e-7) pts.push(from);
    else segs.push({ from, to });
  };

  // Row player pure on row 0 (p = 1): needs rowAdvantage(q) >= 0 and q a best response to p = 1.
  const e1 = intersect(geInterval(a - c, b - d), brInterval(e - f));
  if (e1) add({ p: 1, q: e1[0] }, { p: 1, q: e1[1] });
  // p = 0: needs rowAdvantage(q) <= 0.
  const e0 = intersect(geInterval(c - a, d - b), brInterval(gg - h));
  if (e0) add({ p: 0, q: e0[0] }, { p: 0, q: e0[1] });
  // Column player pure on column 0 (q = 1).
  const f1 = intersect(geInterval(e - f, gg - h), brInterval(a - c));
  if (f1) add({ p: f1[0], q: 1 }, { p: f1[1], q: 1 });
  // q = 0.
  const f0 = intersect(geInterval(f - e, h - gg), brInterval(b - d));
  if (f0) add({ p: f0[0], q: 0 }, { p: f0[1], q: 0 });

  // Both players mix strictly: each must be indifferent.
  const inside = (z: Zero): z is { kind: 'at'; x: number } => z.kind === 'at' && z.x > EPS && z.x < 1 - EPS;
  if (inside(zr) && inside(zc)) pts.push({ p: zc.x, q: zr.x });
  else if (inside(zr) && zc.kind === 'all') add({ p: 0, q: zr.x }, { p: 1, q: zr.x });
  else if (zr.kind === 'all' && inside(zc)) add({ p: zc.x, q: 0 }, { p: zc.x, q: 1 });

  const same = (x: Pt, y: Pt) => Math.abs(x.p - y.p) < 1e-7 && Math.abs(x.q - y.q) < 1e-7;
  const onSeg = (x: Pt, s: { from: Pt; to: Pt }) => {
    const len = Math.hypot(s.to.p - s.from.p, s.to.q - s.from.q);
    const d1 = Math.hypot(x.p - s.from.p, x.q - s.from.q);
    const d2 = Math.hypot(x.p - s.to.p, x.q - s.to.q);
    return Math.abs(d1 + d2 - len) < 1e-7;
  };
  const uniqSegs = segs.filter((s, i) => !segs.some((o, k) => k < i && ((same(s.from, o.from) && same(s.to, o.to)) || (same(s.from, o.to) && same(s.to, o.from)))));
  const uniqPts = pts.filter((x, i) => !pts.some((y, k) => k < i && same(x, y)) && !uniqSegs.some((s) => onSeg(x, s)));
  const isCorner = (x: Pt) => (x.p < EPS || x.p > 1 - EPS) && (x.q < EPS || x.q > 1 - EPS);
  return [
    ...uniqPts.map((at): Component => ({ type: 'point', at, pure: isCorner(at) })),
    ...uniqSegs.map((s): Component => ({ type: 'segment', ...s })),
  ];
}

/** Is (p, q) a Nash equilibrium? Direct check of the definition, used to verify `equilibria`. */
export function isNash(g: Game, p: number, q: number, tol = 1e-7): boolean {
  const [u, v] = expected(g, p, q);
  const rowBest = Math.max(expected(g, 1, q)[0], expected(g, 0, q)[0]);
  const colBest = Math.max(expected(g, p, 1)[1], expected(g, p, 0)[1]);
  return u >= rowBest - tol && v >= colBest - tol;
}

export const isZeroSum = (g: Game) => g.A.flat().every((x, k) => sgn(x + g.B.flat()[k]) === 0);
export const isConstantSum = (g: Game) => {
  const s = g.A.flat().map((x, k) => x + g.B.flat()[k]);
  return s.every((x) => sgn(x - s[0]) === 0);
};
export const isSymmetric = (g: Game) =>
  [0, 1].every((i) => [0, 1].every((j) => sgn(g.A[i][j] - g.B[j][i]) === 0));

/** Cells that no other cell Pareto-dominates (at least as good for both, strictly better for one). */
export function paretoEfficient(g: Game): [number, number][] {
  const cells: [number, number][] = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ];
  return cells.filter(
    ([i, j]) =>
      !cells.some(([k, l]) => sgn(g.A[k][l] - g.A[i][j]) >= 0 && sgn(g.B[k][l] - g.B[i][j]) >= 0 && (sgn(g.A[k][l] - g.A[i][j]) > 0 || sgn(g.B[k][l] - g.B[i][j]) > 0)),
  );
}

export type Shape =
  /** Each player has a strictly dominant action and the resulting cell is worse for both than another cell. */
  | 'dilemma'
  /** Each player has a strictly dominant action, no dilemma. */
  | 'dominant'
  /** Two strict pure equilibria in which the players pick the same index. */
  | 'coordination'
  /** Two strict pure equilibria in which the players pick opposite indices. */
  | 'anti-coordination'
  /** No pure equilibrium; a single fully mixed one. */
  | 'cyclic'
  /** Both players are indifferent everywhere. */
  | 'trivial'
  /** One strict pure equilibrium reached without both players having a dominant action. */
  | 'unique'
  /** Ties somewhere: the generic labels do not apply. */
  | 'degenerate';

export function classify(g: Game): Shape {
  const eq = equilibria(g);
  if (eq.length === 1 && eq[0].type === 'all') return 'trivial';
  const pure = pureNash(g);
  const dom = dominanceOf(g);
  const strict = pure.filter(([i, j]) => isStrict(g, i, j));
  if (pure.length === 0) return 'cyclic';
  if (dom.row.kind === 'strict' && dom.col.kind === 'strict') {
    const [i, j] = pure[0];
    const better = [0, 1].some((k) => [0, 1].some((l) => sgn(g.A[k][l] - g.A[i][j]) > 0 && sgn(g.B[k][l] - g.B[i][j]) > 0));
    return better ? 'dilemma' : 'dominant';
  }
  if (pure.length === 2 && strict.length === 2) return pure[0][0] === pure[0][1] ? 'coordination' : 'anti-coordination';
  if (pure.length === 1 && strict.length === 1 && eq.length === 1) return 'unique';
  return 'degenerate';
}

/**
 * Risk dominance (Harsanyi and Selten) between the two strict equilibria of a coordination game:
 * the equilibrium with the larger product of deviation losses is risk dominant.
 * Returns the products for (0,0) and (1,1), or undefined when the game is not of that form.
 */
export function riskDominance(g: Game): { products: [number, number]; dominant: 0 | 1 | 'tie' } | undefined {
  if (classify(g) !== 'coordination') return undefined;
  const p0 = (g.A[0][0] - g.A[1][0]) * (g.B[0][0] - g.B[0][1]);
  const p1 = (g.A[1][1] - g.A[0][1]) * (g.B[1][1] - g.B[1][0]);
  return { products: [p0, p1], dominant: sgn(p0 - p1) > 0 ? 0 : sgn(p0 - p1) < 0 ? 1 : 'tie' };
}

/** Swap the two rows (relabels the row player's actions). */
export const swapRows = (g: Game): Game => ({ A: [g.A[1], g.A[0]], B: [g.B[1], g.B[0]] });
/** Swap the two columns. */
export const swapCols = (g: Game): Game => ({
  A: [
    [g.A[0][1], g.A[0][0]],
    [g.A[1][1], g.A[1][0]],
  ],
  B: [
    [g.B[0][1], g.B[0][0]],
    [g.B[1][1], g.B[1][0]],
  ],
});

export const PRESETS = {
  dilemma: { A: [[3, 0], [5, 1]], B: [[3, 5], [0, 1]] },
  coordination: { A: [[4, 0], [3, 3]], B: [[4, 3], [0, 3]] },
  pennies: { A: [[1, -1], [-1, 1]], B: [[-1, 1], [1, -1]] },
  chicken: { A: [[0, -1], [1, -10]], B: [[0, 1], [-1, -10]] },
} satisfies Record<string, Game>;

export interface Seg {
  from: Pt;
  to: Pt;
}

/** Where a linear function on [0,1] (value a0 at 0, a1 at 1) is positive, negative, and zero. */
function regions(a0: number, a1: number): { pos: Interval; neg: Interval; root?: number; flat: boolean } {
  const s0 = sgn(a0);
  const s1 = sgn(a1);
  if (s0 === 0 && s1 === 0) return { pos: null, neg: null, flat: true };
  const root = s0 === s1 ? undefined : a0 / (a0 - a1);
  const span = (keep0: boolean, keep1: boolean): Interval => (keep0 && keep1 ? [0, 1] : keep0 ? [0, root!] : keep1 ? [root!, 1] : null);
  return { pos: span(s0 > 0, s1 > 0), neg: span(s0 < 0, s1 < 0), root, flat: false };
}

/**
 * Best-response correspondences as line segments in the (p, q) square, for drawing.
 * `rowFlat` / `colFlat` mean that player is indifferent everywhere (the whole square is a best response).
 */
export function bestResponseCurves(g: Game): { row: Seg[]; col: Seg[]; rowFlat: boolean; colFlat: boolean } {
  const r = regions(rowAdvantage(g, 0), rowAdvantage(g, 1));
  const c = regions(colAdvantage(g, 0), colAdvantage(g, 1));
  const row: Seg[] = [];
  const col: Seg[] = [];
  if (r.pos) row.push({ from: { p: 1, q: r.pos[0] }, to: { p: 1, q: r.pos[1] } });
  if (r.neg) row.push({ from: { p: 0, q: r.neg[0] }, to: { p: 0, q: r.neg[1] } });
  if (r.root !== undefined) row.push({ from: { p: 0, q: r.root }, to: { p: 1, q: r.root } });
  if (c.pos) col.push({ from: { p: c.pos[0], q: 1 }, to: { p: c.pos[1], q: 1 } });
  if (c.neg) col.push({ from: { p: c.neg[0], q: 0 }, to: { p: c.neg[1], q: 0 } });
  if (c.root !== undefined) col.push({ from: { p: c.root, q: 0 }, to: { p: c.root, q: 1 } });
  return { row, col, rowFlat: r.flat, colFlat: c.flat };
}
