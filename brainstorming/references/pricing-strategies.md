# Pricing Strategy

> **Load when:** setting, restructuring or raising prices; choosing a price metric or packaging tiers; researching willingness to pay; fixing discount leakage; or checking whether a pricing practice is lawful and fair.
> **Not for:** choosing how the business makes money in the first place (subscription vs marketplace vs licensing, unit economics) (→ `revenue-model-design.md`); capacity and inventory yield in depth (→ `yield-optimisation.md`); multi-sided platform subsidy design (→ `platform-strategy.md`); what the customer values before any price exists (→ `value-proposition-design.md`); running the price experiment itself (→ `ab-testing-integration.md`).
> **Boundary:** consumer pricing law and competition law are jurisdiction-specific and moving fast (dates below are as of December 2026). Flag them; do not give legal sign-off. Never help design prices that deceive, exploit vulnerable customers or coordinate with competitors.

## Opening questions

Ask one at a time; skip what the user has already answered.

1. **What is the pricing decision, and what triggered it?** A launch, margin squeeze, cost inflation, a competitor move, churn, or a sales team discounting everything. The trigger often shows the real problem.
2. **Who decides to buy, and what do they compare you with?** The next-best alternative sets the reference price, not your cost.
3. **What evidence of willingness to pay exists?** Win/loss data, discount history, churn reasons, research, or nothing.
4. **What scales with the value the customer gets?** Seats, usage, transactions, outcomes, assets under management. This is the candidate price metric.
5. **What is the cost floor and the margin target?** Include cost-to-serve, not just unit cost; AI and usage-heavy products can have rising marginal cost.
6. **B2C or B2B, and which jurisdictions?** This decides which consumer-law and competition-law constraints apply.

## Frameworks and tools

### Choosing the anchor: cost, competition or value

| Approach | Use when | How to run it | Wrong tool when |
|---|---|---|---|
| **Cost-plus** | Regulated, cost-reimbursed or commodity contracts | Full cost to serve + target margin | Value far exceeds cost (leaves money on the table) or cost exceeds value (prices you out) |
| **Competitive** | Undifferentiated offers, transparent markets | Position against the next-best alternative's total price | You are genuinely different; you import the rival's mistakes |
| **Value-based** (Nagle & Müller, *The Strategy and Tactics of Pricing*) | Differentiated products, B2B | Economic value to customer (EVC): reference price + value of positive differentiation − value of negative differentiation. Price between cost floor and EVC, sharing the surplus | No credible way to quantify differentiation; buyers cannot perceive the value |

**EVC worked mini-example:** a rival's machine costs £50k; yours saves £8k/yr energy for 3 years (≈£20k discounted) but needs £5k more training. EVC ≈ £65k. Pricing at £58k gives the buyer a clear £7k reason to switch.

### Willingness-to-pay research

| Method | What it gives | How to run | Caveats |
|---|---|---|---|
| **Van Westendorp Price Sensitivity Meter** (1976) | Acceptable price range | Four questions: too cheap, cheap/good value, getting expensive, too expensive. Plot cumulative curves; intersections give the range | Stated, not revealed; no purchase intent; poor for new categories. Add Newton-Miller-Smith purchase-likelihood questions |
| **Gabor-Granger** (1960s) | Demand curve at set price points | Ask purchase likelihood at a sequence of prices; compute revenue-maximising point | Anchors on first price shown; overstates intent |
| **Conjoint (choice-based) / MaxDiff** | Trade-offs between features and price; part-worths for packaging | Respondents choose between bundles; estimate utilities; simulate share | Needs sample size and design expertise; garbage-in on attribute choice |
| **Revealed data** | Real elasticity | Discount-depth vs win rate, cohort tests, natural experiments | Confounded by sales behaviour; test ethics and law |

Rule: use at least two methods, and trust behaviour over stated answers.

### Packaging and good-better-best
- **Segment first, then package** (Ramanujam & Tacke, *Monetizing Innovation*, Simon-Kucher). Build tiers around segments with different needs, not around a feature dump.
- Sort features into **leaders** (drive purchase, put in all tiers), **fillers** (nice to have, use in bundles), **killers** (some buyers reject them; make add-ons) and **differentiators per tier**.
- **Good-better-best:** "Good" covers a real segment, "Better" is the intended target, and "Best" anchors the top and captures high-WTP buyers. Each step must have one clear reason to upgrade.
- **Price fences:** usage limits, support levels, deployment, contract length and customer type keep segments from trading down. Fences must be defensible and explainable to customers.

### Price metric (what you charge per)

| Metric | Fits when | Watch for |
|---|---|---|
| Per seat/user | Value grows with people using it | AI and automation shrink seat counts and erode revenue |
| Usage/consumption | Value and cost track volume (API calls, compute, GB) | Bill shock, forecasting difficulty; offer commits and caps |
| Transaction/percentage | Value is a share of money flowing through | Customers route large deals around you |
| Outcome-based | Outcome is measurable, attributable and within your control | Disputes over baseline and attribution; delayed revenue |
| Hybrid (platform fee + usage) | Fixed cost to serve plus variable value | Complexity; test whether buyers can predict their bill |

Test each candidate metric: does it scale with value, is it easy to predict, can it be measured and audited, and does it grow as the customer succeeds?

### Discount governance and the price waterfall
- **Price waterfall** (Marn & Rosiello, HBR 1992): list price → invoice discounts → off-invoice leakage (rebates, payment terms, free freight, marketing funds) → **pocket price**. Map it per deal; leakage often exceeds the visible discount.
- Plot **pocket price vs deal size**. A wide scatter with no volume logic means discretion, not strategy.
- Set a **discount authority matrix** (who can approve what depth) and require a **give-get** for every concession (term, volume, case study, prepayment).

### Price increases playbook
1. Segment by value received and price headroom; do not apply one percentage to all.
2. Pair the increase with a value story or packaging change; give notice per contract and law.
3. Protect at-risk accounts with grandfathering or phased steps, with an end date.
4. Train sales on the reason and the give-get; track churn, downgrades and pocket price for 2–3 quarters.

### Dynamic pricing and revenue management (brief)
Yield or revenue management (airlines, hotels, events) fits when capacity is fixed and perishable, demand varies, and segments can be fenced. The basics are demand forecasting, fare classes with booking limits, and overbooking. Use time-based or demand-based dynamic pricing; treat **individual personalised pricing** as high legal and reputational risk (see below). For depth, go to `yield-optimisation.md`.

### Behavioural pricing, used ethically
- Legitimate: anchoring with a genuine top tier, decoy tiers that are real options, charm or round prices to signal value or premium, annual-plan discounts, framing as cost per day.
- Off-limits: fake reference prices, false urgency or scarcity, hidden mandatory fees, pre-ticked add-ons, hard-to-cancel flows. These are now enforcement priorities (UK CMA "online choice architecture"; EU Unfair Commercial Practices Directive).
- Test: "Would we be comfortable showing the customer exactly how this price was set?"

### Legal constraints (verify locally; as of December 2026)
- **UK drip pricing:** the DMCC Act 2024 bans hiding mandatory fees until late in the purchase journey. CMA direct consumer enforcement started in April 2025, with fines of up to 10% of global turnover. The first fine (AA/BSM driving schools, £4.2m) came in April 2026 and further drip-pricing cases have followed. The CMA's final price transparency guidance (CMA209) was published on 18 November 2025.
- **EU reference prices:** Price Indication Directive Art. 6a (added by Omnibus Directive 2019/2161): announced reductions must use the lowest price in the prior ≥30 days, and the CJEU's *Aldi Süd* ruling (C-330/23, Sept 2024) says the percentage must be calculated from that price. The Consumer Rights Directive requires a disclosure when a price is personalised by automated decision-making.
- **EU Digital Fairness Act:** proposed by the Commission in November 2026. It would add limits on personalised pricing and an express ban on drip pricing. It is a proposal only; flag that the text will change.
- **US fees:** the FTC Rule on Unfair or Deceptive Fees (16 CFR Part 464) took effect on 12 May 2025. It covers **live-event tickets and short-term lodging only** and requires the total price upfront. Broader state "junk fee" laws (for example California) apply too.
- **Surveillance pricing:** the FTC 6(b) study began in 2024, with initial findings in January 2025. New York's Algorithmic Pricing Disclosure Act requires a disclosure when a price is set using personal data; a federal court upheld it in October 2025. Other states are moving.
- **Algorithmic collusion:** shared pricing tools fed with competitors' non-public data can be an agreement on price. DOJ settled with RealPage in November 2025, with limits on non-public data use. California AB 325 (in force on 1 January 2026) targets "common pricing algorithms". Competitors must never share future prices or margins, directly or through a vendor.
- **Other:** resale price maintenance, price discrimination between business customers (US Robinson-Patman Act) and abuse of dominance (excessive or predatory pricing) apply when the user has market power.

## Idea-generation moves

- **"Is this a pricing problem or a packaging/positioning problem?"** Often the price is fine but the tiers fit no segment, or the value story is missing.
- **"What would we charge per if we started today?"** List five metrics and score each on the value-scaling test.
- **"Remove one tier, add one add-on."** See whether the choice gets easier.
- **"Walk the waterfall on our last ten deals."** Find the biggest leak before touching list price.
- **"Price the outcome, then step back."** Estimate what an outcome-based price would be, then design a simpler proxy for it.
- **"Who should pay less?"** Find a segment where a lower price, a stripped tier or a fence would grow volume without cannibalising.
- **"Competitor reaction tree."** For any cut, map the likely response and second move (see `game-theory-applications.md`).

## Challenge and pitfalls

- **Anchoring on cost** when value-based pricing would support more, or anchoring on a competitor that is mispriced.
- **Per-seat pricing for AI or automation products**, where success shrinks the seat count.
- **Discounting without waterfall visibility**: list-price increases disappear into deal discounts.
- **Treating stated WTP as truth.** Van Westendorp ranges are directional.
- **Price cuts to fix churn** when the cause is onboarding or product fit.
- **Penetration pricing with no path up**: early customers anchor on the launch price.
- **Dynamic or personalised pricing without a fairness and legal review.**
- **Red-team questions:** "If a journalist published how we set this price, would we be comfortable?" and "If a competitor matched our price tomorrow, what would still make customers choose us?"

## Output shapes

- **Pricing decision table:** options (cost/competitive/value anchor) × price, margin, expected volume, risk.
- **EVC build:** reference price, differentiation values ±, EVC, proposed price, customer surplus.
- **Good-better-best grid:** segments × tiers × features (leader/filler/killer) × price × fences.
- **Price-metric scorecard:** candidate metrics × value-scaling, predictability, measurability, growth.
- **Price waterfall chart and pocket-price scatter**, with a discount authority matrix.
- **Price-change plan:** segments, increase, notice, value message, protection, monitoring metrics.
- **Compliance checklist:** total price upfront, reference-price basis, personalisation disclosure, no competitor data in pricing tools.

## Related references

`revenue-model-design.md` · `value-proposition-design.md` · `yield-optimisation.md` · `game-theory-applications.md` · `ab-testing-integration.md`
