# Supply Chain Optimisation

> **Load when:** improving or redesigning a physical supply chain: network and sourcing footprint, S&OP or IBP, inventory policy, service versus cost versus working capital trade-offs, the bullwhip effect, resilience and supplier risk, supply-chain due-diligence law, or Scope 3 emissions in the chain.
> **Not for:** choosing, contracting and governing individual suppliers (→ `vendor-management.md`), where value is created across the firm (→ `value-chain-analysis.md`), process waste inside one site (→ `operational-excellence.md`, `workflow-optimisation.md`), statistical forecasting method (→ `forecasting-and-prediction-models.md`), ESG reporting standards (→ `sustainability-frameworks.md`).
> **Boundary:** due-diligence and trade law is changing fast and varies by jurisdiction. Give the shape of each regime and its date, flag that it must be checked, and send scope or liability questions to counsel.

## Opening questions

Ask one at a time; skip any already answered.

1. **Where do you lose most: cost, service level or working capital?** The answer decides whether this is an inventory, network, planning or sourcing problem.
2. **What does the network look like?** Number of SKUs, sites, tiers of suppliers you can name, lead times, make-to-stock versus make-to-order.
3. **Which single supplier, site or lane would stop you within two weeks if it failed?** This finds the resilience gap faster than any risk register.
4. **How is the plan made today?** Is there one agreed demand number that finance, sales and operations all use, and who owns it?
5. **Which markets do you sell into and source from, and how big are you?** This decides which due-diligence and forced-labour laws apply.
6. **Is there a customer or regulator asking for emissions or traceability data?** Scope 3 and origin evidence change sourcing choices.

## Frameworks and tools

### SCOR Digital Standard (ASCM)
**When:** mapping a chain end to end, benchmarking, or agreeing a shared vocabulary across functions.
**How:** ASCM's SCOR Digital Standard (SCOR DS) replaced SCOR 12.0 and is maintained online by ASCM, so check its site for the current metric set. Map each node against the seven processes: **Orchestrate, Plan, Order, Source, Transform, Fulfil, Return**. Pick a handful of metrics across its performance attributes (reliability, responsiveness, agility, cost, profit, assets, and environmental and social), for example perfect order fulfilment, order fulfilment cycle time and cash-to-cash cycle time. **Wrong tool when** the problem is one site's flow; use lean tools instead.

### S&OP and integrated business planning (IBP)
**When:** functions plan to different numbers, or there is chronic firefighting.
**How:** run a monthly cycle with a fixed order: (1) data and product review, (2) demand review (unconstrained demand, with bias and forecast error reported), (3) supply review (capacity and constraints), (4) pre-S&OP reconciliation (gaps, scenarios, options with costs), (5) executive meeting that **decides**. IBP extends this to finance and strategy over an 18–24 month horizon in money as well as units. Test: "Name the last decision the executive meeting changed."

### Inventory policy
| Tool | Use | How |
|---|---|---|
| **ABC/XYZ** | Segment before setting policy | ABC by annual consumption value (Pareto); XYZ by demand variability (coefficient of variation). AX: tight continuous review. CZ: make to order, consolidate or delist. |
| **EOQ** (Harris, 1913) | Order quantity for stable demand | EOQ = √(2DS/H): D annual demand, S cost per order, H holding cost per unit per year. The cost curve is flat near the optimum, so round to pack sizes. Wrong for lumpy, seasonal or capacity-limited items. |
| **Safety stock** | Buffer for variability | Demand variability only: SS = z × σ_d × √L. With lead-time variability: SS = z × √(L·σ_d² + d̄²·σ_L²). z comes from the cycle service level (95% ≈ 1.65). Report what each extra point of service costs. |
| **Decoupling point / postponement** | Variety with short lead times | Hold generic stock upstream and customise late (packaging, labelling, configuration). Ask where the customer order can enter the chain. |

### Bullwhip effect
Order variability amplifies as it moves upstream (Forrester's industrial dynamics; Lee, Padmanabhan and Whang, 1997). Their four causes are demand-signal processing, order batching, price fluctuations, and rationing and shortage gaming. For each, ask which applies: share point-of-sale data, reduce batch sizes, use everyday pricing instead of promotions, allocate shortages by past sales. Compare the variance of orders against the variance of sales at each tier to measure it.

### Resilience versus efficiency
- **Time to recover (TTR) and time to survive (TTS)** (Simchi-Levi and colleagues): for each critical node, estimate how long it takes to restore supply, and how long you can keep serving customers from stock and alternatives. TTR > TTS marks an exposure. This prioritises without probability guesses.
- **Options and their price:** dual or multi-sourcing (qualification cost, lower volume leverage), nearshoring or friend-shoring (landed cost, capability gaps), strategic buffers (working capital), and design for substitution (approved alternative parts).
- **Multi-tier mapping:** most disruptions start at tier 2 or deeper. Map at least the critical parts down to the raw-material source.

### Supplier risk
Score suppliers on financial health, concentration (share of your spend and you of theirs), geography (single region, chokepoint lanes), cyber and ESG. Use Kraljic positioning from `vendor-management.md` to decide where risk work is worth the effort.

### Due-diligence and forced-labour law (check current status)
| Regime | Status as of December 2026 |
|---|---|
| **EU CSDDD** (Directive 2024/1760, amended by Omnibus I, Directive (EU) 2026/470) | Scope cut to EU companies over 5,000 employees and €1.5bn turnover (separate non-EU thresholds). Transposition by 26 July 2028; companies comply from 26 July 2029. |
| **EU Deforestation Regulation (EUDR)** | Delayed again by Regulation (EU) 2025/2650: applies from 30 December 2026 for large and medium operators, 30 June 2027 for micro and small operators. Further simplification measures have followed; check before relying on details. |
| **EU Forced Labour Regulation** (2024/3015) | Market ban on products made with forced labour applies from 14 December 2027. No knowledge test. |
| **German LkSG** (in force since 2023) | Government bill (Drucksache 21/2474) removes the reporting duty retroactively and narrows fines. BAFA stopped checking reports in 2025. Confirm whether the bill has passed. |
| **UK Modern Slavery Act 2015, s54** | Annual statement for organisations with turnover of £36m or more. A 2026 bill proposes mandatory content areas and financial penalties. Check its progress. |
| **US UFLPA** (since June 2022) | Rebuttable presumption that goods made wholly or partly in Xinjiang, or by listed entities, use forced labour. CBP detains shipments unless importers prove otherwise with supply-chain tracing. |

Also check: the EU CBAM definitive period (from 2026) for steel, aluminium, cement, fertilisers, hydrogen and electricity imports, and current US tariff measures, which have changed repeatedly since 2025.

### Scope 3
Use the **GHG Protocol Corporate Value Chain (Scope 3) Standard**: 15 categories; category 1 (purchased goods and services) and category 4 (upstream transport) usually dominate for manufacturers and retailers. Start with spend-based estimates to find hotspots, then replace the top suppliers' figures with supplier-specific data. Reporting rules sit in `sustainability-frameworks.md`.

## Idea-generation moves

- **TTR/TTS sweep.** "List the ten nodes with the longest recovery time. Which ones recover slower than we run out?"
- **Segment, then differentiate.** "Which of our products should have a lean chain and which an agile one?" (Fisher's functional versus innovative products, HBR 1997.)
- **Move the decoupling point.** "What could we make generic and finish later, closer to the customer?"
- **Kill the batch.** "Which order, production or shipping batch exists only because of a fixed cost we could cut?"
- **One number.** "What if sales, finance and operations had to plan from one forecast with bias published monthly?"
- **Supplier's view.** "What does our ordering pattern look like from tier 1? Are we causing their bullwhip?"
- **Regulatory map.** "For each sourcing country and commodity, which law needs evidence from us, and do we have it today?"

## Challenge and pitfalls

- **Chain-wide versus local optima.** Procurement savings that raise inventory or expediting costs elsewhere. Insist on total landed cost and cash-to-cash.
- **Service level confusion.** Cycle service level, fill rate and on-time-in-full are different measures. Ask which one the target means.
- **Safety stock on the wrong variable.** Buffering for demand variability when lead-time variability or supplier reliability is the real driver.
- **Forecast accuracy without bias.** A forecast can be accurate on average and consistently high. Track bias separately.
- **Resilience theatre.** A second source that was never qualified, or that uses the same tier-2 supplier, is not a second source.
- **Nearshoring by headline.** Compare full landed cost, capability, lead time and risk; it is often right for some SKUs, not for the range.
- **Due diligence as paperwork.** Regulators and courts look for risk-based action and remediation, not questionnaires.
- **Challenge the premise:** "Is this a supply chain problem, or a product-range, pricing or promotion problem showing up in the supply chain?"
- **Red-team question:** "If our top supplier's region were shut for eight weeks from tomorrow, what would we ship, to whom, and who decides?"

## Output shapes

- **Network map** (Mermaid flowchart: suppliers by tier → plants → DCs → customers, with lead times on edges and single points of failure highlighted).
- **TTR/TTS table:** node, part or product, TTR, TTS, gap, revenue at risk, mitigation, owner.
- **Inventory policy table:** segment (ABC/XYZ), review policy, service-level target, safety-stock formula, reorder point, owner.
- **S&OP calendar:** steps, owners, inputs, decisions, dates in the monthly cycle.
- **Regulatory exposure matrix:** law, trigger (size, market, commodity), obligation, evidence held, gap, date.

## Related references

`vendor-management.md` · `value-chain-analysis.md` · `forecasting-and-prediction-models.md` · `sustainability-frameworks.md` · `risk-management-frameworks.md`
