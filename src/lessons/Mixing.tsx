import { useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qNum } from '@/app/router';
import { ui } from '@/content/common';
import { c, quiz } from '@/content/l3';
import { lessonById } from '@/content/lessons';
import { PRESETS, colAdvantage, expected } from '@/engine/matrix';
import { frequencyOpponent, samplePennies } from '@/engine/opponents';
import { Choices, Details, Note, P, Slider, Tex } from '@/ui/basic';
import { INK, LineChart, OCHRE, TEAL, line } from '@/ui/Chart';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import { Matrix } from '@/ui/Matrix';
import type { LessonProps } from './types';

const SEED = 9173;
const N = 20;

export function Mixing({ query }: LessonProps) {
  const t = useT();
  const g = PRESETS.pennies;
  const [mine, setMine] = useState<number[]>([]);
  const [theirs, setTheirs] = useState<number[]>([]);
  // Decided from completed rounds only; the current click is not an input.
  const next = useMemo(() => frequencyOpponent(mine, SEED), [mine]);
  const [p, setP] = useState(() => qNum(query, 'p', 0, 1) ?? 0.7);
  const [q, setQ] = useState(() => qNum(query, 'q', 0, 1) ?? 0.5);
  const [draw, setDraw] = useState(1);

  const acts: [string, string] = [t(c.H), t(c.T)];
  const names = { rows: acts, cols: acts, rowName: t(ui.you), colName: t(c.other) };
  const n = mine.length;
  const pay = mine.map((a, i) => g.A[a][theirs[i]]);
  const total = pay.reduce((s, v) => s + v, 0);
  const play = (a: number) => {
    setTheirs([...theirs, next]);
    setMine([...mine, a]);
  };
  const [u, v] = expected(g, p, q);
  const adv = colAdvantage(g, p); // > 0: the opponent prefers Heads
  const brQ = adv > 1e-9 ? 1 : adv < -1e-9 ? 0 : null;
  const worst = Math.min(expected(g, p, 1)[0], expected(g, p, 0)[0]);
  const sample = useMemo(() => samplePennies(p, q, N, SEED + draw * 31), [p, q, draw]);
  const even = Math.abs(p - 0.5) < 1e-9;

  return (
    <LessonFrame
      meta={lessonById('mixing')!}
      scenario={c.scenario}
      takeaway={c.takeaway}
      takeawayNote={c.takeawayNote}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['cmu', 'mit1412']}
      deeper={
        <>
          <P s={c.deeper[0]} />
          <P s={c.deeper[1]} />
          <Tex block>{'U(p,q) = pq + (1-p)(1-q) - p(1-q) - (1-p)q = (2p-1)(2q-1),'}</Tex>
          <P s={c.deeper[2]} />
          <P s={c.deeper[3]} />
        </>
      }
    >
      <Step kind="choose" title={c.playTitle} text={<P s={c.playText} />}>
        <Lab label={t(c.playTitle)}>
          <Matrix game={g} {...names} lit={n ? [mine[n - 1], theirs[n - 1]] : null} compact testId="l3-matrix" />
          <h4 style={{ marginTop: 12 }}>
            {t(c.round, { n: n + 1 })} · {t(c.yourCoin)}
          </h4>
          <Choices big label={t(c.yourCoin)} testId="l3-play" value={null} onChange={play} options={[{ value: 0, label: acts[0] }, { value: 1, label: acts[1] }]} />
          <div role="status" aria-live="polite" className="result" data-testid="l3-last">
            {n === 0 ? <p>{t(c.start)}</p> : <P s={c.last} vars={{ n, a: acts[mine[n - 1]], b: acts[theirs[n - 1]], res: t(pay[n - 1] > 0 ? c.win : c.lose) }} />}
          </div>
          <div className="kv">
            <div>
              <div className="k">{t(c.score)}</div>
              <div className="v" data-testid="l3-total">{num(total)}</div>
            </div>
            <div>
              <div className="k">{t(c.wins)}</div>
              <div className="v">
                {pay.filter((x) => x > 0).length} <small>/ {n}</small>
              </div>
            </div>
            <div>
              <div className="k">{t(c.headsShare)}</div>
              <div className="v">{n ? `${Math.round((mine.filter((x) => x === 0).length / n) * 100)}%` : '–'}</div>
            </div>
          </div>
          {n > 0 && (
            <div className="timeline" aria-hidden="true">
              <div className="tl-row">
                <span className="tl-name">{t(c.historyYou)}</span>
                {mine.slice(-24).map((a, i) => (
                  <span key={i} className={`chip ${a === 0 ? 'C' : 'D'}`}>{acts[a].slice(0, 1)}</span>
                ))}
              </div>
              <div className="tl-row">
                <span className="tl-name">{t(c.other)}</span>
                {theirs.slice(-24).map((a, i) => (
                  <span key={i} className={`chip ${a === 0 ? 'C' : 'D'}`}>{acts[a].slice(0, 1)}</span>
                ))}
              </div>
            </div>
          )}
          {n >= 6 && <Note>{t(c.exploited)}</Note>}
          <div className="btn-row">
            <button type="button" className="btn ghost" disabled={n === 0} onClick={() => { setMine([]); setTheirs([]); }}>
              {t(ui.reset)}
            </button>
          </div>
          <Details title={t(c.howOpp)}>
            <P s={c.howOppText} />
          </Details>
        </Lab>
      </Step>

      <Step kind="change" title={c.mixTitle} text={<P s={c.mixText} />}>
        <Lab label={t(c.mixTitle)}>
          <Slider label={t(c.p)} value={p} min={0} max={1} step={0.01} onChange={setP} format={(x) => num(x)} testId="l3-p" />
          <Slider label={t(c.q)} value={q} min={0} max={1} step={0.01} onChange={setQ} format={(x) => num(x)} testId="l3-q" />
          <div className="btn-row">
            <button type="button" className="btn ghost" disabled={brQ === null} onClick={() => brQ !== null && setQ(brQ)} data-testid="l3-br">
              {t(c.setBR)}
            </button>
          </div>
          <LineChart
            testId="l3-chart"
            x={[0, 1]}
            y={[-1, 1]}
            xLabel={t(c.xAxis)}
            yLabel={t(c.yAxis)}
            series={[
              { label: t(c.ifH), color: TEAL, pts: line((x) => expected(g, x, 1)[0], 0, 1) },
              { label: t(c.ifT), color: OCHRE, dash: true, pts: line((x) => expected(g, x, 0)[0], 0, 1) },
              { label: t(c.ifQ, { q: num(q) }), color: INK, pts: line((x) => expected(g, x, q)[0], 0, 1), strong: true },
            ]}
            markerX={p}
            vlines={[{ x: 0.5, label: 'p = 0.5' }]}
            dots={[{ x: p, y: u, color: INK }]}
            summary={even ? t(c.sumEven) : t(c.sumLean, { p: num(p), side: acts[p > 0.5 ? 0 : 1], opp: acts[p > 0.5 ? 1 : 0], worst: num(worst), q: num(q), u: num(u) })}
          />
          <div className="kv">
            <div>
              <div className="k">{t(c.yours)}</div>
              <div className="v" data-testid="l3-u">{num(u)}</div>
            </div>
            <div>
              <div className="k">{t(c.theirs)}</div>
              <div className="v">{num(v)}</div>
            </div>
            <div>
              <div className="k">{t(c.worst)}</div>
              <div className="v" data-testid="l3-worst">{num(worst)}</div>
            </div>
          </div>
          <p className="note" data-testid="l3-brtext">
            {t(c.theirBR)}: {t(brQ === 1 ? c.brH : brQ === 0 ? c.brT : c.brAny)}
          </p>
        </Lab>
        <Lab label={t(c.sampleTitle)}>
          <h4>{t(c.sampleTitle)}</h4>
          <div role="status" aria-live="polite">
            <P s={c.sampleText} vars={{ w: sample.wins, m: num(sample.mean), e: num(u) }} />
          </div>
          <Note>{t(c.sampleNote)}</Note>
          <div className="btn-row">
            <button type="button" className="btn ghost" onClick={() => setDraw((d) => d + 1)} data-testid="l3-resample">
              {t(c.resample)}
            </button>
          </div>
        </Lab>
      </Step>
    </LessonFrame>
  );
}
