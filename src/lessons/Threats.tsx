import { useMemo, useState } from 'react';
import { num, useT } from '@/app/i18n';
import { qNum } from '@/app/router';
import { c, quiz } from '@/content/l4';
import { lessonById } from '@/content/lessons';
import { pureNash } from '@/engine/matrix';
import { entryNormalForm } from '@/engine/models';
import { entryGame, optimalAt, solve, type TreeNode } from '@/engine/tree';
import { Choices, Note, P, Slider } from '@/ui/basic';
import { Lab, LessonFrame, Step } from '@/ui/Lesson';
import { Matrix } from '@/ui/Matrix';
import { EntryTree } from '@/ui/Tree';
import type { LessonProps } from './types';

type Pair = [number, number];
const OUT: Pair = [0, 5];
const ACC: Pair = [2, 2];
const FIGHT: Pair = [-1, -1];
const pair = (p: number[]) => `(${num(p[0])}, ${num(p[1])})`;

export function Threats({ query }: LessonProps) {
  const t = useT();
  const [entry, setEntry] = useState<'In' | 'Out' | null>(null);
  const [reply, setReply] = useState<'Fight' | 'Accommodate' | null>(null);
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [f, setF] = useState(() => qNum(query, 'fight', -3, 4) ?? -1);

  const name = (k: string) => t(c[k as 'In' | 'Out' | 'Fight' | 'Accommodate']);
  const labels = (fight: Pair, path: string) => ({
    entrant: t(c.entrant),
    incumbent: t(c.incumbent),
    In: t(c.In),
    Out: t(c.Out),
    Fight: t(c.Fight),
    Accommodate: t(c.Accommodate),
    worth: t(c.worth),
    summary: t(c.treeSummary, { o: pair(OUT), f: pair(fight), a: pair(ACC), path }),
  });
  const pathText = (root: TreeNode) => solve(root).map((s) => s.path.map(name).join(' → ')).join(' / ');

  const base = useMemo(() => entryGame(FIGHT, ACC, OUT) as Extract<TreeNode, { kind: 'decision' }>, []);
  const basePath = pathText(base);
  const baseInc = optimalAt(base.actions[1].child);
  const baseBest = baseInc[0] as 'Fight' | 'Accommodate';
  const baseWorse = baseBest === 'Fight' ? 'Accommodate' : 'Fight';
  const incPay = { Fight: FIGHT[1], Accommodate: ACC[1] };

  const fight: Pair = [FIGHT[0], f];
  const cur = useMemo(() => entryGame([FIGHT[0], f], ACC, OUT), [f]);
  const curPath = pathText(cur);
  const nf = entryNormalForm(fight, ACC, OUT);
  const rowNames: [string, string] = [t(c.Out), t(c.In)];
  const colNames: [string, string] = [t(c.Fight), t(c.Accommodate)];
  const ne = pureNash(nf).map(([i, j]) => `(${rowNames[i]}, ${colNames[j]})`).join(' · ');
  const res = Math.abs(f - ACC[1]) < 1e-9 ? c.resTie : f > ACC[1] ? c.resCredibleYes : c.resCredibleNo;

  const stepVars: Record<string, string>[] = [
    {},
    { cmp: `${t(c.Fight)} ${num(FIGHT[1])}, ${t(c.Accommodate)} ${num(ACC[1])}`, best: baseInc.map(name).join(' / ') },
    { value: pair(ACC) },
    { cmp: `${t(c.Out)} ${num(OUT[0])}, ${t(c.In)} ${num(ACC[0])}`, best: optimalAt(base).map(name).join(' / '), path: basePath },
  ];
  const entrantPay = entry === 'Out' ? pair(OUT) : pair(ACC);

  return (
    <LessonFrame
      meta={lessonById('threats')!}
      scenario={c.scenario}
      takeaway={c.takeaway}
      takeawayNote={c.takeawayNote}
      quiz={quiz}
      assumptions={c.assumptions}
      sources={['mitBI', 'mit1412']}
      deeper={
        <>
          <P s={c.deeper[0]} />
          <div style={{ maxWidth: 460 }}>
            <Matrix game={nf} rows={rowNames} cols={colNames} rowName={t(c.normalRows)} colName={t(c.normalCols)} marks={{ rowBR: [0, 1], colBR: [0, 1], nash: true }} compact testId="l4-normal" />
          </div>
          <p className="note" data-testid="l4-normal-text">{t(c.normalNow, { ne, spe: curPath })}</p>
          <P s={c.deeper[1]} />
          <P s={c.deeper[2]} />
        </>
      }
    >
      <Step kind="choose" title={c.chooseTitle} text={<><P s={c.chooseText} /><Note>{t(c.order)}</Note></>}>
        <Lab label={t(c.chooseTitle)}>
          <EntryTree fight={FIGHT} accommodate={ACC} out={OUT} step={0} labels={labels(FIGHT, basePath)} />
          <h4>{t(c.entrantChoice)}</h4>
          <Choices big label={t(c.entrantChoice)} testId="l4-entry" value={entry} onChange={setEntry} options={[{ value: 'Out', label: t(c.Out) }, { value: 'In', label: t(c.In) }]} />
          <div role="status" aria-live="polite">{entry && <div className="result"><P s={c.chose} vars={{ x: name(entry) }} /></div>}</div>
        </Lab>
      </Step>

      <Step kind="reveal" title={c.swapTitle} text={<P s={c.swapText} />}>
        <Lab label={t(c.swapTitle)}>
          <h4>{t(c.incChoice)}</h4>
          <Choices big label={t(c.incChoice)} testId="l4-reply" value={reply} onChange={setReply} options={[{ value: 'Fight', label: t(c.Fight), sub: pair(FIGHT) }, { value: 'Accommodate', label: t(c.Accommodate), sub: pair(ACC) }]} />
          <div role="status" aria-live="polite" data-testid="l4-reply-text">
            {reply && (
              <div className="result">
                <P s={c.incBest} vars={{ best: name(baseBest), worse: name(baseWorse), a: num(incPay[baseBest]), b: num(incPay[baseWorse]), diff: num(incPay[baseBest] - incPay[baseWorse]) }} />
                {entry && <p>{t(c.youAsEntrant, { x: name(entry), pay: entrantPay })}</p>}
              </div>
            )}
          </div>
        </Lab>
      </Step>

      <Step kind="understand" title={c.treeTitle} text={<P s={c.treeText} />}>
        <Lab label={t(c.treeTitle)}>
          <div className="stepper" role="group" aria-label={t(c.treeTitle)}>
            {c.steps.map((label, i) => (
              <button key={i} type="button" aria-pressed={step === i + 1} onClick={() => setStep((step === i + 1 ? i : i + 1) as 0 | 1 | 2 | 3)} data-testid={`l4-step-${i + 1}`}>
                {i + 1}. {t(label)}
              </button>
            ))}
          </div>
          <EntryTree fight={FIGHT} accommodate={ACC} out={OUT} step={step} labels={labels(FIGHT, basePath)} testId="l4-tree" />
          <div className="result" role="status" aria-live="polite" data-testid="l4-step-text">
            <P s={c.stepText[step]} vars={stepVars[step]} />
          </div>
        </Lab>
      </Step>

      <Step kind="change" title={c.changeTitle} text={<P s={c.changeText} />}>
        <Lab label={t(c.changeTitle)}>
          <Slider label={t(c.fightPay)} value={f} min={-3} max={4} step={0.5} onChange={setF} format={(v) => num(v)} testId="l4-fight" />
          <EntryTree fight={fight} accommodate={ACC} out={OUT} step={3} labels={labels(fight, curPath)} testId="l4-tree-change" />
          <div className="result" role="status" aria-live="polite" data-testid="l4-change-text">
            <P s={res} vars={{ f: num(f), path: curPath }} />
          </div>
        </Lab>
      </Step>
    </LessonFrame>
  );
}
