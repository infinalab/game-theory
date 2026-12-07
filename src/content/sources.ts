import type { L } from '@/app/i18n';

export interface Source {
  title: string;
  url: string;
  note: L;
}

export const SOURCES = {
  trust: {
    title: 'Nicky Case — The Evolution of Trust',
    url: 'https://ncase.me/trust/',
    note: { en: 'An interactive essay on repeated dilemmas; an inspiration for learning by playing.', zh: '关于重复困境的互动作品，“在玩中理解”的灵感来源。' },
  },
  cmu: {
    title: 'CMU 15-281 — Game Theory course notes',
    url: 'https://www.cs.cmu.edu/~15281-s25/coursenotes/gametheory/index.html',
    note: { en: 'Normal form, dominance, best responses, pure and mixed Nash equilibria.', zh: '正规式、占优、最佳回应、纯策略与混合策略纳什均衡。' },
  },
  mitBI: {
    title: 'MIT OCW 15.025 — Lecture 7: Backward Induction',
    url: 'https://ocw.mit.edu/courses/15-025-game-theory-for-strategic-advantage-spring-2015/MIT15_025S15_Lec_7.pdf',
    note: { en: 'Sequential games, credible threats, commitment.', zh: '序贯博弈、可信威胁与承诺。' },
  },
  ek9: {
    title: 'Easley & Kleinberg — Networks, Crowds, and Markets, Chapter 9: Auctions',
    url: 'https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch09.pdf',
    note: { en: 'First- and second-price auctions; why truthful bidding is dominant in the second-price auction.', zh: '第一价格与第二价格拍卖；第二价格拍卖中如实报价为何是占优策略。' },
  },
  mit1412: {
    title: 'MIT OCW 14.12 — Economic Applications of Game Theory',
    url: 'https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/',
    note: { en: 'A full course: subgame perfection, repeated games, incomplete information.', zh: '完整课程：子博弈精炼、重复博弈、不完全信息。' },
  },
} satisfies Record<string, Source>;
export type SourceId = keyof typeof SOURCES;
