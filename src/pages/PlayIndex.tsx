import { useT } from '@/app/i18n';
import { useProgress } from '@/app/store';
import { ui } from '@/content/common';
import { LESSONS } from '@/content/lessons';
import { home } from '@/content/pages';

export function LessonList() {
  const t = useT();
  const done = useProgress();
  return (
    <>
      <p className="muted" data-testid="progress">{t(home.progress, { n: LESSONS.filter((l) => done.includes(l.id)).length })}</p>
      <ol className="lesson-list">
        {LESSONS.map((l) => (
          <li key={l.id}>
            <a className={`lesson-card${done.includes(l.id) ? ' is-done' : ''}`} href={`#/play/${l.id}`} data-testid={`card-${l.id}`}>
              <span className="n" aria-hidden="true">{done.includes(l.id) ? '✓' : l.n}</span>
              <span className="q">{t(l.question)}</span>
              <span className="c">{t(l.concepts)}</span>
              <span className="m">
                {t(ui.minutes, { n: l.minutes })}
                {done.includes(l.id) && <> · {t(ui.done)}</>}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Tools() {
  const t = useT();
  return (
    <>
      <h2 style={{ marginTop: 40 }}>{t(home.toolsTitle)}</h2>
      <div className="tools">
        <a className="tool" href="#/sandbox">
          <strong>{t(home.sandbox)} →</strong>
          <span>{t(home.sandboxSub)}</span>
        </a>
        <a className="tool" href="#/guide">
          <strong>{t(home.guide)} →</strong>
          <span>{t(home.guideSub)}</span>
        </a>
      </div>
    </>
  );
}

export function PlayIndex() {
  const t = useT();
  return (
    <div className="page" data-testid="play-index">
      <h1>{t(home.listTitle)}</h1>
      <p className="lede">{t(home.listSub)}</p>
      <LessonList />
      <Tools />
    </div>
  );
}
