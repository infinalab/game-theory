import { useT } from '@/app/i18n';
import { home } from '@/content/pages';
import { Dilemma } from '@/lessons/Dilemma';
import { LessonList, Tools } from './PlayIndex';

const EMPTY = new URLSearchParams();

export function Home() {
  const t = useT();
  return (
    <>
      <section className="hero" data-testid="hero">
        <div>
          <h1>{t(home.title)}</h1>
          <p className="hero-claim">{t(home.claim)}</p>
          <p className="hero-sub">{t(home.sub)}</p>
          <div className="btn-row">
            <a className="btn primary" href="#/play/dilemma" data-testid="cta-play" onClick={(e) => { e.preventDefault(); document.getElementById('first-game')?.scrollIntoView({ block: 'start' }); document.querySelector<HTMLElement>('[data-testid="l1-choose-0"]')?.focus({ preventScroll: true }); }}>
              {t(home.primary)} ↓
            </a>
            <a className="btn ghost" href="#/guide" data-testid="cta-guide">
              {t(home.secondary)}
            </a>
          </div>
        </div>
        <aside className="byline" data-testid="byline">
          <strong>{t(home.by)}</strong>
          <p>{t(home.bio)}</p>
          <a href="#/about">{t(home.more)} →</a>
        </aside>
      </section>
      <Dilemma query={EMPTY} embedded />
      <section className="page home-list">
        <h2>{t(home.listTitle)}</h2>
        <p className="muted">{t(home.listSub)}</p>
        <LessonList />
        <Tools />
      </section>
    </>
  );
}
