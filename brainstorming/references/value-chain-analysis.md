# Value Chain Analysis

> **Load when:** working out where a business creates cost and differentiation activity by activity, finding linkages, deciding what to make, buy or partner on, or locating where margin sits in an industry or ecosystem.
> **Not for:** physical flow, inventory and logistics optimisation (→ `supply-chain-optimisation.md`); process-level waste and lean improvement (→ `operational-excellence.md`); sourcing and supplier contracts (→ `vendor-management.md`); multi-sided platform design (→ `platform-strategy.md`); go-to-market and commercial model (→ `commercial-strategy.md`).

## Opening questions

Ask one at a time.

1. **What is the strategic question?** Cost position, differentiation, outsourcing, entering an adjacent stage, or margin pressure. The analysis should serve one decision.
2. **Which value configuration are you?** A **chain** (transforms inputs into products, as in manufacturing), a **shop** (solves customer problems, as in consulting, hospitals and engineering), or a **network** (connects customers, as in banks, telecoms and platforms). Stabell & Fjeldstad (1998) showed that Porter's chain fits shops and networks poorly.
3. **What is the unit of analysis?** One business unit and one product line. A corporate-wide chain blurs everything.
4. **How do you compete: lower cost, or uniqueness the buyer pays for?** This decides whether you hunt cost drivers or differentiation drivers.
5. **What cost and activity data exists?** General ledger by cost centre, time data, process maps. This decides how precise the costing can be.
6. **Who else captures value in the industry?** Suppliers, channels, complementors and customers' own value chains.

## Frameworks and tools

### Porter's value chain (*Competitive Advantage*, 1985), applied properly
- **Primary activities:** inbound logistics, operations, outbound logistics, marketing and sales, service.
- **Support activities:** firm infrastructure, human resource management, technology development, procurement.
- Split activities that are **technologically and economically distinct**, have different cost drivers, are a significant or growing share of cost, or are done differently by competitors. Do not just copy the nine generic boxes.
- **Value system:** link your chain to supplier, channel and buyer value chains. Differentiation comes from lowering the buyer's cost or raising the buyer's performance in *their* chain.
- **Margin** is what buyers pay minus the total cost of the activities. The point of the analysis is to explain your margin compared with rivals'.

### Activity table (the core worksheet)

| Activity | Cost (£, % of total) | Cost driver | Differentiation contribution to buyer | vs main competitor | Linkages | Action |
|---|---|---|---|---|---|---|
| e.g. Field service | £4.2m, 18% | Visit density, first-time-fix rate | Uptime guarantee buyers pay for | Higher cost, better uptime | Product design ↔ service (modular parts) | Keep in-house; redesign for remote diagnostics |

How to fill it: assign costs and assets to activities. Use **time-driven activity-based costing** (Kaplan & Anderson, 2004) for shared resources: capacity cost rate × time per transaction. This is simpler than surveying staff on percentages. Then rate each activity's effect on what buyers value.

### Cost drivers and differentiation drivers (Porter)
- **Cost drivers:** scale, learning, capacity utilisation pattern, linkages, interrelationships with other business units, vertical integration, timing, discretionary policies, location, institutional factors.
- **Uniqueness drivers:** policy choices (features, service levels, inputs), linkages, timing, location, interrelationships, learning, integration, scale, institutional factors.
- Scoring rule: for each of the top five activities by cost, name the dominant driver and ask whether you control it. Controllable drivers are where options come from.

### Linkages
Linkages are where Porter locates sustainable advantage, because they are hard to copy. Hunt for three kinds: **internal** (design ↔ service cost, procurement quality ↔ rework), **vertical** with suppliers (just-in-time, joint design) and **vertical** with channels and buyers. For each linkage ask: "Who optimises this today?" Usually no one does, because it crosses departments.

### Make, buy or partner by activity

| | Low capability vs best supplier | High capability |
|---|---|---|
| **High strategic importance** (source of differentiation, hard to specify, high asset specificity) | Build or acquire the capability; partner short-term | Keep in-house and invest |
| **Low strategic importance** (commodity, easy to specify, competitive supply market) | Buy / outsource | Outsource or sell the capability as a service |

Base it on transaction cost economics (Williamson): high asset specificity, uncertainty and frequency favour internal or hybrid governance. Also use core competence logic (Prahalad & Hamel, 1990). Check exit costs, supplier lock-in and loss of learning.

### Beyond the chain: value networks and ecosystems
- Use a **value network** map (roles, value exchanges and intangible flows; Verna Allee) when value comes from relationships rather than sequence.
- Use **ecosystem** analysis (Adner, *The Wide Lens*, 2012; Jacobides, Cennamo & Gawer, 2018) when your offer needs complementors to succeed. Map **co-innovation risk** (others must innovate too) and **adoption-chain risk** (intermediaries must adopt first).

### Wardley mapping as a complement
Simon Wardley's maps place the components of a user need on a value chain (vertical, from visible to invisible) against **evolution** (genesis → custom-built → product → commodity/utility). Use them to decide which activities to commoditise, outsource or build. Custom-building components that are already utilities is a common waste. Wardley maps add movement over time, which Porter's static chain lacks.

### Smile curve
The smile curve (Stan Shih, Acer, early 1990s) shows that in many industries, value added is high at both ends (R&D, design, brand, after-sales service) and low in the middle (assembly, manufacturing). Use it to ask where margin sits across the industry's stages and whether to move along the curve. Test it against data rather than assuming it: in some sectors (scarce manufacturing such as leading-edge semiconductor fabrication) the middle earns a lot.

## Idea-generation moves

- **"Delete an activity."** What would the business look like without it? Could the customer or a partner do it more cheaply?
- **"Move one stage."** Integrate forward or backward one step, or exit a stage; check the smile curve for where margin sits.
- **"Buyer's chain first."** Map the customer's value chain and find where you could lower their cost or raise their performance.
- **"Linkage audit."** For each pair of adjacent departments, name one decision that raises cost on the other side.
- **"Evolution check."** On a Wardley map, flag every component you build that is already a commodity.
- **"Competitor chain overlay."** Draw a rival's chain next to yours and mark where they spend differently, not just less.

## Challenge and pitfalls

- **Is the value chain the right lens?** For a professional-services firm or a platform, use the value shop or network configuration, or an ecosystem map.
- **Generic boxes:** listing Porter's nine categories without splitting them into real activities produces no insight.
- **Cost without value:** cutting an activity that buyers pay a premium for.
- **Allocated, not driven, costs:** spreading overheads by revenue hides cross-subsidies. Use time-driven ABC for big shared costs.
- **Static picture:** chains change as components commoditise and technologies shift. Revisit with Wardley-style evolution.
- **Outsourcing the linkage:** outsourcing an activity can break the cross-functional linkage that was the advantage.
- **Red-team question:** "Which activity would a new entrant skip entirely, and what would that do to our margin?"

## Output shapes

- **Activity table:** activity, cost, driver, buyer value, comparison with competitor, linkages, action.
- **Value chain diagram** (Porter's layout) annotated with cost % and differentiation sources; Mermaid `flowchart LR` for the value system.
- **Make/buy/partner matrix** by activity, with rationale and exit risks.
- **Wardley map** of the main user need, with intended moves.
- **Industry smile-curve sketch:** stages × margin, marking where you play now and where you are heading.
- **Value network or ecosystem map** showing roles, flows, co-innovation and adoption risks.

## Related references

`supply-chain-optimisation.md` · `operational-excellence.md` · `vendor-management.md` · `platform-strategy.md` · `commercial-strategy.md`
