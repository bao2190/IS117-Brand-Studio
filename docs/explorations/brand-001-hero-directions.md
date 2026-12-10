# BRAND-001 hero directions

Two small hero explorations for **The Forever Tee**. Both hold the same product image, brand name, headline, supporting copy, size control, action, and demo note:

- Headline: "The timeless tee for any occasion."
- Support: "A clean white base for campus, a night out, or the party. Start clean. Wear it your way."
- Action: "Add to bag"

Live previews (with `npm run dev` running):

- A, modernist: `http://127.0.0.1:5173/explorations/modernist.html`
- B, postmodernist: `http://127.0.0.1:5173/explorations/postmodernist.html`

Each preview loads only its own stylesheet, so neither changes the other or the baseline storefront. Both reuse `public/shop.js` for the size check and demo bag. The product image is `public/explorations/white-shirt-cutout.svg`, the starter shirt with its background removed, shared by both previews.

## A: Modernist

**Reference:** Edward McKnight Kauffer, drawing, 1934, England. Victoria and Albert Museum, E.3770-2004. Viewed in [What was Modernism?](https://www.vam.ac.uk/articles/what-was-modernism) (V&A). Observed: a figure built only from black rectangles and circles on a tilted pale quadrilateral, a strong diagonal lunge, one spiral as the only curved accent, black on cream.

**Design choices**

1. Reduction to elementary parts: black, cream and one grey plane; no ornament besides a single spiral, which takes Kauffer's one accent.
2. A tilted, clipped background plane and a slightly rotated shirt, borrowing the drawing's diagonal energy while the text column stays on a strict left edge.
3. Clear hierarchy with one geometric sans (Montserrat, heavy) for display and a plain sans (DM Sans) for reading; square size boxes and a solid black action.

**Intended audience effect:** the shirt reads as a dependable, sharp foundation. The order and restraint leave the visitor's own outfit to supply personality.

**Risk:** it may feel too austere or generic for a Creator brand, saying "basic" more than "make it yours".

## B: Postmodernist

**Reference:** Martine Bedin (for Memphis), _Super_ lamp prototype, made by Fausto Celati, 1981, Italy. Victoria and Albert Museum, M.1-2011. Viewed in [What is Postmodernism?](https://www.vam.ac.uk/articles/what-is-postmodernism) (V&A). Observed: a deep-blue half-disc on black toy wheels, ringed by a fan of mismatched colored sockets with bare bulbs. An everyday lamp that quotes a toy vehicle.

**Design choices**

1. Quotation: the shirt is staged on a blue half-disc with wheels and a fan of colored "sockets", turning a basic tee into a playful object, as Bedin did with a lamp.
2. Mixed visual languages: a classical italic serif (Cardo) for the brand name, a condensed poster face (Anton) for the headline, a monospace (Anonymous Pro) for labels and a plain sans (DM Sans) for reading.
3. Layering and contradiction: a yellow block slips out of alignment behind the headline, and the action button carries an offset blue shadow.

**Intended audience effect:** the plain tee becomes a canvas for self-expression. The mixed parts suggest that he brings the personality and the shirt is the base he builds on.

**Risk:** the busier stage may pull attention from the shirt itself, and the playful toy reference could read as less grown-up to some visitors.

## Checks performed by the AI

Automated observation in Chromium (container, not the learner's browser) at 1280×860 and 390×844 for both previews:

- Headline, support, action and brand name text were identical across both.
- All declared web fonts reported loaded; the shirt and spiral images loaded.
- No horizontal overflow at either width.
- With no size, the error showed and the bag count stayed 0; after choosing M, the count became 1.
- `prettier --check` passed for the new HTML and CSS. HTML/CSS lint and the full `npm run check` have not yet been run in the learner's project.

Fonts are self-hosted WOFF2 copies of SIL Open Font License fonts. Their licenses are in `public/explorations/fonts/`. Montserrat, DM Sans, Anton and Cardo were subset to basic Latin; Anonymous Pro (which has a Reserved Font Name) was converted without subsetting.

## Decision

Direction B (postmodernist), chosen by the learner on 2026-12-09. See SPEC.md for the reason.
