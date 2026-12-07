import type { L } from '@/app/i18n';

export interface LessonMeta {
  id: string;
  n: number;
  minutes: number;
  question: L;
  /** One-line name used in navigation. */
  short: L;
  concepts: L;
}

/** The order here is the order of the course. Adding a lesson = one entry here, one copy file, one component. */
export const LESSONS: LessonMeta[] = [
  {
    id: 'dilemma',
    n: 1,
    minutes: 3,
    short: { en: 'The dilemma', zh: '困境' },
    question: { en: 'Why can reasonable choices lead to a worse outcome?', zh: '为什么各自理性，结果却可能更差？' },
    concepts: { en: 'Payoff matrix · best response · strict dominance · Nash equilibrium', zh: '收益矩阵 · 最佳回应 · 严格占优 · 纳什均衡' },
  },
  {
    id: 'coordination',
    n: 2,
    minutes: 4,
    short: { en: 'Coordination', zh: '协调' },
    question: { en: 'Why is coordination hard when everyone can benefit?', zh: '明明合作更好，为什么还是协调不起来？' },
    concepts: { en: 'Coordination games · multiple equilibria · beliefs · risk', zh: '协调博弈 · 多重均衡 · 预期 · 风险' },
  },
  {
    id: 'mixing',
    n: 3,
    minutes: 4,
    short: { en: 'Unpredictability', zh: '随机出招' },
    question: { en: 'When is being unpredictable the best strategy?', zh: '什么时候，“随机出招”反而更理性？' },
    concepts: { en: 'Zero-sum games · mixed strategies · exploitation · expected payoff', zh: '零和博弈 · 混合策略 · 被利用的规律 · 期望收益' },
  },
  {
    id: 'threats',
    n: 4,
    minutes: 4,
    short: { en: 'Credible threats', zh: '可信威胁' },
    question: { en: 'Can a threat be credible?', zh: '一句狠话，什么时候才算可信？' },
    concepts: { en: 'Sequential moves · game trees · backward induction · subgame perfection', zh: '先后行动 · 博弈树 · 逆向归纳 · 子博弈精炼' },
  },
  {
    id: 'repetition',
    n: 5,
    minutes: 5,
    short: { en: 'Meeting again', zh: '再次相遇' },
    question: { en: 'What changes when we might meet again?', zh: '“以后还会见面”，为什么会改变今天的选择？' },
    concepts: { en: 'Repeated games · future incentives · reciprocity · errors', zh: '重复博弈 · 未来激励 · 互惠 · 误差' },
  },
  {
    id: 'auctions',
    n: 6,
    minutes: 4,
    short: { en: 'Better rules', zh: '更好的规则' },
    question: { en: 'Can better rules make honesty a good strategy?', zh: '换一种规则，诚实会不会变成好策略？' },
    concepts: { en: 'Private information · auctions · incentive compatibility · mechanism design', zh: '私人信息 · 拍卖 · 激励相容 · 机制设计' },
  },
];
export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
