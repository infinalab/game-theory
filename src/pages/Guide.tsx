import { useLang, useT } from '@/app/i18n';
import { ui } from '@/content/common';
import { guide } from '@/content/pages';

export function Guide() {
  const t = useT();
  const { lang } = useLang();
  return (
    <div className="page" data-testid="guide">
      <h1>{t(guide.title)}</h1>
      <p className="lede">{t(guide.intro)}</p>
      <button type="button" className="btn ghost no-print" onClick={() => window.print()} data-testid="print">
        {t(ui.print)}
      </button>
      <div className="guide-grid">
        {guide.cards.map((card, i) => (
          <section className="gcard" key={i} id={`card-${i + 1}`}>
            <h3>
              {t(card.term)}
              {/* The first mention pairs both languages; everything else follows the current one. */}
              <span className="alt" lang={lang === 'en' ? 'zh-CN' : 'en'}>{lang === 'en' ? card.term.zh : card.term.en}</span>
            </h3>
            <p>{t(card.def)}</p>
            <p className="ex"><strong>{t(guide.exLabel)}:</strong> {t(card.ex)}</p>
            <p className="trap"><strong>{t(guide.trapLabel)}:</strong> {t(card.trap)}</p>
            <a className="go" href={card.link[0]}>{t(card.link[1])} →</a>
          </section>
        ))}
      </div>
      <h2>{t(guide.frameworkTitle)}</h2>
      <ol className="framework">
        {guide.framework.map(([qn, hint], i) => (
          <li key={i}>
            <div>
              <strong>{t(qn)}</strong>
              <small>{t(hint)}</small>
            </div>
          </li>
        ))}
      </ol>
      <h2 style={{ marginTop: 36 }}>{t(guide.mythsTitle)}</h2>
      <ul className="myths">
        {guide.myths.map(([myth, fix], i) => (
          <li key={i}>
            <s>{t(myth)}</s>
            {t(fix)}
          </li>
        ))}
      </ul>
    </div>
  );
}
