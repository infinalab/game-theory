import type { Game } from './matrix';

/** Lesson 1: the dilemma with a public subsidy `s` paid to each player who cooperates. */
export const subsidised = (s: number): Game => ({ A: [[3 + s, s], [5, 1]], B: [[3 + s, 5], [s, 1]] });

/** Lesson 2: adopt / stay, where `x` is the payoff of adopting alone. */
export const stagHunt = (x: number): Game => ({ A: [[4, x], [3, 3]], B: [[4, 3], [x, 3]] });

/**
 * Lesson 4 in normal form. Rows: entrant Out / In. Columns: the incumbent's PLAN, Fight / Accommodate,
 * which only matters if the entrant comes in. Payoffs are (entrant, incumbent).
 */
export const entryNormalForm = (fight: [number, number], accommodate: [number, number], out: [number, number]): Game => ({
  A: [[out[0], out[0]], [fight[0], accommodate[0]]],
  B: [[out[1], out[1]], [fight[1], accommodate[1]]],
});
