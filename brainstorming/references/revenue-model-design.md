# Revenue Model Design

> **Load when:** choosing or redesigning how a business captures value, meaning who pays, for what, when and through which mechanism; comparing revenue model archetypes; or testing whether the unit economics of a model work.
> **Not for:** setting price levels, tiers, discounting or price law (→ `pricing-strategies.md`); multi-sided platform governance and network effects (→ `platform-strategy.md`); the full investment appraisal for a decision (→ `business-case-development.md`); detailed three-statement forecasting (→ `financial-modelling-stress-testing.md`); what customers value (→ `value-proposition-design.md`).
> **Boundary:** revenue recognition (IFRS 15 / ASC 606), tax structuring and financial-services regulation need qualified advisers. Do not propose tax "optimisation" schemes or treasury yield plays (crypto lending, staking, DeFi) as revenue strategy.

## Opening questions

Ask one at a time.

1. **Who uses, who chooses, and who pays?** In marketplaces, ad-funded and B2B2C models these are different parties, and the model must work for each.
2. **What is the unit of value?** The thing the customer would miss, such as a job done, transaction, hour saved or audience reached. The revenue mechanism should track it.
3. **When does cash arrive compared with cost?** Upfront licence, monthly subscription, in arrears on usage, or on outcome. Cash timing can matter more than margin for a young business.
4. **What does the customer already pay for this today, and to whom?** Existing budget lines and payment habits constrain what is credible.
5. **What does it cost to serve one more customer or transaction?** Near-zero marginal cost favours freemium and flat fees; real variable cost (compute, logistics, support) favours usage.
6. **How predictable must revenue be?** Investors, lenders and covenants may weight recurring revenue heavily.

## Frameworks and tools

### Revenue model archetypes

| Archetype | Mechanism | Works when | Key metrics | Failure mode |
|---|---|---|---|---|
| **Subscription** | Recurring fee for access | Ongoing value, low marginal cost | MRR/ARR, gross and net revenue retention (GRR/NRR), churn | Value is episodic, so customers churn between needs |
| **Usage / consumption** | Pay per unit consumed | Value and cost both scale with volume | Usage per account, committed vs on-demand spend, expansion | Bill shock; revenue volatile and hard to forecast |
| **Transaction fee** | Fixed or % fee per transaction | You sit in a money flow | Total payment volume, take rate, transactions per user | Disintermediation on large deals |
| **Marketplace take rate** | % of gross merchandise value (GMV) between two sides | You add liquidity, trust, payment or fulfilment | GMV, take rate, liquidity (fill rate), repeat rate | Take rate above the value added → leakage off-platform |
| **Licensing / royalty** | Right to use IP, upfront or per unit | Strong IP; others own distribution | Licensees, royalty base, renewal | Weak enforcement; licensee becomes competitor |
| **Advertising** | Third parties pay for attention | Large, engaged, targetable audience | DAU/MAU, ARPU, CPM, fill rate | Users are not the customer; privacy law limits targeting (GDPR, ePrivacy, DMA for gatekeepers) |
| **Freemium** | Free tier funded by paid conversions | Near-zero marginal cost; product sells itself | Free-to-paid conversion, time to convert, cost of free users | Free tier too good, or no usage limit that triggers upgrade |
| **Product sale + aftermarket** (razor and blade) | Low-margin base, high-margin consumables or service | Lock-in through compatibility or service | Attach rate, installed base, consumable revenue per unit | Third-party consumables; competition-law limits on tying |
| **Services / time and materials** | Pay for effort | Scope uncertain, expertise-led | Utilisation, realisation, margin per project | Revenue capped by headcount; no scale |

For a wider pattern library, use the **St Gallen Business Model Navigator** (Gassmann, Frankenberger & Csik, 55 patterns in the original edition). Draw 10 candidate patterns, then score them.

### Business Model Canvas link
In the Osterwalder & Pigneur canvas (*Business Model Generation*, 2010), **Revenue Streams** must tie to a named **Customer Segment** and **Value Proposition**, and must pay for the **Cost Structure** that **Key Activities** and **Key Resources** create. Check each revenue stream against its block: which segment pays, for which value, and which costs does it fund? A revenue stream with no segment, or a cost with no revenue stream, is the finding.

### Unit economics

| Metric | Definition | Use |
|---|---|---|
| Contribution margin | Revenue − variable costs (including cost-to-serve, payment fees, compute) | Is each unit profitable before fixed costs? |
| CAC | Sales and marketing cost ÷ new customers (by channel) | Blended CAC hides bad channels |
| CAC payback | CAC ÷ (monthly gross-margin revenue per customer) | Cash need; months to recover acquisition spend |
| LTV | Gross-margin revenue per period ÷ churn rate (simple form) | Treat as an estimate; cap the lifetime and use cohorts |
| LTV:CAC | Ratio | 3:1 is a common venture heuristic, not a law. Check payback too |
| GRR / NRR | Revenue retained from a cohort, without/with expansion | NRR > 100% means the base grows without new logos |
| Rule of 40 | Growth % + profit margin % (SaaS heuristic) | Board-level balance of growth and efficiency |

Run them **by segment and channel, from cohorts**, never as one blended average.

### Scoring candidate models
Score each candidate model 1–5 on: fit with the unit of value; willingness and ability to pay; cash timing; unit economics at scale; defensibility (switching costs, data, network); operational complexity (billing, metering, revenue recognition); regulatory exposure. Weight the criteria with the user before scoring.

## Idea-generation moves

- **"Change who pays."** Move the charge from user to employer, supplier, advertiser or insurer, and see what happens.
- **"Change when they pay."** Upfront, subscription, in arrears, on outcome, or on success (a share of savings).
- **"Change the unit."** Charge per outcome, per asset, per transaction or per API call instead of per seat.
- **"Unbundle the free bit."** Find what you give away that someone would pay for: implementation, data export, priority support, compliance reporting.
- **"Steal a pattern."** Pick three St Gallen patterns from unrelated industries and force-fit each.
- **"Kill the hybrid."** If the model has four revenue streams, ask which one would survive alone.
- **"Who loses if we succeed?"** Channel partners, resellers or your own sales team may resist a model change.

## Challenge and pitfalls

- **Is this a revenue model problem at all?** Weak retention or poor product fit will not be fixed by a new monetisation scheme.
- **Blended metrics:** one LTV:CAC hides a loss-making segment.
- **Freemium as a default:** it needs very low marginal cost and a viral or product-led acquisition loop. Otherwise it only adds costs.
- **Marketplace take rate set by competitor benchmark**, not by the value added on each side.
- **Usage pricing without commit structures:** finance cannot forecast and customers fear bills.
- **Ignoring revenue recognition:** multi-element deals, usage and outcome fees change when revenue is recognised under IFRS 15 / ASC 606. Involve finance early.
- **Tax-driven design:** OECD Pillar Two (15% global minimum tax for groups with turnover of €750m or more, applying from 2024 in many jurisdictions) and anti-avoidance rules make "tax-optimised" revenue structures a specialist matter, not a brainstorm topic.
- **Subscription law:** auto-renewal and cancellation rules are tightening. The UK DMCC Act subscription contracts regime is expected from January 2027 (secondary legislation pending; verify). EU and US state auto-renewal laws apply. The FTC's "click-to-cancel" rule was vacated in 2025, but existing law (ROSCA) still applies.
- **Red-team question:** "If a competitor gave away the thing we charge for, what would we still be able to charge for?"

## Output shapes

- **Revenue model comparison table:** candidate models × scoring criteria × weighted total × key assumption to test.
- **Who-uses / who-chooses / who-pays map** for each side of the model.
- **Unit-economics sheet by segment:** price, contribution margin, CAC, payback, GRR/NRR, LTV (with assumptions stated).
- **Business Model Canvas** with revenue streams traced to segments and costs.
- **Test plan:** the riskiest assumption for each model, the cheapest experiment and the decision rule.

## Related references

`pricing-strategies.md` · `platform-strategy.md` · `value-proposition-design.md` · `business-case-development.md` · `financial-modelling-stress-testing.md`
