# User Experience Design

> **Load when:** shaping how a product works for its users: UX strategy and success metrics, information architecture, flows and interaction design, content design, a heuristic evaluation, accessibility planning, or checking a design for dark patterns.
> **Not for:** visual consistency, typography, colour, tokens and contrast (→ `user-interface-design.md`), planning interviews, surveys or usability tests (→ `user-research.md`), end-to-end journeys across channels and staff (→ `customer-experience.md`), the problem-framing workshop process (→ `design-thinking.md`), dark-pattern law in depth (→ `digital-services-act.md`).
> **Boundary:** legal points here (EAA, ADA, DSA, DMCC, FTC) are orientation, not advice. Flag when a decision needs counsel or an accessibility conformance audit.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who is the primary user, and what is the one task they must get done?** Name the segment and the job; "everyone" means no design decision can be tested.
2. **What evidence do you have?** Analytics, support tickets, research, session recordings, or opinions. This decides whether to design or to go and learn first (→ `user-research.md`).
3. **What does success look like, and how will you measure it?** Task success, time, errors, adoption, retention, or a business outcome.
4. **What are the constraints?** Platform, legacy system, regulation, accessibility level, content owners, deadline.
5. **Where does it hurt today?** Drop-off points, top contact reasons, rage clicks, error rates.
6. **Is this new, or an improvement to something live?** Live products allow evaluation and A/B tests; new ones need prototypes.

## Frameworks and tools

### Garrett's Elements of User Experience: locate the problem
Work bottom-up: **strategy** (user needs, business objectives) → **scope** (features, content requirements) → **structure** (IA, interaction design) → **skeleton** (interface, navigation, information design) → **surface** (visual). Ask on which plane the complaint really sits. "The button is ugly" is often a scope or structure problem in disguise.

### UX metrics: Google HEART with goals–signals–metrics
For each of **Happiness, Engagement, Adoption, Retention, Task success** (Rodden, Hutchinson and Fu, 2010), fill: goal → signal → metric. Pick two or three dimensions, not all five. Pair one behavioural metric with one attitudinal one (e.g. task completion with SEQ).

### Information architecture
- **Card sorting** (open: users create groups, to learn mental models; closed: users place items in your groups, to test them; hybrid). About 15–30 participants for open sorts gives stable similarity matrices.
- **Tree testing** (reverse card sort): test the hierarchy without visuals. Write 8–10 tasks, measure success, directness and first click per task. Run before and after a restructure. Tools: Optimal (formerly Optimal Workshop: OptimalSort, Treejack), Lyssna, Maze; check current features.
- Label with users' words (search logs, support tickets), not the organisation chart.

### Flows and interaction design
- **Task analysis:** break the main task into steps, decisions and failure points before drawing screens.
- **User story mapping** (Jeff Patton): backbone of activities left to right, tasks under each, slice horizontally into releases. Good for scoping an MVP flow.
- **Flow diagram:** entry points → steps → decisions → error and recovery paths → exit. Draw the unhappy paths first; they are where users drop out.
- **Interaction principles** (Norman, *The Design of Everyday Things*): affordances and signifiers, mapping, feedback, constraints, conceptual models; design for slips and mistakes with undo, confirmation only for destructive actions, and forgiving inputs.

### Heuristic evaluation: Nielsen's 10 usability heuristics (1994)
Run as a structured pass, ideally by 3–5 evaluators independently, then merge.
1. Visibility of system status · 2. Match between system and real world · 3. User control and freedom · 4. Consistency and standards · 5. Error prevention · 6. Recognition rather than recall · 7. Flexibility and efficiency of use · 8. Aesthetic and minimalist design · 9. Help users recognise, diagnose and recover from errors · 10. Help and documentation.

For each issue record: screen, heuristic, description, severity (Nielsen 0–4: 0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe), fix. Heuristics find likely problems cheaply; they do not replace testing with users.

### Content design
- Start from user needs, not pages (GDS content design, Sarah Richards). Write the job story: "When…, I want to…, so I can…".
- Plain language: front-load the key word, one idea per sentence, verbs on buttons ("Pay £24", not "Submit"). Error messages say what happened and how to fix it, next to the field.
- Content first: design with real content; lorem ipsum hides length, tone and hierarchy problems.

### Accessibility as a design input
- Target **WCAG 2.2 AA** (W3C, Oct 2023; ISO/IEC 40500:2025). Design-stage checks: keyboard path and focus order, headings and landmarks, labels and errors, target size (2.5.8), no drag-only interactions (2.5.7), accessible authentication (3.3.8), redundant entry (3.3.7), consistent help (3.2.6), reduced motion.
- **EU:** the **European Accessibility Act** (Directive (EU) 2019/882) has applied since **28 June 2025** to many consumer products and services (e-commerce, banking, e-books, transport ticketing, electronic communications). Microenterprises providing services are exempt; existing service contracts have transition periods to 2030. Conformance is presumed via EN 301 549 (which references WCAG). Enforcement is national and was still emerging in 2026; flag the user's member states.
- **UK:** public sector bodies follow the Public Sector Bodies Accessibility Regulations 2018 (WCAG 2.2 AA monitored by GDS); private organisations have duties under the Equality Act 2010. UK businesses selling into the EU are caught by the EAA.
- **US:** ADA Title III applies to many private websites through case law, with no technical regulation; the DOJ's 2024 Title II rule sets WCAG 2.1 AA for state and local government, and in April 2026 its compliance dates were extended by a year (to 2027 and 2028 depending on size). Section 508 covers federal agencies.
- Include disabled people in research and testing; checklists alone miss real barriers.

### Ethical design and deceptive patterns
- Screen every flow against known deceptive patterns (Harry Brignull's taxonomy, deceptive.design): confirmshaming, roach motel (easy in, hard out), sneaking into basket, drip pricing, fake urgency or scarcity, disguised ads, preselected consent, nagging, obstruction.
- **EU:** DSA Article 25 bars online platforms from interface designs that deceive, manipulate or materially distort users' free choices (where the UCPD or GDPR do not already apply); the UCPD and GDPR consent rules cover the rest. The Commission proposed a **Digital Fairness Act** on 11 November 2026 with an explicit dark-pattern ban; it is in the legislative process, so flag that content may change.
- **UK:** the DMCC Act 2024 gave the CMA direct consumer enforcement powers from 6 April 2025 (fines up to 10% of global turnover); drip pricing, fake reviews and online choice architecture are enforcement priorities. Subscription-contract rules commence later; check the current date.
- **US:** the FTC's "click-to-cancel" rule was vacated by the Eighth Circuit in July 2025, but Section 5, ROSCA and state auto-renewal laws still apply, and the FTC continues to pursue dark-pattern cases.
- Test: "Would we be comfortable if a regulator, journalist or our own mother read the screen and our reasons for it?"

### Measuring emotion: do not use face analysis
Do not recommend facial-expression or emotion-recognition tools to infer how users feel. The science is contested, emotion recognition in workplaces and education is prohibited under EU AI Act Article 5 (from 2 February 2025), and facial data can be biometric special-category data under GDPR. Ask people, observe behaviour, and use validated questionnaires instead.

## Idea-generation moves

- **"Delete the step."** For each step in the flow, ask what would happen if it did not exist.
- **"Design the error first."** Write the failure states and recovery before the happy path.
- **"Who is excluded?"** Run the flow as a screen-reader user, a one-handed user on a train, someone with low literacy, someone in grief.
- **Defaults are design.** List every default and ask whom it serves.
- **Expert mode.** What would the 100th use look like? Shortcuts, bulk actions, saved views.
- **Analogous inspiration.** How do airlines, banks or games handle the same moment (waiting, failure, commitment)?

## Challenge and pitfalls

- **Challenge the premise:** is this a UX problem or a policy, pricing or operations problem dressed as one? Would a manual or concierge version answer the question before anything is built?
- **Designing for stakeholders.** Without user evidence, the highest-paid opinion wins; ask what would change the decision.
- **Happy-path-only flows.** Most abandonment happens on errors, edge cases and returns.
- **Accessibility bolted on late.** Retrofitting is far more expensive than designing in; it also blocks EU sales post-EAA.
- **Optimising a metric into a dark pattern.** Conversion gains from obstruction show up later as churn, complaints and enforcement.
- **Heuristics as proof.** An expert review is a hypothesis list; validate the big ones with users.
- **Red-team question:** "Which user would be harmed if this design worked exactly as intended?"

## Output shapes

- **Heuristic evaluation table:** #, screen, heuristic, issue, severity 0–4, evidence, fix.
- **Flow diagram** in Mermaid `flowchart` with happy, error and exit paths.
- **IA deliverable:** sitemap, card-sort similarity matrix summary, tree-test results per task (success, directness).
- **HEART table:** dimension × goal × signal × metric × target.
- **Dark-pattern and accessibility check:** flow step × risk × rule (DSA, DMCC, WCAG criterion) × change.

## Related references

`user-interface-design.md` · `user-research.md` · `customer-experience.md` · `design-thinking.md` · `digital-services-act.md`
