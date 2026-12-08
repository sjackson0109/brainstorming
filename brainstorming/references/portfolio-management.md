# Portfolio Management

> **Load when:** deciding which projects, programmes, products or initiatives to fund, continue, pause or stop: strategic alignment and scoring, selection under capacity limits, stage gates and funding rounds, portfolio balance across risk and time horizons, lean portfolio management, and kill decisions.
> **Not for:** the innovation funnel and venture boards specifically (→ `innovation-pipeline.md`), setting the strategy the portfolio serves (→ `strategic-planning.md`), the case for one investment (→ `business-case-development.md`), technology sequencing over time (→ `technology-roadmapping.md`), people capacity in depth (→ `workforce-planning.md`), buying companies (→ `merger-and-acquisition-analysis.md`).
> **Boundary:** this file covers organisational portfolios of change and product work. It does not cover financial investment portfolios (securities, asset allocation, trading); do not give investment advice.

## Opening questions

Ask one at a time; skip any already answered.

1. **What is the unit in the portfolio?** Projects, programmes, products, epics or business units. Mixing units makes comparison meaningless.
2. **What is the binding constraint: money, key people, delivery capacity or leadership attention?** Select against the real constraint, not the budget alone.
3. **What does the strategy say, in terms you could score against?** If objectives are vague, fix that first (→ `strategic-planning.md`).
4. **How many initiatives are running now, and how many people work on more than two?** Excess work in progress is the commonest portfolio failure.
5. **Who decides, how often, and what has been stopped in the last year?** No recent kills means no real portfolio governance.
6. **Is funding annual and project-based, or ongoing and team- or value-stream-based?** This decides whether stage gates or lean portfolio management fits.

## Frameworks and tools

### Standards and guidance
- **PMI, *The Standard for Portfolio Management*, 4th edition (2017)** is the current published edition; a 5th edition has completed public comment (2026) but was not published at the last check. Core ideas: portfolio strategy, governance, capacity and capability management, stakeholder engagement, value management, risk management.
- **MoP (Management of Portfolios)**, originally from the UK Office of Government Commerce and later AXELOS, now owned by PeopleCert and rebranded as **PRINCE2 Portfolio Management**. It splits work into a **definition cycle** (understand, categorise, prioritise, balance, plan) and a **delivery cycle** (management control, benefits management, financial management, risk management, stakeholder engagement, organisational governance, resource management). Check PeopleCert for the current edition.
- Use either as a checklist of practices; neither tells you which projects to choose.

### Strategic alignment and scoring
1. Agree four to seven criteria tied to strategy (for example strategic fit, financial value, customer value, risk reduction or compliance, capability building, delivery risk, with "mandatory" handled outside the scoring).
2. Define each scale point in words or numbers before scoring.
3. Weight the criteria (sum to 100) with the decision-makers, not the analysts.
4. Score independently, then discuss outliers.
5. Rank, then **sanity-check the top and bottom five** with judgement. Scores support decisions; they do not make them.
Pitfall: weighted sums of ordinal scores create false precision. Run a sensitivity check: does the top ten change if weights move by ±10 points?

### Capacity-constrained selection
- **Value per unit of constraint:** divide each initiative's value by its use of the scarce resource (for example value per specialist-month), rank, and fill capacity top-down. This is a greedy approach to the knapsack problem; check combinations near the cut line by hand.
- **Weighted shortest job first (WSJF):** cost of delay ÷ duration, from Don Reinertsen's work on flow (SAFe uses a relative-estimate variant). Good for sequencing when delay costs differ.
- **Limit work in progress:** fewer initiatives finished faster usually deliver more value than many started. Set an explicit WIP limit per team or value stream.
- **Dependencies and mandatory work** first: regulatory deadlines and enabling platform work take capacity before discretionary choices.

### Stage gates
**When:** discrete projects with high uncertainty and rising spend. **How:** stages separated by gates where decision-makers choose **go, kill, hold or recycle**. Robert Cooper's **Stage-Gate** is the best-known model. Make each gate real: pre-agreed must-meet criteria (kill if not met), should-meet criteria (scored), the evidence required, and the size of the next funding tranche. Hybrid agile versions fund short iterations between gates.

### Lean portfolio management (SAFe)
**When:** ongoing product or platform work in an agile organisation. **How:** SAFe's LPM has three areas: **strategy and investment funding** (fund value streams, not projects; adjust budgets at regular intervals, for example through participatory budgeting), **agile portfolio operations** (coordinate value streams), and **lean governance** (forecasting, spend guardrails, compliance). Large initiatives go through a **portfolio Kanban** as epics with a lean business case and a minimum viable product (MVP) that tests the hypothesis before full funding. **Wrong tool when** the organisation has not organised around value streams; SAFe adoption is a major change in itself.

### Balance: risk and horizons
- **Three horizons** (Baghai, Coley and White, *The Alchemy of Growth*, McKinsey, 1999): H1 defend and extend the core, H2 build emerging businesses, H3 create options for the future. Use it to ask whether anything is in H2 and H3. **Caveat:** it was framed as a time sequence; Steve Blank (HBR, 2019) argues that today all three can arrive at the same speed, so treat horizons as levels of uncertainty, not years.
- **Innovation ambition matrix** (Nagji and Tuff, HBR, 2012): core, adjacent and transformational, with a commonly cited 70/20/10 split. That ratio came from their sample of firms; set your own.
- **Risk-reward bubble chart:** probability of success against value, bubble size for cost, colour for horizon or theme. Look for an empty quadrant or a cluster of low-value, low-risk work.
- Use modern portfolio theory analogies cautiously: projects are not tradable assets with measurable return distributions.

### Kill decisions and sunk-cost bias
- **Sunk-cost effect** (Arkes and Blumer, 1985) and **escalation of commitment** (Staw, 1976): people keep investing because of what has been spent, especially when they made the original decision.
- **Countermeasures:** set kill criteria and review dates at approval; have someone other than the sponsor run the review; ask "knowing what we know now, would we start this today at this cost?"; budget in tranches; celebrate well-taken kills; use reference-class forecasting (Flyvbjerg) to challenge optimistic remaining-cost estimates.
- **Zombie review:** at least once a year, list initiatives with no milestone met in two quarters, no active sponsor, or benefits that no longer match strategy. Each must be stopped, re-scoped or explicitly re-justified.

## Idea-generation moves

- **Start from zero.** "If we built the portfolio from scratch today with this budget and these people, what would be in it?"
- **Stop to start.** "Which three things do we stop to fund the one we most want?"
- **Constraint-first ranking.** "Rank by value per scarce-specialist month, not by total value."
- **Empty-box check.** "Which horizon or strategic theme has nothing in it, and is that a choice?"
- **Pre-agreed kill.** "What would we need to see at the next gate to stop this?"
- **Outside view.** "How did comparable initiatives perform against their business cases?"

## Challenge and pitfalls

- **Everything is priority one.** If the ranking has ties at the top, there is no ranking.
- **Approving more than capacity.** Starting everything slows everything; check total demand against real capacity.
- **Scoring theatre.** Scores reverse-engineered to justify favoured projects. Look for criteria added after scoring.
- **Benefits nobody tracks.** Portfolio decisions without realised-benefit data repeat past optimism.
- **Gates that never kill.** Ask for the gate's kill rate; near zero means it is a reporting step.
- **Investment-portfolio language.** Sharpe ratios and efficient frontiers on internal projects give false rigour.
- **Challenge the premise:** "Is the problem portfolio selection, or that the strategy does not make real choices?"
- **Red-team question:** "If we had to cut 30% of the portfolio tomorrow, what would go, and why is it still running today?"

## Output shapes

- **Portfolio register:** initiative, unit type, strategic theme, horizon, owner, stage, cost to date, cost to complete, capacity used, score, status, next gate date.
- **Scoring matrix:** criteria, weights, scale definitions, scores, rank, sensitivity result.
- **Capacity versus demand chart** by scarce role, per quarter.
- **Bubble chart spec:** axes, bubble size, colour key, data table.
- **Gate criteria card:** must-meet, should-meet, evidence required, decision options, next tranche.
- **Kill review sheet:** initiative, original case, current forecast, "would we start it today?", decision, rationale.

## Related references

`innovation-pipeline.md` · `strategic-planning.md` · `business-case-development.md` · `technology-roadmapping.md` · `workforce-planning.md`
