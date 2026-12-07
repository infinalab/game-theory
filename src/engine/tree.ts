/** Finite extensive-form games with perfect information, solved by backward induction. */
export type TreeNode =
  | { kind: 'leaf'; id: string; payoffs: number[] }
  | { kind: 'decision'; id: string; player: number; actions: { label: string; child: TreeNode }[] };

export interface Solution {
  /** The action chosen at every decision node, including nodes that are not reached. */
  plan: Record<string, string>;
  payoffs: number[];
  /** Labels of the actions actually played from the root. */
  path: string[];
}

const TOL = 1e-9;

/**
 * Every subgame-perfect outcome. When a player is indifferent, each optimal action
 * gives a separate solution, so ties are reported rather than broken silently.
 */
export function solve(node: TreeNode): Solution[] {
  if (node.kind === 'leaf') return [{ plan: {}, payoffs: node.payoffs, path: [] }];
  const out: Solution[] = [];
  // Combine the solutions of all subtrees: a plan must specify play in every subgame.
  const perAction = node.actions.map((a) => solve(a.child));
  const combos = (i: number): Solution[][] => (i === perAction.length ? [[]] : perAction[i].flatMap((s) => combos(i + 1).map((rest) => [s, ...rest])));
  for (const combo of combos(0)) {
    const best = Math.max(...combo.map((s) => s.payoffs[node.player]));
    combo.forEach((s, k) => {
      if (s.payoffs[node.player] >= best - TOL) {
        const plan = Object.assign({}, ...combo.map((c) => c.plan), { [node.id]: node.actions[k].label });
        out.push({ plan, payoffs: s.payoffs, path: [node.actions[k].label, ...s.path] });
      }
    });
  }
  return out;
}

/** Optimal actions at one decision node, given optimal play below it (ties give several). */
export function optimalAt(node: TreeNode): string[] {
  if (node.kind === 'leaf') return [];
  const set = new Set(solve(node).map((s) => s.plan[node.id]));
  return node.actions.map((a) => a.label).filter((l) => set.has(l));
}

/** The market-entry game. Payoffs are (entrant, incumbent). */
export function entryGame(fight: [number, number] = [-1, -1], accommodate: [number, number] = [2, 2], out: [number, number] = [0, 5]): TreeNode {
  return {
    kind: 'decision',
    id: 'entrant',
    player: 0,
    actions: [
      { label: 'Out', child: { kind: 'leaf', id: 'out', payoffs: out } },
      {
        label: 'In',
        child: {
          kind: 'decision',
          id: 'incumbent',
          player: 1,
          actions: [
            { label: 'Fight', child: { kind: 'leaf', id: 'fight', payoffs: fight } },
            { label: 'Accommodate', child: { kind: 'leaf', id: 'accommodate', payoffs: accommodate } },
          ],
        },
      },
    ],
  };
}
