import { useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qOneOf } from '@/app/router';
import { c, quiz } from '@/content/l6';
import { lessonById } from '@/content/lessons';
import { auction, utilityAgainst, type Rule } from '@/engine/auction';
import { competingBids } from '@/engine/opponents';
import { Note, P, Slider } from '@/ui/basic';
import { INK, LineChart, OCHRE, TEAL } from '@/ui/Chart';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import type { LessonProps } from './types';

const V = 70;
const SEED = 11;
const SHADE = 20;
const RULES: readonly Rule[] = ['second', 'first'];
const grid = Array.from({ length: 101 }, (_, i) => i);

function RuleTabs({ value, onChange, id }: { value: Rule; onChange: (r: Rule) => void; id: string }) {
  const t = useT();
  return (
    <div className="tabs" role="group" aria-label={t(c.ruleLabel)}>
      {RULES.map((r) => (
        <button key={r} type="button" aria-pressed={value === r} onClick={() => onChange(r)} data-testid={`${id}-${r}`}>
          {t(c[r])}
        </button>
      ))}
    </div>
  );
}

export function Auctions({ query }: LessonProps) {
  const t = useT();
  // Written down before the player bids; identical under both rules.
  const others = useMemo(() => competingBids(SEED), []);
  const m = Math.max(...others);
  const [rule, setRule] = useState<Rule>(() => qOneOf(query, 'rule', RULES) ?? 'second');
  const [bid, setBid] = useState(50);
  const [sent, setSent] = useState<Partial<Record<Rule, number>>>({});
  const [skipped, setSkipped] = useState(false);
  const [b2, setB2] = useState(V);
  const [cf, setCf] = useState<Rule>('second');

  const mine = sent[rule];
  const res = mine === undefined ? null : auction(rule, [...others, mine], others.length, V);
  const open = skipped || Object.keys(sent).length > 0;
  const ex = auction(rule, [...others, b2], others.length, V);
  const short = ex.iWin ? t(c.resShortWin, { pay: num(ex.payment), u: num(ex.utility) }) : t(c.resShortLose);
  const curve = (r: Rule): [number, number][] => grid.map((b) => [b, utilityAgainst(r, V, b, m)]);
  const cfLine = (b: number): [number, number][] => grid.map((x) => [x, utilityAgainst(cf, V, b, x)]);

  return (
    <LessonFrame
      meta={lessonById('auctions')!}
      scenario={{ en: c.scenario.en.replace('{v}', String(V)), zh: c.scenario.zh.replace('{v}', String(V)) }}
      takeaway={c.takeaway}
      takeawayNote={c.takeawayNote}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['ek9', 'mit1412']}
      deeper={<>{c.deeper.map((d, i) => <P key={i} s={d} />)}</>}
    >
      <Step kind="choose" title={c.rulesTitle} text={<><P s={c.rulesText} /><Note>{t(c.tie)}</Note></>}>
        <Lab label={t(c.rulesTitle)}>
          <RuleTabs value={rule} onChange={setRule} id="l6-rule" />
          <div className="kv" style={{ marginTop: 0 }}>
            <div><div className="k">{t(c.kVal)}</div><div className="v">{V}</div></div>
            <div><div className="k">{t(c.kBid)}</div><div className="v">{mine ?? bid}</div></div>
          </div>
          {mine === undefined ? (
            <>
              <Slider label={t(c.yourBid)} value={bid} min={0} max={100} step={1} onChange={setBid} testId="l6-bid" />
              <p className="note">{t(c.sealedNote)}</p>
              <div className="btn-row">
                <button type="button" className="btn primary" onClick={() => setSent({ ...sent, [rule]: bid })} data-testid="l6-submit">{t(c.submit)}</button>
              </div>
            </>
          ) : null}
          <div role="status" aria-live="polite" data-testid="l6-result">
            {res && mine !== undefined && (
              <>
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead><tr><th scope="col" /><th scope="col">{t(c.colBid)}</th><th scope="col">{t(c.colPay)}</th></tr></thead>
                    <tbody>
                      {[...others, mine].map((x, i) => (
                        <tr key={i} className={`${i === others.length ? 'me' : ''}${i === res.winner ? ' win' : ''}`}>
                          <td>{i === others.length ? t(c.you) : t(c.bidder, { n: i + 1 })}</td>
                          <td>{x}</td>
                          <td>{i === res.winner ? num(res.payment) : '–'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="kv">
                  <div><div className="k">{t(c.kWin)}</div><div className="v" style={{ fontSize: '1.05rem' }}>{t(res.iWin ? c.won : c.lost)}</div></div>
                  <div><div className="k">{t(c.kPay)}</div><div className="v" data-testid="l6-pay">{res.iWin ? num(res.payment) : '0'}</div></div>
                  <div><div className="k">{t(c.kVal)}</div><div className="v">{V}</div></div>
                  <div><div className="k">{t(c.kUtil)}</div><div className="v" data-testid="l6-util">{num(res.utility)}</div></div>
                </div>
                <div className="result">
                  {res.iWin ? <P s={c.resWin} vars={{ pay: num(res.payment), v: V, u: num(res.utility) }} /> : <P s={c.resLose} vars={{ w: res.winner + 1, wb: others[res.winner] }} />}
                  {res.utility < 0 && <p>{t(c.resNeg)}</p>}
                  {Object.keys(sent).length === 1 && <p>{t(c.tryOther)}</p>}
                </div>
                <div className="btn-row">
                  <button type="button" className="btn ghost" onClick={() => { const n = { ...sent }; delete n[rule]; setSent(n); }} data-testid="l6-again">{t(c.again)}</button>
                </div>
              </>
            )}
          </div>
        </Lab>
      </Step>

      <Step kind="change" title={c.exploreTitle} text={<P s={c.exploreText} />}>
        <Lab label={t(c.exploreTitle)}>
          {!open ? (
            <>
              <p>{t(c.gate)}</p>
              <button type="button" className="btn ghost" onClick={() => setSkipped(true)} data-testid="l6-skip">{t(c.skip)}</button>
            </>
          ) : (
            <>
              <RuleTabs value={rule} onChange={setRule} id="l6-xrule" />
              <Slider label={t(c.explore)} value={b2} min={0} max={100} step={1} onChange={setB2} testId="l6-b2" />
              <LineChart
                testId="l6-chart"
                x={[0, 100]}
                y={[-30, 30]}
                yTicks={[-30, -20, -10, 0, 10, 20, 30]}
                xLabel={t(c.xBid)}
                yLabel={t(c.yUtil)}
                series={[
                  { label: t(c.second), color: OCHRE, dash: true, pts: curve('second'), strong: rule === 'second' },
                  { label: t(c.first), color: TEAL, pts: curve('first'), strong: rule === 'first' },
                ]}
                markerX={b2}
                vlines={[{ x: m, label: t(c.mLine, { m }) }, { x: V, label: t(c.vLine, { v: V }) }]}
                dots={[{ x: b2, y: ex.utility, color: INK }]}
                summary={t(rule === 'second' ? c.sumExplore2 : c.sumExplore1, { b: b2, res: short, m, top: num(V - m), v: V })}
              />
              <div className="kv">
                <div><div className="k">{t(c.kWin)}</div><div className="v" style={{ fontSize: '1.05rem' }} data-testid="l6-x-win">{t(ex.iWin ? c.won : c.lost)}</div></div>
                <div><div className="k">{t(c.kPay)}</div><div className="v" data-testid="l6-x-pay">{ex.iWin ? num(ex.payment) : '0'}</div></div>
                <div><div className="k">{t(c.kUtil)}</div><div className="v" data-testid="l6-x-util">{num(ex.utility)}</div></div>
              </div>
            </>
          )}
        </Lab>
      </Step>

      <Step kind="understand" title={c.cfTitle} text={<P s={c.cfText} />}>
        <Lab label={t(c.cfTitle)}>
          <RuleTabs value={cf} onChange={setCf} id="l6-cf" />
          <LineChart
            testId="l6-cf-chart"
            x={[0, 100]}
            y={[-30, 70]}
            yTicks={[-20, 0, 20, 40, 60]}
            xLabel={t(c.cfX)}
            yLabel={t(c.yUtil)}
            series={[
              { label: t(c.truthful, { b: V }), color: INK, pts: cfLine(V), strong: true },
              { label: t(c.under, { b: V - SHADE }), color: TEAL, dash: true, pts: cfLine(V - SHADE) },
              { label: t(c.over, { b: V + SHADE }), color: OCHRE, dash: true, pts: cfLine(V + SHADE) },
            ]}
            vlines={[{ x: V, label: t(c.vLine, { v: V }) }]}
            summary={t(cf === 'second' ? c.cfSum2 : c.cfSum1, { lo: V - SHADE, v: V, hi: V + SHADE, gain: SHADE })}
          />
        </Lab>
      </Step>
    </LessonFrame>
  );
}
