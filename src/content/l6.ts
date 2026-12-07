import type { L } from '@/app/i18n';
import type { QuizData } from '@/ui/basic';

export const c = {
  scenario: {
    en: 'One item is sold by **sealed bid**: four bidders each write down a number without seeing the others. The item is worth **{v}** to you — your **private value**, known only to you. What should you write?',
    zh: '一件物品以**密封报价**的方式出售：四位竞拍者各自写下一个数字，互相看不到。这件物品对你值 **{v}**——这是你的**私人估值**，只有你自己知道。你该写多少？',
  },
  rulesTitle: { en: 'Two rules, one difference', zh: '两种规则，只差一处' },
  rulesText: {
    en: 'Under both rules the highest bid wins. **First price**: the winner pays their own bid. **Second price**: the winner pays the highest bid among the others. Your utility is your value minus what you pay if you win, and 0 if you lose.',
    zh: '两种规则下都是出价最高者获胜。**第一价格**：赢家支付自己的报价。**第二价格**：赢家支付其他人当中的最高报价。赢了，你的效用＝估值−支付；输了，效用为 0。',
  },
  tie: { en: 'Ties: the other bidders were registered before you, so an equal bid from one of them beats yours. This is announced in advance.', zh: '并列规则：其他竞拍者登记在你之前，所以与他们报价相同时由他们胜出。这条规则事先公布。' },
  first: { en: 'First price', zh: '第一价格' },
  second: { en: 'Second price', zh: '第二价格' },
  ruleLabel: { en: 'Auction rule', zh: '拍卖规则' },
  yourBid: { en: 'Your sealed bid', zh: '你的密封报价' },
  submit: { en: 'Submit the bid', zh: '提交报价' },
  sealedNote: { en: 'The three other bids are already written down and will not change.', zh: '另外三份报价已经写好，不会再变。' },
  again: { en: 'Bid again under this rule', zh: '在此规则下重新报价' },
  tryOther: { en: 'Now try the other rule with the same competitors.', zh: '换另一种规则试试，对手报价不变。' },
  bidder: { en: 'Bidder {n}', zh: '竞拍者 {n}' },
  you: { en: 'You', zh: '你' },
  colBid: { en: 'Bid', zh: '报价' },
  colPay: { en: 'Pays', zh: '支付' },
  kBid: { en: 'Your bid', zh: '你的报价' },
  kPay: { en: 'Your payment', zh: '你的支付' },
  kVal: { en: 'Your value', zh: '你的估值' },
  kUtil: { en: 'Your utility', zh: '你的效用' },
  kWin: { en: 'Result', zh: '结果' },
  won: { en: 'You win', zh: '你赢了' },
  lost: { en: 'You lose', zh: '你没赢' },
  resWin: { en: 'You win and pay **{pay}**. Utility = {v} − {pay} = **{u}**.', zh: '你赢了，支付 **{pay}**。效用 = {v} − {pay} = **{u}**。' },
  resLose: { en: 'Bidder {w} wins with {wb}. You pay nothing; utility **0**.', zh: '竞拍者 {w} 以 {wb} 获胜。你不用支付，效用为 **0**。' },
  resNeg: { en: 'You paid more than the item is worth to you.', zh: '你付的钱超过了这件物品对你的价值。' },
  exploreTitle: { en: 'Keep their bids fixed, move yours', zh: '对手报价不动，只挪你的报价' },
  exploreText: {
    en: 'The highest competing bid stays where it is. Drag your own bid and watch three separate things: whether you win, what you pay, and your utility.',
    zh: '对手中的最高报价保持不变。拖动你自己的报价，分别留意三件事：是否获胜、支付多少、效用多少。',
  },
  gate: { en: 'This view shows the other bids. Submit a bid first, or skip ahead.', zh: '这个视图会显示其他人的报价。先提交一次报价，或者直接跳过。' },
  skip: { en: 'Show the other bids', zh: '直接显示其他报价' },
  explore: { en: 'Your bid', zh: '你的报价' },
  xBid: { en: 'your bid', zh: '你的报价' },
  yUtil: { en: 'your utility', zh: '你的效用' },
  mLine: { en: 'highest other bid {m}', zh: '对手最高报价 {m}' },
  vLine: { en: 'your value {v}', zh: '你的估值 {v}' },
  sumExplore2: {
    en: 'Second price, bid {b}: {res}. Every bid above {m} wins and pays the same {m}, so utility is flat at {top}; your own bid decides whether you win, not what you pay.',
    zh: '第二价格，报价 {b}：{res}。只要报价高于 {m} 就能赢，支付的都是 {m}，效用恒为 {top}；你的报价只决定输赢，不决定支付。',
  },
  sumExplore1: {
    en: 'First price, bid {b}: {res}. Every bid above {m} wins but pays itself, so utility falls one-for-one as the bid rises and turns negative above your value {v}.',
    zh: '第一价格，报价 {b}：{res}。只要报价高于 {m} 就能赢，但支付的是自己的报价，所以报价每高 1，效用就少 1，超过估值 {v} 后变为负数。',
  },
  resShortWin: { en: 'you win, pay {pay}, utility {u}', zh: '你获胜，支付 {pay}，效用 {u}' },
  resShortLose: { en: 'you lose, utility 0', zh: '你没赢，效用 0' },
  cfTitle: { en: 'Before you know their bids', zh: '在不知道对手报价的时候' },
  cfText: {
    en: 'You never see the other bids in advance. So compare three plans — bid your value, bid 20 below it, bid 20 above it — against **every** possible highest competing bid.',
    zh: '你事先看不到其他人的报价。所以把三种做法——如实报价、低报 20、高报 20——放到**每一种**可能的对手最高报价下去比较。',
  },
  cfX: { en: 'highest competing bid', zh: '对手最高报价' },
  truthful: { en: 'bid your value ({b})', zh: '如实报价（{b}）' },
  under: { en: 'bid low ({b})', zh: '低报（{b}）' },
  over: { en: 'bid high ({b})', zh: '高报（{b}）' },
  cfSum2: {
    en: 'Second price: the truthful line is never below the other two. Bidding low gives up wins worth having when the competing bid is between {lo} and {v}; bidding high wins at a loss when it is between {v} and {hi}. Elsewhere all three coincide.',
    zh: '第二价格：如实报价的线从不低于另外两条。当对手最高报价在 {lo} 与 {v} 之间时，低报会错过本该赢下的机会；在 {v} 与 {hi} 之间时，高报会赢了却亏本。其他区间三条线重合。',
  },
  cfSum1: {
    en: 'First price: bidding your value earns exactly 0 whenever you win, bidding high loses money whenever you win, and bidding low earns {gain} when it wins but wins less often. No single line is on top everywhere — the best bid depends on what you expect the others to bid.',
    zh: '第一价格：如实报价即使赢了效用也恰好是 0；高报只要赢就亏；低报赢的时候能赚 {gain}，但赢的机会更少。没有哪条线处处最高——最佳报价取决于你对其他人报价的预期。',
  },
  takeaway: {
    en: 'Game theory can help us choose within rules—and design rules that change the incentives.',
    zh: '博弈论既能帮我们在规则之内做选择，也能帮我们设计出改变激励的规则。',
  },
  takeawayNote: {
    en: 'The second-price rule does not force anyone to be honest. It removes the reason to be anything else, under the assumptions listed below.',
    zh: '第二价格规则并没有强迫任何人诚实，它只是在下面列出的假设之下，让“不诚实”失去了理由。',
  },
  deeper: [
    {
      en: 'Let $v$ be your value, $b$ your bid and $m$ the highest competing bid. In the **second-price** auction your utility is $v - m$ if you win and $0$ otherwise; your bid affects only *whether* you win.',
      zh: '记 $v$ 为你的估值，$b$ 为你的报价，$m$ 为对手的最高报价。在**第二价格**拍卖中，赢了效用是 $v - m$，否则为 $0$；你的报价只影响*是否*获胜。',
    },
    {
      en: 'Compare any bid $b$ with bidding $v$. If $m$ is below both, you win either way and pay $m$. If $m$ is above both, you lose either way. They differ only when $m$ lies between them: with $b < m < v$ the low bid forgoes a gain of $v - m > 0$; with $v < m < b$ the high bid wins and loses $m - v > 0$. So bidding $v$ is never worse and sometimes strictly better: a **weakly dominant** strategy. It is not *strictly* better every time — often the outcome is identical.',
      zh: '把任意报价 $b$ 与报价 $v$ 相比。若 $m$ 低于两者，两种做法都赢且都付 $m$；若 $m$ 高于两者，两种做法都输。只有 $m$ 落在两者之间时才有差别：$b < m < v$ 时，低报放弃了 $v - m > 0$ 的收益；$v < m < b$ 时，高报赢了却亏掉 $m - v > 0$。所以报价 $v$ 从不更差、有时严格更好：这是**弱占优**策略。它并非每次都*严格*更好——很多时候结果完全一样。',
    },
    {
      en: 'A rule under which reporting your true value is a best strategy is called **incentive compatible**. Choosing rules to get such properties is the subject of **mechanism design**.',
      zh: '如果在某种规则下，如实报告自己的估值就是最优策略，这种规则称为**激励相容**。为了得到这类性质而去选择规则，就是**机制设计**研究的内容。',
    },
    {
      en: 'In the **first-price** auction you pay your own bid, so bidding $v$ guarantees zero utility and you want to bid lower — but how much lower depends on your beliefs. In one textbook model (independent values drawn uniformly, $n$ risk-neutral bidders) the symmetric equilibrium bid is $\\tfrac{n-1}{n}v$: half your value with two bidders, nine-tenths with ten. There is no universal discount.',
      zh: '在**第一价格**拍卖中你支付自己的报价，所以报 $v$ 注定效用为零，你会想报低一些——但低多少，取决于你的预期。在一个教科书模型里（估值独立、均匀分布，$n$ 位风险中性的竞拍者），对称均衡报价是 $\\tfrac{n-1}{n}v$：两个人时是估值的一半，十个人时是九成。并不存在放之四海而皆准的“打几折”。',
    },
  ] as L[],
  assumptions: [
    { en: 'Private values: what the item is worth to you does not depend on what others know or bid.', zh: '私人价值：物品对你的价值，不取决于别人知道什么或报多少。' },
    { en: 'Quasi-linear utility: value minus payment, with no budget limit and no attitude to risk beyond that.', zh: '准线性效用：估值减去支付；没有预算限制，也不额外考虑风险态度。' },
    { en: 'No collusion among bidders, and the seller follows the announced rule.', zh: '竞拍者之间没有串谋，卖方按公布的规则执行。' },
    { en: 'One item, one round. Real auctions often violate one or more of these, and the result need not carry over.', zh: '一件物品、一轮报价。现实中的拍卖常常不满足其中一条或几条，结论未必适用。' },
  ] as L[],
};

export const quiz: QuizData = {
  question: {
    en: 'A team gives away one conference ticket by second-price sealed bid in “points”. The ticket is worth 40 points to you. A colleague says: “Bid 55 to be sure you win — you only pay the second-highest bid anyway.” What is the flaw?',
    zh: '团队用“积分”做第二价格密封报价，来分配一张会议门票。这张票对你值 40 分。同事说：“报 55 吧，保证能赢——反正你只付第二高的报价。”这个建议的问题在哪？',
  },
  options: [
    {
      text: { en: 'There is no flaw: a higher bid is always at least as good under a second-price rule.', zh: '没有问题：在第二价格规则下，报得越高总是不会更差。' },
      why: {
        en: 'It can be worse. If the highest other bid is, say, 50, you win and pay 50 for something worth 40 to you.',
        zh: '可能更差。比如其他人的最高报价是 50，你会赢，并为一件只值 40 的东西付出 50。',
      },
    },
    {
      text: { en: 'If you win you will have to pay 55.', zh: '如果赢了，你得付 55。' },
      why: { en: 'Under the second-price rule the winner pays the highest competing bid, not their own.', zh: '在第二价格规则下，赢家支付的是对手中的最高报价，不是自己的报价。' },
    },
    {
      text: { en: 'It only changes the outcome when the highest other bid is between 40 and 55 — and then you win at a loss.', zh: '它只在其他人的最高报价介于 40 和 55 之间时才改变结果——而那时你是赢了却亏了。' },
      correct: true,
      why: {
        en: 'Against any other competing bid, 55 and 40 give the same result. The extra wins that 55 buys are exactly the ones you do not want.',
        zh: '面对其他任何对手报价，报 55 和报 40 的结果完全一样。报 55 多赢下来的，恰恰是你不想赢的那些情况。',
      },
    },
  ],
};
