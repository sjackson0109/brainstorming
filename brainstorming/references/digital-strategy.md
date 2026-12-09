# Digital Strategy

> **Load when:** setting or challenging an organisation's digital or AI strategy: deciding whether digital should change the business model or improve efficiency, building digital capabilities and a product operating model, prioritising a data, AI and GenAI use-case portfolio, sequencing legacy modernisation, or measuring the value of digital investment.
> **Not for:** cloud migration planning (→ `cloud-migration.md`), data platform and modelling design (→ `data-architecture.md`), EU AI Act obligations (→ `eu-ai-act-compliance.md`), the people side of transformation (→ `change-management-psychology.md`), multi-sided platform design (→ `platform-strategy.md`), technology sequencing in detail (→ `technology-roadmapping.md`).

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What outcome must change, for whom?** Customer experience, cost to serve, speed to market, a new revenue stream, risk. "Become digital" is not an outcome.
2. **Is this business-model change or efficiency?** Changing how you create and capture value needs different governance, funding and patience than automating today's model.
3. **What is the binding constraint?** Legacy systems, data quality, skills, funding model, decision rights or culture. Strategy should attack the constraint, not the wish list.
4. **What can competitors or new entrants do digitally that you cannot?** Name it specifically, such as onboarding in minutes or pricing in real time.
5. **How is technology funded and governed today?** Annual projects with a business case, or persistent product teams with outcome budgets? This predicts what will stall.
6. **What AI is already in use, officially and unofficially?** Shadow GenAI use is both a risk register item and a demand signal.

## Frameworks and tools

### Business-model change versus efficiency
- **Weill and Woerner (MIT CISR, *What's Your Digital Business Model?*, 2018):** place the business on two axes: knowledge of the end customer (partial ↔ complete) and business design (value chain ↔ ecosystem). The four models are **Supplier**, **Omnichannel**, **Modular producer** and **Ecosystem driver**. Ask where you are now, where you want to be in five years, and which move is credible. Moves change data, partnerships and economics, not just IT.
- Test every initiative: does it change **what** we sell, **to whom**, or **how we earn** (model change)? Or does it change **how well** we do the same thing (efficiency)? Fund and govern the two portfolios differently.

### Capability building
- **Westerman, Bonnet and McAfee (*Leading Digital*, 2014):** digital capability (customer experience, operations, business model) × leadership capability (vision, engagement, governance). Firms strong on both are "digital masters". Score both axes; most firms over-invest in tools and under-invest in leadership.
- **Ross, Beath and Mocker (*Designed for Digital*, 2019):** five building blocks. These are **shared customer insights**, an **operational backbone**, a **digital platform** (reusable business, data and technology components), an **accountability framework** (who owns which digital components and outcomes) and an **external developer platform**. Rate each 1–5. A weak operational backbone is the usual reason pilots will not scale.

### Operating model: product teams
- Move from projects (temporary, output-funded) to **persistent, cross-functional product teams** that own outcomes (Cagan, *Transformed*, 2024).
- Design teams with **Team Topologies** (Skelton and Pais, 2019): stream-aligned, platform, enabling and complicated-subsystem teams. Manage cognitive load and interaction modes.
- Fund by outcome or value stream, reviewed quarterly, rather than annual project business cases.
- Measure delivery capability with the **DORA metrics**: deployment frequency, lead time for changes, change failure rate and time to restore (Forsgren, Humble and Kim, *Accelerate*, 2018).
- Org design specifics → `organisational-design.md`.

### Where to build, buy or outsource: Wardley mapping
Map the user need → the value chain of components → each component's evolution (genesis, custom-built, product, commodity). **Build** in genesis and custom areas that differentiate. **Buy** products. **Consume** commodities as utilities (SaaS, cloud; → `cloud-migration.md`). Use the map to spot inertia, such as custom-building a commodity.

### Data and AI strategy
- Start from decisions and processes that data or AI would change, not from the data lake.
- Name the **data products** each use case needs, their owners and quality thresholds (→ `data-architecture.md`).
- Separate **foundations** (data quality, access, identity, security, platform), which are shared, from **use cases**, which are funded by value.

### GenAI and AI use-case portfolio
Score every candidate on three axes, 1–5, with evidence:

| Axis | Questions |
|---|---|
| **Value** | Which KPI moves, by how much, for how many users or transactions? Revenue, cost, risk or experience? |
| **Feasibility** | Data available and permitted? Accuracy needed versus achievable? Integration into the workflow? Skills? Unit cost of inference at scale? |
| **Risk** | Harm if wrong (customer, safety, financial)? Personal data? IP and confidentiality? Regulatory classification under the EU AI Act (→ `eu-ai-act-compliance.md`) and sector rules? Reputational risk? |

Rules:
- Prioritise high value × high feasibility × manageable risk.
- High value with high risk needs a **human-in-the-loop design** and a governance gate, not a ban.
- Use **error tolerance** as a key filter. Drafting, summarisation, search and coding assistance tolerate errors with review. Autonomous decisions about people or money do not.
- For **agentic AI** (systems that take actions), add questions on permission scope, audit logging, rollback and cost controls.
- Keep a mixed portfolio: a few **workflow redesigns** (where value concentrates), many low-risk **productivity tools**, and one or two **new-offering bets**.
- Build versus buy: buy horizontal productivity tools. Build or customise where proprietary data or workflow is the differentiator.

### Legacy modernisation
- Classify systems by business value × technical health (keep, invest, migrate, retire). Gartner's **pace-layered** view (systems of record, differentiation and innovation) helps set different change speeds.
- Prefer incremental replacement, the **strangler fig** pattern (Fowler): route capability by capability to new services behind a stable interface. Avoid "big bang" core replacement unless there is no alternative.
- Pay down technical debt where it blocks priority outcomes, not everywhere.

### Sequencing
McKinsey's **Three Horizons** (Baghai, Coley and White, 1999): H1 defend the core, H2 build emerging businesses, H3 create options. Use it to balance the portfolio, not as a timeline. All three run in parallel. Steve Blank (HBR, 2019) argues that in fast markets the horizons compress, so H3 threats can arrive on an H1 timescale.

### Measuring value
- Set a **benefits map**: initiative → capability → behaviour change → KPI → financial outcome, with an owner per KPI.
- Track leading indicators (adoption, cycle time, DORA metrics, AI acceptance and override rates) and lagging indicators (revenue, cost to serve, NPS, losses).
- Baseline before launch; use control groups or staged rollout where possible (→ `ab-testing-integration.md`).
- Stop or pivot initiatives that miss their adoption signal; sunk cost is not a reason to continue.

## Idea-generation moves

- **"Delete the process."** Before automating a step, ask whether a digital model removes it entirely.
- **"Customer in one sentence."** Describe the experience a customer would get if you were born digital. Work backwards to the gap.
- **"Which decision gets better?"** For each AI idea, name the decision, who makes it now and how often.
- **"Shadow AI is demand."** Survey unofficial tool use and turn the top patterns into sanctioned, governed services.
- **"Map, then fund."** Wardley-map one value chain and move one custom-built commodity to a utility to release funds.
- **"One team, one outcome."** Pilot the product operating model on a single value stream before reorganising everything.
- **"Competitor in 2030."** Imagine a digital-native entrant with your licences. What do they not need that you pay for?

## Challenge and pitfalls

- **Technology-first transformation.** Tools without an outcome, process change or owner produce shelfware.
- **Digital as a department.** A separate digital unit that cannot change the core creates two speeds and no transformation.
- **Pilot purgatory.** Many proofs of concept, few scaled. Usual causes: no operational backbone, no data products, no product owner, no budget for scale.
- **AI before data foundations.** Models amplify bad data; GenAI on poorly governed content leaks or hallucinates.
- **Ignoring run costs.** GenAI inference, cloud and licence costs grow with usage. Model unit economics before scaling.
- **Counting outputs.** "Number of AI use cases" or "apps launched" are not value.
- **Change underestimated.** Adoption is the bottleneck (→ `change-management-psychology.md`).
- **Red-team question:** "If we stopped this programme tomorrow, which customer or P&L number would get worse within a year?"

## Output shapes

- **Digital ambition statement:** target business model (Weill and Woerner quadrant), three outcomes, constraint to attack.
- **Capability heatmap:** five building blocks and the Leading Digital axes, current versus target.
- **AI use-case portfolio:** value × feasibility × risk scores, tier (workflow redesign / productivity / new offering), governance gate, owner.
- **Wardley map** of one value chain with build/buy/consume decisions.
- **Product operating model sketch:** value streams, team types, funding cadence, metrics.
- **Modernisation roadmap:** system classification and strangler sequence.
- **Benefits map** with KPI owners and baselines.

## Related references

`cloud-migration.md` · `data-architecture.md` · `eu-ai-act-compliance.md` · `change-management-psychology.md` · `technology-roadmapping.md`
