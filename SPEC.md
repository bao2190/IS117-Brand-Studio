# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: Kept — `BRAND-001` merged into `main` (PR #2, merge commit 54a905f, 2026-12-10).
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: Complete. Issue [#1](https://github.com/bao2190/IS117-Brand-Studio/issues/1) closed by [PR #2](https://github.com/bao2190/IS117-Brand-Studio/pull/2). Published 2026-12-10: [https://bao2190.github.io/IS117-Brand-Studio/](https://bao2190.github.io/IS117-Brand-Studio/) (verified loading).
- Next small decision: Optional: choose one next feature (for example an About / brand story section).

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

Brand focus (learner): speaks first to African and African-American young men, open to anyone. No real product facts about fit exist yet, so the page may help a visitor choose a fit but must not promise one.

| Tiny card                             | Primary audience                                                                                                           | Secondary audience                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Person in a concrete situation        | Young man, college to early 20s, dressing for campus, a casual outing or a party                                           | Parent buying tees for their college-age son as a gift or replacement                                         |
| Goal or meaning they seek             | A simple, clean base he can build a look on; the plain tee leaves room for his own flair                                   | Get him something he will actually wear                                                                       |
| Concern before choosing               | Will it sit close to the body and still feel comfortable?                                                                  | Will this size fit him without trying it on? (AI-proposed, learner approved)                                  |
| What the page should help them decide | Which size gives that close-but-comfortable fit, and how the tee can anchor an outfit (AI-proposed line, learner approved) | Pick a size for someone else, without style language aimed only at the wearer (AI-proposed, learner approved) |
| Evidence or assumption                | Learner hypothesis, approved 2026-12-09; not validated                                                                     | Learner hypothesis, approved 2026-12-09; not validated                                                        |

## Early brand brief

| Decision                                 | Agreement                                                                                                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name                               | The Forever Tee (learner chose, 2026-12-09)                                                                                                                               |
| One-sentence promise                     | "The timeless tee for any occasion." (learner wrote, 2026-12-09)                                                                                                          |
| Primary archetype: the brand's character | Creator — learner chose from Everyman/Creator: a base the wearer adapts to any situation with his own style                                                               |
| Three voice traits                       | Clean, versatile, unique (learner chose, 2026-12-09)                                                                                                                      |
| One example line in this voice           | AI draft, not yet agreed: "Start clean. Wear it your way."                                                                                                                |
| Learner's predicted audience effect      | He sees the tee as a good base that flatters his build and complements his other pieces (learner, before hint; fit/flattering is a hoped-for effect, not a product claim) |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                                    |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | "The timeless tee for any occasion." / "A clean white base for campus, a night out, or the party. Start clean. Wear it your way." / "Add to bag" (AI-drafted, learner approved 2026-12-09)                                                               |
| Modernist preview, reference, and annotations     | [`public/explorations/modernist.html`](public/explorations/modernist.html); Kauffer drawing, 1934 (V&A E.3770-2004); notes in [`docs/explorations/brand-001-hero-directions.md`](docs/explorations/brand-001-hero-directions.md)                         |
| Postmodernist preview, reference, and annotations | [`public/explorations/postmodernist.html`](public/explorations/postmodernist.html); Bedin, _Super_ lamp prototype, 1981 (V&A M.1-2011); same notes file                                                                                                  |
| Chosen direction and reason                       | B, postmodernist (learner chose, 2026-12-09). Learner's reason, after a prompt naming example details: the tee sits in the center with everything revolving around it, saying the possibilities are endless but the tee is the good base at the core.    |
| Original SVG logo                                 | `public/assets/logo.svg`: "The Forever" in Cardo Italic + "TEE" in Anton knocked out of a blue half-disc (AI-drafted, learner kept 2026-12-09). No trademark search.                                                                                     |
| Monochrome and small-size variants                | `public/assets/logo-mono.svg` (separate one-color file); small size uses `logo.svg`                                                                                                                                                                      |
| Logo review at actual use size                    | AI checked at 40px header height, 24px and one color in Chromium; header uses 168px width                                                                                                                                                                |
| Shared palette, typography, spacing, and assets   | `public/styles.css` tokens: paper #ebebe8, ink #141414, stage blue #1f3591, yellow #f2c230, five decorative pop colors; Anton / Cardo Italic / DM Sans / Anonymous Pro self-hosted in `public/assets/fonts/` (OFL); shared by storefront and style guide |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle   | Actual copy or interaction                                                                                                                                                                             | Visitor benefit / factual support                                                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reciprocity | Occasion picker on `public/index.html`: choosing Campus, Night out or Party shows a free styling idea (e.g. "Party: let one piece do the talking, like a chain, a statement jacket or bold sneakers.") | Useful styling advice whether or not he buys; general advice only, no claims about the shirt                                                                      |
| Consistency | Choice is optional and nothing is preselected; after choosing, the page says "Ready for the party? Choose your size below."                                                                            | The next step follows his own voluntary choice. Learner chose option B over a tips-only option: "I feel like that emphasizes the choice of the user/creator more" |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                                                                                                                                                                                                                   | Issue / PR                                                                                                                                                                              | Actual checks and observations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | `public/index.html`, `public/styles.css`, `public/shop.js`, `public/styleguide.html`, `public/studio.html` (logo only), `public/assets/` (logo, logo-mono, shirt, fonts), `public/explorations/`, `docs/explorations/brand-001-hero-directions.md`, `tests/browser/studio.spec.js`, `tests/browser/development.spec.js` | [Issue #1](https://github.com/bao2190/IS117-Brand-Studio/issues/1); [PR #2](https://github.com/bao2190/IS117-Brand-Studio/pull/2), merged 2026-12-10 after learner approval ("Keep it") | Baseline check passed before changes. After build, learner-run `npm run check` (2026-12-09): format and lint pass (after fixing two stylelint `no-descending-specificity` errors in source), 7/7 server tests, 11/11 Playwright tests incl. axe on 3 pages and 375px overflow. Tests changed: button name "Add to demo bag" → agreed copy "Add to bag"; new positive occasion-picker test. Rerun after add-confirmation change (2026-12-10): all pass, 7/7 server, 11/11 Playwright. AI automated render checks at 1280px and 375px. Learner observed: font mix sells "timeless" and identity; keyboard focus always visible; on phone the header bag count was far from Add to bag, so an add confirmation under the button was added (learner chose option A). GitHub Actions "Check and publish" passed on PR #2 and on `main` after merge (run #3). |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.
