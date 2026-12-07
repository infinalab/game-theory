import { num } from '@/app/i18n';
import { entryGame, optimalAt, solve, type TreeNode } from '@/engine/tree';

type Pair = [number, number];
export interface TreeLabels {
  entrant: string;
  incumbent: string;
  In: string;
  Out: string;
  Fight: string;
  Accommodate: string;
  /** Text alternative for the whole figure. */
  summary: string;
  worth: string;
}

/**
 * The entry game drawn top-down. `step` reveals the backward-induction argument:
 * 1 = the last mover's best action, 2 = that node's value carried back, 3 = the first mover's best action.
 */
export function EntryTree({ fight, accommodate, out, step, labels, testId }: { fight: Pair; accommodate: Pair; out: Pair; step: 0 | 1 | 2 | 3; labels: TreeLabels; testId?: string }) {
  const root = entryGame(fight, accommodate, out) as Extract<TreeNode, { kind: 'decision' }>;
  const inc = root.actions[1].child;
  const incBest = optimalAt(inc);
  const rootBest = optimalAt(root);
  const paths = solve(root).map((s) => s.path.join('/'));
  const cont = solve(inc).map((s) => s.payoffs as Pair);
  const R = { x: 200, y: 40 };
  const I = { x: 310, y: 150 };
  const leaves = { Out: { x: 82, y: 150 }, Fight: { x: 226, y: 272 }, Accommodate: { x: 392, y: 272 } };
  const edge = (a: { x: number; y: number }, b: { x: number; y: number }, on: boolean, shown: boolean) => <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={`edge${on ? ' best' : shown ? ' off' : ''}`} />;
  const leaf = (key: 'Out' | 'Fight' | 'Accommodate', pay: Pair, reached: boolean) => (
    <g className={`leaf${reached ? ' best' : ''}`} data-leaf={key} data-reached={reached ? 'true' : undefined}>
      <rect x={leaves[key].x - 52} y={leaves[key].y - 4} width={104} height={40} rx={8} />
      <text x={leaves[key].x} y={leaves[key].y + 22} textAnchor="middle">
        (<tspan className="t0">{num(pay[0])}</tspan>, <tspan className="t1">{num(pay[1])}</tspan>)
      </text>
    </g>
  );
  const s1 = step >= 1;
  const s3 = step >= 3;
  return (
    <figure className="tree" data-testid={testId}>
      <svg viewBox="0 0 460 322" role="img" aria-label={labels.summary}>
        {edge(R, { x: leaves.Out.x, y: leaves.Out.y - 4 }, s3 && rootBest.includes('Out'), s3)}
        {edge(R, I, s3 && rootBest.includes('In'), s3)}
        {edge(I, { x: leaves.Fight.x, y: leaves.Fight.y - 4 }, s1 && incBest.includes('Fight'), s1)}
        {edge(I, { x: leaves.Accommodate.x, y: leaves.Accommodate.y - 4 }, s1 && incBest.includes('Accommodate'), s1)}
        <text x={118} y={88} textAnchor="end" className="edge-label">{labels.Out}</text>
        <text x={268} y={88} textAnchor="start" className="edge-label">{labels.In}</text>
        <text x={254} y={214} textAnchor="end" className="edge-label">{labels.Fight}</text>
        <text x={362} y={214} textAnchor="start" className="edge-label">{labels.Accommodate}</text>
        <g className="node n0">
          <circle cx={R.x} cy={R.y} r={15} />
          <text x={R.x + 24} y={R.y - 8} className="who-t t0">● {labels.entrant}</text>
        </g>
        <g className="node n1">
          <rect x={I.x - 14} y={I.y - 14} width={28} height={28} rx={4} />
          <text x={I.x + 22} y={I.y - 6} className="who-t t1">■ {labels.incumbent}</text>
          {step >= 2 && (
            <text x={I.x + 22} y={I.y + 12} className="value" data-testid="tree-value">
              {labels.worth} {cont.map((p) => `(${num(p[0])}, ${num(p[1])})`).join(' / ')}
            </text>
          )}
        </g>
        {leaf('Out', out, s3 && paths.includes('Out'))}
        {leaf('Fight', fight, s3 && paths.includes('In/Fight'))}
        {leaf('Accommodate', accommodate, s3 && paths.includes('In/Accommodate'))}
      </svg>
    </figure>
  );
}
