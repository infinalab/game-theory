# Your Move — Game Theory, Played

轮到你了｜玩懂博弈论

Six short interactive experiments in game theory, a 2×2 payoff sandbox, a printable field guide and an
about page. English by default, complete Simplified Chinese on a switch. Static site, no server, no accounts.

Planned address: https://infinalab.github.io/game-theory/

## Run

Node 22 or newer (`.nvmrc` pins 24 for CI).

```bash
npm install
npm run dev        # http://localhost:5195
npm test           # engine unit tests
npm run build      # type-check, then build to dist/
npm run preview
```

Browser smoke test (needs `npx playwright install chromium webkit` once):

```bash
npm run dev                                   # in another terminal
node e2e/smoke.mjs http://localhost:5195/ all # base URL (trailing slash), then chromium | webkit | all
```

## Deploy

The build uses a relative base (`base: './'`) and hash routes (`#/play/threats`), so `dist/` works under any
sub-path and deep links survive a refresh without server rewrites.

`.github/workflows/pages.yml` tests, builds and publishes `dist/` on every push to `main`:

1. Create the repository `game-theory` under the account that serves `infinalab.github.io` and push this folder to `main`.
2. Repository **Settings → Pages → Source: GitHub Actions**.
3. The site appears at `https://infinalab.github.io/game-theory/`. Nothing in the other sites is touched.

`index.html` contains absolute `og:url` / `og:image` addresses for that location; change them if the address changes.

## Course structure

| # | Route | Question | Model |
| - | ----- | -------- | ----- |
| 1 | `#/play/dilemma` | Why can reasonable choices lead to a worse outcome? | One-shot prisoner’s dilemma; optional public subsidy for cooperating |
| 2 | `#/play/coordination` | Why is coordination hard when everyone can benefit? | Stag hunt; belief `q`; adjustable payoff of adopting alone |
| 3 | `#/play/mixing` | When is being unpredictable the best strategy? | Matching pennies; mixed strategies `p`, `q` |
| 4 | `#/play/threats` | Can a threat be credible? | Entry game; backward induction; adjustable payoff from fighting |
| 5 | `#/play/repetition` | What changes when we might meet again? | Finite repeated dilemma with execution errors; separate infinite-horizon Grim Trigger panel |
| 6 | `#/play/auctions` | Can better rules make honesty a good strategy? | Sealed-bid first- and second-price auction, private value |

Other routes: `#/play`, `#/sandbox`, `#/guide`, `#/about`.

Shareable state: `#/sandbox?g=a,b,c,d,e,f,g,h&p=&q=` (row player’s four payoffs row by row, then the column
player’s), `#/play/repetition?a=TFT&b=GRIM&n=30&e=0.03&seed=61`, `#/play/coordination?q=&x=`,
`#/play/mixing?p=&q=`, `#/play/threats?fight=`, `#/play/auctions?rule=first`, and `?s=understand` (or
`choose`, `change`, …) to open a lesson at a step. Query values are range-checked; anything invalid falls back to the default.

## Layout

```
src/engine/     pure functions, no React: matrix.ts (2×2 analysis), tree.ts (backward induction),
                repeated.ts, auction.ts, opponents.ts (scripted opponents), models.ts, rng.ts
src/content/    all copy as { en, zh } pairs: common.ts, lessons.ts (course order), l1–l6.ts, pages.ts, sources.ts
src/lessons/    one component per experiment; index.ts maps lesson id → component
src/ui/         shared pieces: Lesson frame and steps, Matrix, Chart, Tree, sliders, quiz
src/pages/      Home, PlayIndex, Sandbox, Guide, About
src/app/        App shell, hash router, i18n, progress store
tests/          engine tests (Vitest)
e2e/smoke.mjs   browser checks (Playwright)
```

### Adding a lesson

1. Add an entry to `LESSONS` in `src/content/lessons.ts` (id, number, minutes, question, concepts).
2. Add `src/content/l7.ts` with the copy and a `quiz`.
3. Put any new model logic in `src/engine/` as pure functions, with tests.
4. Write `src/lessons/Name.tsx` using `LessonFrame`, `Step`, `Lab` and the shared UI, and register it in `src/lessons/index.ts`.

Navigation, the lesson list, progress and previous/next links follow from step 1.

## Model assumptions

- All payoffs are illustrative utilities chosen for teaching. Nothing is survey or market data.
- Players in the models maximise their own (expected) payoff and know the payoffs; each lesson lists its further assumptions on the page.
- There is no networked opponent. Scripted opponents (`src/engine/opponents.ts`) fix their move from a seed and from completed rounds only; they never receive the player’s current choice.
- Sandbox: `equilibria()` enumerates supports and returns the complete equilibrium set of a 2×2 game — isolated points, segments of equilibria, or the whole square. A zero denominator in the indifference formulas is reported as “formula does not apply”, never as “no equilibrium”. Inputs are limited to numbers between −99 and 99 with at most two decimals; comparisons use a tolerance of 1e-9.
- Lesson 5: the simulation is a finite, fixed-length match with independent execution errors and perfect monitoring of executed actions. The Grim Trigger threshold δ ≥ (T − R)/(T − P) = 0.5 belongs to a different model (infinite horizon, no errors) and is presented separately.
- Lesson 6: private values, quasi-linear utility, no budget limit, no collusion, integer bids 0–100; ties go to the competitors (announced on the page). The three competing bids are fixed by a seed.
- Risk dominance in lesson 2 uses the Harsanyi–Selten product of deviation losses.

## Checks that were run (2026-12-06)

| Check | Result |
| ----- | ------ |
| `npm test` | 19 tests passed |
| `npm run build` (includes `tsc --noEmit`) | passed |
| `node e2e/smoke.mjs … all` against the production build served under `/game-theory/` | 46 checks × Chromium and WebKit, all passed |
| Same suite against the dev server | Chromium, all passed |

Engine tests cover: the dilemma’s unique equilibrium; the coordination game’s two pure equilibria and the mixed one
at 0.75; matching pennies (no pure equilibrium, 0.5/0.5, value 0); the all-zero game (every profile an equilibrium);
ties and segments of equilibria; agreement with a brute-force grid search on 400 random integer games; relabelling
of actions; weak versus strict dominance; the entry tree, its modified version and a tie; repeated-game
reproducibility and strategy definitions; auction winner, payment and utility; weak dominance of truthful bidding
on a 0–100 grid under the second-price rule and its failure under the first-price rule.

The smoke suite plays all six experiments, checks both languages, the sandbox presets and invalid input, shared
links, a reload on a deep link, one keyboard-only interaction, and horizontal overflow at 360, 390, 768 and 1280 px
on every page in both languages.

Not done: real Safari and real phones (WebKit through Playwright stands in), screen-reader testing with actual
assistive technology, a printed copy of the field guide, Lighthouse.

## Known limits

- The sandbox handles 2×2 games only.
- On phones the game tree is small; it stays legible but is tighter than on a laptop.
- The repeated-game timeline scrolls sideways beyond roughly 30 rounds on a phone.
- KaTeX fonts make up most of the download (about 2 MB in `dist/`, loaded on demand by the browser).

## Later, not in this version

Signalling games, public goods, bargaining, congestion games, evolutionary dynamics.
