# Business Case Development

> **Load when:** building, structuring or stress-testing the case for an investment, programme or change. This covers comparing options against a do-nothing baseline, appraising costs and benefits, using the UK Five Case Model, and planning how benefits will be realised.
> **Not for:** building the detailed financial model or stress tests (→ `financial-modelling-stress-testing.md`); acquisitions and deal valuation (→ `merger-and-acquisition-analysis.md`); ranking many projects against each other (→ `portfolio-management.md`); social and environmental impact measurement (→ `impact-measurement.md`); choosing a revenue model (→ `revenue-model-design.md`).
> **Boundary:** public-sector cases in the UK must follow current HM Treasury guidance; check gov.uk for the live version. Discount rates, tax and accounting treatment need finance sign-off.

## Opening questions

Ask one at a time.

1. **What decision is this case for, who makes it, and when?** An approval gate, a funding round or a board vote. The decision-maker's criteria shape everything.
2. **What happens if we do nothing?** Describe the baseline honestly: costs that rise, risks that grow, revenue that erodes. Without a baseline, benefits cannot be measured.
3. **What options have been considered, and which were ruled out early?** A case with one option is a proposal, not an appraisal.
4. **Which benefits are cash, which are non-cash but measurable, and which are strategic?** Who will own each one after go-live?
5. **What discount rate, appraisal period and affordability limit apply?** These are usually set by finance or Treasury rules, not chosen per case.
6. **What has happened to similar projects before?** This is the start of reference-class thinking.

## Frameworks and tools

### Options appraisal
Always appraise at least these four options:

| Option | Purpose |
|---|---|
| **Do nothing / business as usual** | The counterfactual. Every other option is measured against it, even if it is not viable |
| **Do minimum** | The least intervention that meets mandatory needs (legal, safety, end-of-life). Often the real rival to the preferred option |
| **Preferred way forward** | The option the sponsor favours, which must earn its place |
| **One or more alternatives** | Different scope, solution, delivery route, timing or funding |

How to run it: build a long list across dimensions (scope, solution, delivery, implementation, funding). Filter against critical success factors and the objectives. Carry 3–5 options to the short list for full appraisal. The UK Green Book calls this the **options framework**.

### UK HM Treasury Green Book and the Five Case Model
- **Status:** *The Green Book 2026* was published on 5 February 2026 following the 2025 Green Book Review. The review committed to shorter, simpler guidance. The business case guidance was revised in June 2026 and split into separate guides for **projects** and **programmes**. Check gov.uk for the current versions before quoting stage names or templates.
- The 2026 update says spending decisions should not be made by simply picking the highest benefit-cost ratio (BCR). It keeps the Social Time Preference Rate (3.5% real, declining for long horizons) while a review of the rate continues. Flag that the rate may change.

| Case | Question it answers | Session prompt |
|---|---|---|
| **Strategic** | Is there a compelling case for change? | Objectives (SMART), current state, need, scope, constraints, dependencies |
| **Economic** | Which option offers best value for society? | Options appraisal, costs and benefits, risk and optimism-bias adjustments, sensitivity |
| **Commercial** | Is there a viable deal? | Procurement route, market capacity, risk allocation, contract terms |
| **Financial** | Is it affordable? | Funding, cash flow, budget impact, accounting treatment |
| **Management** | Can it be delivered? | Governance, plan, benefits realisation, risk management, assurance, evaluation |

Typical staged build: Strategic Outline Case → Outline Business Case → Full Business Case, with more detail at each stage. The Five Case structure works well for private-sector cases too; just swap "value for society" for value to the firm.

### NPV, IRR and payback

| Measure | Use | Pitfalls |
|---|---|---|
| **NPV** (discounted cash flows minus investment) | Primary decision rule: choose the highest positive NPV among mutually exclusive options | The discount rate is a policy choice; terminal value can dominate; nominal and real values mixed up; inflation counted twice |
| **IRR** | Communicates return to non-finance audiences | Multiple or no IRR with non-conventional cash flows; assumes reinvestment at the IRR; ranks small projects above larger, higher-NPV ones; use MIRR or NPV for ranking |
| **Payback** (simple or discounted) | Liquidity and risk screen | Ignores everything after payback; biased against long-life benefits |
| **Benefit-cost ratio** | Public-sector value for money | Sensitive to whether a cost is treated as negative benefit; not a ranking rule on its own (Green Book 2026) |

Always show results against the do-nothing option, as increments. Run sensitivity on the 3–5 assumptions that drive most of the value, and report **switching values**: how far each assumption must move to flip the decision.

### Optimism bias and reference class forecasting
- **Optimism bias:** appraisers systematically underestimate costs and timescales and overestimate benefits. The Green Book's supplementary guidance gives uplift percentages by project type (from the Mott MacDonald 2002 study). Apply the uplift, then reduce it only with evidence of mitigation.
- **Reference class forecasting** (Flyvbjerg, building on Kahneman and Tversky's planning fallacy): (1) choose a reference class of similar past projects; (2) get the distribution of their cost and schedule overruns; (3) place this project in that distribution and set the budget at the chosen confidence level (for example P80). Flyvbjerg & Gardner's *How Big Things Get Done* (2023) shows that IT and large infrastructure projects have fat-tailed overruns.
- Warn the user about **uniqueness bias**: "our project is different" is the usual reason teams skip the reference class.

### Benefits realisation
- Build a **benefits map** that links each enabling change to business changes, then benefits, then objectives (Ward & Daniel's benefits dependency network).
- Keep a **benefits register** with: benefit, measure, baseline, target, date, owner (a business owner, not the project manager), and whether it is cash-releasing or not.
- Separate **cash-releasing** benefits (budget actually removed) from **non-cash** benefits (time freed). Never count freed time as cash unless headcount or spend falls.
- Plan **post-implementation review and evaluation** at the start. Who measures, when, and against which baseline?

## Idea-generation moves

- **"Make do-minimum win."** Argue the strongest case for the cheapest viable option; the preferred option must beat it.
- **"Halve the scope."** Look for a smaller first stage that delivers most of the benefit and buys an option to expand.
- **"What would the reference class say?"** Estimate this project's overrun from the history of similar projects before looking at the plan.
- **"Switching-value hunt."** Find the one assumption that, if 20% wrong, kills the case.
- **"Who must change behaviour for the benefit to appear?"** Benefits that depend on behaviour change need their own plan.
- **"Pre-mortem."** It is three years later and the case was wrong. Why?

## Challenge and pitfalls

- **Do you need this investment at all?** Sometimes the problem can be fixed by a process, policy or contract change instead.
- **Strategic misrepresentation:** cases written to win approval, not to be right. Ask who benefits if the estimates are optimistic.
- **Double counting:** the same benefit claimed under two headings, or claimed by two business cases.
- **Sunk costs** included in the appraisal. Only future, incremental cash flows count.
- **Precision theatre:** NPVs to the pound on assumptions that are guesses. Show ranges.
- **Benefits with no owner**, or owned by the project team that disbands at go-live.
- **Ignoring optionality:** staged investments have value that static NPV misses. Note it, or use decision trees.
- **Red-team question:** "If the cost doubled and the benefits arrived two years late, which option would we choose?"

## Output shapes

- **Options appraisal table:** do nothing, do minimum, preferred, alternatives × costs, benefits, NPV/BCR, risks, non-monetised factors.
- **Five Case outline** with a one-paragraph answer to each case's key question.
- **Sensitivity table** with switching values, plus a tornado chart of the main drivers.
- **Optimism-bias and reference-class adjustment table:** raw estimate, uplift, adjusted estimate, source.
- **Benefits register and benefits map.**
- **One-page decision summary:** the decision sought, recommended option, why it beats do-minimum, top three risks, and the conditions attached to approval.

## Related references

`financial-modelling-stress-testing.md` · `portfolio-management.md` · `merger-and-acquisition-analysis.md` · `impact-measurement.md` · `decision-tracking.md`
