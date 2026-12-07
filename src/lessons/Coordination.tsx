import { useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qNum } from '@/app/router';
import { ui } from '@/content/common';
import { c, quiz } from '@/content/l2';
import { lessonById } from '@/content/lessons';
import { classify, expected, mixedCandidate, pureNash, riskDominance } from '@/engine/matrix';
import { stagHunt } from '@/engine/models';
import { dilemmaPartner } from '@/engine/opponents';
import { Cards, Choices, Details, Note, P, Rich, Slider, Tex } from '@/ui/basic';
import { LineChart, OCHRE, TEAL, line } from '@/ui/Chart';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import { Matrix } from '@/ui/Matrix';
import type { LessonProps } from './types';

const SEED = 4107;

export function Coordination({ query }: LessonProps) {
  const t = useT();
  const [round, setRound] = useState(0);
  const [choice, setChoice] = useState<0 | 1 | null>(null);
  const [guess, setGuess] = useState<0 | 1 | null>(null);
  const [shown, setShown] = useState(false);
  const partner = useMemo(() => dilemmaPartner(SEED, round, 0.6), [round]);
  const [q, setQ] = useState(() => qNum(query, 'q', 0, 1) ?? 0.5);
  const [x, setX] = useState(() => qNum(query, 'x', -2, 4) ?? 0);
  const base = stagHunt(0);
  const g = useMemo(() => stagHunt(x), [x]);

  const acts: [string, string] = [t(c.A), t(c.S)];
  const names = { rows: acts, cols: acts, rowName: t(ui.you), colName: t(c.other) };
  const cell = (i: number, j: number) => `(${acts[i]}, ${acts[j]})`;
  const ea = expected(g, 1, q)[0];
  const es = expected(g, 0, q)[0];
  // The colleague's mix that leaves you indifferent, from the general 2x2 formula.
  const cand = mixedCandidate(g).q;
  const th = cand !== undefined && cand > 0 && cand < 1 ? cand : undefined;
  const shape = classify(g);
  const list = pureNash(g).map(([i, j]) => cell(i, j)).join(' · ');
  const risk = riskDominance(g);
  const summary = th === undefined ? c.sumNoCross : Math.abs(ea - es) < 1e-9 ? c.sumTie : ea > es ? c.sumAdopt : c.sumStay;
  const vars = { q: num(q), ea: num(ea), es: num(es), th: th === undefined ? '–' : num(th) };

  return (
    <LessonFrame
      meta={lessonById('coordination')!}
      scenario={c.scenario}
      takeaway={c.takeaway}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['cmu', 'mit1412']}
      deeper={
        <>
          <P s={c.deeper[0]} />
          <Tex block>{'4q + x(1-q) = 3 \;\;\\Longrightarrow\;\; q^* = \\frac{3 - x}{4 - x}.'}</Tex>
          <P s={c.deeper[1]} />
          <P s={c.deeper[2]} />
        </>
      }
    >
      <Step kind="choose" title={c.chooseTitle} text={<P s={c.chooseText} />}>
        <Lab label={t(c.chooseTitle)}>
          <Matrix game={base} {...names} lit={shown && choice !== null ? [choice, partner] : null} testId="l2-matrix" />
          <h4>{t(c.yourChoice)}</h4>
          <Choices label={t(c.yourChoice)} testId="l2-choose" value={choice} disabled={shown} onChange={setChoice} options={[{ value: 0, label: acts[0] }, { value: 1, label: acts[1] }]} />
          <h4 style={{ marginTop: 14 }}>{t(c.yourGuess)}</h4>
          <Choices label={t(c.yourGuess)} testId="l2-guess" value={guess} disabled={shown} onChange={setGuess} options={[{ value: 0, label: acts[0] }, { value: 1, label: acts[1] }]} />
          <div className="btn-row">
            {!shown ? (
              <button type="button" className="btn primary" disabled={choice === null || guess === null} onClick={() => setShown(true)} data-testid="l2-reveal">
                {t(c.reveal)}
              </button>
            ) : (
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setShown(false);
                  setChoice(null);
                  setGuess(null);
                  setRound((r) => r + 1);
                }}
              >
                {t(ui.playAgain)}
              </button>
            )}
          </div>
          <Cards revealed={shown} mine={choice === null ? '' : acts[choice]} theirs={acts[partner]} mineLabel={t(ui.you)} theirsLabel={t(c.other)} />
          <div role="status" aria-live="polite" data-testid="l2-result">
            {shown && choice !== null && (
              <div className="result">
                <P s={c.outcome} vars={{ a: num(base.A[choice][partner]), b: num(base.B[choice][partner]) }} />
                <p>
                  {t(guess === partner ? c.guessRight : c.guessWrong)} {choice !== partner && t(c.mismatch)}
                </p>
              </div>
            )}
          </div>
          <Details title={t(c.howPartner)}>
            <p>{t(c.howPartnerText)}</p>
          </Details>
        </Lab>
      </Step>

      <Step
        kind="understand"
        title={c.beliefTitle}
        text={
          <>
            <P s={c.beliefText} />
            <Note>
              <Rich s={c.beliefNote} />
            </Note>
          </>
        }
      >
        <Lab label={t(c.beliefTitle)}>
          <Slider label={t(c.q)} value={q} min={0} max={1} step={0.01} onChange={setQ} format={(v) => num(v)} testId="l2-q" />
          <LineChart
            testId="l2-chart"
            x={[0, 1]}
            y={[-2, 4]}
            yTicks={[-2, -1, 0, 1, 2, 3, 4]}
            xLabel={t(c.xAxis)}
            yLabel={t(c.yAxis)}
            series={[
              { label: `${t(c.eAdopt)} = ${num(ea)}`, color: TEAL, pts: line((v) => expected(g, 1, v)[0], 0, 1), strong: ea >= es },
              { label: `${t(c.eStay)} = ${num(es)}`, color: OCHRE, dash: true, pts: line((v) => expected(g, 0, v)[0], 0, 1), strong: es >= ea },
            ]}
            markerX={q}
            vlines={th !== undefined ? [{ x: th, label: t(c.threshold, { q: num(th) }) }] : []}
            dots={[
              { x: q, y: ea, color: TEAL },
              { x: q, y: es, color: OCHRE },
            ]}
            summary={t(summary, vars).replace(/\*\*/g, '')}
          />
        </Lab>
      </Step>

      <Step kind="change" title={c.changeTitle} text={<P s={c.changeText} />}>
        <Lab label={t(c.changeTitle)}>
          <Slider label={t(c.solo)} value={x} min={-2} max={4} step={0.5} onChange={setX} format={(v) => num(v)} testId="l2-x" />
          <Matrix game={g} {...names} marks={{ rowBR: [0, 1], colBR: [0, 1], nash: true }} testId="l2-x-matrix" />
          <div className="result" role="status" aria-live="polite" data-testid="l2-x-text">
            <P s={c.shape[shape] ?? c.shape.degenerate} vars={{ list, th: th === undefined ? '–' : num(th) }} />
            {risk && <P s={c.risk} vars={{ pa: num(risk.products[0]), ps: num(risk.products[1]), which: risk.dominant === 'tie' ? t(c.riskTie) : cell(risk.dominant, risk.dominant) }} />}
          </div>
        </Lab>
      </Step>
    </LessonFrame>
  );
}
