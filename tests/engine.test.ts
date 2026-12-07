import { describe, expect, it } from 'vitest';
import { PRESETS, classify, dominanceOf, equilibria, expected, isNash, mixedCandidate, pureNash, riskDominance, swapCols, swapRows, type Component, type Game } from '@/engine/matrix';
import { entryGame, optimalAt, solve } from '@/engine/tree';
import { PD, STRATEGIES, batch, grimThreshold, grimValues, simulate, type Act } from '@/engine/repeated';
import { auction, truthfulIsWeaklyDominant, utilityAgainst } from '@/engine/auction';
import { competingBids, dilemmaPartner, frequencyOpponent } from '@/engine/opponents';
import { Rng } from '@/engine/rng';

const points = (c: Component[]) => c.filter((x) => x.type === 'point');
const mixedPoint = (c: Component[]) => points(c).find((x) => x.type === 'point' && !x.pure) as Extract<Component, { type: 'point' }> | undefined;

describe('2x2 analysis', () => {
  it('prisoner’s dilemma: unique equilibrium (Defect, Defect), strictly dominant, Pareto-dominated', () => {
    const g = PRESETS.dilemma;
    expect(pureNash(g)).toEqual([[1, 1]]);
    expect(dominanceOf(g)).toEqual({ row: { kind: 'strict', action: 1 }, col: { kind: 'strict', action: 1 } });
    expect(equilibria(g)).toEqual([{ type: 'point', at: { p: 0, q: 0 }, pure: true }]);
    expect(classify(g)).toBe('dilemma');
  });

  it('coordination game: two pure equilibria and the mixed one at p = q = 0.75', () => {
    const g = PRESETS.coordination;
    expect(pureNash(g)).toEqual([[0, 0], [1, 1]]);
    const m = mixedPoint(equilibria(g))!;
    expect(m.at.p).toBeCloseTo(0.75, 12);
    expect(m.at.q).toBeCloseTo(0.75, 12);
    expect(equilibria(g)).toHaveLength(3);
    expect(classify(g)).toBe('coordination');
    // Risk dominance: deviation-loss products 1 (adopt) vs 9 (stay).
    expect(riskDominance(g)).toEqual({ products: [1, 9], dominant: 1 });
    const c = mixedCandidate(g);
    expect(c.q).toBeCloseTo(0.75);
    expect(c.p).toBeCloseTo(0.75);
  });

  it('matching pennies: no pure equilibrium, mixed at 0.5 with value 0', () => {
    const g = PRESETS.pennies;
    expect(pureNash(g)).toEqual([]);
    const eq = equilibria(g);
    expect(eq).toHaveLength(1);
    const m = mixedPoint(eq)!;
    expect(m.at).toEqual({ p: 0.5, q: 0.5 });
    expect(expected(g, 0.5, 0.5)).toEqual([0, 0]);
    expect(classify(g)).toBe('cyclic');
  });

  it('all-zero game: every profile is an equilibrium, never "no equilibrium"', () => {
    const g: Game = { A: [[0, 0], [0, 0]], B: [[0, 0], [0, 0]] };
    expect(pureNash(g)).toHaveLength(4);
    expect(equilibria(g)).toEqual([{ type: 'all' }]);
    expect(mixedCandidate(g).qDenominatorZero).toBe(true);
    expect(classify(g)).toBe('trivial');
  });

  it('ties produce segments of equilibria, and every reported point really is an equilibrium', () => {
    // Row player is indifferent against column 0 only; column player always prefers column 0 weakly.
    const g: Game = { A: [[1, 0], [1, 2]], B: [[1, 1], [1, 0]] };
    const eq = equilibria(g);
    expect(eq.some((c) => c.type === 'segment')).toBe(true);
    for (const c of eq) {
      if (c.type === 'point') expect(isNash(g, c.at.p, c.at.q)).toBe(true);
      if (c.type === 'segment')
        for (const t of [0, 0.3, 0.7, 1]) expect(isNash(g, c.from.p + t * (c.to.p - c.from.p), c.from.q + t * (c.to.q - c.from.q))).toBe(true);
    }
  });

  it('agrees with a brute-force search on many random integer games (including ties)', () => {
    const rng = new Rng(42);
    const grid = Array.from({ length: 21 }, (_, i) => i / 20);
    for (let n = 0; n < 400; n++) {
      const v = () => rng.int(-2, 2);
      const g: Game = { A: [[v(), v()], [v(), v()]], B: [[v(), v()], [v(), v()]] };
      const eq = equilibria(g);
      expect(eq.length).toBeGreaterThan(0);
      const covered = (p: number, q: number) =>
        eq.some((c) => {
          if (c.type === 'all') return true;
          if (c.type === 'point') return Math.abs(c.at.p - p) < 1e-6 && Math.abs(c.at.q - q) < 1e-6;
          const len = Math.hypot(c.to.p - c.from.p, c.to.q - c.from.q);
          return Math.abs(Math.hypot(p - c.from.p, q - c.from.q) + Math.hypot(p - c.to.p, q - c.to.q) - len) < 1e-6;
        });
      for (const p of grid) for (const q of grid) if (isNash(g, p, q, 1e-9)) expect(covered(p, q), JSON.stringify({ g, p, q })).toBe(true);
      for (const c of eq) if (c.type === 'point') expect(isNash(g, c.at.p, c.at.q), JSON.stringify(g)).toBe(true);
    }
  });

  it('relabelling the actions relabels the result', () => {
    const g = PRESETS.coordination;
    const m = mixedPoint(equilibria(swapRows(g)))!;
    expect(m.at.p).toBeCloseTo(0.25);
    expect(m.at.q).toBeCloseTo(0.75);
    expect(pureNash(swapRows(g))).toEqual([[0, 1], [1, 0]]);
    expect(pureNash(swapCols(PRESETS.dilemma))).toEqual([[1, 0]]);
    expect(classify(swapRows(g))).toBe('anti-coordination');
  });

  it('weak dominance is not reported as strict', () => {
    const g: Game = { A: [[1, 1], [1, 0]], B: [[0, 0], [0, 0]] };
    expect(dominanceOf(g).row).toEqual({ kind: 'weak', action: 0 });
    expect(dominanceOf(g).col).toEqual({ kind: 'equivalent' });
  });

  it('chicken: two asymmetric pure equilibria plus a mixed one', () => {
    const eq = equilibria(PRESETS.chicken);
    expect(pureNash(PRESETS.chicken)).toEqual([[0, 1], [1, 0]]);
    expect(eq).toHaveLength(3);
    expect(mixedPoint(eq)!.at.p).toBeCloseTo(0.9);
  });
});

describe('backward induction', () => {
  it('entry game: In, then Accommodate', () => {
    const s = solve(entryGame());
    expect(s).toHaveLength(1);
    expect(s[0].path).toEqual(['In', 'Accommodate']);
    expect(s[0].payoffs).toEqual([2, 2]);
    expect(s[0].plan).toEqual({ entrant: 'In', incumbent: 'Accommodate' });
  });
  it('a profitable fight makes the threat credible and keeps the entrant out', () => {
    const s = solve(entryGame([-1, 3]));
    expect(s[0].path).toEqual(['Out']);
    // The plan still says what the incumbent would do at the node that is not reached.
    expect(s[0].plan.incumbent).toBe('Fight');
  });
  it('a tie is reported as a tie', () => {
    const t = entryGame([-1, 2]);
    expect(optimalAt((t as any).actions[1].child)).toEqual(['Fight', 'Accommodate']);
    expect(solve(t).map((s) => s.path.join('/')).sort()).toEqual(['In/Accommodate', 'Out']);
  });
});

describe('repeated game', () => {
  it('is reproducible for a fixed seed and changes with the seed', () => {
    const o = { a: 'TFT', b: 'GRIM', rounds: 60, noise: 0.1, seed: 7 } as const;
    expect(simulate(o)).toEqual(simulate(o));
    expect(JSON.stringify(simulate(o))).not.toBe(JSON.stringify(simulate({ ...o, seed: 8 })));
  });
  it('without noise, the named strategies behave as defined', () => {
    const run = (a: any, b: any) => simulate({ a, b, rounds: 5, noise: 0, seed: 1 }).map((r) => r.actual.join('')).join(' ');
    expect(run('TFT', 'AD')).toBe('CD DD DD DD DD');
    expect(run('TFT', 'TFT')).toBe('CC CC CC CC CC');
    expect(run('GRIM', 'AD')).toBe('CD DD DD DD DD');
    expect(run('AC', 'AD')).toBe('CD CD CD CD CD');
  });
  it('strategies use only past executed actions', () => {
    // Same history, any current-round move by the opponent: the decision cannot differ because it is not an input.
    const own: Act[] = ['C', 'D'];
    const opp: Act[] = ['C', 'C'];
    for (const id of ['AC', 'AD', 'TFT', 'GRIM'] as const) expect(STRATEGIES[id](own, opp)).toBe(STRATEGIES[id]([...own], [...opp]));
    expect(STRATEGIES.TFT.length).toBe(2);
    // One flipped action makes Grim Trigger defect for good; Tit for Tat only echoes it.
    const r = simulate({ a: 'GRIM', b: 'AC', rounds: 30, noise: 0.2, seed: 3 });
    const first = r.findIndex((x) => x.actual[1] === 'D');
    if (first >= 0) for (const x of r.slice(first + 1)) expect(x.intended[0]).toBe('D');
  });
  it('batch statistics and the Grim Trigger threshold', () => {
    const b = batch({ a: 'TFT', b: 'TFT', rounds: 50, noise: 0, seed: 1 }, 20);
    expect(b.mean).toEqual([150, 150]);
    expect(b.sd).toEqual([0, 0]);
    expect(grimThreshold(PD)).toBe(0.5);
    const at = grimValues(0.5);
    expect(at.cooperate).toBeCloseTo(at.deviate);
    expect(grimValues(0.6).cooperate).toBeGreaterThan(grimValues(0.6).deviate);
    expect(grimValues(0.4).cooperate).toBeLessThan(grimValues(0.4).deviate);
  });
});

describe('auction', () => {
  it('winner, payment and utility under both rules', () => {
    const bids = [52, 38, 61, 70];
    expect(auction('first', bids, 3, 80)).toMatchObject({ winner: 3, payment: 70, utility: 10, highestOther: 61 });
    expect(auction('second', bids, 3, 80)).toMatchObject({ winner: 3, payment: 61, utility: 19 });
    expect(auction('second', [52, 38, 61, 60], 3, 80)).toMatchObject({ winner: 2, iWin: false, utility: 0, payment: 60 });
    // Tie: the earlier bidder has priority.
    expect(auction('second', [61, 61], 1, 80).iWin).toBe(false);
  });
  it('truthful bidding is weakly dominant in the second-price auction, not in the first-price auction', () => {
    const grid = Array.from({ length: 101 }, (_, i) => i);
    for (const v of [20, 55, 70, 100]) expect(truthfulIsWeaklyDominant('second', v, grid)).toEqual({ neverWorse: true, sometimesBetter: true });
    expect(truthfulIsWeaklyDominant('first', 70, grid).neverWorse).toBe(false);
    // Weak, not strict: many bids tie with the truthful one against a given competing bid.
    expect(utilityAgainst('second', 70, 65, 50)).toBe(utilityAgainst('second', 70, 70, 50));
    expect(utilityAgainst('second', 70, 85, 80)).toBeLessThan(0);
  });
});

describe('scripted opponents', () => {
  it('are fixed by seed and history alone', () => {
    expect(dilemmaPartner(5, 2)).toBe(dilemmaPartner(5, 2));
    expect(frequencyOpponent([0, 0, 1], 9)).toBe(1); // predicts Heads, plays Tails
    expect(frequencyOpponent([1, 1, 0], 9)).toBe(0);
    expect(frequencyOpponent([0, 1], 9)).toBe(frequencyOpponent([0, 1], 9));
    expect(competingBids(11)).toEqual(competingBids(11));
    expect(dilemmaPartner.length).toBeLessThanOrEqual(3);
  });
});
