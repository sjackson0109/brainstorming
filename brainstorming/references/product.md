# Product Management

> **Load when:** shaping product strategy, choosing outcomes, running product discovery, prioritising a backlog or bets, building or communicating a roadmap, choosing product metrics, or drafting a PRD or one-pager.
> **Not for:** startup validation and MVP experiments (→ `lean-startup-methodology.md`), value proposition and positioning work (→ `value-proposition-design.md`), research methods and interview planning (→ `user-research.md`), experiment statistics (→ `ab-testing-integration.md`, `hypothesis-testing.md`), multi-year technology roadmaps (→ `technology-roadmapping.md`), portfolio-level investment balancing (→ `portfolio-management.md`), go-to-market (→ `commercial-strategy.md`), system architecture (→ `technical-architecture.md`).

## Opening questions

Ask one at a time, offering multiple-choice options where that helps; skip any already answered. Throughout: start from the user problem and the business outcome, not the feature list; propose two or three approaches and recommend one with reasons; present plans in sections and check alignment before continuing; do not write files unless asked.

1. **What decision are you trying to make right now?** Strategy, which problem to work on, which solution, what to build next, or how to explain the plan. Each needs a different tool below.
2. **What outcome would prove this worked, and by when?** A behaviour change in users or a business result, not "shipped X".
3. **What evidence do you already have?** Interviews, usage data, support tickets, sales losses, or opinion. This sets how much discovery is needed before prioritising.
4. **Who decides and who must be persuaded?** An empowered team with an outcome, or a team handed a feature list by stakeholders. Cagan's distinction changes what advice is useful.
5. **What constraints are fixed?** Team size, a contractual date, regulation, a platform dependency.
6. **What is the product's stage?** Pre-product-market fit, scaling, or mature. Prioritisation and metrics differ sharply between them.

## Frameworks and tools

### The chain: strategy → outcomes → discovery → delivery
Work top-down and check every link.
- **Product vision:** the future you want to create for customers (3–10 years). One paragraph.
- **Product strategy:** where you will focus and what you will deliberately not do. Use Rumelt's kernel (diagnosis, guiding policy, coherent actions) to test it: a list of goals is not a strategy.
- **Outcomes:** each team gets a measurable outcome (for example, "raise week-4 retention of new teams from 30% to 40%"), not a feature list. Outputs (features shipped) are not outcomes.
- **Discovery:** decide *what* to build by testing risks cheaply. **Delivery:** build it well and ship in small increments.
- Challenge any roadmap item that cannot be traced up this chain.
- **Empowered teams** (Cagan, *Empowered*, 2020): leaders give teams problems to solve and the context (strategy, objectives) to solve them; feature teams are given solutions to build. If the user's team is a feature team, help them reframe one request as a problem with an outcome, rather than pretending they own the roadmap.

### Cagan's four risks (*Inspired*, 2nd ed. 2017)
Before building, ask which risk is biggest and test that one first.

| Risk | Question | Cheap test |
|---|---|---|
| Value | Will customers buy or choose to use it? | Interviews on past behaviour, fake door (ethically), concierge, pre-sale |
| Usability | Can users figure out how to use it? | Clickable prototype with 5 users |
| Feasibility | Can we build it with the time, skills and technology we have? | Engineering spike, technical prototype |
| Business viability | Does it work for the business (legal, finance, sales, brand, ethics)? | Review with stakeholders before building, not after |

### Continuous discovery and the opportunity solution tree (Torres, *Continuous Discovery Habits*, 2021)
- **Habit:** the product trio (PM, designer, engineer) talks to customers every week, in small research activities, not big projects.
- **Opportunity solution tree:** desired outcome (top) → opportunities (customer needs, pains, desires found in interviews; never solutions in disguise) → solutions → assumption tests.
- **How to run it in a session:** (1) fix one outcome; (2) list opportunities from real stories ("tell me about the last time you…"); (3) group them into parent/child opportunities; (4) pick one target opportunity by size, market factors, company factors and customer factors; (5) generate at least three solutions; (6) list the assumptions behind each (desirability, viability, feasibility, usability, ethical) and test the riskiest ones.
- **Mini-example:** outcome "increase trial-to-paid conversion" → opportunity "I can't tell if my team is actually using it" → solutions: weekly usage digest, admin dashboard, onboarding checklist → assumption "admins open a weekly email" → test with a hand-sent digest to 20 trial admins.

### Discovery-to-delivery hand-off
- **Interview snapshots** (Torres): one page per interview with a memorable quote, quick facts, the story's key moments and the opportunities heard. Synthesise across snapshots, not from memory.
- **User story mapping** (Jeff Patton, *User Story Mapping*, 2014): lay out the user's journey as a backbone of activities left to right, put stories beneath each step, then draw horizontal release slices. The first slice is the thinnest end-to-end path that delivers the outcome.
- **Delivery:** ship in small batches behind feature flags; agree a definition of done that includes analytics events, accessibility checks and support readiness; measure the outcome after release and feed the result back into the opportunity tree.
- **Process choice:** Scrum (fixed sprints, roles) suits teams needing cadence; Kanban (WIP limits, flow metrics) suits continuous, interrupt-heavy work; Shape Up (six-week cycles, fixed appetite) suits teams that want bounded bets. Agile is the umbrella, not an alternative to these.

### Prioritisation: which method, and when it misleads

| Method | How | Use when | Misleads when |
|---|---|---|---|
| **RICE** (Intercom) | (Reach × Impact × Confidence) ÷ Effort. Reach = people per period; Impact 3/2/1/0.5/0.25; Confidence 100/80/50%; Effort in person-months | Comparing many similar-sized items in one product area | Impact and confidence are guessed; it favours small, measurable tweaks and penalises strategic bets; score precision is false |
| **MoSCoW** (Clegg, DSDM) | Must / Should / Could / Won't (this time) against a fixed timebox | Scoping a fixed-date release | Everything becomes a Must; without a capacity limit it does not prioritise |
| **Kano** (Kano et al., 1984) | Paired functional and dysfunctional questions per feature; classify as Must-be, One-dimensional (performance), Attractive, Indifferent or Reverse | Deciding the mix of basics versus delighters | Categories drift over time (delighters become Must-be); needs real survey responses, not team guesses |
| **Cost of delay / WSJF** (Reinertsen; SAFe's WSJF) | Cost of delay ÷ duration. In SAFe, CoD = user-business value + time criticality + risk reduction/opportunity enablement | Sequencing work where timing matters (deadlines, market windows, decaying value) | Relative scores get gamed; duration estimates are weak; does not tell you whether an item is worth doing at all |
| **Opportunity scoring** (Ulwick, Outcome-Driven Innovation) | Survey importance and satisfaction per outcome; opportunity = importance + max(importance − satisfaction, 0) | Finding underserved needs in an existing market | Needs a good outcome statement list and a decent sample; weak for new categories customers cannot imagine |
| **Value vs effort 2×2** | Plot quick wins, big bets, fill-ins, money pits | A fast first cut in a workshop | Both axes are opinions; it hides dependencies and risk |

**RICE mini-example:** CSV import reaches 2,000 users a quarter, impact 1, confidence 80%, effort 2 person-months → 800. SSO reaches 300 admins, impact 3, confidence 50%, effort 4 → 112.5. RICE says import first; strategy may still say SSO if enterprise deals are the quarter's outcome. Say which wins and why.

**Kano classification:** ask "How would you feel if the product had X?" and "…did not have X?" (like / expect it / neutral / can live with it / dislike). Like + dislike = One-dimensional; like + neutral or live-with = Attractive; expect or neutral + dislike = Must-be; neutral + neutral = Indifferent; dislike when present = Reverse. Classify by the most frequent answer per segment.

Rules for any method: score after discovery, not instead of it; write down the reason behind each score; re-score when evidence changes; let strategy override the score and say so openly.

### Roadmaps
- **Outcome-based roadmap:** rows are outcomes or problems to solve, each with a metric; solutions appear only as current bets. Use it with empowered teams and leadership who accept uncertainty.
- **Now / Next / Later** (Janna Bastow, ProdPad): Now = committed and in progress, well defined; Next = shaped, likely; Later = problems we expect to tackle, fuzzy. Add a confidence level per item. No dates beyond Now, unless they are real external deadlines.
- **Theme-based roadmap:** group work under strategic themes (for example, "self-serve onboarding", "enterprise readiness") per horizon, each tied to an outcome. Good for executives and cross-team alignment.
- **Date-driven feature lists:** use only for fixed external commitments (regulation, contracts, events), and mark them as such.
- **Communication:** one roadmap, several views. Executives: themes, outcomes, investment split. Sales and customer success: what problems are being solved, with explicit "not a commitment" wording and no dates for Later. Engineering: Now/Next detail, dependencies and technical work. Always publish a "what we are not doing" list and the date of the next review.
- **Governance:** review the roadmap on a fixed cadence (often quarterly, aligned with outcome or OKR setting); log what moved and why. Show dependencies between teams explicitly, and reserve visible capacity for technical debt and reliability work rather than hiding it.

### Product metrics
- **North Star metric** (popularised by Sean Ellis and Amplitude's North Star playbook): one metric that captures value delivered to customers and leads revenue, broken into 3–5 input metrics teams can move. *Caveats:* a single metric can be gamed or hide harm (time-on-site rewarding compulsive use); pair it with counter-metrics (quality, retention, complaints, trust) and revisit it when strategy changes.

| Product | Possible North Star | Counter-metric |
|---|---|---|
| Team collaboration SaaS | Weekly active teams completing a shared task | Support tickets per active team |
| Marketplace | Successful transactions per week | Dispute or refund rate |
| Learning app | Learners completing a lesson in 3 of the last 7 days | Course completion and opt-out rate |

- **HEART** (Rodden, Hutchinson and Fu, Google, 2010): Happiness, Engagement, Adoption, Retention, Task success. Use the **Goals → Signals → Metrics** process for each chosen dimension. Best for UX-level and feature-level measurement.
- **AARRR "pirate metrics"** (Dave McClure, 2007): Acquisition, Activation, Retention, Referral, Revenue. Use to find the leakiest funnel stage. It is a funnel view; it says nothing about why users drop off.
- Prefer cohort retention curves over totals; define "active" by the core value action, not by log-in.

### PRD and one-pager shapes
- **One-pager / problem brief:** problem, who has it and evidence, outcome metric, why now, non-goals, risks (four risks), open questions. Write this before any solution detail.
- **Shape Up pitch** (Ryan Singer, Basecamp): problem, appetite (time budget, not estimate), solution sketch, rabbit holes, no-gos.
- **Amazon PR/FAQ ("working backwards"):** a future press release plus customer and internal FAQs. Good for testing whether the value is clear before building.
- **Lean PRD:** context, goals and non-goals, user stories or jobs, acceptance criteria, metrics and counter-metrics, release plan, launch risks. Keep requirements traceable to the outcome.

## Idea-generation moves

- **"What outcome, for whom, measured how?"** Rewrite every feature request in this form before discussing it.
- **Three solutions per opportunity.** Never compare one idea against doing nothing.
- **Kill the roadmap item.** "If we removed this, which outcome would suffer, and how would we know?"
- **Riskiest-assumption first.** "Of the four risks, which one would kill this? What is the cheapest test this week?"
- **Pre-mortem.** "It is a year from now and the launch failed. Why?" Turn each cause into a risk or a discovery task.
- **Switch stage.** "If we were pre-product-market fit, what would we stop measuring? If we were mature, what would we stop building?"
- **Challenge the premise.** "Is this a product problem at all, or a pricing, sales, onboarding or policy problem? Would a concierge test or a manual workaround answer it before we build?"

## Challenge and pitfalls

- **Feature factory:** shipping volume measured instead of outcomes; no one checks whether shipped work moved anything.
- **Stakeholder-driven roadmaps:** the loudest customer or the latest sales deal sets the plan. Ask for the evidence and the size of the segment.
- **Roadmap as sales commitment:** dated feature promises to customers remove the room to learn. Separate commitments from intentions in writing.
- **Discovery theatre:** interviews that pitch the idea, or "validation" sought after the decision is already made.
- **Score worship:** RICE or WSJF numbers presented to one decimal place give false precision; the inputs are estimates.
- **Vanity metrics:** sign-ups, page views and cumulative totals that only go up.
- **Ignoring viability:** legal, privacy, accessibility and support costs surfaced after build.
- **Red-team question:** "Which item on this roadmap is there because someone senior wants it, and what evidence would change their mind?"

## Output shapes

- **Strategy-to-roadmap chain:** vision → strategy (diagnosis, guiding policy, actions) → 2–4 outcomes → opportunities → current bets.
- **Opportunity solution tree** as a Mermaid diagram:

```mermaid
flowchart TD
  O["Outcome: trial-to-paid 12% → 18%"] --> P1["Opportunity: can't tell if team uses it"]
  O --> P2["Opportunity: set-up takes too long"]
  P1 --> S1["Weekly usage digest"]
  P1 --> S2["Admin dashboard"]
  P2 --> S3["Template gallery"]
  S1 --> T1["Test: hand-sent digest to 20 admins"]
```
- **Prioritisation table:** item, outcome served, method inputs (for example, Reach, Impact, Confidence, Effort), score, reasoning, evidence source, decision.
- **Now / Next / Later roadmap:**

| Horizon | Outcome / problem | Current bets | Confidence | Metric |
|---|---|---|---|---|
| Now | New teams fail to reach first value | Guided set-up, template gallery | High | Week-1 activation |
| Next | Admins cannot see adoption | Usage digest (being tested) | Medium | Trial-to-paid |
| Later | Enterprise security reviews stall deals | To be discovered | Low | Sales cycle length |

- **Metric tree:** North Star → input metrics → counter-metrics, each with an owner.
- **One-pager** in the shape above, under two pages.
- **User story with acceptance criteria:** "As a [user], I want [capability] so that [outcome]", plus testable criteria.

## Related references

`lean-startup-methodology.md` · `value-proposition-design.md` · `user-research.md` · `ab-testing-integration.md` · `technology-roadmapping.md` · `portfolio-management.md`
