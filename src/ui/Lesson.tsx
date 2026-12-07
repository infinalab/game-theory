import type { ReactNode } from 'react';
import { useT, type L } from '@/app/i18n';
import { markDone, useProgress } from '@/app/store';
import { ui } from '@/content/common';
import { LESSONS, type LessonMeta } from '@/content/lessons';
import { SOURCES, type SourceId } from '@/content/sources';
import { Details, Quiz, Rich, type QuizData } from './basic';

const STEP_LABEL = { choose: ui.stepChoose, reveal: ui.stepReveal, change: ui.stepChange, understand: ui.stepUnderstand, transfer: ui.stepTransfer };
export type StepKind = keyof typeof STEP_LABEL;

/** One beat of a lesson: short narrative on the left, the working experiment on the right. */
export function Step({ kind, title, text, children, id }: { kind: StepKind; title: L; text?: ReactNode; children?: ReactNode; id?: string }) {
  const t = useT();
  return (
    <section className={`step step-${kind}${children ? '' : ' solo'}`} id={id} data-step={kind}>
      <div className="step-text">
        <p className="step-tag">{t(STEP_LABEL[kind])}</p>
        <h3>{t(title)}</h3>
        {text}
      </div>
      {children && <div className="step-lab">{children}</div>}
    </section>
  );
}

export function Lab({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="lab" role="group" aria-label={label}>
      {children}
    </div>
  );
}

export function LessonFrame(props: {
  meta: LessonMeta;
  scenario: L;
  children: ReactNode;
  takeaway: L;
  takeawayNote?: L;
  deeper: ReactNode;
  quiz: QuizData;
  assumptions: L[];
  sources: SourceId[];
  /** When shown on the start page the heading level and navigation differ. */
  embedded?: boolean;
}) {
  const t = useT();
  const done = useProgress().includes(props.meta.id);
  const { meta } = props;
  const next = LESSONS.find((l) => l.n === meta.n + 1);
  const prev = LESSONS.find((l) => l.n === meta.n - 1);
  const H = props.embedded ? 'h2' : 'h1';
  return (
    <article className="lesson" data-testid={`lesson-${meta.id}`} id={props.embedded ? 'first-game' : undefined}>
      <header className="lesson-head">
        <p className="eyebrow">
          {t(ui.experiment, { n: meta.n })} · {t(ui.minutes, { n: meta.minutes })}
          {done && <span className="done-chip">✓ {t(ui.done)}</span>}
        </p>
        <H className="lesson-title">{t(meta.question)}</H>
        <p className="lede">
          <Rich s={props.scenario} />
        </p>
        <p className="concepts">
          <span>{t(ui.concepts)}:</span> {t(meta.concepts)} · <a href={`#/play/${meta.id}?s=understand`} onClick={(e) => { e.preventDefault(); document.querySelector(`[data-testid="lesson-${meta.id}"] [data-step="understand"]`)?.scrollIntoView({ behavior: 'auto', block: 'start' }); }}>{t(ui.skipTo)}</a>
        </p>
      </header>

      {props.children}

      <aside className="takeaway" data-testid="takeaway">
        <p className="step-tag">{t(ui.takeaway)}</p>
        <p className="takeaway-text">{t(props.takeaway)}</p>
        {props.takeawayNote && (
          <p className="takeaway-note">
            <Rich s={props.takeawayNote} />
          </p>
        )}
      </aside>

      <Details title={t(ui.deeper)} testId="deeper">
        {props.deeper}
      </Details>

      <Step kind="transfer" title={{ en: 'Same idea, new setting', zh: '同一个道理，换个场景' }}>
        <Quiz data={props.quiz} onCorrect={() => markDone(meta.id)} />
      </Step>

      <div className="lesson-foot">
        <Details title={t(ui.assumptions)}>
          <ul>
            {props.assumptions.map((a, i) => (
              <li key={i}>
                <Rich s={a} />
              </li>
            ))}
          </ul>
        </Details>
        <Details title={t(ui.sources)}>
          <ul>
            {props.sources.map((id) => (
              <li key={id}>
                <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer">
                  {SOURCES[id].title}
                </a>{' '}
                — {t(SOURCES[id].note)}
              </li>
            ))}
          </ul>
        </Details>
      </div>

      <nav className="lesson-nav" aria-label={t(ui.allLessons)}>
        {!done ? (
          <button type="button" className="btn ghost" onClick={() => markDone(meta.id)} data-testid="mark-done">
            {t(ui.markDone)}
          </button>
        ) : (
          <span className="done-chip">✓ {t(ui.done)}</span>
        )}
        <span className="spacer" />
        {prev && !props.embedded && (
          <a className="btn ghost" href={`#/play/${prev.id}`}>
            ← {t(ui.prev)}
          </a>
        )}
        {next ? (
          <a className="btn primary" href={`#/play/${next.id}`} data-testid="next-lesson">
            {t(ui.next)}: {t(next.short)} →
          </a>
        ) : (
          <a className="btn primary" href="#/sandbox">
            {t(ui.toSandbox)} →
          </a>
        )}
      </nav>
    </article>
  );
}
