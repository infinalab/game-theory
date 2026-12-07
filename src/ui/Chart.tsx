import { num, useT } from '@/app/i18n';
import { ui } from '@/content/common';

export interface Series {
  label: string;
  color: string;
  dash?: boolean;
  pts: [number, number][];
  /** Drawn thicker; the others recede. */
  strong?: boolean;
}

export const TEAL = 'var(--teal)';
export const OCHRE = 'var(--ochre)';
export const INK = 'var(--ink)';
export const MUTE = 'var(--muted)';

/** A small line chart. Every chart carries a one-sentence text summary of what it currently shows. */
export function LineChart(props: {
  series: Series[];
  x: [number, number];
  y: [number, number];
  xLabel: string;
  yLabel: string;
  markerX?: number;
  vlines?: { x: number; label: string }[];
  dots?: { x: number; y: number; color: string; label?: string }[];
  summary: string;
  xTicks?: number[];
  yTicks?: number[];
  height?: number;
  testId?: string;
}) {
  const t = useT();
  const W = 520;
  const H = props.height ?? 260;
  const rowsOfLabels = props.vlines?.length ?? 0;
  // Room above the plot for the axis title and one line per vertical marker label.
  const m = { l: 44, r: 16, t: 24 + rowsOfLabels * 14, b: 40 };
  const sx = (v: number) => m.l + ((v - props.x[0]) / (props.x[1] - props.x[0])) * (W - m.l - m.r);
  const sy = (v: number) => H - m.b - ((v - props.y[0]) / (props.y[1] - props.y[0])) * (H - m.t - m.b);
  const ticks = (d: [number, number], given?: number[]) => given ?? Array.from({ length: 5 }, (_, i) => d[0] + ((d[1] - d[0]) * i) / 4);
  const xt = ticks(props.x, props.xTicks);
  const yt = ticks(props.y, props.yTicks);
  return (
    <figure className="chart" data-testid={props.testId}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={props.summary}>
        {yt.map((v) => (
          <g key={`y${v}`}>
            <line x1={m.l} x2={W - m.r} y1={sy(v)} y2={sy(v)} className={Math.abs(v) < 1e-9 ? 'grid zero' : 'grid'} />
            <text x={m.l - 8} y={sy(v) + 4} textAnchor="end" className="tick">
              {num(v)}
            </text>
          </g>
        ))}
        {xt.map((v) => (
          <text key={`x${v}`} x={sx(v)} y={H - m.b + 16} textAnchor="middle" className="tick">
            {num(v)}
          </text>
        ))}
        <text x={(m.l + W - m.r) / 2} y={H - 6} textAnchor="middle" className="axis-label">
          {props.xLabel}
        </text>
        <text x={4} y={11} className="axis-label" textAnchor="start">
          {props.yLabel}
        </text>
        {props.vlines?.map((v, i) => (
          <g key={v.label}>
            <line x1={sx(v.x)} x2={sx(v.x)} y1={26 + i * 14} y2={H - m.b} className="vline" />
            <text x={sx(v.x)} y={22 + i * 14} textAnchor={v.x > props.x[0] + (props.x[1] - props.x[0]) * 0.8 ? 'end' : v.x < props.x[0] + (props.x[1] - props.x[0]) * 0.2 ? 'start' : 'middle'} className="vline-label">
              {v.label}
            </text>
          </g>
        ))}
        {props.series.map((s) => (
          <polyline key={s.label} fill="none" stroke={s.color} strokeWidth={s.strong ? 3 : 2} strokeDasharray={s.dash ? '6 5' : undefined} strokeLinejoin="round" strokeLinecap="round" points={s.pts.map(([a, b]) => `${sx(a)},${sy(Math.max(props.y[0], Math.min(props.y[1], b)))}`).join(' ')} className="series" />
        ))}
        {props.markerX !== undefined && <line x1={sx(props.markerX)} x2={sx(props.markerX)} y1={m.t} y2={H - m.b} className="marker" />}
        {props.dots?.map((d, i) => (
          <circle key={i} cx={sx(d.x)} cy={sy(Math.max(props.y[0], Math.min(props.y[1], d.y)))} r={5.5} fill={d.color} className="dot" />
        ))}
      </svg>
      <ul className="legend">
        {props.series.map((s) => (
          <li key={s.label}>
            <svg width="26" height="8" aria-hidden="true">
              <line x1="0" x2="26" y1="4" y2="4" stroke={s.color} strokeWidth={s.strong ? 3 : 2} strokeDasharray={s.dash ? '5 4' : undefined} />
            </svg>
            {s.label}
          </li>
        ))}
      </ul>
      <figcaption>
        <span className="sr-only">{t(ui.chartSummary)}: </span>
        {props.summary}
      </figcaption>
    </figure>
  );
}

/** Sample a function on [a, b]. */
export const line = (f: (x: number) => number, a: number, b: number, n = 2): [number, number][] => Array.from({ length: n }, (_, i) => {
  const x = a + ((b - a) * i) / (n - 1);
  return [x, f(x)];
});
