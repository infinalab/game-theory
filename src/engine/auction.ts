export type Rule = 'first' | 'second';

export interface AuctionResult {
  /** Index of the winning bidder. */
  winner: number;
  payment: number;
  /** Highest bid among the bidders other than `me`. */
  highestOther: number;
  iWin: boolean;
  /** Winner's utility is value minus payment; a loser gets 0. */
  utility: number;
}

/**
 * Sealed-bid auction for one item. `bids[me]` is the bid being evaluated and `value` that bidder's private value.
 * Ties go to the bidder with the lowest index: a fixed priority announced before bidding.
 */
export function auction(rule: Rule, bids: readonly number[], me: number, value: number): AuctionResult {
  let winner = 0;
  for (let i = 1; i < bids.length; i++) if (bids[i] > bids[winner]) winner = i;
  const others = bids.filter((_, i) => i !== winner);
  const second = others.length ? Math.max(...others) : 0;
  const payment = rule === 'first' ? bids[winner] : second;
  const highestOther = Math.max(...bids.filter((_, i) => i !== me));
  const iWin = winner === me;
  return { winner, payment, highestOther, iWin, utility: iWin ? value - payment : 0 };
}

/** Utility of bidding `bid` when the highest competing bid is `m` and competitors have priority in ties. */
export function utilityAgainst(rule: Rule, value: number, bid: number, m: number): number {
  return auction(rule, [m, bid], 1, value).utility;
}

/**
 * Checks on a grid that bidding the true value is weakly dominant in the second-price auction:
 * never worse than any other bid against any competing bid, and strictly better against some.
 */
export function truthfulIsWeaklyDominant(rule: Rule, value: number, grid: readonly number[]): { neverWorse: boolean; sometimesBetter: boolean } {
  let neverWorse = true;
  let sometimesBetter = false;
  for (const m of grid) {
    const honest = utilityAgainst(rule, value, value, m);
    for (const b of grid) {
      const u = utilityAgainst(rule, value, b, m);
      if (u > honest + 1e-9) neverWorse = false;
      if (honest > u + 1e-9) sometimesBetter = true;
    }
  }
  return { neverWorse, sometimesBetter };
}
