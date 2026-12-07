// Browser smoke test. Usage: node e2e/smoke.mjs [baseUrl] [chromium|webkit|all]
// The base URL may be a sub-path such as http://localhost:4340/game-theory/ (trailing slash required).
import { chromium, webkit } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:5195/';
const which = process.argv[3] ?? 'chromium';
const engines = which === 'all' ? { chromium, webkit } : { [which]: { chromium, webkit }[which] };
let failed = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) failed++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${cond ? '' : ` ${extra}`}`);
};

for (const [name, engine] of Object.entries(engines)) {
  const browser = await engine.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  // A request cut off because the test navigated away is not a failure of the site.
  page.on('requestfailed', (r) => !/abort|cancel/i.test(r.failure()?.errorText ?? '') && errors.push(`request failed: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  const T = (id) => page.locator(`[data-testid="${id}"]`);
  const go = async (hash) => {
    await page.goto('about:blank');
    await page.goto(base + hash);
    await page.waitForSelector('main');
  };
  const slide = (id, v) => T(id).fill(String(v));
  const txt = async (id) => (await T(id).first().innerText()).replace(/\s+/g, ' ');
  const p = (s) => `${name} ${s}`;

  // Start page: hero, byline, first experiment playable immediately.
  await go('');
  ok(p('start page shows hero, byline and experiment 1'), (await T('hero').count()) === 1 && (await txt('byline')).includes('game theory and its applications to cybersecurity') && (await T('l1-choose-0').count()) === 1);
  await T('l1-choose-1').click();
  ok(p('L1: both choices revealed and one cell lit'), (await page.locator('[data-testid="l1-matrix"] [data-lit="true"]').count()) === 1 && /You get/.test(await txt('l1-result')));
  await T('l1-step-4').first().click();
  const ne = await page.locator('[data-testid="l1-br-matrix"] [data-nash="true"]').evaluateAll((els) => els.map((e) => e.dataset.cell));
  ok(p('L1: unique equilibrium is (Defect, Defect)'), ne.join() === '11', ne.join());
  await slide('l1-subsidy', 3);
  const ne3 = await page.locator('[data-testid="l1-subsidy-matrix"] [data-nash="true"]').evaluateAll((els) => els.map((e) => e.dataset.cell));
  ok(p('L1: subsidy 3 moves the equilibrium to (Cooperate, Cooperate)'), ne3.join() === '00' && /strictly dominant/.test(await txt('l1-subsidy-text')), ne3.join());
  await slide('l1-subsidy', 1.5);
  ok(p('L1: subsidy 1.5 is reported as a different game'), /no longer a prisoner/.test(await txt('l1-subsidy-text')));
  await T('quiz-1').first().click();
  ok(p('L1: quiz feedback and completion'), /Correct/.test(await txt('quiz-feedback')) && /1 of 6/.test(await txt('progress')));

  // Language switch keeps route and state.
  await T('lang-zh').click();
  ok(p('zh: page translated, state kept'), (await txt('l1-subsidy-text')).includes('囚徒困境') && (await page.locator('html').getAttribute('lang')) === 'zh-CN' && (await T('l1-subsidy').inputValue()) === '1.5');
  const latin = await page.evaluate(() => [...document.querySelectorAll('main button, main h1, main h2, main h3, main summary, main label')].map((e) => e.textContent.trim()).filter((s) => s && !/[一-鿿]/.test(s) && /[a-z]{4,}/i.test(s)));
  ok(p('zh: no untranslated headings, buttons or labels on the start page'), latin.length === 0, JSON.stringify(latin.slice(0, 5)));
  await T('lang-en').click();

  // L2
  await go('#/play/coordination');
  await T('l2-choose-0').click();
  await T('l2-guess-0').click();
  await T('l2-reveal').click();
  ok(p('L2: reveal shows the outcome'), /You get/.test(await txt('l2-result')));
  await slide('l2-q', 0.75);
  ok(p('L2: indifferent at q = 0.75'), /indifferent/.test(await T('l2-chart').locator('figcaption').innerText()));
  await slide('l2-q', 0.8);
  ok(p('L2: adopting is the best response above the threshold'), /adopting is your best response/.test(await T('l2-chart').locator('figcaption').innerText()));
  await slide('l2-x', 3.5);
  ok(p('L2: with solo payoff 3.5 it is no longer called a coordination game'), /no longer a coordination game/.test(await txt('l2-x-text')));

  // L3
  await go('#/play/mixing');
  for (let i = 0; i < 6; i++) await T('l3-play-0').click();
  ok(p('L3: always showing Heads is exploited'), Number((await txt('l3-total')).replace('−', '-')) <= -3, await txt('l3-total'));
  await slide('l3-p', 0.5);
  ok(p('L3: p = 0.5 guarantees 0'), (await txt('l3-worst')) === '0' && /indifferent/.test(await txt('l3-brtext')));
  await slide('l3-p', 0.8);
  await T('l3-br').click();
  ok(p('L3: best response to p = 0.8 gives −0.6'), (await txt('l3-u')) === '−0.6', await txt('l3-u'));

  // L4
  await go('#/play/threats');
  await T('l4-entry-Out').click();
  await T('l4-reply-Fight').click();
  ok(p('L4: role swap explains the incumbent’s incentive'), /Accommodate pays the incumbent 2/.test(await txt('l4-reply-text')));
  await T('l4-step-3').click();
  const leaf = await page.locator('[data-testid="l4-tree"] [data-reached="true"]').evaluateAll((els) => els.map((e) => e.dataset.leaf));
  ok(p('L4: backward induction gives In / Accommodate'), leaf.join() === 'Accommodate' && /In → Accommodate/.test(await txt('l4-step-text')), leaf.join());
  await slide('l4-fight', 3);
  const leaf2 = await page.locator('[data-testid="l4-tree-change"] [data-reached="true"]').evaluateAll((els) => els.map((e) => e.dataset.leaf));
  ok(p('L4: a profitable fight keeps the entrant out'), leaf2.join() === 'Out' && /credible/.test(await txt('l4-change-text')), leaf2.join());
  await slide('l4-fight', 2);
  ok(p('L4: a tie is reported as a tie'), /indifferent/.test(await txt('l4-change-text')));

  // L5
  await go('#/play/repetition?a=TFT&b=TFT&n=40&e=0&seed=3');
  ok(p('L5: deep link restores settings; no-noise TFT pair scores 120 each'), (await txt('l5-total-a')) === '120' && (await txt('l5-total-b')) === '120');
  await slide('l5-noise', 0.1);
  const a1 = await txt('l5-total-a');
  await T('l5-newseed').click();
  await T('l5-seed').fill('3');
  ok(p('L5: same seed reproduces the same match'), (await txt('l5-total-a')) === a1, a1);
  await T('l5-rewind').click();
  await T('l5-step').click();
  await T('l5-step').click();
  ok(p('L5: stepping reveals rounds without changing the result'), /2 of 40/.test(await txt('l5-shown')));
  await T('l5-all').click();
  ok(p('L5: skip to result'), /40 of 40/.test(await txt('l5-shown')) && (await txt('l5-total-a')) === a1);
  ok(p('L5: batch reports runs and spread'), /200 runs/.test(await txt('l5-batch')) && /standard deviation/.test(await txt('l5-batch')));

  // L6
  await go('#/play/auctions');
  await slide('l6-bid', 70);
  await T('l6-submit').click();
  const pay2 = Number(await txt('l6-pay'));
  ok(p('L6: second price — truthful bid wins and pays the highest other bid'), pay2 < 70 && Number(await txt('l6-util')) === 70 - pay2, String(pay2));
  await T('l6-rule-first').click();
  await slide('l6-bid', 70);
  await T('l6-submit').click();
  ok(p('L6: first price — truthful bid pays itself, utility 0'), (await txt('l6-pay')) === '70' && (await txt('l6-util')) === '0');
  await T('l6-xrule-second').click();
  await slide('l6-b2', 95);
  ok(p('L6: overbidding in second price changes neither payment nor utility here'), Number(await txt('l6-x-pay')) === pay2);
  ok(p('L6: formulas rendered by KaTeX, no raw LaTeX'), await page.evaluate(() => { const d = document.querySelector('[data-testid="deeper"]'); d.open = true; return d.querySelectorAll('.katex').length > 3 && !/\\tfrac|\$/.test(d.innerText); }));

  // Sandbox
  await go('#/sandbox');
  ok(p('Sandbox: dilemma preset'), /prisoner’s dilemma/.test(await txt('sb-explain')) && /\(Bottom, Right\)/.test(await txt('sb-pure')));
  await T('sb-preset-pCoord').click();
  ok(p('Sandbox: coordination has the mixed equilibrium at 0.75'), /p = 0.75, q = 0.75/.test(await txt('sb-all')));
  await T('sb-preset-pPennies').click();
  ok(p('Sandbox: matching pennies has no pure equilibrium, mixed 0.5'), /None/.test(await txt('sb-pure')) && /p = 0.5, q = 0.5/.test(await txt('sb-all')) && /zero-sum/.test(await txt('sb-analysis')));
  await T('sb-preset-pZero').click();
  ok(p('Sandbox: all zeros — everything is an equilibrium, formula flagged'), /Every combination/.test(await txt('sb-all')) && /denominator is zero/.test(await txt('sb-formula')) && (await page.locator('[data-nash="true"]').count()) === 4);
  await T('sb-0').fill('');
  ok(p('Sandbox: empty cell pauses the analysis with a message'), (await T('sb-error').count()) === 1 && (await T('sb-analysis').count()) === 0);
  await T('sb-0').fill('1e9');
  ok(p('Sandbox: out-of-range input rejected'), (await T('sb-error').count()) === 1);
  await T('sb-0').fill('2');
  ok(p('Sandbox: valid input resumes; URL carries the table'), (await T('sb-analysis').count()) === 1 && /g=2%2C0|g=2,0/.test(page.url()), page.url());
  await go('#/sandbox?g=4,0,3,3,4,3,0,3&p=0.75&q=0.75');
  ok(p('Sandbox: shared link restores table and mix; (0.75, 0.75) is an equilibrium'), /Nash equilibrium/.test(await txt('sb-nash-check')) && (await txt('sb-eu-row')) === '3');
  await go('#/sandbox?g=<script>,1&p=abc');
  ok(p('Sandbox: malformed link falls back to the default'), /prisoner’s dilemma/.test(await txt('sb-explain')));

  // Guide, about, unknown route, deep links
  await go('#/guide');
  ok(p('Guide: ten cards'), (await page.locator('.gcard').count()) === 10);
  await go('#/about');
  ok(p('About: bio and home link'), (await txt('about-bio')).includes('My doctoral research focused on game theory and its applications to cybersecurity') && (await T('home-link').getAttribute('href')) === 'https://infinalab.github.io/');
  await T('reset-progress').click();
  ok(p('About: progress reset'), /0 of 6/.test(await txt('about-count')));
  await go('#/nope');
  ok(p('unknown route shows a not-found page'), (await T('not-found').count()) === 1);
  await go('#/play/threats');
  await page.reload();
  ok(p('lesson deep link survives a reload'), (await T('lesson-threats').count()) === 1);

  // Keyboard: complete experiment 1 without a pointer.
  await go('#/play/dilemma');
  await T('l1-choose-0').focus();
  await page.keyboard.press('Enter');
  ok(p('keyboard: Enter on a choice reveals the result'), /You get/.test(await txt('l1-result')));

  // Layout: no horizontal overflow on any page, both languages, phone to desktop.
  const routes = ['', '#/play', '#/play/dilemma', '#/play/coordination', '#/play/mixing', '#/play/threats', '#/play/repetition', '#/play/auctions', '#/sandbox', '#/guide', '#/about'];
  for (const lang of ['en', 'zh']) {
    const bad = [];
    for (const w of [360, 390, 768, 1280]) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const r of routes) {
        await go(r);
        if (lang === 'zh' && (await T('lang-zh').getAttribute('aria-pressed')) !== 'true') await T('lang-zh').click();
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
        if (r === '#/play/auctions') await T('l6-skip').click();
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (over > 1) bad.push(`${r || '/'}@${w}: +${over}px`);
      }
    }
    ok(p(`${lang}: no horizontal overflow at 360/390/768/1280 on ${routes.length} pages`), bad.length === 0, bad.join(', '));
  }
  await T('lang-en').click();
  ok(p('no console errors, failed requests or 4xx responses'), errors.length === 0, errors.slice(0, 3).join(' | '));
  await browser.close();
}
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
