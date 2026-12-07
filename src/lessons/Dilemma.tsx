import { useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { ui } from '@/content/common';
import { c, quiz } from '@/content/l1';
import { lessonById } from '@/content/lessons';
import { PRESETS, classify, pureNash } from '@/engine/matrix';
import { subsidised } from '@/engine/models';
import { dilemmaPartner } from '@/engine/opponents';
import { Cards, Choices, Details, P, Rich, Slider, Tex } from '@/ui/basic';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import { Matrix, type Marks } from '@/ui/Matrix';
import type { LessonProps } from './types';

const SEED = 20261;
const MARKS: Marks[] = [{}, { rowBR: [0] }, { rowBR: [0, 1] }, { rowBR: [0, 1], colBR: [0, 1] }, { rowBR: [0, 1], colBR: [0, 1], nash: true }];

export function Dilemma({ embedded }: LessonProps) {
  const t = useT();
  const g = PRESETS.dilemma;
  const [round, setRound] = useState(0);
  const [choice, setChoice] = useState<0 | 1 | null>(null);
  // Fixed by seed and round number alone, before the player chooses.
  const partner = useMemo(() => dilemmaPartner(SEED, round), [round]);
  const [step, setStep] = useState(0);
  const [s, setS] = useState(0);
  const gs = useMemo(() => subsidised(s), [s]);

  const acts: [string, string] = [t(c.C), t(c.D)];
  const names = { rows: acts, cols: acts, rowName: t(ui.you), colName: t(c.other) };
  const cell = (i: number, j: number) => `(${acts[i]}, ${acts[j]})`;
  const eq = pureNash(gs);
  const shape = classify(gs);
  const list = eq.map(([i, j]) => cell(i, j)).join(' · ');
  const alt = choice === null ? 0 : ((1 - choice) as 0 | 1);

  return (
    <LessonFrame
      meta={lessonById('dilemma')!}
      scenario={c.scenario}
      takeaway={c.takeaway}
      takeawayNote={c.takeawayNote}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['cmu', 'trust']}
      embedded={embedded}
      deeper={
        <>
          <P s={c.deeper[0]} />
          <Tex block>{'u_i(a_i^*, a_{-i}) \\ge u_i(a_i, a_{-i}) \\quad \\text{for every } a_i .'}</Tex>
          <P s={c.deeper[1]} />
          <Tex block>{'u_i(a_i, a_{-i}) > u_i(a_i^\\prime, a_{-i}) \\quad \\text{for every } a_{-i} .'}</Tex>
          <P s={c.deeper[2]} />
          <P s={c.deeper[3]} />
        </>
      }
    >
      <Step kind="choose" title={c.chooseTitle} text={<P s={c.chooseText} />}>
        <Lab label={t(c.chooseTitle)}>
          <Matrix game={g} {...names} lit={choice === null ? null : [choice, partner]} testId="l1-matrix" />
          <Choices
            big
            label={t(c.choiceLabel)}
            testId="l1-choose"
            value={choice}
            disabled={choice !== null}
            onChange={setChoice}
            options={[
              { value: 0, label: acts[0], sub: t(c.Csub) },
              { value: 1, label: acts[1], sub: t(c.Dsub) },
            ]}
          />
          <Cards revealed={choice !== null} mine={choice === null ? '' : acts[choice]} theirs={acts[partner]} mineLabel={t(ui.you)} theirsLabel={t(c.other)} />
          <div role="status" aria-live="polite" data-testid="l1-result">
            {choice === null ? (
              <p className="note">{t(c.revealWait)}</p>
            ) : (
              <div className="result">
                <P s={c.outcome} vars={{ a: num(g.A[choice][partner]), b: num(g.B[choice][partner]) }} />
                <p>
                  <Rich s={c.counter} vars={{ their: acts[partner], alt: acts[alt], z: num(g.A[alt][partner]), a: num(g.A[choice][partner]) }} /> {t(g.A[alt][partner] > g.A[choice][partner] ? c.counterBetter : c.counterWorse)}
                </p>
              </div>
            )}
          </div>
          {choice !== null && (
            <div className="btn-row">
              <button
                type="button"
                className="btn ghost"
                data-testid="l1-again"
                onClick={() => {
                  setChoice(null);
                  setRound((r) => r + 1);
                }}
              >
                {t(ui.playAgain)}
              </button>
            </div>
          )}
          <Details title={t(c.howPartner)}>
            <p>{t(c.howPartnerText)}</p>
          </Details>
        </Lab>
      </Step>

      <Step kind="understand" title={c.understandTitle} text={<P s={c.understandText} />}>
        <Lab label={t(c.understandTitle)}>
          <div className="stepper" role="group" aria-label={t(c.understandTitle)}>
            {c.steps.map((label, i) => (
              <button key={i} type="button" aria-pressed={step === i + 1} onClick={() => setStep(step === i + 1 ? 0 : i + 1)} data-testid={`l1-step-${i + 1}`}>
                {i + 1}. {t(label)}
              </button>
            ))}
          </div>
          <Matrix game={g} {...names} marks={MARKS[step]} testId="l1-br-matrix" />
          <div className="result" role="status" aria-live="polite">
            <P s={c.stepText[step]} />
          </div>
        </Lab>
      </Step>

      <Step kind="change" title={c.changeTitle} text={<P s={c.changeText} />}>
        <Lab label={t(c.changeTitle)}>
          <Slider label={t(c.subsidy)} value={s} min={0} max={3} step={0.5} onChange={setS} format={(v) => `+${num(v)}`} testId="l1-subsidy" />
          <Matrix game={gs} {...names} marks={MARKS[4]} testId="l1-subsidy-matrix" />
          <div className="result" role="status" aria-live="polite" data-testid="l1-subsidy-text">
            <P s={c.shape[shape] ?? c.shape.degenerate} vars={{ list }} />
            {s > 0 &&
              eq.slice(0, 1).map(([i, j]) => {
                const paid = s * ((i === 0 ? 1 : 0) + (j === 0 ? 1 : 0));
                const sum = gs.A[i][j] + gs.B[i][j];
                return <P key="cost" s={c.cost} vars={{ cell: cell(i, j), paid: num(paid), sum: num(sum), net: num(sum - paid) }} />;
              })}
          </div>
        </Lab>
      </Step>
    </LessonFrame>
  );
}
