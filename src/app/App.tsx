import { useEffect, useRef } from 'react';
import { LangProvider, useLang, useT } from './i18n';
import { useRoute } from './router';
import { ui } from '@/content/common';
import { LESSONS } from '@/content/lessons';
import { LESSON_VIEWS } from '@/lessons';
import { Home } from '@/pages/Home';
import { PlayIndex } from '@/pages/PlayIndex';
import { Sandbox } from '@/pages/Sandbox';
import { Guide } from '@/pages/Guide';
import { About } from '@/pages/About';

function Shell() {
  const t = useT();
  const { lang, setLang } = useLang();
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const [section, sub] = route.parts;
  const pathKey = route.parts.join('/');

  useEffect(() => {
    // New page: start at the top, or at the requested step of a lesson.
    const step = route.query.get('s');
    const target = step && /^[a-z]+$/.test(step) ? document.querySelector(`[data-step="${step}"]`) : null;
    if (target) target.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathKey]);

  let page;
  let active = '';
  if (!section) page = <Home />;
  else if (section === 'play' && !sub) {
    page = <PlayIndex />;
    active = 'play';
  } else if (section === 'play' && LESSON_VIEWS[sub]) {
    const View = LESSON_VIEWS[sub];
    page = <View key={sub} query={route.query} />;
    active = 'play';
  } else if (section === 'sandbox') {
    page = <Sandbox query={route.query} />;
    active = 'sandbox';
  } else if (section === 'guide') {
    page = <Guide />;
    active = 'guide';
  } else if (section === 'about') {
    page = <About />;
    active = 'about';
  } else
    page = (
      <div className="page narrow" data-testid="not-found">
        <h1>{t(ui.notFound)}</h1>
        <a className="btn primary" href="#/">
          {t(ui.backHome)}
        </a>
      </div>
    );

  const nav: [string, string, string][] = [
    ['play', '#/play', t(ui.navPlay)],
    ['sandbox', '#/sandbox', t(ui.navSandbox)],
    ['guide', '#/guide', t(ui.navGuide)],
    ['about', '#/about', t(ui.navAbout)],
  ];
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>
        {t(ui.skip)}
      </a>
      <header className="top">
        <div className="top-in">
          <a className="brand" href="#/" data-testid="brand">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <b />
            </span>
            <span className="brand-name">{t(ui.brand)}</span>
          </a>
          <nav aria-label={t(ui.navLabel)} className="top-nav">
            {nav.map(([id, href, label]) => (
              <a key={id} href={href} aria-current={active === id ? 'page' : undefined} data-testid={`nav-${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="lang" role="group" aria-label={t(ui.langLabel)}>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} data-testid="lang-en" lang="en">
              EN
            </button>
            <button type="button" aria-pressed={lang === 'zh'} onClick={() => setLang('zh')} data-testid="lang-zh" lang="zh-CN">
              中文
            </button>
          </div>
        </div>
        {active === 'play' && sub && (
          <nav className="chapters" aria-label={t(ui.allLessons)}>
            <div className="chapters-in">
              {LESSONS.map((l) => (
                <a key={l.id} href={`#/play/${l.id}`} aria-current={sub === l.id ? 'page' : undefined}>
                  <span className="ch-n">{l.n}</span>
                  <span className="ch-t">{t(l.short)}</span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        {page}
      </main>
      <footer className="foot">
        <div className="foot-in">
          <p>
            {t(ui.brand)} · {t(ui.brandSub)} — Xiaotao Feng
          </p>
          <p className="foot-note">{t(ui.footNote)}</p>
          <p>
            <a href="https://infinalab.github.io/">← {t(ui.homepage)}</a>
          </p>
        </div>
      </footer>
    </>
  );
}

export function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}
