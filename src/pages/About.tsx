import { useState } from 'react';
import { useT } from '@/app/i18n';
import { resetProgress, useProgress } from '@/app/store';
import { about } from '@/content/pages';
import { SOURCES } from '@/content/sources';
import { Details, P } from '@/ui/basic';

const LINKS: [string, string][] = [
  ['Google Scholar', 'https://scholar.google.com/citations?user=9VrnsnAAAAAJ&hl=en'],
  ['LinkedIn', 'https://www.linkedin.com/in/xtfeng/'],
  ['CLV Observatory', 'https://infinalab.github.io/clv/'],
  ['Data Engineering Universe', 'https://infinalab.github.io/data-engineer/'],
  ['Ocean Explorer', 'https://infinalab.github.io/ocean-explorer/'],
];

export function About() {
  const t = useT();
  const done = useProgress();
  const [cleared, setCleared] = useState(false);
  return (
    <div className="page narrow" data-testid="about">
      <h1>{t(about.title)}</h1>
      <p className="lede" data-testid="about-bio">{t(about.bio)}</p>
      <p>
        <a className="btn ghost" href="https://infinalab.github.io/" data-testid="home-link">← {t(about.homepage)}</a>
      </p>
      <p>
        <strong>{t(about.links)}:</strong>{' '}
        {LINKS.map(([label, url], i) => (
          <span key={url}>
            {i > 0 && ' · '}
            <a href={url} target="_blank" rel="noopener noreferrer">{label}</a>
          </span>
        ))}
      </p>

      <Details title={t(about.researchTitle)} testId="research">
        <P s={about.research[0]} />
        <P s={about.research[1]} />
        <P s={about.research[2]} />
        <ul>
          {about.papers.map((p) => (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a> — {p.venue}
            </li>
          ))}
        </ul>
      </Details>

      <h2 style={{ marginTop: 32 }}>{t(about.howTitle)}</h2>
      <ul>
        {about.how.map((h, i) => <li key={i}>{t(h)}</li>)}
      </ul>

      <h2 style={{ marginTop: 32 }}>{t(about.sourcesTitle)}</h2>
      <p>{t(about.sourcesNote)}</p>
      <ul>
        {Object.values(SOURCES).map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> — {t(s.note)}
          </li>
        ))}
      </ul>

      <h2 style={{ marginTop: 32 }}>{t(about.dataTitle)}</h2>
      <p>{t(about.data)}</p>
      <p data-testid="about-count">{t(about.count, { n: done.length })}</p>
      <div className="btn-row">
        <button type="button" className="btn ghost" onClick={() => { resetProgress(); setCleared(true); }} data-testid="reset-progress">{t(about.reset)}</button>
        <span role="status" aria-live="polite" className="copy-status">{cleared ? t(about.resetDone) : ''}</span>
      </div>
    </div>
  );
}
