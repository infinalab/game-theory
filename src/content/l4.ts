import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';

export const c = {
  scenario: {
    en: 'A newcomer (the **entrant**) considers entering a market served by an established firm (the **incumbent**). The entrant moves first: stay **Out** or come **In**. Only then does the incumbent choose to **Fight** a price war or **Accommodate**.',
    zh: '一家新公司（**进入者**）在考虑要不要进入一个已有老牌企业（**在位者**）的市场。进入者先行动：**不进入**或**进入**。之后在位者才选择打价格战（**反击**）还是**容纳**。',
  },
  entrant: { en: 'Entrant', zh: '进入者' },
  incumbent: { en: 'Incumbent', zh: '在位者' },
  In: { en: 'In', zh: '进入' },
  Out: { en: 'Out', zh: '不进入' },
  Fight: { en: 'Fight', zh: '反击' },
  Accommodate: { en: 'Accommodate', zh: '容纳' },
  order: { en: 'Payoffs are written (entrant, incumbent).', zh: '收益顺序为（进入者，在位者）。' },
  chooseTitle: { en: '“If you enter, I will fight.”', zh: '“你敢进来，我就反击。”' },
  chooseText: {
    en: 'That is the incumbent’s announcement. You are the entrant, and you know every payoff: staying out gives (0, 5); entering gives (−1, −1) if they fight and (2, 2) if they accommodate.',
    zh: '这是在位者放出的话。你是进入者，并且清楚所有收益：不进入是 (0, 5)；进入后，对方反击是 (−1, −1)，对方容纳是 (2, 2)。',
  },
  entrantChoice: { en: 'Your decision as the entrant', zh: '作为进入者，你的决定' },
  chose: { en: 'You chose **{x}**. Before the result, change seats.', zh: '你选了**{x}**。先别急着看结果，换个位置坐坐。' },
  swapTitle: { en: 'Now you are the incumbent', zh: '现在你是在位者' },
  swapText: {
    en: 'The entrant has come in. The announcement is in the past; only the payoffs ahead of you matter now. Fight gives you −1. Accommodate gives you 2.',
    zh: '进入者已经进来了。之前放的话已经过去，现在只看摆在你面前的收益：反击，你得 −1；容纳，你得 2。',
  },
  incChoice: { en: 'Your decision as the incumbent', zh: '作为在位者，你的决定' },
  incBest: {
    en: 'At this point {best} pays the incumbent **{a}** and {worse} pays **{b}**. Carrying out the threat would cost {diff}. An entrant who sees this expects {best} — so the threat should not keep them out.',
    zh: '到了这一步，{best}让在位者得到 **{a}**，{worse}只有 **{b}**。兑现威胁要付出 {diff} 的代价。看清这一点的进入者会预期对方{best}——所以这句狠话不该把他们挡在外面。',
  },
  youAsEntrant: { en: 'As the entrant you chose {x}; that path ends at {pay}.', zh: '你作为进入者选的是{x}，这条路的结局是 {pay}。' },
  treeTitle: { en: 'Solve it from the end', zh: '从最后一步往回解' },
  treeText: {
    en: '**Backward induction**: decide the last move first, then carry its result back to the move before.',
    zh: '**逆向归纳**：先确定最后一步怎么走，再把结果带回上一步。',
  },
  steps: [
    { en: 'Last move', zh: '最后一步' },
    { en: 'Carry it back', zh: '把结果带回去' },
    { en: 'First move', zh: '第一步' },
  ] as L[],
  stepText: [
    { en: 'Pick a step to light up the tree.', zh: '点选步骤，逐步点亮博弈树。' },
    { en: 'At the incumbent’s node, compare its own payoffs only: {cmp}. The best action is **{best}**.', zh: '在在位者的节点上，只比较它自己的收益：{cmp}。最优行动是**{best}**。' },
    { en: 'So the entrant can treat “In” as leading to {value}. The whole lower branch collapses to that one result.', zh: '于是进入者可以把“进入”直接看成通向 {value}。下面整个分支就收拢成这一个结果。' },
    { en: 'The entrant compares {cmp}. The best first move is **{best}**, and the predicted path is **{path}**.', zh: '进入者比较 {cmp}。最优的第一步是**{best}**，预测的路径是**{path}**。' },
  ] as L[],
  worth: { en: 'worth', zh: '相当于' },
  treeSummary: { en: 'Game tree. Out ends at {o}. In leads to the incumbent: Fight ends at {f}, Accommodate at {a}. Backward induction gives {path}.', zh: '博弈树。不进入的结局是 {o}。进入后由在位者决定：反击的结局是 {f}，容纳是 {a}。逆向归纳的结果是 {path}。' },
  changeTitle: { en: 'Change what fighting is worth', zh: '改变“反击”值多少' },
  changeText: {
    en: 'Suppose business conditions were different — say the incumbent has already built spare capacity, so a price war costs it little. That changes its payoff from fighting. Being more determined does not; determination is not a payoff.',
    zh: '假设商业条件不一样了——比如在位者早已建好富余产能，打价格战的成本很低。这会改变它反击时的收益。而“更有决心”不会：决心本身并不是收益。',
  },
  fightPay: { en: 'Incumbent’s payoff from fighting', zh: '在位者反击时的收益' },
  resCredibleNo: {
    en: 'Fighting pays the incumbent {f}, less than the 2 from accommodating. The threat is **not credible**, so the entrant comes in: **{path}**.',
    zh: '反击只给在位者带来 {f}，低于容纳的 2。威胁**不可信**，进入者会进来：**{path}**。',
  },
  resCredibleYes: {
    en: 'Fighting now pays the incumbent {f}, more than the 2 from accommodating. The threat is **credible**: it would be carried out. The entrant, expecting −1, stays out: **{path}**.',
    zh: '反击现在给在位者带来 {f}，高于容纳的 2。威胁**可信**：真到那一步它会兑现。进入者预期会得到 −1，于是选择不进入：**{path}**。',
  },
  resTie: {
    en: 'Fighting and accommodating both pay the incumbent {f}: it is indifferent, and both actions are optimal. Backward induction then allows two outcomes, **{path}**, depending on which the incumbent picks. The model does not choose between them.',
    zh: '反击和容纳都给在位者带来 {f}：它无差异，两个行动都是最优。逆向归纳因此允许两种结果，**{path}**，取决于在位者选哪个。模型本身不在两者之间做选择。',
  },
  takeaway: { en: 'A threat matters when carrying it out would still make sense after the other player acts.', zh: '只有在对方行动之后，兑现它仍然划算，一句威胁才有分量。' },
  takeawayNote: {
    en: 'Moving first is not automatically an advantage or a disadvantage; it depends on the payoffs. Here the incumbent would like to move first — by committing — but cannot do so with words alone.',
    zh: '先动并不天然占优，也不天然吃亏，要看收益结构。这里在位者其实很想“先动”——也就是提前承诺——但光靠嘴上说做不到。',
  },
  deeper: [
    {
      en: 'In a sequential game a **strategy** is a complete plan: it says what a player would do at every point where they might have to act, including points that are never reached. The incumbent’s strategies are the plans “Fight if entered” and “Accommodate if entered”. Written as a table of plans, the game looks like this:',
      zh: '在序贯博弈中，**策略**是一份完整的行动计划：它规定玩家在每一个可能轮到自己的节点上会怎么做，包括实际没有走到的节点。在位者的策略就是“若对方进入则反击”和“若对方进入则容纳”这两份计划。把计划写成表格，博弈是这样的：',
    },
    {
      en: 'With the original payoffs this table has **two** Nash equilibria: (In, Accommodate) and (Out, Fight). In the second, the plan to fight is never tested, so it costs the incumbent nothing — but if the entrant did come in, fighting would not be a best response. A **subgame-perfect equilibrium** requires the plan to be optimal in every subgame, reached or not. Only (In, Accommodate) passes.',
      zh: '按原始收益，这张表有**两个**纳什均衡：（进入，容纳）和（不进入，反击）。在后一个里，“反击”的计划从未被检验，所以对在位者毫无成本——可一旦进入者真的进来，反击就不是最佳回应了。**子博弈精炼均衡**要求计划在每一个子博弈中都最优，无论是否走到。只有（进入，容纳）满足。',
    },
    {
      en: '**Commitment.** To make the threat credible the incumbent must change the game before the entrant moves: remove the option to accommodate, or change its own future payoffs (for example, capacity already paid for, or a contract that penalises backing down). That move is itself a choice with a cost, and belongs in the tree. A commitment that costs more than the market is worth is not worth making.',
      zh: '**承诺。**要让威胁可信，在位者必须在进入者行动之前改变博弈本身：要么去掉“容纳”这个选项，要么改变自己未来的收益（例如已经付过钱的产能，或一份让退让受罚的合同）。这一步本身也是一个有成本的选择，应该画进博弈树。如果承诺的成本比市场还值钱，那就不值得承诺。',
    },
  ] as L[],
  normalRows: { en: 'Entrant', zh: '进入者' },
  normalCols: { en: 'Incumbent’s plan', zh: '在位者的计划' },
  normalNow: { en: 'With the payoffs currently set above: Nash equilibria of the table — {ne}. Backward induction — {spe}.', zh: '按上面当前设定的收益：表中的纳什均衡为 {ne}；逆向归纳的结果为 {spe}。' },
  assumptions: [
    { en: 'Perfect information: the incumbent sees the entrant’s move, and both know all payoffs.', zh: '完美信息：在位者能看到进入者的行动，双方都清楚所有收益。' },
    { en: 'Each player maximises its own payoff and expects the other to do the same.', zh: '每个玩家都最大化自己的收益，并预期对方也这样做。' },
    { en: 'The game is played once. A reputation for fighting, built over many markets, would be a different model.', zh: '博弈只进行一次。在许多市场上逐步建立“会反击”的声誉，是另一个模型。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'A supplier tells a large retailer: “Stock our rival’s products and we will stop selling to you.” The retailer accounts for 40% of the supplier’s sales. What would make this threat credible in the sense used here?',
    zh: '一家供应商对某大型零售商说：“你要是上架我们对手的产品，我们就停止向你供货。”这家零售商占供应商销售额的 40%。按这里的含义，什么会让这句威胁变得可信？',
  },
  options: [
    {
      text: { en: 'Repeating it more forcefully in every meeting.', zh: '在每次会议上更强硬地重复一遍。' },
      why: {
        en: 'Words alone leave the payoffs after the retailer acts unchanged: cutting off 40% of sales would still hurt the supplier more than continuing.',
        zh: '光靠说话，并不会改变零售商行动之后的收益：砍掉 40% 的销售额，对供应商的伤害仍然大于继续供货。',
      },
    },
    {
      text: { en: 'A signed exclusivity deal with other retailers that makes continuing to supply this one more costly than stopping.', zh: '已与其他零售商签下排他协议，使得继续向这家供货的代价高于停止供货。' },
      correct: true,
      why: {
        en: 'This changes the supplier’s own payoffs at the moment the threat would be carried out. Stopping becomes the best response, so the retailer should expect it.',
        zh: '这改变了供应商在“需要兑现威胁那一刻”自己的收益。停止供货成为最佳回应，零售商也就应该预期它会发生。',
      },
    },
    {
      text: { en: 'The retailer feeling nervous about the threat.', zh: '零售商对这句威胁感到紧张。' },
      why: {
        en: 'Credibility is about the threatener’s incentives after the fact, not about the listener’s mood.',
        zh: '可信与否，看的是威胁方事后的激励，而不是听的人的情绪。',
      },
    },
  ],
};
