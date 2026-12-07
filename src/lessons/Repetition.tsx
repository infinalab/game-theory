import { useEffect, useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qNum, qOneOf, shareUrl } from '@/app/router';
import { c, quiz } from '@/content/l5';
import { lessonById } from '@/content/lessons';
import { batch, grimThreshold, grimValues, simulate, type StrategyId } from '@/engine/repeated';
import { CopyLink, Note, P, Rich, Slider, Tex, Who } from '@/ui/basic';
import { LineChart, OCHRE, TEAL, line } from '@/ui/Chart';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import type { LessonProps } from './types';

const IDS: readonly StrategyId[] = ['AC', 'AD', 'TFT', 'GRIM'];
const RUNS = 200;

export function Repetition({ query }: LessonProps) {
  const t = useT();
  const [a, setA] = useState<StrategyId>(() => qOneOf(query, 'a', IDS) ?? 'TFT');
  const [b, setB] = useState<StrategyId>(() => qOneOf(query, 'b', IDS) ?? 'GRIM');
  const [rounds, setRounds] = useState(() => Math.round(qNum(query, 'n', 5, 100) ?? 30));
  const [noise, setNoise] = useState(() => qNum(query, 'e', 0, 0.2) ?? 0.03);
  const [seed, setSeed] = useState(() => Math.round(qNum(query, 'seed', 1, 999999) ?? 61));
  const [delta, setDelta] = useState(0.6);

  // The whole match is a pure function of the settings. Playback below only chooses how much of it to show.
  const sim = useMemo(() => simulate({ a, b, rounds, noise, seed }), [a, b, rounds, noise, seed]);
  const stats = useMemo(() => batch({ a, b, rounds, noise, seed: 1 }, RUNS), [a, b, rounds, noise]);
  const [shown, setShown] = useState(rounds);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setShown(rounds);
    setPlaying(false);
  }, [a, b, rounds, noise, seed]);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setShown((k) => Math.min(rounds, k + 1)), 220);
    return () => window.clearInterval(id);
  }, [playing, rounds]);
  useEffect(() => {
    if (shown >= rounds) setPlaying(false);
  }, [shown, rounds]);

  const A = t(c.firmA);
  const B = t(c.firmB);
  const view = sim.slice(0, shown);
  const last = view[view.length - 1];
  const totals: [number, number] = last ? last.cumulative : [0, 0];
  const mutual = view.filter((r) => r.actual[0] === 'C' && r.actual[1] === 'C').length;
  const flips = view.reduce((s, r) => s + (r.flipped[0] ? 1 : 0) + (r.flipped[1] ? 1 : 0), 0);
  const ff = sim.findIndex((r) => r.flipped[0] || r.flipped[1]);
  const word = (x: 'C' | 'D') => t(x === 'C' ? c.cWord : c.dWord);
  const end = sim.length ? sim[sim.length - 1].cumulative : [0, 0];
  // The scale comes from the finished match, so it does not jump while the playback reveals rounds.
  const maxY = Math.max(20, Math.ceil(Math.max(end[0], end[1]) / 20) * 20);
  const cum = (i: 0 | 1): [number, number][] => [[0, 0], ...view.map((r, k): [number, number] => [k + 1, r.cumulative[i]])];
  const th = grimThreshold();
  const gv = grimValues(delta);
  const vc = gv.cooperate * (1 - delta);
  const vd = gv.deviate * (1 - delta);

  const select = (label: string, value: StrategyId, set: (v: StrategyId) => void, id: string, p: 0 | 1) => (
    <label className="field">
      <Who p={p} label={label} />
      <select value={value} onChange={(e) => set(e.target.value as StrategyId)} data-testid={id}>
        {IDS.map((s) => (
          <option key={s} value={s}>
            {t(c.names[s])}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <LessonFrame
      meta={lessonById('repetition')!}
      scenario={c.scenario}
      takeaway={c.takeaway}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['trust', 'mit1412']}
      deeper={
        <>
          <h4>{t(c.deepTitle)}</h4>
          <P s={c.deeper[0]} />
          <P s={c.deeper[1]} />
          <Tex block>{'\\frac{R}{1-\\delta} \;\\ge\; T + \\frac{\\delta P}{1-\\delta}'}</Tex>
          <P s={c.deeper[2]} />
          <Tex block>{'\\delta \;\\ge\; \\frac{T-R}{T-P} = \\frac{5-3}{5-1} = 0.5 .'}</Tex>
          <Slider label={t(c.delta)} value={delta} min={0} max={0.95} step={0.01} onChange={setDelta} format={(v) => num(v)} testId="l5-delta" />
          <LineChart
            testId="l5-delta-chart"
            x={[0, 1]}
            y={[0, 5]}
            yTicks={[0, 1, 2, 3, 4, 5]}
            xLabel={t(c.dX)}
            yLabel={t(c.dY)}
            series={[
              { label: `${t(c.dCoop)} = ${num(vc)}`, color: TEAL, pts: line(() => 3, 0, 1), strong: vc >= vd },
              { label: `${t(c.dDev)} = ${num(vd)}`, color: OCHRE, dash: true, pts: line((d) => 5 * (1 - d) + d * 1, 0, 1), strong: vd > vc },
            ]}
            markerX={delta}
            vlines={[{ x: th, label: `δ = ${num(th)}` }]}
            dots={[{ x: delta, y: vc, color: TEAL }, { x: delta, y: vd, color: OCHRE }]}
            summary={t(vc >= vd - 1e-9 ? c.dSumYes : c.dSumNo, { d: num(delta), vc: num(vc), vd: num(vd), th: num(th) })}
          />
          <P s={c.deeper[3]} />
          <ul>
            {c.models.map((m, i) => (
              <li key={i}>
                <Rich s={m} />
              </li>
            ))}
          </ul>
        </>
      }
    >
      <Step kind="choose" title={c.pickTitle} text={<><P s={c.pickText} /><Note>{t(c.stage)}</Note></>}>
        <Lab label={t(c.pickTitle)}>
          <div className="fields">
            {select(A, a, setA, 'l5-a', 0)}
            {select(B, b, setB, 'l5-b', 1)}
          </div>
          <ul className="rules">
            <li><strong>{t(c.names[a])}</strong> — {t(c.rules[a])}</li>
            {b !== a && <li><strong>{t(c.names[b])}</strong> — {t(c.rules[b])}</li>}
          </ul>
          <Slider label={t(c.rounds)} value={rounds} min={5} max={100} step={1} onChange={setRounds} testId="l5-rounds" />
          <Slider label={t(c.noise)} value={noise} min={0} max={0.2} step={0.01} onChange={setNoise} format={(v) => `${Math.round(v * 100)}%`} hint={t(c.noiseHint)} testId="l5-noise" />
          <div className="fields">
            <label className="field">
              {t(c.seed)}
              <input type="number" min={1} max={999999} step={1} value={seed} data-testid="l5-seed" onChange={(e) => { const v = Math.round(Number(e.target.value)); if (Number.isFinite(v) && v >= 1 && v <= 999999) setSeed(v); }} />
            </label>
            <div className="btn-row" style={{ alignSelf: 'end', margin: 0 }}>
              <button type="button" className="btn ghost" onClick={() => setSeed((s) => (s % 999999) + 1)} data-testid="l5-newseed">{t(c.newSeed)}</button>
            </div>
          </div>
        </Lab>
      </Step>

      <Step kind="reveal" title={{ en: 'Round by round', zh: '逐轮来看' }} text={<><p className="note" style={{ marginTop: 0 }}>{t(c.legend)}</p>{ff >= 0 && <P s={c.firstFlip} vars={{ r: ff + 1, who: sim[ff].flipped[0] ? A : B, i: word(sim[ff].intended[sim[ff].flipped[0] ? 0 : 1]), x: word(sim[ff].actual[sim[ff].flipped[0] ? 0 : 1]) }} />}</>}>
        <Lab label={t(c.pickTitle)}>
          <div className="btn-row" style={{ marginTop: 0 }}>
            <button type="button" className="btn primary" onClick={() => { setShown(0); setPlaying(true); }} data-testid="l5-play">{t(c.play)}</button>
            <button type="button" className="btn ghost" disabled={shown >= rounds} onClick={() => setPlaying((p) => !p)} data-testid="l5-pause">{t(playing ? c.pause : c.resume)}</button>
            <button type="button" className="btn ghost" disabled={shown >= rounds} onClick={() => { setPlaying(false); setShown((k) => Math.min(rounds, k + 1)); }} data-testid="l5-step">{t(c.stepBtn)}</button>
            <button type="button" className="btn ghost" disabled={shown >= rounds} onClick={() => { setPlaying(false); setShown(rounds); }} data-testid="l5-all">{t(c.showAll)}</button>
            <button type="button" className="btn ghost" disabled={shown === 0} onClick={() => { setPlaying(false); setShown(0); }} data-testid="l5-rewind">{t(c.rewind)}</button>
          </div>
          <p className="note" data-testid="l5-shown">{t(c.shown, { k: shown, n: rounds })}</p>
          <div className="timeline" data-testid="l5-timeline">
            {([0, 1] as const).map((i) => (
              <div className="tl-row" key={i}>
                <span className="tl-name"><Who p={i} label={i === 0 ? A : B} /></span>
                {sim.map((r, k) => (k < shown ? <span key={k} className={`chip ${r.actual[i]}${r.flipped[i] ? ' flip' : ''}`} title={`${k + 1}`}>{r.actual[i]}</span> : <span key={k} className="chip empty" />))}
              </div>
            ))}
          </div>
          <LineChart
            testId="l5-chart"
            x={[0, rounds]}
            y={[0, maxY]}
            xTicks={[0, Math.round(rounds / 4), Math.round(rounds / 2), Math.round((3 * rounds) / 4), rounds]}
            xLabel={t(c.xAxis)}
            yLabel={t(c.yAxis)}
            height={220}
            series={[
              { label: `${A} · ${t(c.names[a])}`, color: TEAL, pts: cum(0), strong: true },
              { label: `${B} · ${t(c.names[b])}`, color: OCHRE, dash: true, pts: cum(1), strong: true },
            ]}
            summary={t(c.summary, { k: shown, a: A, b: B, sa: num(totals[0]), sb: num(totals[1]), m: mutual, f: flips })}
          />
          <div className="kv">
            <div><div className="k">{t(c.total, { who: A })}</div><div className="v" data-testid="l5-total-a">{num(totals[0])}</div></div>
            <div><div className="k">{t(c.total, { who: B })}</div><div className="v" data-testid="l5-total-b">{num(totals[1])}</div></div>
            <div><div className="k">{t(c.both)}</div><div className="v">{mutual}</div></div>
            <div><div className="k">{t(c.flips)}</div><div className="v">{flips}</div></div>
          </div>
          <div className="btn-row">
            <CopyLink testId="l5-share" getUrl={() => shareUrl(`/play/repetition?a=${a}&b=${b}&n=${rounds}&e=${noise}&seed=${seed}`)} />
          </div>
        </Lab>
        <Lab label={t(c.batchTitle)}>
          <h4>{t(c.batchTitle)}</h4>
          <div data-testid="l5-batch">
            <P s={c.batch} vars={{ n: RUNS, s0: 1, s1: RUNS, a: A, b: B, ma: num(stats.mean[0], 1), sda: num(stats.sd[0], 1), mb: num(stats.mean[1], 1), sdb: num(stats.sd[1], 1), coop: Math.round(stats.cooperationRate * 100) }} />
          </div>
          <Note>{t(c.batchNote)}</Note>
        </Lab>
      </Step>
    </LessonFrame>
  );
}
