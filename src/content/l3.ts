import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';

export const c = {
  scenario: {
    en: 'Two players each show a coin: **Heads** or **Tails**. If the coins **match**, you win 1 and the other loses 1. If they differ, the other wins 1 and you lose 1. Whatever one gains, the other loses.',
    zh: '两人各亮出一枚硬币：**正面**或**反面**。如果**相同**，你赢 1、对方输 1；如果不同，对方赢 1、你输 1。一方赢多少，另一方就输多少。',
  },
  other: { en: 'Opponent', zh: '对手' },
  H: { en: 'Heads', zh: '正面' },
  T: { en: 'Tails', zh: '反面' },
  playTitle: { en: 'Play a few rounds', zh: '先玩几轮' },
  playText: {
    en: 'You win when the coins match. Play at least six rounds, and try favouring one side to see what the opponent does with that.',
    zh: '硬币相同你就赢。至少玩六轮，并试着偏向某一面，看对手会怎么利用。',
  },
  yourCoin: { en: 'Your coin this round', zh: '你这一轮亮出' },
  round: { en: 'Round {n}', zh: '第 {n} 轮' },
  score: { en: 'Your total', zh: '你的累计得分' },
  wins: { en: 'Rounds won', zh: '赢的轮数' },
  headsShare: { en: 'Your share of Heads', zh: '你出正面的比例' },
  last: { en: 'Round {n}: you showed **{a}**, the opponent showed **{b}** — you {res}.', zh: '第 {n} 轮：你亮出**{a}**，对手亮出**{b}**——你{res}。' },
  win: { en: 'win 1', zh: '赢 1' },
  lose: { en: 'lose 1', zh: '输 1' },
  start: { en: 'Pick a side to start.', zh: '选一面开始。' },
  historyYou: { en: 'You', zh: '你' },
  howOpp: { en: 'How the opponent decides', zh: '对手是怎么决定的' },
  howOppText: {
    en: 'The opponent is a simple script, not a person. Before each round it counts your **earlier** moves, predicts the side you have shown more often, and shows the opposite. With no history or a tie it flips a seeded coin. It cannot see the move you are making now.',
    zh: '对手是一段很简单的脚本，不是真人。每轮开始前，它统计你**之前**的出招，预测你出得更多的那一面，然后亮出相反的一面；没有历史或两面次数相同时，它用固定种子抛一次硬币。它看不到你当前这一轮的出招。',
  },
  exploited: {
    en: 'A script this simple punishes any lean — and can itself be beaten by a player who anticipates it. Predictable patterns are what get exploited.',
    zh: '这么简单的脚本就足以惩罚任何偏好——而它自己也会被预判到它的玩家打败。能被利用的，正是可预测的规律。',
  },
  mixTitle: { en: 'Commit to a probability instead', zh: '改成事先定一个概率' },
  mixText: {
    en: 'A **mixed strategy** is a plan to randomise: you show Heads with probability $p$. Set $p$, and let the opponent reply as well as possible. Then find the $p$ that leaves them nothing to exploit.',
    zh: '**混合策略**是一个随机化的计划：你以概率 $p$ 亮出正面。设定 $p$，让对手做出对它最有利的回应，再找出让对手无机可乘的那个 $p$。',
  },
  p: { en: 'p — your probability of Heads', zh: 'p——你出正面的概率' },
  q: { en: 'q — the opponent’s probability of Heads', zh: 'q——对手出正面的概率' },
  setBR: { en: 'Set q to the opponent’s best response', zh: '把 q 设为对手的最佳回应' },
  xAxis: { en: 'your probability of Heads, p', zh: '你出正面的概率 p' },
  yAxis: { en: 'your expected payoff', zh: '你的期望收益' },
  ifH: { en: 'if the opponent always shows Heads', zh: '对手总出正面时' },
  ifT: { en: 'if the opponent always shows Tails', zh: '对手总出反面时' },
  ifQ: { en: 'against the current q = {q}', zh: '面对当前 q = {q} 时' },
  yours: { en: 'Your expected payoff', zh: '你的期望收益' },
  theirs: { en: 'Opponent’s expected payoff', zh: '对手的期望收益' },
  worst: { en: 'Your payoff if they reply best', zh: '对手最优回应时你的收益' },
  theirBR: { en: 'Opponent’s best response', zh: '对手的最佳回应' },
  brH: { en: 'always Heads (q = 1)', zh: '总出正面（q = 1）' },
  brT: { en: 'always Tails (q = 0)', zh: '总出反面（q = 0）' },
  brAny: { en: 'anything — they are indifferent', zh: '任意——它无差异' },
  sumLean: {
    en: 'With p = {p} you lean towards {side}. The opponent’s best response is to show {opp} every time, which holds you to {worst} per round on average. Against the current q = {q} you expect {u}.',
    zh: '当 p = {p} 时，你偏向{side}。对手的最佳回应是每次都出{opp}，这会把你的平均每轮收益压到 {worst}。面对当前的 q = {q}，你的期望收益是 {u}。',
  },
  sumEven: {
    en: 'With p = 0.5 the two lines meet at 0: whatever the opponent does, you expect 0 per round. There is no pattern left to exploit.',
    zh: '当 p = 0.5 时，两条线在 0 处相交：无论对手怎么做，你每轮的期望收益都是 0，没有任何规律可供利用。',
  },
  sampleTitle: { en: 'Expectation is not the same as one short run', zh: '期望值不等于一小段运气' },
  sampleText: {
    en: '20 simulated rounds at the current p and q: you won {w} of 20, an average of **{m}** per round. The expected value is **{e}**.',
    zh: '按当前 p、q 模拟 20 轮：你赢了 {w} 轮，平均每轮 **{m}**；理论期望是 **{e}**。',
  },
  sampleNote: {
    en: 'Short samples wander around the expectation. Winning a handful of rounds does not show that a strategy is better.',
    zh: '短样本会围绕期望值波动。赢了几轮，并不能说明某个策略更好。',
  },
  resample: { en: 'Draw another 20 rounds', zh: '再模拟 20 轮' },
  takeaway: { en: 'A mixed strategy can prevent an opponent from exploiting a predictable pattern.', zh: '混合策略能让对手无法利用你可预测的规律。' },
  takeawayNote: {
    en: 'This is a result about this kind of game. It is not advice to randomise in every situation: in Experiments 1 and 2 the equilibria you found were pure.',
    zh: '这是针对这一类博弈的结论，并不是说任何情境都该随机化：实验 1 和实验 2 里你找到的均衡都是纯策略。',
  },
  deeper: [
    {
      en: 'There is **no pure-strategy equilibrium**: in every cell one player would rather switch (the matcher wants to match, the other wants to differ), so best responses chase each other in a cycle.',
      zh: '这里**没有纯策略均衡**：在每一格里总有一方想换（你想相同，对手想不同），最佳回应会一圈一圈地互相追逐。',
    },
    { en: 'If you show Heads with probability $p$ and the opponent with probability $q$, your expected payoff is', zh: '如果你以概率 $p$、对手以概率 $q$ 出正面，你的期望收益是' },
    {
      en: 'and the opponent’s is the negative of it. If $p > 0.5$ the opponent does best with $q = 0$; if $p < 0.5$, with $q = 1$. Only at $p = 0.5$ are they indifferent — and by the same argument you are indifferent only at $q = 0.5$. So $p = q = 0.5$ is the unique Nash equilibrium, with expected payoff $0$ for both.',
      zh: '对手的期望收益是它的相反数。若 $p > 0.5$，对手取 $q = 0$ 最好；若 $p < 0.5$，取 $q = 1$ 最好。只有在 $p = 0.5$ 时对手才无差异——同理，你只有在 $q = 0.5$ 时才无差异。所以 $p = q = 0.5$ 是唯一的纳什均衡，双方期望收益均为 $0$。',
    },
    {
      en: 'Note what determines your mix: it is chosen to make the **opponent** indifferent, not yourself. And the game is **zero-sum** (payoffs add to zero in every cell), a special case of **constant-sum** games; most games in this guide are neither.',
      zh: '注意是什么决定了你的概率：它的取值要让**对手**无差异，而不是让你自己无差异。另外，这是一个**零和**博弈（每格收益之和为零），是**常和**博弈的特例；本指南里的大多数博弈两者都不是。',
    },
  ] as L[],
  assumptions: [
    { en: 'Both players choose at the same time and care only about expected payoff.', zh: '双方同时出招，并且只关心期望收益。' },
    { en: 'A player can really randomise, and the other cannot observe the random draw in advance.', zh: '玩家确实能够随机化，且对方无法提前看到随机结果。' },
    { en: 'The scripted opponent in the first panel is a demonstration of exploitation, not an equilibrium player.', zh: '第一个面板里的脚本对手只是用来演示“利用规律”，它并不是在按均衡出招。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'A goalkeeper wants to dive to the same side as the kick; the kicker wants the opposite. Suppose the kicker is known to shoot left 70% of the time. In this simple model, what is the goalkeeper’s best response?',
    zh: '守门员想扑向球射去的那一侧，射手则相反。假设已知射手有 70% 的时候射向左侧。在这个简单模型里，守门员的最佳回应是什么？',
  },
  options: [
    {
      text: { en: 'Dive left 70% of the time, to mirror the kicker.', zh: '70% 的时候扑左边，照着射手的比例来。' },
      why: {
        en: 'Mirroring matches with probability 0.7·0.7 + 0.3·0.3 = 0.58. Always diving left matches with probability 0.7.',
        zh: '照着比例来，扑对的概率是 0.7×0.7 + 0.3×0.3 = 0.58；而总是扑左边，扑对的概率是 0.7。',
      },
    },
    {
      text: { en: 'Always dive left.', zh: '每次都扑左边。' },
      correct: true,
      why: {
        en: 'Against a fixed, lopsided mix the best response is pure. Mixing 50/50 is the equilibrium strategy because it cannot be exploited — it is not the best reply to an opponent who is already off balance.',
        zh: '面对一个固定且有偏的概率，最佳回应是纯策略。50/50 之所以是均衡策略，是因为它无法被利用——但它并不是对一个已经有偏的对手的最佳回应。',
      },
    },
    {
      text: { en: 'Keep diving left and right half the time each.', zh: '继续左右各扑一半。' },
      why: {
        en: 'That is safe — it matches half the time whatever the kicker does — but it gives up the advantage the kicker’s lean offers.',
        zh: '这样很稳妥——无论射手怎么射都能扑对一半——但白白放弃了射手的偏好带来的优势。',
      },
    },
  ],
};
