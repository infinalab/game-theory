import { Rng } from './rng';

export type Act = 'C' | 'D';
export type StrategyId = 'AC' | 'AD' | 'TFT' | 'GRIM';

/**
 * A strategy sees only the executed actions of earlier rounds — its own and the
 * opponent's — never the opponent's choice in the current round.
 */
export type Strategy = (own: readonly Act[], opp: readonly Act[]) => Act;

export const STRATEGIES: Record<StrategyId, Strategy> = {
  /** Cooperate every round. */
  AC: () => 'C',
  /** Defect every round. */
  AD: () => 'D',
  /** Cooperate first, then copy the opponent's previous executed action. */
  TFT: (_own, opp) => (opp.length === 0 ? 'C' : opp[opp.length - 1]),
  /** Cooperate until the opponent's executed action is Defect once; defect forever after. */
  GRIM: (_own, opp) => (opp.includes('D') ? 'D' : 'C'),
};

export interface Stage {
  /** Reward, Temptation, Sucker, Punishment. */
  R: number;
  T: number;
  S: number;
  P: number;
}
export const PD: Stage = { R: 3, T: 5, S: 0, P: 1 };

export function stagePayoff(a: Act, b: Act, s: Stage = PD): [number, number] {
  if (a === 'C' && b === 'C') return [s.R, s.R];
  if (a === 'C' && b === 'D') return [s.S, s.T];
  if (a === 'D' && b === 'C') return [s.T, s.S];
  return [s.P, s.P];
}

export interface Round {
  intended: [Act, Act];
  /** After execution noise; this is what both players observe. */
  actual: [Act, Act];
  flipped: [boolean, boolean];
  payoff: [number, number];
  cumulative: [number, number];
}

export interface SimOptions {
  a: StrategyId;
  b: StrategyId;
  rounds: number;
  /** Probability that an intended action is flipped when executed, independently per player and round. */
  noise: number;
  seed: number;
  stage?: Stage;
}

export function simulate(o: SimOptions): Round[] {
  const rng = new Rng(o.seed);
  const ha: Act[] = [];
  const hb: Act[] = [];
  const out: Round[] = [];
  let ca = 0;
  let cb = 0;
  const flip = (x: Act): Act => (x === 'C' ? 'D' : 'C');
  for (let t = 0; t < o.rounds; t++) {
    // Both intentions are fixed from the history before either is executed: simultaneous moves.
    const ia = STRATEGIES[o.a](ha, hb);
    const ib = STRATEGIES[o.b](hb, ha);
    const fa = rng.bool(o.noise);
    const fb = rng.bool(o.noise);
    const xa = fa ? flip(ia) : ia;
    const xb = fb ? flip(ib) : ib;
    const [pa, pb] = stagePayoff(xa, xb, o.stage);
    ca += pa;
    cb += pb;
    ha.push(xa);
    hb.push(xb);
    out.push({ intended: [ia, ib], actual: [xa, xb], flipped: [fa, fb], payoff: [pa, pb], cumulative: [ca, cb] });
  }
  return out;
}

export interface BatchStats {
  runs: number;
  mean: [number, number];
  /** Sample standard deviation of the total score across runs. */
  sd: [number, number];
  cooperationRate: number;
}

/** Total scores over many independent seeds (seed, seed+1, ...). */
export function batch(o: SimOptions, runs: number): BatchStats {
  const totals: [number, number][] = [];
  let coop = 0;
  for (let k = 0; k < runs; k++) {
    const r = simulate({ ...o, seed: o.seed + k });
    totals.push(r.length ? r[r.length - 1].cumulative : [0, 0]);
    coop += r.reduce((s, x) => s + (x.actual[0] === 'C' ? 1 : 0) + (x.actual[1] === 'C' ? 1 : 0), 0);
  }
  const stat = (i: 0 | 1): [number, number] => {
    const m = totals.reduce((s, t) => s + t[i], 0) / runs;
    const v = runs > 1 ? totals.reduce((s, t) => s + (t[i] - m) ** 2, 0) / (runs - 1) : 0;
    return [m, Math.sqrt(v)];
  };
  const [m0, s0] = stat(0);
  const [m1, s1] = stat(1);
  return { runs, mean: [m0, m1], sd: [s0, s1], cooperationRate: coop / (2 * runs * Math.max(1, o.rounds)) };
}

/**
 * Infinitely repeated game, perfect monitoring, no noise, discount factor delta, both playing Grim Trigger.
 * Cooperating forever is worth R/(1-delta); the best one-shot deviation is worth T + delta*P/(1-delta).
 */
export function grimValues(delta: number, s: Stage = PD): { cooperate: number; deviate: number } {
  return { cooperate: s.R / (1 - delta), deviate: s.T + (delta * s.P) / (1 - delta) };
}
/** Smallest delta at which cooperation is sustained by Grim Trigger: (T - R) / (T - P). */
export const grimThreshold = (s: Stage = PD) => (s.T - s.R) / (s.T - s.P);
