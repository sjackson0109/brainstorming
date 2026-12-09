# Impact Measurement

> **Load when:** designing or critiquing how a programme, social enterprise, fund, grant or public policy shows the change it causes: theory of change, logic models, indicators, impact claims, SROI, evaluation design, or impact reporting to funders and investors.
> **Not for:** corporate ESG disclosure standards, materiality assessments and climate targets (→ `sustainability-frameworks.md`), statistical test design for a single product change (→ `ab-testing-integration.md`, `hypothesis-testing.md`), the investment case for a project (→ `business-case-development.md`), recording and reviewing internal decisions (→ `decision-tracking.md`).
> **Boundary:** public impact claims can be regulated (e.g. UK FCA anti-greenwashing rule for authorised firms, in force since 31 May 2024; consumer-protection law on green and social claims). Flag legal review before publishing claims.

## Opening questions

Ask one at a time; skip any already answered.

1. **What change, for whom, is this meant to cause?** Name the people or ecosystem and the outcome, not the activity ("young people sustain jobs for 12 months", not "we run training").
2. **Who will use the evidence, and for what decision?** Continue or stop, scale, raise funding, satisfy a regulator, or learn. A funder report and a scale-up decision need very different rigour.
3. **What would have happened anyway?** If nobody can answer, attribution is the gap to work on first.
4. **What data exists today, and what can you afford to collect?** Admin records, surveys, linked public data, partner data. Budget sets the feasible design.
5. **How long until the outcome could show up?** Short-term proxies may be all you can measure within a funding cycle; say so openly.
6. **Who could be harmed, displaced or left out?** Negative and unintended effects belong in the frame from the start.

## Frameworks and tools

### Theory of change and logic model
Use a **theory of change** to explain *why* activities should produce change; use a **logic model** to lay out the chain for measurement. Build it backwards:

| Column | Question | Example (employment programme) |
|---|---|---|
| Impact | What long-term change do we contribute to? | Lower youth unemployment in the area |
| Outcomes (long/medium/short) | What changes for people, in what order? | Sustained job at 12 months ← job offer ← interview skills, confidence |
| Outputs | What do we deliver, countably? | 200 participants complete 6 sessions |
| Activities | What do we do? | Coaching, employer placements |
| Inputs | What do we use? | Staff, funding, employer partners |
| **Assumptions** | What must be true for each arrow to hold? | Employers are hiring; participants can travel |
| **Indicator and source** | How will we know, from where, how often? | Payroll-linked records at 6 and 12 months |

Rule: every arrow gets an assumption, and the riskiest assumptions get indicators too. **Outputs are not outcomes**: "200 trained" is an output; "120 still employed at 12 months, against 80 in a comparison group" is an outcome claim.

### Five dimensions of impact (IMP norms, now stewarded by Impact Frontiers)
Developed by the Impact Management Project (2016–2021) through a practitioner consensus; since the IMP wound down in 2021 the norms are maintained by **Impact Frontiers** (revised after a 2024 equity review). For each material outcome, answer:
- **What:** which outcome, is it positive or negative, and how important is it to the people affected?
- **Who:** which stakeholders, and how underserved were they before?
- **How much:** scale (how many), depth (how much change) and duration (how long).
- **Contribution:** how much is due to you versus what would have happened anyway?
- **Impact risk:** what is the chance the impact differs from expectation (evidence, external, execution, drop-off risks)?
Pair with the **ABC classification**: Act to avoid harm, Benefit stakeholders, Contribute to solutions. Use it to stop an "avoid harm" activity being marketed as a solution.

### IRIS+ (GIIN)
The Global Impact Investing Network's catalogue of standard indicators and Core Metrics Sets, organised by impact theme and aligned to the five dimensions and SDGs. Use it to **pick** comparable indicators, not to define your theory of change. It is a metrics catalogue, not a standard you can be certified against.

### Social Return on Investment (SROI)
Monetises outcomes to give a ratio of social value to investment. Guidance and principles: Social Value International / Social Value UK (Principles of Social Value). Run it as:
1. Scope and involve stakeholders. 2. Map outcomes (from the logic model). 3. Evidence outcomes and attach financial proxies (e.g. from the HACT/Social Value Bank or government unit-cost databases; state the source). 4. Adjust: **deadweight** (would have happened anyway), **attribution** (share due to others), **displacement** (moved, not created), **drop-off** (decay over years). 5. Calculate, discount, run sensitivity. 6. Report and verify.

**Critiques to raise:** ratios invite cross-organisation comparison they cannot support; financial proxies vary by orders of magnitude; deadweight is often guessed; a single "£4 per £1" headline hides wide uncertainty. Use SROI to structure thinking about value; present ranges and the sensitivity table, never a lone ratio.

### Counterfactuals, attribution and contribution
- **Attribution** asks "how much of the change did we cause?" and needs a counterfactual (comparison group, baseline trend, or modelled estimate).
- **Contribution analysis** (John Mayne) suits complex settings where attribution is impossible: set out the theory of change, gather evidence on each link, test rival explanations, and build a "reasonable contribution story" that you revise as evidence arrives.
- Other theory-based options: process tracing, realist evaluation ("what works, for whom, in what circumstances"), Qualitative Comparative Analysis.

### Evaluation design chooser

| Situation | Design | Watch for |
|---|---|---|
| You control who gets the intervention; ethical to randomise or ration | **RCT** (individual or cluster); waitlist or phased rollout | Spillovers, attrition, small samples, external validity |
| Rollout by eligibility score or cut-off | **Regression discontinuity** | Only estimates effect near the cut-off |
| Comparison areas or cohorts with pre-data | **Difference-in-differences** | Parallel-trends assumption |
| Rich data on who joined | **Matching / propensity scores** | Unobserved differences (motivation) |
| One unit (a city, a policy) | **Synthetic control**, interrupted time series | Concurrent shocks |
| Complex, adaptive, many causes | **Theory-based** (contribution analysis, realist) | Confirmation bias; test rivals explicitly |

### UK Magenta Book (HM Treasury)
Central-government guidance on evaluation; companion to the Green Book (appraisal). Revised edition published **May 2026** (first major revision since 2020), adding value-for-money, test-and-learn, place-based evaluation and guidance on responsible AI use in evaluation. Use its split of **process, impact and value-for-money evaluation**, and plan evaluation at design stage, not afterwards. Check GOV.UK for the current version before quoting detail.

### Also useful
- **OECD DAC evaluation criteria** (revised 2019): relevance, coherence, effectiveness, efficiency, impact, sustainability. Good checklist for evaluation questions.
- **Outcomes Star**, **Most Significant Change**, **Outcome Harvesting**: participatory or qualitative methods when outcomes are hard to predefine.

### Link to ISSB and CSRD
These are **enterprise sustainability disclosure** regimes, not programme impact evaluation; do not conflate them.
- **ISSB IFRS S1 and S2** (effective for periods from 1 Jan 2024 where adopted by a jurisdiction): sustainability-related financial disclosures, i.e. how sustainability affects the company (financial materiality).
- **EU CSRD/ESRS**: double materiality (impact and financial). Scope narrowed by the Omnibus I Directive (EU) 2026/470 (in force 18 March 2026) to undertakings with more than 1,000 employees and more than €450m turnover; simplified ESRS are being revised. Check current status and national transposition.
- An impact measurement system can feed the "impact materiality" side of ESRS; send disclosure questions to `sustainability-frameworks.md`.

## Idea-generation moves

- **"Delete the activity."** If the programme stopped tomorrow, which outcome would fall first and by how much? That is the outcome to measure.
- **Arrow audit.** For each arrow in the logic model ask "what is the evidence this link holds elsewhere?" and mark weak links as learning priorities.
- **Find a natural comparison.** Waiting lists, oversubscription, phased rollout, eligibility cut-offs or neighbouring areas often give a counterfactual for free.
- **Ask the people affected.** "What changed for you, and what else helped?" surfaces outcomes, negative effects and rival causes.
- **One metric per dimension.** Pick a single indicator for each of What, Who, How much, Contribution and Risk before adding more.
- **Price the evidence.** Compare the cost of a stronger design with the cost of scaling something that does not work.
- **Challenge the premise:** "Do you need to *measure impact*, or to *manage* it? Would a cheaper monitoring system plus one good external evaluation serve the decision better than a permanent impact dashboard?"

## Challenge and pitfalls

- **Outputs dressed as outcomes.** Counting people reached, sessions run or money deployed is not impact.
- **No counterfactual.** Before-and-after change is not effect; regression to the mean and background trends fake success.
- **Survivorship and selection.** Measuring only completers or the most motivated participants inflates results.
- **Impact washing.** Selective metrics, cherry-picked case studies, claiming whole-sector change as your own, ignoring negative impacts, or labelling "avoid harm" as "contribute to solutions". Test claims against the five dimensions.
- **Precise-looking SROI ratios** with unexplained proxies and no sensitivity analysis.
- **Measurement burden** on frontline staff and beneficiaries that crowds out delivery or excludes people who cannot complete surveys.
- **Goodhart's law.** Once an indicator is a target (payment by results), expect gaming and creaming of easy cases.
- **Red-team question:** "If a sceptical evaluator had our data, what is the most likely alternative explanation for this result, and what would it take to rule it out?"

## Output shapes

- **Logic model table** with assumptions and indicator columns (as above), or a Mermaid flowchart from inputs to impact with assumptions as notes.
- **Indicator matrix:** outcome, indicator, baseline, target, data source, frequency, owner, five-dimension tag, known limitations.
- **Five-dimensions profile** per material outcome, with an ABC classification.
- **Evaluation plan:** questions, design and counterfactual, sample, data, timeline, ethics, budget, how findings feed decisions.
- **SROI summary:** value map, proxies with sources, deadweight/attribution/displacement/drop-off rates, ratio as a range with sensitivity table.

## Related references

`sustainability-frameworks.md` · `hypothesis-testing.md` · `ab-testing-integration.md` · `business-case-development.md` · `decision-tracking.md`
