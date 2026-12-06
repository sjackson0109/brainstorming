# E-commerce Growth

> **Load when:** growing an online retail or D2C business: the growth model (traffic × conversion × AOV × retention), conversion-rate optimisation and experiment design, retention and customer lifetime value, marketplaces versus D2C, retail media, contribution-margin unit economics including returns, and the consumer-law limits on pricing, reviews and checkout design.
> **Not for:** B2B go-to-market and sales motions (→ `commercial-strategy.md`), statistical depth on testing platforms (→ `ab-testing-integration.md`), setting price levels (→ `pricing-strategies.md`), revenue and yield management for perishable capacity (→ `yield-optimisation.md`), platform obligations of designated gatekeepers (→ `digital-markets-act.md`).
> **Boundary:** consumer-law points below are dated summaries, not legal advice. Flag anything marked "proposal" or "expected" as still changing.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What are your numbers for each term of the growth model?** Sessions, conversion rate, average order value, repeat rate and orders per customer per year, split new versus returning. Missing numbers are the first finding.
2. **What is contribution margin per order after returns and marketing?** If unknown, growth may be destroying value.
3. **Where do you sell?** Own site, marketplaces (Amazon, eBay, Zalando, TikTok Shop), wholesale, physical retail. What share of revenue and margin comes from each?
4. **How many orders a week, and how much traffic?** This decides whether A/B tests can detect anything at all.
5. **What is the category's purchase cycle and return rate?** Fashion, grocery and consumables need different retention strategies.
6. **Which markets do you sell into?** UK, EU and US consumer rules differ on pricing displays, reviews and subscriptions.

## Frameworks and tools

### The growth model
Revenue = sessions × conversion rate × AOV, and over time × repeat purchase. **How:** put the user's numbers in a table with plausible ranges for each lever, estimate the effort to move each by 10%, then work on the cheapest lever. Check interactions: discounts lift conversion but cut AOV and margin; paid traffic raises sessions but often lowers conversion.

| Lever | Typical moves | Watch for |
|---|---|---|
| Traffic | SEO, paid search and social, affiliates, creators, marketplaces, email list growth | Paying for sales that would have happened anyway (brand search, retargeting) |
| Conversion | Speed, search and navigation, product content, trust, checkout friction, payment options | Dark patterns; tests without power |
| AOV | Bundles, free-shipping thresholds, cross-sell, ranges | Margin dilution; returns from over-ordering |
| Retention | Onboarding flows, replenishment, subscriptions, loyalty, service | Discount dependence; subscription law |

### Contribution-margin unit economics
Calculate per order, then per customer:
- **CM1** = net revenue (after VAT, discounts and *expected returns*) − COGS.
- **CM2** = CM1 − fulfilment, shipping, packaging, payment fees, marketplace fees, returns handling and write-offs.
- **CM3** = CM2 − variable marketing (acquisition cost per order).
Model returns explicitly: return rate × (reverse shipping + handling + unsaleable share × COGS + refunded outbound shipping). In fashion, returns can decide whether a category is viable. Track the marketing efficiency ratio (revenue ÷ total marketing spend) alongside platform ROAS, because platform-reported conversions overlap.

### Customer lifetime value
Base CLV on contribution margin, not revenue, and on observed cohorts. Build monthly cohort tables (orders and margin per customer by months since first order). For non-contractual repeat buying, probabilistic models such as BG/NBD with gamma-gamma (Fader and Hardie) beat simple averages. Use RFM (recency, frequency, monetary) segmentation for retention targeting. Compare CLV with acquisition cost by channel and by first product bought: the first product often predicts lifetime value.

### CRO and experiment design
**How:** run each test as a design, not a tweak.
1. **Hypothesis** tied to evidence: analytics, session recordings, user testing, surveys ("Because we saw X, changing Y will improve Z for segment S").
2. **Primary metric** (usually conversion or revenue per visitor) and **guardrails** (AOV, return rate, margin, page speed).
3. **Minimum detectable effect and sample size** before launch, from baseline rate, power (usually 80%) and significance level. If the site cannot reach the sample in about 2–4 weeks, test bigger changes or use other evidence.
4. **Run whole weeks**, avoid peeking (or use a sequential method designed for it), check sample-ratio mismatch, and segment only on pre-registered splits.
5. **Prioritise the backlog** with ICE (impact, confidence, ease) or PIE (potential, importance, ease); score confidence on evidence, not enthusiasm.
6. **Measure incrementality** for marketing with holdout or geo tests, not last-click attribution.

### Marketplaces versus D2C

| Factor | Marketplace | Own site (D2C) |
|---|---|---|
| Demand | Existing buyer traffic | Must be bought or built |
| Fees | Referral and fulfilment fees, plus ads to stay visible | Payment and platform fees; acquisition costs |
| Customer data | Limited | Full first-party relationship |
| Control | Platform rules, buy-box and price parity pressure | Pricing, brand and experience |
| Best for | Discovery, replenishment, long-tail reach | Brand, bundles, subscriptions, CLV |

Decide per product and market: hero products may belong on marketplaces for discovery, bundles and subscriptions on D2C. Check platform rules and, for gatekeepers, the EU Digital Markets Act limits on self-preferencing and parity clauses.

### Retail media
Retailers sell ads on their own sites and with their customer data (Amazon Ads, Walmart Connect, Tesco via dunnhumby, Boots Media Group). For brands, treat it as a cost of visibility on that shelf; measure incremental sales, not attributed ROAS. For retailers with traffic, it is a high-margin revenue line, but too many sponsored results can damage search relevance and conversion.

### Consumer-law constraints (dated; check before use)
- **UK, DMCC Act 2024:** CMA direct enforcement of consumer law since 6 April 2025, with fines up to 10% of global turnover. Fake reviews and concealed incentivised reviews are banned in all circumstances (Schedule 20), and businesses that publish reviews must take proportionate steps to prevent and remove them (CMA208 guidance, April 2025). Invitations to purchase must show the total price including unavoidable fees (drip pricing). The CMA's first substantive fine under these powers, reported in April 2026, was for drip pricing. The subscription contracts regime was announced for January 2027, with secondary legislation still pending in late 2026; confirm status.
- **EU price reductions:** Article 6a of the Price Indication Directive (inserted by the Omnibus Directive 2019/2161) requires a reduction announcement to show the prior price, being the lowest price in at least the previous 30 days. The CJEU ruled in *Aldi Süd* (C-330/23, 26 September 2024) that the advertised reduction must be calculated from that prior price.
- **EU reviews and rankings:** since 28 May 2022 the Unfair Commercial Practices Directive requires traders to say whether and how they check reviews are genuine, and bans fake reviews and undisclosed paid ranking.
- **EU Digital Fairness Act:** proposed by the Commission on 11 November 2026, covering dark patterns, drip pricing, personalised pricing and addictive design. It is a proposal only; flag it as subject to change.
- **EU product and accessibility rules:** General Product Safety Regulation applies from 13 December 2024 (online-seller and marketplace duties); European Accessibility Act applies to e-commerce services from 28 June 2025.
- **US:** the FTC Rule on Unfair or Deceptive Fees (effective 12 May 2025) covers only live-event tickets and short-term lodging; the FTC rule banning fake reviews and testimonials took effect in October 2024. State laws on fees and auto-renewal vary.
- **Dynamic and personalised pricing:** lawful in principle but under scrutiny; it must not mislead (for example false urgency) and may need disclosure under EU rules.

## Idea-generation moves

- **"Ten percent on each lever."** Which lever moves 10% most cheaply this quarter?
- **"Second-order first."** Design the second purchase before buying more first purchases.
- **"Kill the worst SKU."** Which products have negative CM2 after returns? Delist, reprice or move them to marketplaces.
- **"Returns as a design problem."** Size guides, fit data, better photography and honest copy cut returns and lift margin.
- **"Turn off a channel."** Run a holdout on brand search or retargeting to measure what is truly incremental.
- **"Marketplace as a test bed."** Test demand for new products on a marketplace before stocking them on D2C.

## Challenge and pitfalls

- **Challenge the premise.** Is this a growth problem or a margin problem? Growing revenue at negative CM3 accelerates losses.
- **Discount addiction.** Frequent promotions train customers to wait and erode reference prices, and in the EU the 30-day prior-price rule limits how reductions can be advertised.
- **Underpowered tests.** Low-traffic sites declaring winners from noise. Calculate sample size first.
- **Attribution double counting.** Every ad platform claims the same sale; sum of platform ROAS exceeds reality.
- **Returns ignored.** Revenue booked before returns makes free returns look free.
- **Marketplace dependence.** Fee increases, account suspension and loss of customer data. Keep a D2C and email base.
- **Dark patterns.** Fake scarcity, pre-ticked add-ons, hidden fees and hard cancellation create legal exposure in the UK and EU.
- **Review gating.** Asking only happy customers for reviews, or suppressing negative ones, can be a banned practice.
- **Red-team question:** "If paid acquisition costs rose 30% tomorrow, which customers and products would still be profitable?"

## Output shapes

- **Growth model table:** lever × current value × target × effort × hypothesis.
- **Contribution waterfall:** revenue → CM1 → CM2 → CM3 per order, by channel and category.
- **Cohort retention chart:** margin per customer by months since first order.
- **Experiment backlog:** hypothesis, evidence, metric, guardrails, MDE, sample size, ICE score.
- **Channel matrix:** product × marketplace or D2C × margin × role.
- **Compliance checklist:** pricing displays, reductions, reviews, subscriptions, product safety, accessibility, by market.

## Related references

`commercial-strategy.md` · `ab-testing-integration.md` · `pricing-strategies.md` · `customer-experience.md` · `digital-markets-act.md`
