# User Interface Design

> **Load when:** auditing or designing the visual layer of a product: spotting colour, type, spacing and component inconsistencies, building or repairing a design system and its tokens, checking contrast, states, dark mode, responsive layouts and touch targets.
> **Not for:** flows, information architecture, heuristics and dark patterns (→ `user-experience-design.md`), planning research or usability tests (→ `user-research.md`), end-to-end journeys and service blueprints (→ `customer-experience.md`), front-end security (→ `secure-web-development.md`).
> **Boundary:** WCAG checks here are a design-stage screen, not a conformance audit. Legal conformance (EAA, ADA, public-sector rules) needs testing with assistive technology and disabled users; say so.

## Opening questions

Ask one at a time; skip any already answered.

1. **What can you show me?** Screenshots, a Figma file, a live URL, or the CSS/token files. Code reveals the real values (`#3B82F6` vs `#3A82F7`); screenshots only reveal symptoms.
2. **Is there a design system, and who owns it?** None, a Figma library only, or a coded library with tokens. Drift usually lives in the gap between design file and code.
3. **What is the scope?** One flow, the whole product, or several products and brands that should share a system. Multi-brand or white-label changes the token architecture.
4. **Which platforms and modes?** Web, iOS, Android, desktop; light and dark; high-contrast; density modes for expert users.
5. **What accessibility target applies?** WCAG 2.2 AA is the usual baseline (and what the EAA and most procurement require via EN 301 549). Is anyone asking for AAA on specific criteria?
6. **What is the consistency costing you?** Slow delivery, brand complaints, accessibility failures, or bugs. This decides whether to fix screens or fix the system.

## Frameworks and tools

### UI consistency audit: inventory → normalise → tokenise
The core method for "spot colour, pattern and font inconsistencies".
1. **Inventory.** Extract every distinct value in use: colours (hex/RGB/OKLCH), font families, sizes, weights, line heights, spacing, radii, shadows, breakpoints and component variants. Sources: CSS stats tools (e.g. CSS Stats, Project Wallace), Figma's local styles and "selection colours", or a grep of the codebase for hex and `px` literals. Screenshot each button, input, card and modal variant into one board (Brad Frost's "interface inventory").
2. **Cluster.** Group near-duplicates: colours within a small perceptual distance (ΔE ≈ 2–3 in OKLab/CIELAB is hard to tell apart), font sizes within 1–2 px, spacing values that are off-grid (13, 15, 22 px). Count usage per value.
3. **Normalise.** Pick one canonical value per cluster, preferring the most-used value that also passes contrast. Map every orphan to it and record the decision.
4. **Tokenise.** Turn canonical values into tokens in tiers (below) and replace literals in design and code.
5. **Govern.** Add lint rules (Stylelint for raw hex or off-scale values), a contribution process and a changelog, or drift returns within a quarter.

### Token architecture and the DTCG format
- **Tiers:** *primitive/reference* (`blue-600`, `space-4`) → *semantic/system* (`color-text-danger`, `space-inset-md`) → *component* (`button-primary-bg`). Components consume semantic tokens only; themes and dark mode swap semantic → primitive mappings.
- **Format:** the W3C Design Tokens Community Group **Format Module 2025.10** (28 October 2025) is the first stable version, with a companion Resolver Module for themes and modes. It is a Community Group report, not a W3C Recommendation. Tokens are JSON with `$value`, `$type` and `$description`; types include colour, dimension, fontFamily, fontWeight, duration, cubicBezier, number and composites such as typography, shadow and border. Tools such as Style Dictionary and Tokens Studio transform tokens to CSS variables, iOS and Android; check each tool's current DTCG support rather than assuming it.
- Name by purpose, not appearance: `color-border-subtle`, not `grey-light-2`.

### Visual hierarchy and Gestalt
- Rank every screen's content as primary, secondary and tertiary, then check that size, weight, colour and position agree with that ranking. Squint (or blur) test: the primary action should still be obvious.
- Gestalt principles as audit questions: **proximity** (are related controls closer to each other than to unrelated ones?), **similarity** (do things that look alike behave alike?), **common region**, **continuity**, **figure–ground**.
- One primary button per view or region; if two compete, the hierarchy decision has not been made.

### Typography
- **Modular scale:** choose a base (16 px body on web) and a ratio (1.125, 1.2, 1.25 or 1.333; larger ratios suit marketing, smaller suit dense apps). Six to eight steps usually suffice; more is a smell.
- **Line height** about 1.4–1.6 for body, tighter for headings; **line length** roughly 45–75 characters (Bringhurst). Use rem units so text respects user zoom.
- **Pairing:** one family with several weights is usually enough for product UI; if pairing, contrast structure (serif headings, sans body) but match x-height. Count the families and weights in use; more than two families or five weights in product UI usually signals drift.
- Platform defaults are fine: system UI stacks, SF Pro (Apple HIG), Roboto/Google Sans (Material 3).

### Spacing and layout
- **4/8-pt system:** spacing in multiples of 4 (4, 8, 12, 16, 24, 32, 48, 64). Material Design uses an 8 dp grid with 4 dp for small elements. Flag every off-grid value.
- Internal padding ≤ external margin (proximity rule).
- Define breakpoints by content, not devices; check reflow at 320 CSS px wide (WCAG 1.4.10) and at 200% text resize (1.4.4).

### Colour systems
- Build ramps (50–900) in a perceptually uniform space (OKLCH, CSS Color 4) so steps look even; assign semantic roles: brand, neutral, success, warning, danger, info, plus surface and on-surface pairs.
- Never use colour as the only signal (WCAG 1.4.1); pair with icon, text or pattern. Check common colour-vision deficiencies with simulators.
- Limit brand colour to accents and interactive elements; a brand colour that fails contrast on white needs a darker interactive variant.

### Contrast and accessibility criteria (WCAG 2.2, Oct 2023; also ISO/IEC 40500:2025)

| Criterion | Level | Rule |
|---|---|---|
| 1.4.3 Contrast (Minimum) | AA | 4.5:1 body text; 3:1 large text (≥ 24 px, or ≥ 18.66 px bold) |
| 1.4.6 Contrast (Enhanced) | AAA | 7:1 body; 4.5:1 large |
| 1.4.11 Non-text Contrast | AA | 3:1 for UI component boundaries, focus indicators, meaningful icons and chart elements |
| 2.4.7 / 2.4.11 / 2.4.13 Focus | AA / AA / AAA | Focus visible; not entirely hidden by sticky headers; 2.4.13 sets size and contrast of the indicator |
| 2.5.8 Target Size (Minimum) | AA | 24 × 24 CSS px, or enough spacing; exceptions for inline links and essential targets |
| 2.5.5 Target Size (Enhanced) | AAA | 44 × 44 CSS px |
| 1.4.12 Text Spacing | AA | Layout survives increased line, letter and word spacing |

- Platform guidance is stricter than 2.5.8: Apple HIG 44 × 44 pt, Material 48 × 48 dp. Use these for touch UIs.
- **APCA:** the Accessible Perceptual Contrast Algorithm was removed from the WCAG 3 working draft in 2023, and the March 2026 WCAG 3 draft still leaves the contrast method undecided. Use it as a design aid for readability if useful, but report conformance against WCAG 2.2 ratios. Flag any claim that "WCAG 3 requires APCA".

### Component states
Specify every interactive component across: default, hover, focus (keyboard), active/pressed, selected, disabled, loading, error, success, empty, read-only, and drag where relevant. Missing focus and error states are the commonest gaps; disabled states are exempt from contrast rules but must still be understandable.

### Dark mode
- Not an inversion: use dark grey rather than pure black surfaces (Material 2 used #121212; Material 3 uses tonal surface roles) and show elevation by lighter surfaces rather than shadows.
- Desaturate and lighten brand and status colours; re-check every contrast pair separately for each mode.
- Implement as a semantic-token remap (`prefers-color-scheme` plus a user toggle); a separate hard-coded palette doubles the drift.

### Laws to cite in critique
Fitts's law (target size and distance: make frequent and destructive targets appropriately easy or hard to hit), Hick–Hyman law (choice count and decision time; group and progressively disclose), Jakob's law (users expect your UI to work like others they know).

## Idea-generation moves

- **"Put every button on one page."** An inventory board of real variants ends debates faster than a spec.
- **"Which value would we delete?"** For each cluster, ask what breaks if the less-used value disappears.
- **Density variants.** Sketch comfortable, compact and expert densities for data-heavy screens; tokens make them a mode, not a rebuild.
- **Crazy 8s for layout.** Eight layout sketches in eight minutes before committing to the first grid.
- **Grey-box first.** Remove colour and imagery: if the hierarchy fails in greyscale, colour will not save it.
- **Steal deliberately.** Compare the pattern with Material 3, Apple HIG, GOV.UK Design System or Carbon, and justify any deviation.
- **Stress the content.** Longest German label, empty state, 1,000 rows, right-to-left, 200% zoom.

## Challenge and pitfalls

- **Challenge the premise:** is the inconsistency a design problem or an ownership problem? Three teams shipping without a shared library will re-drift any fix. Is a token migration worth it, or would a lint rule plus a style guide do?
- **Auditing screenshots only.** Rendered colours vary with anti-aliasing and compression; extract values from code or design files.
- **Token sprawl.** Hundreds of component tokens with no semantic layer recreate the mess in JSON.
- **Contrast passes on paper, fails in states.** Check hover, disabled-looking-but-enabled, placeholders, text over images and dark mode.
- **Beauty over legibility.** Thin weights, light grey text and low-contrast "minimal" palettes are the commonest AA failures.
- **Overlays and automated "fixes".** Accessibility overlay widgets do not deliver conformance; fix the source.
- **Red-team question:** "If a new engineer built this screen tomorrow from the system alone, which values would they have to invent?"

## Output shapes

- **UI audit table** (the default deliverable):

| # | Area | Finding | Evidence (screen, value, count) | Standard or rule | Severity | Fix (token or change) |
|---|---|---|---|---|---|---|
| 1 | Colour | 7 near-identical blues for primary actions | `#2563EB` ×142, `#2463EA` ×9, `#3B82F6` ×31… | Semantic colour role; 1.4.3 | High | Map all to `color-action-primary` |
| 2 | Type | 11 font sizes, 3 off-scale (13, 15, 17 px) | Settings, Billing | 1.25 modular scale | Medium | Snap to `font-size-sm/md` |
| 3 | Targets | Icon buttons 20 × 20 px on mobile | Toolbar | WCAG 2.5.8; HIG 44 pt | High | 44 × 44 hit area, icon unchanged |

  Severity: High = accessibility failure or user error risk; Medium = visible inconsistency or slows delivery; Low = cosmetic.
- **Normalisation map:** old value → canonical value → token name → usage count.
- **Token structure:** tiered DTCG JSON sketch (primitive → semantic → component) with light and dark mappings.
- **Component spec:** component × state matrix with tokens, contrast pairs and keyboard behaviour.
- **Fix roadmap:** quick wins (snap values), system work (tokens, library), governance (lint, ownership).

## Related references

`user-experience-design.md` · `user-research.md` · `design-thinking.md` · `customer-experience.md` · `quality-assurance.md`
