# Yield and Revenue Management

> **Load when:** maximising revenue from fixed, perishable capacity: seats, rooms, tickets, parking spaces, appointment slots, ad inventory, rental fleets or compute capacity. That covers demand segmentation, fare or rate classes, booking limits, overbooking, dynamic pricing, forecasting inputs and ancillaries, and the fairness and legal limits on all of them.
> **Not for:** setting price levels, packaging and price metrics in general (→ `pricing-strategies.md`); how the business makes money at all (→ `revenue-model-design.md`); manufacturing or process yield, OEE and first-pass yield (→ `operational-excellence.md`); crop yield (→ `agtech-agriculture.md`); demand forecasting methods in depth (→ `forecasting-and-prediction-models.md`).
> **Boundary:** consumer pricing law changes quickly and varies by country. Flag the date of anything legal below, and tell the user to take legal advice before launching dynamic or personalised pricing.

## Opening questions

Ask one at a time.

1. **Does revenue management apply?** Check the four conditions: capacity is **fixed** in the short run; inventory is **perishable** (an empty seat cannot be sold tomorrow); demand **varies** over time; customers can be **segmented** and fenced. Missing two or more means `pricing-strategies.md` is the better file.
2. **What is the unit and the horizon?** Seat on a flight, room-night, slot, impression, GPU-hour; and how far ahead customers book.
3. **Who are the segments, and what fences separate them?** Advance purchase, refundability, time of day, length of stay, channel, membership.
4. **What data exists?** Booking curves, cancellations, no-shows, denied-service costs, competitor rates, and whether past demand was **censored** by sell-outs.
5. **What are the cost asymmetries?** Cost of an empty unit versus cost of turning a customer away (compensation, goodwill, regulation).
6. **Who sees the price, and in which jurisdiction?** Consumers or businesses; UK, EU or US. This sets the legal constraints.

## Frameworks and tools

### Where RM applies

| Sector | Capacity unit | Main levers | Watch-outs |
|---|---|---|---|
| Airlines | Seat on a flight leg or itinerary | Fare classes, booking limits, overbooking, network bid prices | Denied-boarding rules and compensation (UK261 / EU261) |
| Hotels | Room-night | Rate plans, length-of-stay controls, overbooking, channel mix | OTA commission, rate parity terms, mandatory resort fees |
| Events and ticketing | Seat at an event | Tiered release, dynamic pricing, resale controls | High public and regulator scrutiny (see legal section) |
| Parking, venues, appointments | Space-hour or slot | Time-of-day pricing, pre-booking discounts, no-show fees | Accessibility, local authority rules |
| Car rental, fleets | Vehicle-day | Length-of-rent controls, fleet repositioning | One-way demand imbalance |
| SaaS, cloud, AI usage | Compute or capacity unit | Committed-use discounts, on-demand and interruptible tiers, usage caps | Bill shock, customer trust, contract terms |
| Advertising | Impression or slot | Floor prices, guaranteed versus auction inventory | Fill rate versus price trade-off |

### Segmentation and fences
Design rate classes so that each fence is (a) meaningful to one segment and a real cost to another, (b) enforceable, and (c) easy to explain. Classic fences: advance purchase, non-refundable, minimum stay, Saturday-night stay, off-peak time, bundle or channel. Test each fence: "Would a high-value customer cross this fence to get the lower price?" If yes, the fence leaks and you are discounting your best customers.

### Capacity control: booking limits and protection levels
- **Littlewood's rule (1972), two classes:** keep protecting capacity for the high fare while P(high-fare demand > protected units) ≥ low fare ÷ high fare. Example: fares £300 and £100. Protect the y-th seat while the chance of selling it at £300 is at least 1/3. With demand forecast as normal (mean 40, sd 10), that is about the 67th percentile, so protect roughly 44 seats.
- **EMSR (Belobaba, 1987; EMSR-b, 1989):** a heuristic extension to many nested classes. Aggregate the higher classes into one weighted-average fare and demand, then apply Littlewood's rule class by class. EMSR-b is the common default; it is not optimal but is robust.
- **Nesting:** higher classes can always use seats left for lower ones, never the reverse.
- **Network and bid-price control:** when units span several resources (connecting flights, multi-night stays), accept a request only if its fare exceeds the sum of the bid prices (opportunity costs) of the resources it uses. Talluri and van Ryzin, *The Theory and Practice of Revenue Management* (2004), is the standard reference.
- **Buy-down and spiral-down risk:** classic models assume independent demand by class. When customers buy the cheapest open class, protecting less leads to lower observed high-fare demand, then even less protection. Use choice-based or "fare-adjusted" methods, or at least monitor it.

### Overbooking
Set the authorisation level above capacity to offset no-shows and cancellations. Newsvendor logic: overbook one more unit while P(shows ≤ capacity) × marginal revenue ≥ P(shows > capacity) × cost of denying service. Count the full denied-service cost: compensation required by law, rebooking, walking a hotel guest, complaints and lost lifetime value. Set a hard cap by segment and route; never overbook where denial causes harm you cannot compensate (medical appointments, accessibility needs).

### Dynamic pricing
- **Time-based:** price ladders that move with days-to-departure or event date.
- **Demand-based:** prices that move with the booking pace against the forecast curve.
- **Personalised** (price set from data about the individual): the highest legal and reputational risk. Treat it as a separate decision, not a feature switch.
- Guardrails: price floors and ceilings, maximum change per period, no rises during emergencies, publish the basis ("prices change with demand"), and test the customer reaction before full roll-out.

### Fairness
People judge price rises against a reference transaction (Kahneman, Knetsch and Thaler, 1986): rises that pass on cost increases are seen as fair, while rises that exploit a demand spike are seen as unfair. Discounts for off-peak use are accepted far more readily than surcharges at the peak, even when the economics are the same. Public examples of backlash include the Oasis reunion ticket sale (2024) and the reaction to a US fast-food chain's 2024 talk of "dynamic pricing", which it then clarified as discounting.

### Legal constraints (verify locally; as of December 2026)
- **UK, DMCC Act 2024:** the CMA can fine directly for consumer-law breaches (up to 10% of global turnover). Drip pricing (mandatory fees revealed late) is banned. The CMA's final price transparency guidance under the Act (CMA209) was published in November 2025; check for updates.
- **UK, dynamic pricing:** the CMA's June 2025 dynamic pricing update found it can work for consumers but harms them when they do not know it is in use or how prices may move, and published tips for businesses (say upfront that prices may change, do not create false urgency). Ticketmaster gave undertakings in September 2025 after the Oasis sale, including notice when tiered pricing is used.
- **EU:** under the Price Indication Directive Art. 6a (added by the Omnibus Directive 2019/2161), an announced price reduction must be measured against the lowest price in the prior 30 days or more (CJEU *Aldi Süd*, C-330/23, 2024). The Consumer Rights Directive requires disclosure when a price is personalised by automated decision-making. Air fares must show the final price including unavoidable charges (Regulation 1008/2008, Art. 23). Check the status of the proposed EU Digital Fairness Act.
- **US:** the FTC fees rule (16 CFR Part 464, in force May 2025) requires total-price display for live-event tickets and short-term lodging. State laws on junk fees and algorithmic pricing are expanding; check the states concerned.
- **Competition law:** never feed competitors' non-public prices or capacity into a shared pricing tool or vendor. This can be treated as price-fixing (→ `pricing-strategies.md` for detail).

### Forecasting inputs
Forecast demand **unconstrained**: sell-outs hide true demand, so "unconstrain" history before using it. Inputs: booking curves by days-out, seasonality and day-of-week, events, cancellation and no-show rates by segment, price elasticity, competitor rates, and channel mix. Track forecast error by segment; a wrong forecast with a sophisticated optimiser is worse than a good forecast with a simple rule.

### Ancillaries and total revenue
Optimise total revenue per unit, not just the base fare or rate: bags, seats, upgrades, parking, breakfast, priority access, data add-ons. Unbundling widens the price ladder, but mandatory or near-mandatory fees must appear in the headline price under drip-pricing rules. Measure **RevPAR** (revenue per available room) or **RASK** (revenue per available seat-kilometre) rather than occupancy or load factor alone, plus total revenue per customer.

## Idea-generation moves

- **"Which unit goes empty, and which customer gets turned away?"** Both are revenue lost; find where each happens.
- **"Discount the trough, don't surcharge the peak."** Recast any price rise as an off-peak saving and test it.
- **"Design one new fence."** What condition would a price-sensitive segment accept and a premium one refuse?
- **"Price the flexibility."** Make refundability, changes or guaranteed availability the thing customers pay for.
- **"What would a no-show fee or deposit do?"** For slots and appointments, compare it with overbooking.
- **"Sell the capacity twice."** Interruptible tiers, standby or day-use rooms.
- **"Explain it in one sentence on the booking page."** If you cannot, regulators and customers will not accept it.

## Challenge and pitfalls

- **Challenge the premise:** "Is capacity really fixed?" If you can add capacity cheaply, or demand is steady, RM adds complexity for little gain.
- **Leaky fences** that let high-value customers buy down.
- **Censored history** used as true demand, so the model under-protects.
- **Spiral-down** from independent-demand models in markets where customers pick the cheapest open fare.
- **Optimising load factor or occupancy** instead of revenue per available unit.
- **Overbooking without counting the full denial cost** and the regulatory compensation.
- **Algorithms no one can explain** to customers, staff or a regulator.
- **Ignoring channel costs:** a higher rate sold through a high-commission channel may net less.
- **Red-team question:** "If a journalist or the CMA reconstructed how this price was set for one customer, could we defend every step?"

## Output shapes

- **RM fit check:** the four conditions, each with evidence.
- **Segment and fence table:** segment × willingness to pay × fence × leakage risk.
- **Protection-level worksheet:** fares, demand forecasts, Littlewood or EMSR-b limits.
- **Overbooking table:** show-rate distribution × authorisation level × expected denials × net revenue.
- **Dynamic pricing policy:** triggers, floors and ceilings, change limits, disclosures, legal sign-off.
- **KPI set:** revenue per available unit, forecast error, denied-service rate, buy-down rate, complaint rate.

## Related references

`pricing-strategies.md` · `revenue-model-design.md` · `forecasting-and-prediction-models.md` · `operational-excellence.md` · `ab-testing-integration.md`
