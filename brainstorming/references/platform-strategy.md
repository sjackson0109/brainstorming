# Platform Strategy and Network Effects

> **Load when:** designing or diagnosing a multi-sided platform or marketplace, testing whether a product has real network effects, solving cold-start (chicken-and-egg), choosing which side to subsidise, setting take rates, fighting multi-homing and disintermediation, or designing platform governance.
> **Not for:** DMA gatekeeper obligations and the rights they give business users (→ `digital-markets-act.md`), content moderation and online-platform duties (→ `digital-services-act.md`), API technical design (→ `api-design.md`), pricing mechanics for a single-sided product (→ `pricing-strategies.md`), revenue model choice in general (→ `revenue-model-design.md`).
> **Boundary:** at scale, platform conduct (self-preferencing, tying, data use, anti-steering) becomes a regulatory matter. Flag it and point to counsel; do not give a compliance opinion.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What is the core interaction?** Who exchanges what value unit with whom, and how often? If you cannot name it, you have a product with a community, not a platform.
2. **Who are the sides, and which is harder to get?** The scarce side usually gets subsidised; the side with willingness to pay usually gets charged.
3. **Does the product get better for user A when user B joins, measurably?** If not, there is no network effect, only scale.
4. **Is the network local or global?** Ride-hailing value is city-level; messaging is friend-graph level; developer platforms can be global. This decides launch sequencing and moat strength.
5. **Why would users not transact off-platform after the first match?** Your answer to disintermediation decides take rate and feature design.
6. **How cheap is multi-homing for each side?** If both sides multi-home freely, winner-take-all is unlikely.

## Frameworks and tools

### Platform design (Parker, Van Alstyne and Choudary, *Platform Revolution*, 2016)
- **Core interaction** = participants + **value unit** + **filter**. Write one sentence: "[Producer] creates [value unit]; the platform filters it to [consumer], who [consumes/pays/rates]."
- Three platform functions: **pull** (attract both sides), **facilitate** (tools, rules, lower friction), **match** (filters, search, recommendations). Diagnose which one is failing.
- **Pipeline to platform:** value moves from controlling assets to orchestrating interactions, from internal optimisation to external interaction, from customer value to ecosystem value.
- Design order: core interaction first, then additional interactions layered on the same participants.

### Platform type (Cusumano, Gawer and Yoffie, *The Business of Platforms*, 2019)
**Transaction platforms** (marketplaces, payments, social) match parties. **Innovation platforms** (operating systems, cloud, developer ecosystems) let third parties build complements. **Hybrids** do both. Governance and monetisation differ: transaction platforms charge per interaction; innovation platforms charge for access or a share of complement revenue.

### Network-effect classifier

| Type | Mechanism | Strength test | Example pattern |
|---|---|---|---|
| Direct (same-side) | More users → more value to each user | Engagement rises with local network density | Messaging, collaboration tools |
| Indirect / cross-side | More of side A → more value to side B | Match rate or time-to-match improves as A grows | Marketplaces, app stores |
| Data network effect | More usage → more data → better product | Does quality keep improving with more data, or plateau? | Search ranking, fraud models |
| Social / identity | Value from status or belonging | Would users leave if friends left? | Communities |
| Negative (congestion) | More users → worse experience | Spam, noise, competition for attention rise | Crowded marketplaces, feeds |

- **Data network effects are often overstated** (Hagiu and Wright, HBR 2020). Data gives a lasting advantage only if learning keeps adding value, is proprietary, cannot be bought or imitated, and feeds back quickly. Many data advantages plateau early.
- **Value scales with users is not Metcalfe's n².** Odlyzko and Tilly argued that n² overstates value, and n log n is a better rough model. Real value depends on who connects, not head count.
- NFX publishes a widely used taxonomy of network-effect types. It is useful as a prompt list, but check the current version before quoting type counts.

### When does winner-take-all happen? (Eisenmann, Parker and Van Alstyne, HBR 2006)
All three must hold: multi-homing costs are high for at least one side; network effects are strong and positive; users do not have strong demand for differentiated features. Score each 1–5. Any low score means plan for a competitive, multi-platform market.

### Cold start (Andrew Chen, *The Cold Start Problem*, 2021)
Stages: **cold start → tipping point → escape velocity → hitting the ceiling → the moat**. Find the **atomic network**: the smallest network that is stable and self-sustaining (one campus, one city, one team). Launch there, then copy-paste.
Chicken-and-egg moves:
- **Subsidise the hard side.** Pay or guarantee producers, as with guaranteed earnings or seeded inventory.
- **Single-player mode ("come for the tool, stay for the network").** Make it useful before others join.
- **Seed supply yourself.** Act as the first producer, then step back.
- **Constrain the market.** One niche or geography until liquidity is reached.
- **Piggyback** on an existing network, within that network's terms.
- **Marquee participants** to attract the other side.

### Liquidity metrics
Measure matches, not sign-ups: search-to-fill or listing-to-sale rate, time to match, repeat rate per side, share of supply that transacts. Liquidity is local: report it per atomic network.

### Monetisation and take rate
- Charge the side that gains most and is least price-sensitive. Subsidise the side whose presence creates the other side's value (Rochet and Tirole; Parker and Van Alstyne).
- Options: transaction fee, subscription/access, enhanced access (promoted listings), curation fee, value-added services (payments, insurance, logistics).
- **Set the take rate below the value the platform adds per transaction.** Above it, leakage and multi-homing grow. Bill Gurley's "A Rake Too Far" (2013) is the classic warning against maximising take rate.
- Leakage defences: payments escrow, trust and safety, insurance, reviews only for on-platform transactions, workflow tools, and a lower take rate on repeat business.

### Governance
- Decide openness at each layer: who can join, who can build, what data is shared, how rules change.
- Curation spectrum: open with ex-post enforcement versus vetted entry. Quality problems usually call for better filters before tighter gates.
- Publish rules, give appeal routes, and avoid competing unfairly with your own complementors. Self-preferencing is both a trust problem and a regulatory one.

### Regulation (status at December 2026; flag and route)
- **EU DMA** (Regulation 2022/1925): obligations on designated gatekeepers' core platform services have applied since March 2024. These include no self-preferencing in ranking, allowing steering and alternative app distribution, data portability, and interoperability for messaging (→ `digital-markets-act.md`). It also creates opportunities for business users and challengers.
- **EU DSA** for online-platform duties (→ `digital-services-act.md`). The **P2B Regulation** (2019/1150) covers terms, ranking transparency and complaint handling towards business users.
- **UK DMCC Act 2024:** the CMA designated Google (general search) and Apple and Google (mobile platforms) with Strategic Market Status in October 2025. It has imposed or consulted on conduct requirements and accepted commitments since. Check current status.
- **EU Platform Work Directive** (2024/2831), transposition due December 2026: it presumes employment in some cases and regulates algorithmic management. This matters for labour marketplaces.

## Idea-generation moves

- **"Draw the interaction, not the org chart."** Map participants, value unit and filter, then ask what second interaction the same participants could have.
- **"Who would you pay to show up?"** Name the side and the cheapest way to make them stay for a quarter.
- **"Atomic network."** What is the smallest place where this works without you? Launch only there.
- **"Kill the tool."** If the network vanished, would anyone still use the product? If not, you need single-player value.
- **"Invert the take."** What would you charge if leakage were impossible, and what features would make that nearly true?
- **"Become the complement."** If a dominant platform exists, can you win as a complement and use DMA/DMCC rights (steering, interoperability, data access)?
- **"Negative-effect audit."** What gets worse as you grow (spam, fraud, crowding)? Design the filter before it is needed.

## Challenge and pitfalls

- **Platform for platform's sake.** Many businesses are better as pipelines or as a product with a marketplace feature.
- **Counting users, not liquidity.** Sign-ups hide empty marketplaces.
- **Scale mistaken for network effects.** Economies of scale and brand are not network effects. Test with the "A gets better when B joins" question.
- **Global ambitions on local effects.** Ten half-liquid cities lose to one rival with three full ones.
- **Take rate drift.** Raising fees once dominant invites leakage, multi-homing, rivals and regulators.
- **Ignoring multi-homing.** Drivers and riders on two apps cap your moat. Measure the share of each side that multi-homes.
- **Governance as an afterthought.** Trust and safety failures can turn a network effect negative quickly.
- **Red-team question:** "If a rival offered zero take rate for a year in our best city, which side would leave first, and why would they come back?"

## Output shapes

- **Platform canvas table:** sides, value unit, filter, pull/facilitate/match tools, monetised side, subsidised side, leakage risk.
- **Network-effect scorecard:** type, strength test result, local/global, multi-homing cost, ceiling.
- **Winner-take-all test:** three conditions scored 1–5 with evidence.
- **Cold-start plan:** atomic network, hard side, subsidy, success threshold, copy-paste sequence.
- **Flywheel diagram** (Mermaid graph): more supply → better selection → more demand → more supply, with negative loops marked.
- **Governance charter:** access rules, curation, data sharing, dispute handling, regulatory exposure.

## Related references

`digital-markets-act.md` · `digital-services-act.md` · `revenue-model-design.md` · `strategic-partnerships.md` · `game-theory-applications.md`
