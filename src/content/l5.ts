import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';
import type { StrategyId } from '@/engine/repeated';

export const c = {
  scenario: {
    en: 'The same two firms from Experiment 1 now face the same choice **again and again**, with the same payoffs each round. A strategy is no longer one action: it is a rule for what to do after every possible history.',
    zh: '实验 1 里的两家公司，现在要**一轮又一轮**地面对同样的选择，每轮收益不变。策略不再是一个行动，而是一条规则：在每一种可能的历史之后该怎么做。',
  },
  stage: { en: 'Each round uses the payoffs of Experiment 1: both cooperate (3, 3); both defect (1, 1); one defects alone (5, 0).', zh: '每轮都沿用实验 1 的收益：都合作 (3, 3)；都不合作 (1, 1)；只有一方不合作 (5, 0)。' },
  pickTitle: { en: 'Pick two rules and let them meet', zh: '选两条规则，让它们相遇' },
  pickText: {
    en: 'Choose a strategy for each firm. The whole match is computed at once from the settings and the seed; the playback only reveals it.',
    zh: '给两家公司各选一个策略。整场对局会根据设置和种子一次算完，播放只是把结果逐轮展示出来。',
  },
  firmA: { en: 'Firm A', zh: '公司 A' },
  firmB: { en: 'Firm B', zh: '公司 B' },
  names: {
    AC: { en: 'Always Cooperate', zh: '永远合作' },
    AD: { en: 'Always Defect', zh: '永远不合作' },
    TFT: { en: 'Tit for Tat', zh: '以牙还牙' },
    GRIM: { en: 'Grim Trigger', zh: '冷酷触发' },
  } as Record<StrategyId, L>,
  rules: {
    AC: { en: 'Cooperates in every round, whatever happened before.', zh: '每一轮都合作，不管之前发生了什么。' },
    AD: { en: 'Defects in every round, whatever happened before.', zh: '每一轮都不合作，不管之前发生了什么。' },
    TFT: { en: 'Cooperates in round 1; afterwards copies the other firm’s previous action.', zh: '第 1 轮合作；之后照搬对方上一轮的行动。' },
    GRIM: { en: 'Cooperates in round 1 and keeps cooperating until the other firm defects once; from then on defects forever.', zh: '第 1 轮合作，并一直合作，直到对方有一次不合作；此后永远不合作。' },
  } as Record<StrategyId, L>,
  rounds: { en: 'Number of rounds', zh: '模拟轮数' },
  noise: { en: 'Chance an action is flipped by mistake', zh: '行动被意外翻转的概率' },
  noiseHint: {
    en: 'An execution error: the firm intends one action and the opposite happens. Both firms observe the action that actually happened, and react to that.',
    zh: '这是执行误差：公司本想采取某个行动，实际发生的却是相反的行动。双方看到的都是实际发生的行动，并据此作出反应。',
  },
  seed: { en: 'Random seed', zh: '随机种子' },
  newSeed: { en: 'New seed', zh: '换一个种子' },
  play: { en: 'Replay from round 1', zh: '从第 1 轮重播' },
  pause: { en: 'Pause', zh: '暂停' },
  resume: { en: 'Resume', zh: '继续' },
  stepBtn: { en: 'Step', zh: '单步' },
  showAll: { en: 'Show the result', zh: '跳到结果' },
  rewind: { en: 'Back to round 0', zh: '回到第 0 轮' },
  shown: { en: 'Showing {k} of {n} rounds', zh: '已显示 {k} / {n} 轮' },
  legend: { en: 'Circle C = cooperate, square D = defect. An orange ring marks an action flipped by error.', zh: '圆形 C＝合作，方形 D＝不合作。橙色外圈表示该行动被误差翻转。' },
  total: { en: '{who} total', zh: '{who}累计' },
  both: { en: 'Rounds with mutual cooperation', zh: '双方都合作的轮数' },
  flips: { en: 'Actions flipped by error', zh: '被误差翻转的行动数' },
  xAxis: { en: 'round', zh: '轮次' },
  yAxis: { en: 'cumulative payoff', zh: '累计收益' },
  summary: {
    en: 'After {k} rounds, {a} has {sa} and {b} has {sb}. Both cooperated in {m} rounds. Actions flipped by error: {f}.',
    zh: '{k} 轮之后，{a}累计 {sa}，{b}累计 {sb}。双方都合作的有 {m} 轮；共有 {f} 次行动被误差翻转。',
  },
  firstFlip: {
    en: 'The first error is in round {r}: {who} intended “{i}”, but “{x}” is what happened. Look at how each rule reacts in the rounds after it.',
    zh: '第一次误差出现在第 {r} 轮：{who}本想“{i}”，实际发生的却是“{x}”。看看两条规则在这之后各自如何反应。',
  },
  cWord: { en: 'cooperate', zh: '合作' },
  dWord: { en: 'defect', zh: '不合作' },
  batchTitle: { en: 'Across many seeds', zh: '换很多个种子看' },
  batch: {
    en: 'Over **{n} runs** with seeds {s0}–{s1} and the same settings: {a} averages **{ma}** (standard deviation {sda}), {b} averages **{mb}** (standard deviation {sdb}). {coop}% of all actions were cooperation.',
    zh: '在相同设置下、种子取 {s0}–{s1} 的 **{n} 次运行**中：{a}平均 **{ma}**（标准差 {sda}），{b}平均 **{mb}**（标准差 {sdb}）。全部行动中有 {coop}% 是合作。',
  },
  batchNote: {
    en: 'These are scores of one pairing under one set of conditions. Change the opponent, the horizon or the error rate and the ranking can change. A table of simulated scores is not a proof that anything is an equilibrium.',
    zh: '这只是某一对策略在某一组条件下的得分。换个对手、轮数或误差率，排名就可能改变。一张模拟得分表，并不能证明任何东西是均衡。',
  },
  takeaway: { en: 'Future consequences can change today’s incentives, but the details of repetition matter.', zh: '未来的后果能改变今天的激励，但“怎么重复”的细节很重要。' },
  deepTitle: { en: 'How patient do the firms need to be?', zh: '双方需要多有耐心？' },
  deeper: [
    {
      en: 'This panel is a **different model** from the simulation above: the game repeats **forever**, there are **no errors**, each firm sees everything, and a payoff one round later is worth a fraction $\\delta$ (the discount factor) of the same payoff today. Let $R = 3$ (both cooperate), $T = 5$ (defecting alone), $P = 1$ (both defect).',
      zh: '这个面板和上面的模拟是**不同的模型**：博弈**无限**重复、**没有误差**、双方能看到一切，并且一轮之后的收益只相当于今天同样收益的 $\\delta$ 倍（贴现因子）。记 $R = 3$（都合作）、$T = 5$（单独不合作）、$P = 1$（都不合作）。',
    },
    {
      en: 'If both play Grim Trigger, cooperating forever is worth $R/(1-\\delta)$. The best deviation grabs $T$ once and then gets $P$ forever. Cooperation is sustained when',
      zh: '如果双方都用冷酷触发，一直合作的价值是 $R/(1-\\delta)$。最有利的偏离是先拿一次 $T$，此后永远只得 $P$。合作能够维持的条件是',
    },
    { en: 'which rearranges to', zh: '整理后得到' },
    {
      en: 'The chart shows both sides multiplied by $(1-\\delta)$, i.e. as an average per round, so the two can be compared on one scale.',
      zh: '图中把两边都乘了 $(1-\\delta)$，也就是换算成“平均每轮”的价值，方便放在同一个尺度上比较。',
    },
  ] as L[],
  delta: { en: 'Discount factor δ', zh: '贴现因子 δ' },
  dCoop: { en: 'keep cooperating', zh: '一直合作' },
  dDev: { en: 'defect once, then be punished', zh: '偏离一次，然后被惩罚' },
  dX: { en: 'discount factor δ', zh: '贴现因子 δ' },
  dY: { en: 'average value per round', zh: '平均每轮价值' },
  dSumYes: {
    en: 'At δ = {d}, cooperating is worth {vc} per round on average and deviating {vd}: cooperation is sustained. The threshold is δ = {th}.',
    zh: '当 δ = {d} 时，一直合作平均每轮值 {vc}，偏离值 {vd}：合作可以维持。门槛是 δ = {th}。',
  },
  dSumNo: {
    en: 'At δ = {d}, cooperating is worth {vc} per round on average and deviating {vd}: the one-time gain outweighs the future loss. The threshold is δ = {th}.',
    zh: '当 δ = {d} 时，一直合作平均每轮值 {vc}，偏离值 {vd}：一次性的好处超过了未来的损失。门槛是 δ = {th}。',
  },
  models: [
    {
      en: '**Known, fixed end.** If everyone knows the game ends after round $n$, nothing follows the last round, so defecting is dominant there; reasoning backward, the same holds in every earlier round. That conclusion needs strong assumptions: rational players, common knowledge of that rationality and of the horizon, and a stage game with a single equilibrium.',
      zh: '**已知的固定期限。**如果人人都知道博弈在第 $n$ 轮结束，最后一轮之后没有未来，那一轮不合作就是占优的；往前倒推，之前每一轮也一样。这个结论依赖很强的假设：玩家理性、理性与期限都是共同知识，并且阶段博弈只有一个均衡。',
    },
    {
      en: '**Random ending.** If after each round the game continues with probability $\\delta$, the mathematics is the same as discounting: there is always a possible future.',
      zh: '**随机结束。**如果每轮之后博弈以概率 $\\delta$ 继续，数学上和贴现是一回事：未来始终有可能存在。',
    },
    {
      en: '**Errors.** The threshold above assumes no mistakes. With execution errors, Grim Trigger punishes forever after one accident, so the simulation above can look very different from this panel. Do not read one through the other.',
      zh: '**误差。**上面的门槛假设没有任何失误。一旦有执行误差，冷酷触发会因为一次意外而永远惩罚，所以上方模拟的表现可能和这个面板大不相同。不要用其中一个去解释另一个。',
    },
  ] as L[],
  assumptions: [
    { en: 'The simulation has a fixed number of rounds and scripted rules; the firms do not optimise or learn.', zh: '模拟的轮数固定，策略是写死的规则；公司并不会优化或学习。' },
    { en: 'Perfect monitoring: each firm observes the action the other actually took, including flipped ones.', zh: '完全监控：每家公司都能看到对方实际采取的行动，包括被翻转的。' },
    { en: 'Errors are independent across firms and rounds, with the same probability.', zh: '误差在公司之间、轮次之间相互独立，概率相同。' },
    { en: 'Within a round both firms act at the same time: each rule reads only earlier rounds.', zh: '同一轮内双方同时行动：每条规则只读取之前各轮的历史。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'Two freelancers pass clients to each other under an unspoken “I help while you help” understanding (Grim Trigger). In the infinitely repeated model, which change makes continued cooperation **easier** to sustain?',
    zh: '两位自由职业者一直互相介绍客户，默契是“你帮我，我就帮你；你一次不帮，就到此为止”（冷酷触发）。在无限重复模型里，下面哪种变化让持续合作**更容易**维持？',
  },
  options: [
    {
      text: { en: 'The one-time gain from taking a client without returning the favour gets larger.', zh: '“只拿客户、不回报”一次能得到的好处变大了。' },
      why: {
        en: 'A larger temptation T raises the threshold (T − R)/(T − P): more patience is needed, not less.',
        zh: '诱惑 T 变大，会抬高门槛 (T − R)/(T − P)：需要的耐心更多，而不是更少。',
      },
    },
    {
      text: { en: 'It becomes more likely that they will keep working in the same city next year.', zh: '两人明年继续在同一个城市工作的可能性变大了。' },
      correct: true,
      why: {
        en: 'A higher chance of future interaction acts like a higher δ: the future loss from being punished weighs more against today’s gain.',
        zh: '未来继续互动的可能性变大，相当于 δ 变大：被惩罚带来的未来损失，相对于今天的好处就更重了。',
      },
    },
    {
      text: { en: 'Both learn the exact date on which one of them will retire.', zh: '双方都得知其中一人确切的退休日期。' },
      why: {
        en: 'A known end removes the future after the last exchange. In the model that undermines cooperation in the last round, and by backward reasoning in earlier ones.',
        zh: '期限一旦已知，最后一次往来之后就没有未来了。在模型里，这会瓦解最后一轮的合作，并通过倒推影响之前各轮。',
      },
    },
  ],
};
