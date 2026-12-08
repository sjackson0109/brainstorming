# Financial Modelling and Stress Testing

> **Load when:** building, reviewing or stress-testing a financial model: three-statement and driver-based models, model structure and review, sensitivity and tornado analysis, scenario, reverse and Monte Carlo stress tests, covenant, liquidity and runway headroom, regulatory stress-testing context and model risk governance.
> **Not for:** the investment case and option appraisal (→ `business-case-development.md`), deal valuation and synergies (→ `merger-and-acquisition-analysis.md`), building the forecast itself (→ `forecasting-and-prediction-models.md`), qualitative or exploratory scenario design (→ `scenario-modelling.md`, `strategic-foresight.md`), enterprise risk process and appetite (→ `risk-management-frameworks.md`).
> **Boundary:** regulatory capital, liquidity, accounting (IFRS 9 ECL, going concern) and covenant interpretation need qualified finance, audit and legal sign-off. Supervisory regimes change every cycle: give dates and tell the user to check the regulator's current publications.

## Opening questions

Ask one at a time; skip any already answered.

1. **Which output must survive the stress?** Cash and runway, a covenant (leverage, interest cover, minimum liquidity), a regulatory ratio (CET1, LCR), a dividend, or a credit rating. This sets the model's spine.
2. **Who are you: a corporate, a bank or insurer, a fund, or a public body?** Corporates care about liquidity and covenants; banks and insurers work inside supervisory regimes (ICAAP/ILAAP, ORSA).
3. **What is the headroom today, in units?** "Leverage 2.6x against a 3.5x covenant" or "£4m undrawn RCF plus £2m cash against £1.1m monthly burn". If nobody knows, start there.
4. **Which 3–5 drivers move the answer most?** Volume, price, margin, working-capital days, rates, FX, default rates. And which of them move together in a crisis?
5. **Does a model exist, and who built it?** Review before rebuilding; ask whether it balances, whether cash ties to the bank, and whether anyone other than the author has checked it.
6. **What decision does the stress test feed?** Refinancing, cost programme, hedging, capital raise, board risk appetite or a regulatory submission.

## Frameworks and tools

### Three-statement, driver-based models
- **Link the statements:** P&L → retained earnings on the balance sheet; cash flow derived from P&L plus balance-sheet movements; closing cash = balance-sheet cash. A balance check of zero on every period is non-negotiable.
- **Model drivers, not outputs.** Revenue = customers × conversion × price; working capital = debtor, creditor and stock days; capex from a fixed-asset schedule. Stress the drivers, never type over the outputs.
- **Separate operating, financing and tax schedules** (debt waterfall with interest, repayments, fees and covenant tests; tax with losses carried forward).
- **Monthly or quarterly for liquidity, annual for strategy.** Annual models hide intra-year cash troughs, seasonal working capital and covenant test dates.
- **13-week cash flow** for distressed or tight-liquidity situations: receipts and payments, built bottom-up, reconciled weekly to the bank.

### Model structure standards
| Standard | Use it for | Core rules |
|---|---|---|
| **ICAEW Financial Modelling Code** (first issued 2018; check ICAEW for the current edition, a 2024 version exists) | A principles-level review checklist acceptable to UK finance teams and auditors | Clear purpose and scope, separate inputs, calculations and outputs, consistency, transparency, documentation, and checks |
| **FAST Standard** (Flexible, Appropriate, Structured, Transparent; maintained by the FAST Standard Organisation; check the current version) | Detailed build rules, common in project finance | One formula per row, consistent columns across time, short formulas, no hard-codes in calculations, flows from left to right and top to bottom |
| **ICAEW Twenty principles for good spreadsheet practice** | Lighter, any spreadsheet | Planning, structure, review and change control |

Pick one and apply it consistently; the specific standard matters less than having one.

### Sensitivity and tornado analysis
1. List candidate drivers with a base value and a **plausible low and high** (justify each from history, contracts or peers, not ±10% for everything).
2. Flex one driver at a time; record the change in the target output.
3. Sort by swing and draw a tornado. The top three bars are where to spend diligence, hedging and management attention.
4. Add **breakeven values**: "How far can volume fall before the covenant breaches?" A breakeven expressed as a % fall is more useful than a table of outputs.
5. Use two-way data tables for pairs that interact (price × volume, rate × leverage).
Limits: one-at-a-time ignores correlation; it is a diagnostic, not a stress test.

### Scenario stress testing
1. Write 3–4 **coherent narratives**: base, adverse, severe-but-plausible, and optionally a specific event (loss of the largest customer, cyber outage, rate shock).
2. Translate each narrative into **consistent driver paths** over time (a recession moves volume, bad debts, debtor days and rates together).
3. Calibrate severity against history (2008–09, 2020, 2022 rate and energy shocks, your own worst year) or a published supervisory scenario.
4. Run with **no management action first**, then add credible, timed, owned management actions (capex deferral, cost cuts, RCF draw, dividend stop) and show both.
5. Report headroom by period for each scenario, and the trough date.

### Reverse stress testing
Start from failure and work backwards: "What combination of events makes us breach the covenant, run out of cash or become non-viable?" Steps: define failure precisely → solve for the driver values that cause it (goal seek or a grid) → write the narrative that would produce those values → judge its plausibility → decide what to do and what to watch. UK-regulated firms have explicit reverse stress-testing expectations (PRA, FCA); for corporates it is the best single test of resilience.

### Monte Carlo simulation
Use when several uncertain drivers combine and the decision depends on the tail (probability of breach, P10/P90 cash). How: assign a distribution per driver from data or calibrated ranges, specify **correlations explicitly**, run enough iterations for stable tail estimates, and report the distribution of the target output plus the probability of crossing the threshold.
Caveats: outputs are only as good as the input distributions and correlations; normal distributions understate fat tails; correlations rise towards 1 in a crisis; a precise-looking "4.7% chance of breach" invites false confidence. Always pair it with named narrative scenarios.

### Covenant and liquidity headroom
- Map every covenant: definition (read the facility agreement; EBITDA definitions differ), test frequency, test date, cure rights and equity-cure limits.
- Compute headroom as both a ratio gap and the **EBITDA or cash fall that causes breach**.
- Liquidity: cash plus committed undrawn facilities, minus minimum operating cash and restricted cash. Watch maturities, springing covenants and RCF clean-down clauses.
- Liquidity kills before solvency: a profitable firm can fail on a working-capital swing.

### Regulatory stress-testing context (dated; check current publications)
- **UK:** Bank of England/PRA Bank Capital Stress Test, run every other year from 2025 (results published December 2025; next expected 2027). Firms also run ICAAP and ILAAP stress and reverse stress tests; insurers run ORSA under Solvency UK.
- **EU:** EBA EU-wide stress test, biennial. The 2025 results came out on 1 August 2025. The 2027 exercise starts in January 2027 with a reduced data request and climate risk built in. Insurers run ORSA under Solvency II.
- **US:** Federal Reserve supervisory stress test (DFAST/CCAR) for large banks, published annually in June (2026 results: 24 June 2026). Reforms such as averaging results over two years and consulting on scenarios and models were in progress in 2026; check their status.
- **Corporates:** IFRS 9 expected credit loss uses multiple forward-looking scenarios, and going-concern and viability statements (UK Corporate Governance Code) need a stress and reverse stress basis.

### Model risk governance
- **US:** Fed **SR 26-2** (17 April 2026; OCC Bulletin 2026-13, FDIC FIL-15-2026) superseded SR 11-7 and SR 21-8. It is more principles-based and materiality-driven, aimed mainly at banking organisations over $30bn in assets. Check the effective date and detail in the primary text.
- **UK:** **PRA SS1/23** Model risk management principles for banks (effective 17 May 2024). Five principles: model identification and risk classification; governance; model development, implementation and use; independent validation; risk mitigants.
- Core practice for any organisation: a model inventory, materiality tiering, independent review proportional to tier, documented assumptions and limitations, change control, and performance monitoring (back-testing against actuals).

### Model review checklist
- [ ] Balance sheet balances every period; cash ties to the cash flow and the bank.
- [ ] No hard-coded numbers inside formulas; all inputs on input sheets, labelled with source and date.
- [ ] Signs, units and periods are consistent (thousands vs millions, monthly vs annual rates).
- [ ] Covenant definitions match the facility agreement.
- [ ] Circularity (interest on average cash) is intentional, switchable and stable.
- [ ] Scenarios switch from one control cell; base case reproduces after switching back.
- [ ] Error checks are summarised on one sheet and all clear.
- [ ] Someone other than the builder has reviewed it; the version and change log are current.

## Idea-generation moves

- **"What breaks first?"** Rank cash, covenants, ratings and the regulatory ratio by how soon each fails under the adverse case.
- **Correlate the stresses.** "In the scenario where revenue falls 20%, what happens to debtor days, supplier terms and our lender's appetite?"
- **Reverse to a number.** "Volume can fall 18% before breach. When did it last fall that much, and what were the early signs?"
- **Management-action audit.** For each action, ask: how fast, who decides, what does it cost, and does it work in every scenario?
- **Borrow the regulator's scenario.** Use the latest published BoE, EBA or Fed adverse paths as a calibrated, defensible starting point.
- **Second-order effects.** Customer failures, supplier demands for prepayment, insurer withdrawal, key-staff departure.

## Challenge and pitfalls

- **Challenge the premise:** "Is a bigger model the answer, or do you need a 13-week cash forecast and a clear covenant map?" Complexity often hides the one number that matters.
- **Stress too mild.** Adverse cases of −5% that never threaten anything are comfort exercises. Compare with your worst historical year.
- **Independent shocks.** Stressing drivers one at a time misses the combination that kills.
- **Heroic management actions.** Cost cuts that land instantly and in full; assume delay and partial delivery.
- **Annual granularity** hiding an intra-quarter cash trough or a test date.
- **Spreadsheet error.** Studies by the European Spreadsheet Risks Interest Group (EuSpRIG) document frequent, material spreadsheet errors; review is not optional.
- **Model used beyond its purpose.** A budgeting model repurposed for a refinancing without review.
- **Red-team question:** "Which plausible event in the next 18 months takes us below minimum liquidity, and would we see it coming at least 13 weeks before?"

## Output shapes

- **Driver tree** (Mermaid) from the target output to its drivers, with the stressed drivers highlighted.
- **Tornado chart** with low and high values, sources and breakeven points.
- **Scenario matrix:** scenarios × driver paths × outputs (cash, headroom, ratio) by period, with and without management actions.
- **Headroom table:** covenant, definition, threshold, base, adverse, severe, breakeven driver move, test date.
- **Reverse stress-test note:** failure definition, causal narrative, plausibility, early-warning indicators, pre-agreed actions.
- **Model review log:** finding, severity, location, fix, owner, status.

## Related references

`business-case-development.md` · `forecasting-and-prediction-models.md` · `scenario-modelling.md` · `risk-management-frameworks.md` · `merger-and-acquisition-analysis.md`
