# Accessibility Audit — axe-core

**Tool:** `@axe-core/cli` 4.13.0 (axe-core engine), Chrome-headless 151.0.7922.138
**Rules run:** `wcag2a, wcag2aa, wcag21a, wcag21aa` tags
**Date:** 2026-08-15
**Pages tested:** `index.html`, `books/vaccines/index.html`, `books/teeth/index.html`, `books/sleep/index.html`
**Server:** local static server, `http://localhost:8791`

No fixes have been applied. This is findings only.

Raw JSON output for each page (full axe result objects, including all passes/inapplicable rules) is saved at:
`/private/tmp/claude-501/-Users-jerlynodonnell-Documents-vaxzinate/9d33ccba-73ba-446e-9a36-cf6d195d64c7/scratchpad/axe-reports/{index,vaccines,teeth,sleep}.json`

---

## Resolution (2026-08-15, same day)

All 5 violations below are fixed and re-verified with axe-core — **0 violations on all 4 pages** (re-run JSON in `axe-reports/after-fix/{index,vaccines,teeth,sleep}.json`; also re-checked `books/eating/index.html`, which shares the same footer/badge CSS but wasn't in the original 4-page scope — also 0 violations).

What changed, in `assets/css/main.css`:
- `--neutral-gray` darkened from `#6C757D` to `#5A636B`. This alone fixed the badge, tab, and card-text failures (its 3 real light-background uses now read 5.2–6.1:1, up from 3.95–4.45:1).
- Darkening the token in the direction that fixed light backgrounds made the footer *worse* (`.footer-bottom` would have dropped from an already-failing 4.32:1 to 3.31:1) — confirmed one token genuinely cannot satisfy both a light and a near-black background at once. Introduced a second token, `--neutral-gray-on-dark: #747D85`, used only by `.footer-bottom` (4.83:1) and, once discovered during regression testing, by `.tab-trigger` in high-contrast mode (its unselected state was *already* failing at 4.48:1 pre-fix — untouched by the original audit since that only ran in the default theme — and the darkened `--neutral-gray` would have dropped it further to 3.43:1; now 5.01:1).
- `.card.card-disabled`'s `opacity: 0.85` removed entirely, replaced with `background: var(--neutral-light)` — a real, deliberate color instead of diluting already-borderline text. Added a `[data-theme="high-contrast"] .card.card-disabled { background: #000000; }` guard alongside it (belt-and-suspenders; `--neutral-light` already resolves to black under high-contrast via the token cascade, so this is defensive rather than strictly required).
- Top-of-file comment block rewritten: corrected the 5 real, still-relevant ratios to precise recomputed values (all previously imprecise but non-material — same pass/fail tier either way), removed the line asserting a ratio for `#0F7B8A`/`#005C66` (confirmed neither is used anywhere in the live CSS), and added entries for both `--neutral-gray` and `--neutral-gray-on-dark` documenting exactly which selectors each backs and why two tokens exist.

Nothing outside color values and the comment block was touched.

---

## Summary

| Page | Violations | Passes | Incomplete (needs manual review) |
|---|---|---|---|
| index.html | 1 rule / 10 nodes | 24 | 2 rules / 8 nodes |
| books/vaccines/ | 1 rule / 2 nodes | 28 | 2 rules / 21 nodes |
| books/teeth/ | 1 rule / 2 nodes | 23 | 2 rules / 5 nodes |
| books/sleep/ | 1 rule / 2 nodes | 23 | 2 rules / 5 nodes |

**Every confirmed violation on every page is the same rule: `color-contrast`.** No missing labels, no landmark/heading-order problems, no ARIA-role misuse, no keyboard-trap or focus issues were flagged anywhere. That's a real signal that the structural/semantic work (labels, roles, focus management, the accordion/tabs patterns) is sound — the gaps are specifically in a handful of text-color choices.

---

## Confirmed violations: `color-contrast` (serious)

All 5 distinct violations trace back to one token: `--neutral-gray: #6C757D`, used as text color against light or dark backgrounds where it doesn't clear the 4.5:1 AA minimum for normal text.

| # | Element | Pages affected | fg / bg | Measured ratio | Required | Gap |
|---|---|---|---|---|---|---|
| 1 | `.card-disabled .threshold-badge.threshold-soon.card-badge` ("Coming Soon" badge, hub cards) | index.html (×3: Teeth, Sleep, Eating Well cards) | `#818990` / `#EBEEF1` | **3.04:1** | 4.5:1 | −1.46 |
| 2 | `.card-disabled p` and `.card-disabled p > em` (card body copy, hub cards) | index.html (×6) | `#818990` / `#FEFEFE` | **3.52:1** | 4.5:1 | −0.98 |
| 3 | `.threshold-badge.threshold-soon` ("Coming Soon" badge, book page) | books/teeth/, books/sleep/ | `#6C757D` / `#E9ECEF` | **3.95:1** | 4.5:1 | −0.55 |
| 4 | `#tab-advanced` ("Mathematical Models" tab, unselected state) | books/vaccines/ | `#6C757D` / `#F8F9FA` | **4.44:1** | 4.5:1 | −0.06 |
| 5 | `.footer-bottom p` (copyright line) | **all 4 pages tested** | `#6C757D` / `#010614` | **4.31:1** | 4.5:1 | −0.19 |

Independently recomputed each ratio with the standard WCAG relative-luminance formula as a cross-check against axe's numbers — they agree within rounding (e.g. axe reports 3.04, my calc gives 3.05; axe 4.44, mine 4.45). The numbers above are axe's.

### Root causes

- **#1 and #2 are specific to the hub page** and don't exist on the book pages, because they're caused by `.card.card-disabled { opacity: 0.85; }` — a rule I added when building the hub's "Coming Soon" cards. That opacity blends *all* text in those cards toward the white page background, including text that would otherwise be borderline-acceptable. `#6C757D` badge text on `#E9ECEF` badge background is already a fail on its own (see #3); the opacity wrapper makes it worse (3.04 vs 3.95).
- **#3** is the `.threshold-soon` badge style itself (`--neutral-gray` on `--neutral-mid-light`), independent of the hub's opacity issue — this is the badge as it appears on the book pages, undiluted, and it still fails.
- **#4** is pre-existing — the `.tab-trigger` unselected-state color, from the original site scaffold, not something touched in later work. Fails by the smallest margin of the five (0.06 short).
- **#5** is also pre-existing, in the original scaffold, and is the only violation shared identically across **every page** in the site (it's in the shared footer markup). `books/eating/index.html` almost certainly has the same issue since it uses the identical footer, though it wasn't in the four pages you asked me to test.

---

## Cross-check against the CSS comment's asserted ratios

`assets/css/main.css` lines 1–9 assert six specific pairings as pre-verified WCAG AA/AAA. None of the five violations above are among those six pairs — every failure uses `--neutral-gray`, which the comment block never asserts a ratio for at all. So the comment isn't *contradicted* by these findings; it simply never covered the token that turned out to be the problem. That's a coverage gap in the original audit, not a false claim.

I recomputed all six asserted pairs independently to check the actual numbers, since you asked for measured-vs-asserted specifically:

| Comment's claim | Asserted | Computed | Verdict |
|---|---|---|---|
| Primary text (#212529) on White | 16.1:1 | 15.43:1 | Both comfortably AAA (≥7:1). Numbers don't match exactly but the compliance tier is unaffected. |
| Brand Deep Navy (#020C28) on White | 18.2:1 | 19.34:1 | Same — AAA either way, comment is actually conservative here. |
| Brand Dark Green (#003D29) on White | 10.8:1 | 12.36:1 | Same — AAA either way. |
| Accessible Pink (#B8266E) on White | 4.8:1 | 5.93:1 | Both clear AA (4.5:1); comment understates it. |
| Dark Navy (#020C28) on Bright Cyan (#4ADEDE) | 11.2:1 | 11.78:1 | Both AAA. |
| Cyan Accent (#0F7B8A) on Light BG / White on Cyan (#005C66) | ≥4.5:1 | — | **Not a real pairing.** `--brand-cyan-dark` (#0F7B8A) is declared as a CSS variable but never applied to any element in the stylesheet, and `#005C66` doesn't appear anywhere except in this comment — it isn't even a defined token. This line describes colors that aren't in use, so there's nothing on the live site to verify it against. |

None of the six numeric mismatches change a pass/fail verdict — they look like they were computed by hand or with a slightly different rounding/tool at some point, not measured wrong in a way that matters. The one real problem in this block is the last line: it documents a pairing that doesn't exist in the current CSS, which makes it silently useless as a check on anything real.

---

## "Incomplete" — flagged for manual review, not confirmed violations

axe marks a check "incomplete" (rather than pass/fail) when it can't algorithmically resolve the answer — most often because of a gradient background it can't sample as one flat color, or an ARIA pattern that needs human judgment.

### `color-contrast` incomplete — hero gradient text
On every page, text sitting on `.hero-section`'s gradient background (`linear-gradient(145deg, var(--brand-navy) 0% → #0B193D 100%)`) gets flagged incomplete, because axe won't guess which point on a gradient to sample. I manually computed both gradient endpoints for every color used in that region:

| Text color | On #020C28 | On #0B193D |
|---|---|---|
| White (`#FFFFFF`) | 19.34:1 | 17.20:1 |
| Cyan (`#4ADEDE`, used in hero heading span) | 11.78:1 | 10.48:1 |
| `#DEE2E6` (hero-description) | 14.85:1 | 13.21:1 |
| `#CED4DA` (hero-card body text) | 12.94:1 | 11.51:1 |

All comfortably clear AAA (7:1) at both ends of the gradient, so the whole gradient is safe by construction. **This one I'm confident is a non-issue** — flagging it here for completeness since you asked for the full picture, not because it needs a follow-up.

### `aria-prohibited-attr` incomplete — `aria-label` on plain `<div>`s
Flagged on `.accessibility-controls`, `.metric-timeline`, and `.legend-grid` — each is a `<div aria-label="...">` with no ARIA role. Per the ARIA spec, `aria-label` is only guaranteed to be exposed on elements that have (or implicitly carry) a role; a bare `<div>` doesn't strictly guarantee it, even though most screen readers honor it in practice. axe can't resolve "will AT actually announce this" automatically, hence incomplete rather than pass/fail. This is a real judgment call, not a confirmed bug — worth a manual screen-reader check (VoiceOver/NVDA) before deciding whether it needs `role="group"` or `role="region"` added.

---

## What's clean

No violations of any kind were found for: heading order, landmark structure, button/link accessible names, form labels (including the notify-me email field and FAQ accordion buttons), keyboard focus order, `aria-expanded`/`aria-controls` wiring on the FAQ and tabs, image alt text, language attributes, or duplicate IDs — across all four pages. 24–28 distinct rule categories passed clean per page.

---

## Not yet fixed

Per your instructions, nothing has been changed. Flagging for your review before I touch anything:

1. Decide whether `.card-disabled`'s `opacity: 0.85` should be replaced with explicit muted colors instead (it's the direct cause of the two worst failures, #1 and #2).
2. `.threshold-soon` badge and `.tab-trigger` unselected color need a darker gray (or the background needs to change) to clear 4.5:1.
3. `.footer-bottom` color affects every page — one fix there covers the whole site (and `books/eating/`, untested here but sharing the same footer).
4. The CSS comment's cyan/white-on-cyan line should probably just be deleted or rewritten against whatever token is actually in use — right now it's asserting something about colors nothing on the site uses.
