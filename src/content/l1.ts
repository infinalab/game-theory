import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';

export const c = {
  scenario: {
    en: 'Two companies rely on the same open tool. Each decides, at the same time and without talking, whether to **cooperate** (pay its share of maintaining it) or **defect** (keep the budget and hope the other pays).',
    zh: '两家公司都依赖同一个开源工具。双方同时、且无法商量地决定：**合作**（出自己那份维护费），还是**不合作**（留下预算，指望对方出钱）。',
  },
  other: { en: 'Other firm', zh: '另一家公司' },
  C: { en: 'Cooperate', zh: '合作' },
  D: { en: 'Defect', zh: '不合作' },
  Csub: { en: 'pay your share', zh: '出自己那份' },
  Dsub: { en: 'keep the budget', zh: '留下预算' },
  chooseTitle: { en: 'Your move', zh: '轮到你了' },
  chooseText: {
    en: 'The table shows what each of you gets in every case. The other firm’s choice is already locked in and cannot react to yours.',
    zh: '表里是每种情况下双方各自得到的收益。对方的选择已经锁定，不会根据你的选择再改。',
  },
  choiceLabel: { en: 'Your choice', zh: '你的选择' },
  howPartner: { en: 'How the other firm decides', zh: '对方是怎么决定的' },
  howPartnerText: {
    en: 'There is no person on the other side. The other firm is a script that cooperates with probability 0.5, drawn from a fixed random sequence before you choose. It never sees your current choice.',
    zh: '对面不是真人。另一家公司是一段脚本：以 0.5 的概率合作，结果在你选择之前就由固定的随机序列确定，它看不到你这一轮的选择。',
  },
  revealTitle: { en: 'Both choices, turned over together', zh: '两张牌同时翻开' },
  revealWait: { en: 'Choose above to turn both cards over.', zh: '先在上面做出选择，两张牌会同时翻开。' },
  outcome: { en: 'You get **{a}**, the other firm gets **{b}**.', zh: '你得到 **{a}**，对方得到 **{b}**。' },
  counter: {
    en: 'Hold their choice fixed at **{their}**. Had you chosen **{alt}** instead, you would have got **{z}** rather than {a}.',
    zh: '把对方的选择固定为**{their}**。如果你改选**{alt}**，你会得到 **{z}**，而不是 {a}。',
  },
  counterBetter: { en: 'Switching would have paid more — and that is true whatever they chose.', zh: '换一下反而更多——而且不管对方选什么都是如此。' },
  counterWorse: { en: 'You already picked the better reply to what they did.', zh: '针对对方的做法，你已经选了更好的那个回应。' },
  understandTitle: { en: 'Find the best responses, one case at a time', zh: '一格一格找出最佳回应' },
  understandText: {
    en: 'A **best response** is the action that pays you most, given what the other player does. Step through the four cases.',
    zh: '**最佳回应**，就是在对方行动给定时让你收益最高的那个行动。按顺序看这四步。',
  },
  steps: [
    { en: 'If they cooperate', zh: '如果对方合作' },
    { en: 'If they defect', zh: '如果对方不合作' },
    { en: 'Their side', zh: '换到对方视角' },
    { en: 'Equilibrium', zh: '均衡' },
  ] as L[],
  stepText: [
    { en: 'Pick a step to mark the table.', zh: '点选步骤，在表上逐步标记。' },
    { en: 'They cooperate: you compare 3 (cooperate) with 5 (defect). Defect is your best response.', zh: '对方合作：你比较 3（合作）和 5（不合作），最佳回应是不合作。' },
    {
      en: 'They defect: you compare 0 with 1. Defect again. An action that is better **whatever the other does** is a **strictly dominant strategy**.',
      zh: '对方不合作：你比较 0 和 1，还是不合作。**无论对方怎么做**都更好的行动，叫**严格占优策略**。',
    },
    { en: 'The table is symmetric, so the other firm reasons the same way: defect is strictly dominant for them too.', zh: '收益表是对称的，对方的推理完全一样：不合作对他们也是严格占优。' },
    {
      en: 'A **Nash equilibrium** is a cell where each action is a best response to the other. Only (Defect, Defect) has both numbers underlined. Yet (3, 3) is better for both than (1, 1).',
      zh: '**纳什均衡**是双方的行动互为最佳回应的那一格。只有（不合作，不合作）两个数字都带下划线。但 (3, 3) 对双方都比 (1, 1) 好。',
    },
  ] as L[],
  changeTitle: { en: 'Add a public subsidy for cooperating', zh: '给合作行动加一份公开补贴' },
  changeText: {
    en: 'Suppose a foundation announces: every firm that cooperates receives a subsidy. Both firms know the rule. Drag it and watch the best responses move.',
    zh: '假设一家基金会宣布：凡是合作的公司都能拿到一笔补贴，双方都知道这条规则。拖动补贴，看最佳回应怎么变。',
  },
  subsidy: { en: 'Subsidy per cooperating firm', zh: '每家合作公司的补贴' },
  shape: {
    dilemma: {
      en: 'Defect is still strictly dominant for both, so the only equilibrium is {list} — and it is still worse for both than mutual cooperation.',
      zh: '不合作对双方仍是严格占优，唯一的均衡还是 {list}，而且它对双方仍然不如共同合作。',
    },
    'anti-coordination': {
      en: 'Nobody has a dominant action any more. Each firm wants to cooperate only if the other does not, so there are two pure equilibria, {list}, plus one in mixed strategies. This is no longer a prisoner’s dilemma.',
      zh: '现在谁都没有占优行动了。每家公司只在对方不合作时才愿意合作，于是出现两个纯策略均衡 {list}，外加一个混合策略均衡。这已经不是囚徒困境。',
    },
    dominant: {
      en: 'Cooperate is now strictly dominant for both: the only equilibrium is {list}. The rule changed the incentives; nobody became kinder.',
      zh: '合作现在对双方都是严格占优，唯一的均衡是 {list}。变的是激励规则，不是谁突然更善良了。',
    },
    degenerate: {
      en: 'At exactly this subsidy a firm is indifferent in one case, so best responses tie. The pure equilibria are {list}. Move the slider slightly to break the tie.',
      zh: '补贴恰好取这个值时，有一种情况下公司选哪个都一样，最佳回应出现并列。纯策略均衡为 {list}。把滑块稍微挪一点就能打破并列。',
    },
  } as Record<string, L>,
  cost: {
    en: 'The subsidy is not free. At {cell} the foundation pays **{paid}** in total. The firms’ payoffs add up to {sum}; subtract the subsidy and {net} remains. Higher scores for the players are not, by themselves, evidence that society is better off.',
    zh: '补贴不是凭空来的。在 {cell}，基金会一共要付 **{paid}**。两家公司的收益合计 {sum}，扣掉补贴后是 {net}。玩家的分数变高，并不能单独说明社会整体变得更好。',
  },
  takeaway: {
    en: 'An equilibrium can be stable against unilateral changes and still leave both players worse off than another outcome.',
    zh: '一个均衡可以让任何人都不想单方面改变，却仍然让双方都不如另一个结果。',
  },
  takeawayNote: {
    en: '“Stable” here means only that no one gains by changing their own action alone. It does not say that people will always end up there.',
    zh: '这里的“稳定”只表示：没有人能靠单方面改变自己的行动得到更多。它并不保证现实中大家一定会走到这个结果。',
  },
  deeper: [
    {
      en: 'Write $u_i(a_i, a_{-i})$ for player $i$’s payoff when $i$ plays $a_i$ and the other plays $a_{-i}$. Action $a_i^*$ is a **best response** to $a_{-i}$ when',
      zh: '记 $u_i(a_i, a_{-i})$ 为玩家 $i$ 选 $a_i$、对方选 $a_{-i}$ 时 $i$ 的收益。当下式成立时，$a_i^*$ 是对 $a_{-i}$ 的**最佳回应**：',
    },
    {
      en: 'Action $a_i$ **strictly dominates** $a_i^\\prime$ when it is strictly better against every action of the other player. With weak inequalities and at least one strict, the dominance is only **weak** — a different and weaker statement.',
      zh: '如果 $a_i$ 对抗对方的每一个行动都严格更好，就说 $a_i$ **严格占优于** $a_i^\\prime$。若只是“不更差、且至少一处严格更好”，那是**弱占优**，是另一个更弱的结论。',
    },
    {
      en: 'A profile $(a_1^*, a_2^*)$ is a **Nash equilibrium** when each action is a best response to the other. Here $5 > 3$ and $1 > 0$, so Defect strictly dominates, and (Defect, Defect) is the unique equilibrium.',
      zh: '如果双方的行动互为最佳回应，行动组合 $(a_1^*, a_2^*)$ 就是**纳什均衡**。这里 $5 > 3$ 且 $1 > 0$，不合作严格占优，所以（不合作，不合作）是唯一的均衡。',
    },
    {
      en: 'Outcome $(3,3)$ **Pareto-dominates** $(1,1)$: both players are better off. That comparison needs no adding-up of payoffs across people. Saying that $3+3$ is “more total welfare” than $5+0$ would be a further assumption about comparing one player’s units with the other’s.',
      zh: '结果 $(3,3)$ **帕累托优于** $(1,1)$：两个人都更好。这个比较不需要把不同人的收益相加。如果要说 $3+3$ 比 $5+0$ “总福利更高”，那是额外假设了两个人的收益单位可以相互比较。',
    },
  ] as L[],
  assumptions: [
    { en: 'One interaction only, with no future consequences (Experiment 5 changes this).', zh: '只互动一次，没有后续影响（实验 5 会改变这一点）。' },
    { en: 'Simultaneous choices: neither firm observes the other before acting.', zh: '同时行动：行动之前谁也看不到对方的选择。' },
    { en: 'Both know the full payoff table, and each cares only about its own number.', zh: '双方都知道完整的收益表，并且只关心自己的那个数字。' },
    { en: 'The numbers are illustrative utilities, not money or survey data.', zh: '数字是示例性的效用分数，不是金额，也不是调查数据。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'Two cafés on one street each choose whether to run a discount. If neither does, each earns 6. If both do, each earns 4. If only one does, it earns 9 and the other earns 2. What does the model predict as the equilibrium?',
    zh: '同一条街上的两家咖啡店各自决定是否打折。都不打折，各赚 6；都打折，各赚 4；只有一家打折，它赚 9，另一家赚 2。这个模型里的均衡是什么？',
  },
  options: [
    {
      text: { en: 'Neither discounts, because both earn more that way than when both discount.', zh: '都不打折，因为这样双方都比都打折赚得多。' },
      why: {
        en: 'That outcome is better for both, but it is not an equilibrium: with the rival not discounting, a café gains by discounting (9 > 6).',
        zh: '这个结果确实对双方都更好，但它不是均衡：对方不打折时，自己打折能赚更多（9 > 6）。',
      },
    },
    {
      text: { en: 'Both discount: discounting is the better reply whatever the rival does.', zh: '都打折：不管对方怎么做，打折都是更好的回应。' },
      correct: true,
      why: {
        en: '9 > 6 and 4 > 2, so discounting is strictly dominant for each café. Both discounting is the unique Nash equilibrium, even though (6, 6) would be better for both.',
        zh: '9 > 6 且 4 > 2，打折对每家店都是严格占优。双方都打折是唯一的纳什均衡，尽管 (6, 6) 对两家都更好。',
      },
    },
    {
      text: { en: 'There is no equilibrium, because both cafés end up regretting the result.', zh: '没有均衡，因为两家店最后都会后悔。' },
      why: {
        en: 'Wishing the outcome were different is not the test. The test is whether one café can gain by changing its own action alone — and at (discount, discount) neither can.',
        zh: '“希望结果不一样”并不是判断标准。标准是：有没有哪一方能靠单独改变自己的行动获益——在（打折，打折）处，谁也不能。',
      },
    },
  ],
};
