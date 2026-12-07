import { useEffect, useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qNum, replaceQuery } from '@/app/router';
import { ui } from '@/content/common';
import { sb } from '@/content/pages';
import { PRESETS, bestResponseCurves, bestResponses, classify, dominanceOf, equilibria, expected, isConstantSum, isNash, isSymmetric, isZeroSum, mixedCandidate, paretoEfficient, pureNash, type Dominance, type Game } from '@/engine/matrix';
import { CopyLink, Note, P, Slider, Who } from '@/ui/basic';

const LIMIT = 99;
const NUMERIC = /^-?\d{1,2}(\.\d{1,2})?$/;
/** Order: row player's four payoffs (row-major), then the column player's four. */
const flat = (g: Game) => [...g.A.flat(), ...g.B.flat()].map(String);
const ZERO: Game = { A: [[0, 0], [0, 0]], B: [[0, 0], [0, 0]] };
const PRESET_LIST: [keyof typeof sb, Game][] = [
  ['pDilemma', PRESETS.dilemma],
  ['pCoord', PRESETS.coordination],
  ['pPennies', PRESETS.pennies],
  ['pChicken', PRESETS.chicken],
  ['pZero', ZERO],
];

function parseCell(s: string): number | null {
  const v = s.trim().replace('−', '-');
  if (!NUMERIC.test(v)) return null;
  const n = Number(v);
  return Number.isFinite(n) && Math.abs(n) <= LIMIT ? n : null;
}
function toGame(vals: string[]): Game | null {
  const n = vals.map(parseCell);
  if (n.some((x) => x === null)) return null;
  const v = n as number[];
  return { A: [[v[0], v[1]], [v[2], v[3]]], B: [[v[4], v[5]], [v[6], v[7]]] };
}
function fromQuery(q: URLSearchParams): string[] {
  const raw = q.get('g');
  if (raw && raw.length <= 80) {
    const parts = raw.split(',');
    if (parts.length === 8 && parts.every((x) => parseCell(x) !== null)) return parts.map((x) => String(parseCell(x)));
  }
  return flat(PRESETS.dilemma);
}

export function Sandbox({ query }: { query: URLSearchParams }) {
  const t = useT();
  const [vals, setVals] = useState<string[]>(() => fromQuery(query));
  const [p, setP] = useState(() => qNum(query, 'p', 0, 1) ?? 0.5);
  const [q, setQ] = useState(() => qNum(query, 'q', 0, 1) ?? 0.5);
  const g = useMemo(() => toGame(vals), [vals]);

  useEffect(() => {
    if (g) replaceQuery('/sandbox', { g: vals.map((v) => String(parseCell(v))).join(','), p, q });
  }, [g, vals, p, q]);

  const rows: [string, string] = [t(sb.top), t(sb.bottom)];
  const cols: [string, string] = [t(sb.left), t(sb.right)];
  const R = t(sb.row);
  const C = t(sb.col);
  const cell = (i: number, j: number) => `(${rows[i]}, ${cols[j]})`;
  const setCell = (k: number, v: string) => setVals(vals.map((x, i) => (i === k ? v.slice(0, 6) : x)));
  const active = PRESET_LIST.find(([, pg]) => flat(pg).join() === vals.map((v) => String(parseCell(v))).join())?.[0];

  const br = g ? bestResponses(g) : null;
  const nash = g ? pureNash(g) : [];
  const input = (k: number, who: 0 | 1, i: number, j: number) => {
    const isBR = !!br && (who === 0 ? br.row[j].includes(i) : br.col[i].includes(j));
    return (
      <input
        type="text"
        inputMode="text"
        autoComplete="off"
        className={`${who === 0 ? 'r' : 'c'}${isBR ? ' br' : ''}`}
        value={vals[k]}
        aria-label={t(sb.cellLabel, { who: who === 0 ? R : C, r: rows[i], c: cols[j] })}
        aria-invalid={parseCell(vals[k]) === null}
        data-testid={`sb-${k}`}
        onChange={(e) => setCell(k, e.target.value)}
      />
    );
  };

  return (
    <div className="page" data-testid="sandbox">
      <h1>{t(sb.title)}</h1>
      <p className="lede">{t(sb.intro)}</p>
      <div className="stepper" role="group" aria-label={t(sb.presets)}>
        {PRESET_LIST.map(([key, pg]) => (
          <button key={key} type="button" aria-pressed={active === key} onClick={() => setVals(flat(pg))} data-testid={`sb-preset-${key}`}>
            {t(sb[key] as { en: string; zh: string })}
          </button>
        ))}
        {!active && <span className="done-chip" style={{ alignSelf: 'center' }}>{t(sb.custom)}</span>}
      </div>

      <div className="sandbox-grid">
        <div>
          <div className="lab">
            <p style={{ display: 'flex', gap: 18, flexWrap: 'wrap', margin: '0 0 8px', fontSize: '0.9rem' }}>
              <Who p={0} label={`${R}: ${rows.join(' / ')}`} />
              <Who p={1} label={`${C}: ${cols.join(' / ')}`} />
            </p>
            <table className="edit">
              <thead>
                <tr>
                  <td style={{ width: '20%' }} />
                  {cols.map((cn) => <th key={cn} scope="col" style={{ color: 'var(--ochre)' }}>{cn}</th>)}
                </tr>
              </thead>
              <tbody>
                {[0, 1].map((i) => (
                  <tr key={i}>
                    <th scope="row" style={{ color: 'var(--teal)', textAlign: 'left' }}>{rows[i]}</th>
                    {[0, 1].map((j) => (
                      <td key={j} className={`pair${nash.some(([a, b]) => a === i && b === j) ? ' nash' : ''}`} data-testid={`sb-cell-${i}${j}`} data-nash={nash.some(([a, b]) => a === i && b === j) ? 'true' : undefined}>
                        <div className="pair-in">
                          {input(i * 2 + j, 0, i, j)}
                          {input(4 + i * 2 + j, 1, i, j)}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">{t(ui.illustrative)} · {t(sb.legend)}</p>
            <div role="alert">{!g && <p className="err" data-testid="sb-error">{t(sb.invalid)}</p>}</div>
            <div className="btn-row">
              <CopyLink getUrl={() => window.location.href} testId="sb-share" />
            </div>
            <Note>{t(sb.share)}</Note>
          </div>
          {g && <MixPanel g={g} p={p} q={q} setP={setP} setQ={setQ} rows={rows} cols={cols} R={R} C={C} />}
        </div>
        {g && <Analysis g={g} rows={rows} cols={cols} R={R} C={C} cell={cell} />}
      </div>
    </div>
  );
}

interface Names {
  g: Game;
  rows: [string, string];
  cols: [string, string];
  R: string;
  C: string;
}

function Analysis({ g, rows, cols, R, C, cell }: Names & { cell: (i: number, j: number) => string }) {
  const t = useT();
  const br = bestResponses(g);
  const dom = dominanceOf(g);
  const pure = pureNash(g);
  const eq = equilibria(g);
  const cand = mixedCandidate(g);
  const shape = classify(g);
  const brText = (set: number[], names: [string, string]) => set.map((k) => names[k]).join(t(sb.or)) + (set.length > 1 ? t(sb.tieWord) : '');
  const domText = (d: Dominance, who: string, names: [string, string]) =>
    d.kind === 'strict' || d.kind === 'weak' ? t(d.kind === 'strict' ? sb.domStrict : sb.domWeak, { who, a: names[d.action!], b: names[1 - d.action!] }) : t(d.kind === 'equivalent' ? sb.domEq : sb.domNone, { who });
  const eqList = pure.map(([i, j]) => cell(i, j)).join(' · ');
  const mixed = eq.find((e) => e.type === 'point' && !e.pure);
  const pe = paretoEfficient(g);
  const better = pure.length === 1 ? [0, 1].flatMap((i) => [0, 1].map((j) => [i, j] as [number, number])).find(([i, j]) => g.A[i][j] > g.A[pure[0][0]][pure[0][1]] && g.B[i][j] > g.B[pure[0][0]][pure[0][1]]) : undefined;
  const sums = g.A.flat().map((x, k) => x + g.B.flat()[k]);
  const formula = (v: number | undefined) => (v === undefined ? t(sb.fZero) : v < 0 || v > 1 ? t(sb.fOut, { v: num(v, 3) }) : num(v, 3));
  const pt = (x: number) => num(x, 3);

  return (
    <div className="lab" data-testid="sb-analysis">
      <h2 style={{ fontSize: '1.3rem' }}>{t(sb.analysis)}</h2>
      <div className="result" style={{ marginTop: 0 }} data-testid="sb-explain">
        <span className="step-tag" style={{ marginBottom: 4 }}>{t(sb.explain)}</span>
        {t(sb.shape[shape], { eq: eqList || t(sb.none), better: better ? cell(better[0], better[1]) : '', p: mixed && mixed.type === 'point' ? pt(mixed.at.p) : '', q: mixed && mixed.type === 'point' ? pt(mixed.at.q) : '' })}
      </div>
      <ul className="facts">
        <li data-testid="sb-pure">
          <span className="k">{t(sb.kPure)}</span>
          {eqList || t(sb.none)}
        </li>
        <li data-testid="sb-all">
          <span className="k">{t(sb.kAll)}</span>
          <ul>
            {eq.map((e, i) => (
              <li key={i}>
                {e.type === 'all'
                  ? t(sb.eqAll)
                  : e.type === 'point'
                    ? e.pure
                      ? t(sb.eqPure, { cell: cell(e.at.p > 0.5 ? 0 : 1, e.at.q > 0.5 ? 0 : 1), p: pt(e.at.p), q: pt(e.at.q) })
                      : t(sb.eqMixed, { p: pt(e.at.p), q: pt(e.at.q), u: num(expected(g, e.at.p, e.at.q)[0], 3), v: num(expected(g, e.at.p, e.at.q)[1], 3) })
                    : Math.abs(e.from.p - e.to.p) < 1e-9
                      ? t(sb.eqSegP, { p: pt(e.from.p), a: pt(Math.min(e.from.q, e.to.q)), b: pt(Math.max(e.from.q, e.to.q)) })
                      : t(sb.eqSegQ, { q: pt(e.from.q), a: pt(Math.min(e.from.p, e.to.p)), b: pt(Math.max(e.from.p, e.to.p)) })}
              </li>
            ))}
          </ul>
          <span className="note">{t(sb.allNote)}</span>
        </li>
        <li>
          <span className="k">{t(sb.kBR)}</span>
          {[0, 1].map((j) => <div key={`r${j}`}>{t(sb.brLine, { who: R, x: cols[j], y: brText(br.row[j], rows) })}</div>)}
          {[0, 1].map((i) => <div key={`c${i}`}>{t(sb.brLine, { who: C, x: rows[i], y: brText(br.col[i], cols) })}</div>)}
        </li>
        <li data-testid="sb-dom">
          <span className="k">{t(sb.kDom)}</span>
          <div>{domText(dom.row, R, rows)}</div>
          <div>{domText(dom.col, C, cols)}</div>
        </li>
        <li data-testid="sb-formula">
          <span className="k">{t(sb.kFormula)}</span>
          <div>{t(sb.fQ, { v: formula(cand.q) })}</div>
          <div>{t(sb.fP, { v: formula(cand.p) })}</div>
          <span className="note">{t(sb.fNote)}</span>
        </li>
        <li>
          <span className="k">{t(sb.kKind)}</span>
          {isZeroSum(g) ? t(sb.zero) : isConstantSum(g) ? t(sb.constant, { s: num(sums[0]) }) : t(sb.notConstant)} · {t(isSymmetric(g) ? sb.symmetric : sb.notSymmetric)}
          <div>{t(sb.pareto, { list: pe.map(([i, j]) => cell(i, j)).join(' · ') })}</div>
        </li>
      </ul>
    </div>
  );
}

function MixPanel({ g, p, q, setP, setQ, rows, cols, R, C }: Names & { p: number; q: number; setP: (v: number) => void; setQ: (v: number) => void }) {
  const t = useT();
  const [u, v] = expected(g, p, q);
  const eq = equilibria(g);
  const curves = bestResponseCurves(g);
  const rowAlt = [expected(g, 1, q)[0], expected(g, 0, q)[0]];
  const colAlt = [expected(g, p, 1)[1], expected(g, p, 0)[1]];
  const gr = Math.max(...rowAlt) - u;
  const gc = Math.max(...colAlt) - v;
  const S = 240;
  const M = 34;
  const L = S - 2 * M;
  const sx = (x: number) => M + x * L;
  const sy = (y: number) => S - M - y * L;
  return (
    <div className="lab" data-testid="sb-mix">
      <h2 style={{ fontSize: '1.3rem' }}>{t(sb.mixTitle)}</h2>
      <Slider label={t(sb.p, { a: rows[0] })} value={p} min={0} max={1} step={0.01} onChange={setP} format={(x) => num(x)} testId="sb-p" />
      <Slider label={t(sb.q, { a: cols[0] })} value={q} min={0} max={1} step={0.01} onChange={setQ} format={(x) => num(x)} testId="sb-q" />
      <div className="kv">
        <div><div className="k">{t(sb.eu, { who: R })}</div><div className="v" data-testid="sb-eu-row">{num(u, 3)}</div></div>
        <div><div className="k">{t(sb.eu, { who: C })}</div><div className="v" data-testid="sb-eu-col">{num(v, 3)}</div></div>
      </div>
      <div className="result" role="status" aria-live="polite" data-testid="sb-nash-check">
        {isNash(g, p, q, 1e-9) ? t(sb.isNash) : gr >= gc ? t(sb.notNash, { who: R, g: num(gr, 3), a: rows[rowAlt[0] >= rowAlt[1] ? 0 : 1] }) : t(sb.notNash, { who: C, g: num(gc, 3), a: cols[colAlt[0] >= colAlt[1] ? 0 : 1] })}
      </div>
      <h3 style={{ fontSize: '1.05rem', marginTop: 18 }}>{t(sb.squareTitle)}</h3>
      <figure className="square" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={t(sb.squareSummary, { n: eq.length })}>
          <rect x={M} y={M} width={L} height={L} className={`frame${eq[0]?.type === 'all' ? ' eq-all' : ''}`} />
          {curves.row.map((s, i) => <line key={`r${i}`} className="br0" x1={sx(s.from.q)} y1={sy(s.from.p)} x2={sx(s.to.q)} y2={sy(s.to.p)} />)}
          {curves.col.map((s, i) => <line key={`c${i}`} className="br1" x1={sx(s.from.q)} y1={sy(s.from.p)} x2={sx(s.to.q)} y2={sy(s.to.p)} />)}
          {eq.map((e, i) => (e.type === 'segment' ? <line key={i} className="eq-seg" x1={sx(e.from.q)} y1={sy(e.from.p)} x2={sx(e.to.q)} y2={sy(e.to.p)} /> : e.type === 'point' ? <circle key={i} cx={sx(e.at.q)} cy={sy(e.at.p)} r={6.5} fill="var(--ink)" /> : null))}
          <circle cx={sx(q)} cy={sy(p)} r={5} fill="var(--card)" stroke="var(--ink)" strokeWidth={2.5} />
          <text x={M} y={S - M + 14} textAnchor="middle">0</text>
          <text x={S - M} y={S - M + 14} textAnchor="middle">1</text>
          <text x={S / 2} y={S - 6} textAnchor="middle">q →</text>
          <text x={M - 8} y={S - M + 3} textAnchor="end">0</text>
          <text x={M - 8} y={M + 4} textAnchor="end">1</text>
          <text x={M - 8} y={S / 2} textAnchor="end">p ↑</text>
        </svg>
        <figcaption className="note"><P s={sb.squareNote} /></figcaption>
      </figure>
    </div>
  );
}
