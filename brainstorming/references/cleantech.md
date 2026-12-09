# Cleantech

> **Load when:** generating, comparing or stress-testing clean technology options (energy generation, storage, efficiency, electrification, hydrogen, carbon removal, low-carbon materials): maturity, life-cycle impact, levelised cost, learning curves, policy dependence, offtake and project finance.
> **Not for:** corporate reporting and target frameworks (→ `sustainability-frameworks.md`), product circularity and packaging (→ `zero-waste-design.md`), farm technology (→ `agtech-agriculture.md`), generic technology timelines (→ `technology-roadmapping.md`), investment-case structure (→ `business-case-development.md`).
> **Boundary:** policy incentives below are as at December 2026 and change with budgets and elections. Tax-credit eligibility is fact-specific; send the user to tax counsel before decisions.

## Opening questions

Ask one at a time; skip what is known.

1. **What job must the technology do?** Generation, storage, efficiency, fuel switch, process heat, removal, materials. And what does it replace (the baseline)?
2. **Who is deciding, and what is the decision?** A corporate buyer, a developer, an investor, a start-up founder or a policymaker. Each needs different evidence.
3. **What is the binding constraint?** Cost, carbon, energy security, grid connection, space, permits, skills or capital.
4. **Where, and on which grid?** Grid carbon intensity, connection queues and incentives vary by country and region.
5. **Does it survive without subsidy?** And what happens if the subsidy changes mid-project?
6. **What claim will you make about it?** Reductions in your inventory, avoided emissions elsewhere, or a product claim.

## Frameworks and tools

### Maturity: technology and commercial readiness
- **Technology Readiness Levels (TRL 1–9)**, from NASA and used in EU Horizon programmes: 1–3 research, 4–6 lab to relevant-environment prototype, 7 demonstration in operational environment, 8 system complete and qualified, 9 proven in operation.
- TRL says nothing about markets. Pair it with a **Commercial Readiness Index** (ARENA, Australia: 1 hypothetical commercial proposition → 6 bankable asset class) or the **US DOE Adoption Readiness Levels**, which assess value proposition, market acceptance, resource maturity and licence to operate.
- **Rule of thumb:** project finance lenders want TRL 9 with operating track record; anything earlier needs equity, grants or concessional finance.

### Life-cycle assessment (ISO 14040 / 14044)
Use before claiming a technology is "green".
1. **Goal and scope:** functional unit (per kWh delivered, per tonne of product, per vehicle-km), system boundary (cradle-to-gate or cradle-to-grave), baseline compared.
2. **Inventory:** materials, energy, transport, end of life. Common databases: ecoinvent; tools include openLCA, SimaPro and Sphera LCA for Experts (formerly GaBi).
3. **Impact assessment:** climate change plus at least water, land, toxicity and mineral resource use, to catch burden shifting.
4. **Interpretation:** sensitivity to grid mix, lifetime and recycling assumptions; comparative claims to the public need critical review under ISO 14044.
Quick screen in a session: list the top three life-cycle stages by impact and the assumption each depends on.

### Levelised cost
- **LCOE** = (sum of discounted capex, opex, fuel and decommissioning) ÷ (sum of discounted energy produced). **LCOH** is the same for hydrogen per kg, where electricity price and electrolyser utilisation dominate.
- LCOE ignores **when** and **where** energy is delivered. For variable renewables add system costs or compare on a value basis (capture price, firming costs). Compare storage on cost per delivered MWh at the real cycle count, not cost per kWh of capacity.
- Run a sensitivity table on discount rate, capacity factor and capex; the discount rate often moves LCOE more than the technology choice.

### Learning curves (Wright's law)
Cost falls by a roughly constant percentage with each doubling of cumulative production. Use it to ask: "How many doublings until this reaches parity, and who pays for them?" Solar PV modules and lithium-ion batteries have shown steep historical learning; large bespoke projects (nuclear, CCS plants) have not. Do not apply a module-level learning rate to whole-system or installed costs.

### Marginal abatement cost curve (MACC)
Rank options by cost per tonne of CO2e abated (£/tCO2e) against abatement volume. Build it from the user's own options, not a published global curve. Watch for interdependence: efficiency measures reduce the abatement available from later fuel switches.

### Assessment scorecard (fill per option)

| Criterion | Question | Evidence |
|---|---|---|
| Abatement | Tonnes reduced versus the named baseline, which scope | LCA, metered data |
| Cost | LCOE/LCOH or £/tCO2e, with sensitivities | Model |
| Maturity | TRL and commercial readiness | References, operating plants |
| Policy dependence | Value lost if the incentive changes | Scenario |
| Supply chain | Critical minerals, single-country concentration | Bill of materials |
| Grid and permits | Connection date, planning risk | Network operator quote |
| Rebound and lock-in | Does it increase use or lock in fossil assets? | Reasoning |

### Policy drivers (December 2026; verify)
- **EU Net-Zero Industry Act**, Regulation (EU) 2024/1735: faster permitting for strategic net-zero manufacturing, a 2030 benchmark of 40% of EU deployment needs met by EU manufacturing, and non-price (resilience and sustainability) criteria in auctions and public procurement.
- **US Inflation Reduction Act as amended by the One Big Beautiful Bill Act** (4 July 2025): wind and solar credits (45Y/48E) end for projects that did not begin construction by early July 2026 unless placed in service by 31 December 2027; the 45V clean hydrogen credit ends for facilities beginning construction after 31 December 2027; consumer EV credits ended in 2025; foreign-entity-of-concern restrictions added. Storage, nuclear and geothermal kept longer runways. Confirm specifics with tax counsel.
- **UK:** Contracts for Difference allocation rounds, Great British Energy and the Clean Power 2030 plan; check current round terms.

### Offtake and project finance
- **Bankability** needs: revenue certainty (PPA, CfD, tolling or capacity contract), proven technology with warranties, an EPC contractor able to wrap performance, creditworthy offtaker, permits and grid connection secured.
- **Corporate PPAs:** physical or virtual (financial); price shape (pay-as-produced versus baseload) moves risk between buyer and seller.
- **First-of-a-kind (FOAK)** plants rarely get non-recourse debt; plan for blended finance, government loans or strategic equity, and budget for cost overruns.

### Greenwashing in technology claims
- Keep **reductions** (your inventory) separate from **avoided emissions** (impact on others versus a reference scenario; see WBCSD guidance on avoided emissions). Never net them.
- "Zero-emission" usually means at point of use; disclose life-cycle emissions.
- EU and UK consumer rules apply to technology marketing (see `sustainability-frameworks.md`).

## Idea-generation moves

- **Job, not gadget:** list five technologies that do the same job, including efficiency and demand reduction.
- **Doublings to parity:** for each emerging option, estimate cumulative doublings needed and who will fund them.
- **Subsidy-off test:** rebuild the model with zero incentive; what design change would still make it work?
- **Pair it:** what combination (solar plus storage, heat pump plus fabric upgrade, electrolyser plus curtailed power) beats each alone?
- **Borrow a supply chain:** which mass-produced component from another industry could cut cost?
- **Bottleneck hunt:** grid connection, transformers, skilled installers, permits: which one sets the real timeline?

## Challenge and pitfalls

- **Wrong baseline.** Abatement against coal looks wonderful on a gas or low-carbon grid.
- **Capacity versus energy.** Megawatts installed are not megawatt-hours delivered; ask for capacity factor.
- **Lab-to-plant gap.** Efficiency records in cells or stacks rarely survive scale-up, degradation and uptime.
- **Ignoring grid queues and permitting**, which often decide timelines more than technology.
- **Critical minerals and concentration risk** in batteries, magnets and electrolysers.
- **Rebound:** cheaper energy services can increase consumption.
- **Challenge the premise:** would demand reduction, efficiency or buying clean power beat building new technology?
- **Red-team question:** "If the main incentive disappeared tomorrow and interest rates rose two points, which of these projects survives?"

## Output shapes

- **Option scorecard** (table above) with a recommendation and its key assumption.
- **MACC table:** option, tCO2e, £/tCO2e, timing, dependencies.
- **LCOE/LCOH sensitivity table** (tornado-style ranges).
- **LCA summary:** functional unit, boundary, top hotspots, impact categories, data gaps.
- **Readiness matrix:** TRL against commercial readiness, with finance route per quadrant.

## Related references

`sustainability-frameworks.md` · `technology-roadmapping.md` · `business-case-development.md` · `financial-modelling-stress-testing.md` · `zero-waste-design.md`
