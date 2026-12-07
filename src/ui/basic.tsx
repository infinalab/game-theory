import katex from 'katex';
import { Fragment, useId, useMemo, useState, type ReactNode } from 'react';
import { fill, useT, type L, type Vars } from '@/app/i18n';
import { ui } from '@/content/common';

export function Tex({ children, block }: { children: string; block?: boolean }) {
  const html = useMemo(() => katex.renderToString(children, { displayMode: !!block, throwOnError: false, output: 'htmlAndMathml' }), [children, block]);
  return block ? <div className="tex-block" dangerouslySetInnerHTML={{ __html: html }} /> : <span className="tex" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Inline copy with **bold** and $math$. */
export function Rich({ s, vars }: { s: L; vars?: Vars }) {
  const t = useT();
  const text = vars ? fill(t(s), vars) : t(s);
  const parts = text.split(/(\*\*[^*]+\*\*|\$[^$]+\$)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('$') && p.length > 1 ? <Tex key={i}>{p.slice(1, -1)}</Tex> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

export function P({ s, vars, className }: { s: L; vars?: Vars; className?: string }) {
  return (
    <p className={className}>
      <Rich s={s} vars={vars} />
    </p>
  );
}

/** Player marker: colour plus shape plus label, so identity never depends on colour alone. */
export function Who({ p, label }: { p: 0 | 1; label: string }) {
  return (
    <span className={`who who-${p}`}>
      <span className="who-mark" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Slider(props: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format?: (v: number) => string; hint?: string; testId?: string }) {
  const id = useId();
  const shown = props.format ? props.format(props.value) : String(props.value);
  return (
    <div className="slider">
      <div className="slider-head">
        <label htmlFor={id}>{props.label}</label>
        <output htmlFor={id}>{shown}</output>
      </div>
      <input id={id} type="range" min={props.min} max={props.max} step={props.step} value={props.value} aria-valuetext={shown} data-testid={props.testId} onChange={(e) => props.onChange(Number(e.target.value))} />
      {props.hint && <p className="hint">{props.hint}</p>}
    </div>
  );
}

export function Choices<T extends string | number>(props: { label: string; options: { value: T; label: string; sub?: string }[]; value: T | null; onChange: (v: T) => void; disabled?: boolean; testId?: string; big?: boolean }) {
  return (
    <div className={`choices${props.big ? ' big' : ''}`} role="group" aria-label={props.label}>
      {props.options.map((o) => (
        <button key={String(o.value)} type="button" className="choice" aria-pressed={props.value === o.value} disabled={props.disabled} data-testid={props.testId ? `${props.testId}-${o.value}` : undefined} onClick={() => props.onChange(o.value)}>
          <span>{o.label}</span>
          {o.sub && <small>{o.sub}</small>}
        </button>
      ))}
    </div>
  );
}

/** The two face-down cards that turn over together. */
export function Cards({ revealed, mine, theirs, mineLabel, theirsLabel }: { revealed: boolean; mine: string; theirs: string; mineLabel: string; theirsLabel: string }) {
  const t = useT();
  const card = (p: 0 | 1, who: string, text: string, sealed: boolean) => (
    <div className={`card card-${p}${revealed ? ' up' : ''}`}>
      <div className="card-who">
        <Who p={p} label={who} />
      </div>
      <div className="card-face">{revealed ? text : sealed ? t(ui.sealed) : '?'}</div>
    </div>
  );
  return (
    <div className="cards">
      {card(0, mineLabel, mine, false)}
      {card(1, theirsLabel, theirs, true)}
    </div>
  );
}

export function Details({ title, children, open, testId }: { title: string; children: ReactNode; open?: boolean; testId?: string }) {
  return (
    <details className="details" open={open} data-testid={testId}>
      <summary>{title}</summary>
      <div className="details-body">{children}</div>
    </details>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="note">{children}</p>;
}

export function CopyLink({ getUrl, testId }: { getUrl: () => string; testId?: string }) {
  const t = useT();
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copy = async () => {
    const url = getUrl();
    try {
      await navigator.clipboard.writeText(url);
      setState('ok');
    } catch {
      setState('fail');
    }
    window.setTimeout(() => setState('idle'), 2500);
  };
  return (
    <span className="copy">
      <button type="button" className="btn ghost" onClick={copy} data-testid={testId}>
        {t(ui.copyLink)}
      </button>
      <span role="status" aria-live="polite" className="copy-status">
        {state === 'ok' ? t(ui.copied) : state === 'fail' ? t(ui.copyFail) : ''}
      </span>
    </span>
  );
}

export interface QuizData {
  question: L;
  options: { text: L; correct?: boolean; why: L }[];
}

export function Quiz({ data, onCorrect }: { data: QuizData; onCorrect?: () => void }) {
  const t = useT();
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = picked === null ? null : data.options[picked];
  return (
    <div className="quiz" data-testid="quiz">
      <p className="quiz-q">
        <Rich s={data.question} />
      </p>
      <div className="quiz-options" role="group" aria-label={t(ui.stepTransfer)}>
        {data.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={`quiz-option${picked === i ? (o.correct ? ' right' : ' wrong') : ''}`}
            aria-pressed={picked === i}
            data-testid={`quiz-${i}`}
            onClick={() => {
              setPicked(i);
              if (o.correct) onCorrect?.();
            }}
          >
            <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
            <span>
              <Rich s={o.text} />
            </span>
          </button>
        ))}
      </div>
      <div role="status" aria-live="polite">
        {chosen && (
          <div className={`quiz-why ${chosen.correct ? 'right' : 'wrong'}`} data-testid="quiz-feedback">
            <strong>{chosen.correct ? t(ui.quizCheck) : t(ui.quizTry)}.</strong> <Rich s={chosen.why} />
            {!chosen.correct && (
              <button type="button" className="btn ghost small" onClick={() => setPicked(null)}>
                {t(ui.quizRetry)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
