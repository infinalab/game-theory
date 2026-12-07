import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';

export const c = {
  scenario: {
    en: 'You and a colleague each decide, separately, whether to move your shared work to a **new system**. It pays off only if both move. Keeping the **old system** is safe whatever the other does.',
    zh: '你和一位同事各自决定，要不要把共同的工作迁到一套**新系统**上。只有两人都迁，新系统才划算；保留**旧系统**则无论对方怎么做都稳妥。',
  },
  other: { en: 'Colleague', zh: '同事' },
  A: { en: 'Adopt', zh: '采用新系统' },
  S: { en: 'Stay', zh: '保留旧系统' },
  chooseTitle: { en: 'Choose, then predict', zh: '先选择，再预测' },
  chooseText: {
    en: 'Two questions: what do you do, and what do you expect your colleague to do? Their choice is already locked in.',
    zh: '两个问题：你怎么做？你觉得同事会怎么做？同事的选择已经锁定。',
  },
  yourChoice: { en: 'Your choice', zh: '你的选择' },
  yourGuess: { en: 'Your prediction of the colleague', zh: '你对同事的预测' },
  reveal: { en: 'Reveal', zh: '揭晓' },
  outcome: { en: 'You get **{a}**, your colleague gets **{b}**.', zh: '你得到 **{a}**，同事得到 **{b}**。' },
  guessRight: { en: 'Your prediction was right.', zh: '你预测对了。' },
  guessWrong: { en: 'Your prediction was wrong.', zh: '你预测错了。' },
  mismatch: {
    en: 'Notice what hurt here: not a conflict of interest — you both prefer (4, 4) — but a wrong guess about the other.',
    zh: '注意这里吃亏的原因：不是利益冲突——你们都更想要 (4, 4)——而是对彼此的判断没对上。',
  },
  howPartner: { en: 'How the colleague decides', zh: '同事是怎么决定的' },
  howPartnerText: {
    en: 'The colleague is a script that adopts with probability 0.6, drawn from a fixed random sequence before you choose. It is not a measurement of how real people behave.',
    zh: '同事是一段脚本：以 0.6 的概率采用新系统，结果在你选择之前由固定随机序列确定。它不是对真实人群行为的测量。',
  },
  beliefTitle: { en: 'How sure do you need to be?', zh: '你需要多大把握？' },
  beliefText: {
    en: 'Let $q$ be **your belief** that your colleague adopts. Adopting is a bet on $q$; staying pays 3 for sure. Drag $q$ and watch the two lines cross.',
    zh: '用 $q$ 表示**你心里认为**同事会采用新系统的概率。采用是对 $q$ 的一次下注；保留则稳拿 3。拖动 $q$，看两条线在哪里交叉。',
  },
  beliefNote: {
    en: '$q$ is a subjective expectation inside the model. It is not a cooperation rate measured from people.',
    zh: '$q$ 是模型里的主观预期，不是从真人身上测到的合作概率。',
  },
  q: { en: 'Your belief q that the colleague adopts', zh: '你认为同事采用新系统的概率 q' },
  eAdopt: { en: 'E[Adopt]', zh: 'E[采用]' },
  eStay: { en: 'E[Stay]', zh: 'E[保留]' },
  xAxis: { en: 'belief q', zh: '预期 q' },
  yAxis: { en: 'expected payoff', zh: '期望收益' },
  threshold: { en: 'indifferent at q = {q}', zh: '在 q = {q} 处无差异' },
  sumAdopt: {
    en: 'At q = {q}, adopting is expected to pay {ea} and staying {es}: **adopting** is your best response. The lines cross at q = {th}.',
    zh: '当 q = {q} 时，采用的期望收益是 {ea}，保留是 {es}：最佳回应是**采用**。两条线在 q = {th} 处相交。',
  },
  sumStay: {
    en: 'At q = {q}, adopting is expected to pay {ea} and staying {es}: **staying** is your best response. The lines cross at q = {th}.',
    zh: '当 q = {q} 时，采用的期望收益是 {ea}，保留是 {es}：最佳回应是**保留**。两条线在 q = {th} 处相交。',
  },
  sumTie: {
    en: 'At q = {q} both actions are expected to pay {ea}: you are exactly indifferent.',
    zh: '当 q = {q} 时，两种行动的期望收益都是 {ea}：你恰好无差异。',
  },
  sumNoCross: {
    en: 'At q = {q}, adopting is expected to pay {ea} and staying {es}. With this payoff the lines never cross inside (0, 1): adopting is at least as good for every belief.',
    zh: '当 q = {q} 时，采用的期望收益是 {ea}，保留是 {es}。在这组收益下，两条线在 (0, 1) 内不相交：无论预期如何，采用都不比保留差。',
  },
  changeTitle: { en: 'Make going first less painful', zh: '让“先迈一步”没那么疼' },
  changeText: {
    en: 'The 0 in the table is what you get if you adopt and your colleague does not. Change it — for example, the new system might still half-work alone — and see how much confidence is needed.',
    zh: '表里的 0，是你采用了而同事没采用时的收益。把它改掉——比如新系统单独用也能发挥一部分作用——看看所需要的把握会怎么变。',
  },
  solo: { en: 'Payoff of adopting alone', zh: '单独采用新系统的收益' },
  shape: {
    coordination: {
      en: 'Still a coordination game: {list} are both equilibria. Adopting is worth it once your belief exceeds **{th}**.',
      zh: '仍然是协调博弈：{list} 都是均衡。只要你的预期超过 **{th}**，采用就值得。',
    },
    degenerate: {
      en: 'Adopting alone now pays exactly as much as staying, so adopting is **weakly dominant**: never worse, sometimes better. The pure equilibria are {list}; this is a boundary case, not the coordination game above.',
      zh: '单独采用的收益现在和保留一样，采用成了**弱占优**：从不更差，有时更好。纯策略均衡为 {list}。这是一个边界情况，不再是上面那种协调博弈。',
    },
    dominant: {
      en: 'Adopting alone now pays more than staying, so adopting is **strictly dominant** and {list} is the only equilibrium. There is nothing left to coordinate: this is no longer a coordination game.',
      zh: '单独采用的收益已经超过保留，采用是**严格占优**，{list} 是唯一的均衡。已经没有什么需要协调的了——这不再是协调博弈。',
    },
  } as Record<string, L>,
  risk: {
    en: '**Risk dominance.** For each equilibrium, multiply the two players’ losses from deviating alone: {pa} at (Adopt, Adopt) and {ps} at (Stay, Stay). The larger product marks the risk-dominant equilibrium — here **{which}**.',
    zh: '**风险占优。**对每个均衡，把两位玩家各自单方面偏离的损失相乘：（采用，采用）处为 {pa}，（保留，保留）处为 {ps}。乘积更大的那个均衡是风险占优的——这里是**{which}**。',
  },
  riskTie: { en: 'neither (the products are equal)', zh: '两者并列（乘积相等）' },
  takeaway: {
    en: 'Sometimes the problem is not wanting the same outcome. It is trusting that the other person will choose it too.',
    zh: '有时难的不是大家想要同一个结果，而是相信对方也会去选它。',
  },
  deeper: [
    {
      en: 'With belief $q$, adopting gives $4q + x(1-q)$ where $x$ is the payoff of adopting alone, and staying gives $3$. You are indifferent at',
      zh: '在预期 $q$ 下，采用的期望收益是 $4q + x(1-q)$（$x$ 为单独采用的收益），保留是 $3$。无差异点为',
    },
    {
      en: 'With $x = 0$ that is $q^* = 0.75$. The game is symmetric, so the same number works for both players: if **each** adopts with probability $0.75$, each is indifferent and willing to mix. That is a third, **mixed-strategy** equilibrium, alongside the two pure ones. In it each player expects exactly $3$.',
      zh: '当 $x = 0$ 时 $q^* = 0.75$。博弈是对称的，同一个数对两人都成立：如果**双方各自**以 $0.75$ 的概率采用，每个人都恰好无差异，也就愿意随机。这是除两个纯策略均衡之外的第三个均衡——**混合策略**均衡，其中每人的期望收益恰为 $3$。',
    },
    {
      en: '(Adopt, Adopt) is **payoff dominant**: both prefer it. Whether it is also **risk dominant** is a separate question about how costly a wrong guess is. In this symmetric game, Adopt is risk dominant exactly when $q^* < 0.5$ — when it is the best response to a colleague who is as likely to do one thing as the other.',
      zh: '（采用，采用）是**收益占优**的：两人都更喜欢它。它是否同时**风险占优**，则是另一个问题——猜错的代价有多大。在这个对称博弈里，采用是风险占优的，当且仅当 $q^* < 0.5$，也就是面对一个“两种选择各半”的同事时，采用仍是最佳回应。',
    },
  ] as L[],
  assumptions: [
    { en: 'One interaction, simultaneous choices, no communication beforehand.', zh: '只互动一次，同时行动，事先不能沟通。' },
    { en: 'Players maximise expected payoff given their belief; the belief itself is not explained by the model.', zh: '玩家在给定预期下最大化期望收益；预期本身从何而来，模型并不解释。' },
    { en: 'The theory says which outcomes are equilibria. It does not say which one will be played.', zh: '理论只说明哪些结果是均衡，不说明实际会出现哪一个。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'Five teams would all be better off using one shared calendar format, and everyone knows it. Months later, each team still uses its own. Which explanation fits the model in this experiment?',
    zh: '五个团队如果统一使用一种日历格式，大家都会更好，而且人人都知道这一点。几个月后，各团队依然各用各的。下面哪种解释符合这个实验里的模型？',
  },
  options: [
    {
      text: { en: 'Keeping the old format must be a dominant strategy for each team.', zh: '对每个团队来说，保留旧格式一定是占优策略。' },
      why: {
        en: 'If it were dominant, a team would keep the old format even when all others switched. Here a team would gladly switch if the others did.',
        zh: '如果是占优策略，那么即使其他团队都换了，它也会保留旧格式。但这里只要别人换，它也乐意换。',
      },
    },
    {
      text: { en: 'Switching alone is costly, so each team waits until it is confident enough that the others will switch. “Nobody switches” is an equilibrium too.', zh: '单独切换代价高，所以每个团队都在等自己足够确信别人也会换。“谁都不换”同样是一个均衡。' },
      correct: true,
      why: {
        en: 'There are two equilibria. The better one needs shared confidence; without it, staying put is each team’s best response to everyone else staying put.',
        zh: '这里有两个均衡。更好的那个需要彼此的信心；没有这份信心时，“大家都不动”时自己也不动，就是每个团队的最佳回应。',
      },
    },
    {
      text: { en: 'Some team must be acting irrationally.', zh: '一定有团队不理性。' },
      why: {
        en: 'No irrationality is needed. Given a belief that others will not switch, not switching is the payoff-maximising choice.',
        zh: '不需要假设谁不理性。如果相信别人不会换，那么自己不换就是收益最大的选择。',
      },
    },
  ],
};
