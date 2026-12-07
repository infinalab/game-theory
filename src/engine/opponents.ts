import { Rng } from './rng';

/**
 * Scripted opponents. Each one commits to its move from information available
 * before the player's current choice; none of them can read that choice.
 */

/** One-shot dilemma partner: cooperates with a fixed probability, drawn from a seeded generator. */
export function dilemmaPartner(seed: number, round: number, pCooperate = 0.5): 0 | 1 {
  const rng = new Rng(seed + round * 7919);
  return rng.bool(pCooperate) ? 0 : 1;
}

/**
 * Matching Pennies opponent (wins on a mismatch). It counts the player's past moves,
 * predicts the more frequent one and plays the other side; with no history or a tie it flips a seeded coin.
 * `history` contains only completed rounds (0 = Heads, 1 = Tails).
 */
export function frequencyOpponent(history: readonly number[], seed: number): 0 | 1 {
  const heads = history.filter((x) => x === 0).length;
  const tails = history.length - heads;
  if (heads === tails) return new Rng(seed + history.length * 104729).bool(0.5) ? 0 : 1;
  const predicted = heads > tails ? 0 : 1;
  return predicted === 0 ? 1 : 0;
}

/** Sample `n` rounds of Matching Pennies with fixed mixing probabilities; returns the row player's average payoff. */
export function samplePennies(p: number, q: number, n: number, seed: number): { mean: number; wins: number } {
  const rng = new Rng(seed);
  let total = 0;
  let wins = 0;
  for (let i = 0; i < n; i++) {
    const a = rng.bool(p) ? 0 : 1;
    const b = rng.bool(q) ? 0 : 1;
    const u = a === b ? 1 : -1;
    total += u;
    if (u > 0) wins++;
  }
  return { mean: n ? total / n : 0, wins };
}

/** Three predetermined competing bids for the auction lesson, fixed by the seed before the player bids. */
export function competingBids(seed: number): number[] {
  const rng = new Rng(seed);
  return [rng.int(40, 66), rng.int(25, 55), rng.int(48, 64)];
}
