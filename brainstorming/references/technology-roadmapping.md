# Technology Roadmapping

> **Load when:** building or reviewing a technology roadmap that links business goals to technology choices and timing: R&D and product-technology roadmaps, enterprise IT modernisation, capability-based planning, technology radars, lifecycle and obsolescence planning, or deciding when to adopt an emerging technology.
> **Not for:** product feature roadmaps and prioritisation (→ `product.md`), long-range futures and scenarios (→ `strategic-foresight.md`, `scenario-modelling.md`), balancing an investment portfolio (→ `portfolio-management.md`), running the idea funnel (→ `innovation-pipeline.md`), tracking competitors (→ `competitive-intelligence.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **Which decisions must this roadmap inform, and by when?** Budget round, R&D funding, platform choice, end-of-support deadline. A roadmap that informs no decision is a poster.
2. **Whose roadmap is it?** R&D, enterprise IT, a product line, a sector consortium. That sets the layers and the owner.
3. **What horizon and cadence?** 12–18 months for IT estates, 5–15 years for deep tech. Who reviews it, how often, and what triggers a change?
4. **What business goals or market drivers does it serve?** If nobody can name them, start there.
5. **How certain is each item?** Committed, planned, exploring. Missing confidence levels turn guesses into promises.
6. **What is forcing change already?** Vendor end-of-life, regulation, skills loss, contract expiry, security debt.

## Frameworks and tools

### Multi-layer roadmap and the Cambridge T-Plan (Phaal, Farrukh and Probert, Institute for Manufacturing, 2001)
The standard structure has time across the top and layers down the side:

| Layer | Question | Typical contents |
|---|---|---|
| Market and business (know-why) | Why act? | Customer needs, trends, regulation, competitor moves, business goals |
| Product, service or capability (know-what) | What must we deliver? | Products, features, services, capabilities, performance targets |
| Technology and resources (know-how) | How will we do it? | Technologies, platforms, skills, partners, funding, R&D projects |

Run a T-Plan-style fast start as a short sequence of facilitated workshops:
1. **Market:** list drivers; group and prioritise them per segment.
2. **Product:** list feature or capability concepts; score them against the drivers in a grid.
3. **Technology:** list technology options; score them against the features in a second grid.
4. **Charting:** place items on the time-based chart, draw links across layers, mark gaps and decision points.
Cambridge's S-Plan (2007) adapts the approach for strategic, organisation-wide landscapes. Start small (one product line) before scaling.

### Capability-based planning
- Build a **business capability map** (what the organisation does, not how; stable over years). The Open Group's TOGAF describes capability-based planning.
- Heat-map each capability for strategic importance and current maturity or technology health. Roadmap items should close the gap on capabilities that are both important and weak.
- Use when IT roadmaps are project lists without a "why", or when several departments want overlapping systems.

### Technology readiness
- **TRL 1–9** (originated at NASA; used by the EU Horizon programmes and many funders): 1–3 research, 4–6 lab-to-relevant-environment validation, 7–9 demonstrated and proven in operation. Ask "what evidence puts it at that level?"
- **MRL** (manufacturing readiness levels, US DoD) when scaling production is the risk.
- Use readiness to set the roadmap layer and the type of investment (research grant, pilot, procurement).

### Technology radar (Thoughtworks)
- Quadrants: techniques; tools; platforms; languages and frameworks. Rings: **Adopt, Trial, Assess, Hold**.
- Build your own: each team nominates items, a small group agrees rings with a one-line rationale, and the radar is republished on a fixed cadence (Thoughtworks publishes twice a year). "Hold" is as useful as "Adopt": it records what to stop starting.

### Lifecycle and obsolescence
- Inventory components with vendor end-of-sale, end-of-support and end-of-life dates; flag anything unsupported within the roadmap horizon.
- Classify applications with Gartner's **TIME** model (Tolerate, Invest, Migrate, Eliminate) or a similar lifecycle stage (emerging, mainstream, contained, retiring).
- Example of a dated forcing event: Microsoft Project Online retired on 30 September 2026. Check current vendor notices; they move.

### Wardley mapping (Simon Wardley)
- Map user needs down a value chain of components, then place each on the evolution axis: genesis, custom-built, product (and rental), commodity (and utility).
- Read it for strategy: build what is in genesis and differentiating, buy products, consume commodities as utilities. Look for inertia (custom-building commodities) and for components about to commoditise.

### Portfolio balance and staging
- **Three Horizons** (Baghai, Coley and White, *The Alchemy of Growth*, 1999): H1 defend the core, H2 build emerging businesses, H3 create options. Check the roadmap is not all H1.
- **Real options:** stage investments with explicit decision gates (proceed, pivot, stop) and the evidence each gate needs.
- Hype cycles describe attention, not adoption; treat them as one input, not a timing model.

## Idea-generation moves

- **"Start from the forcing dates."** Plot every end-of-support, contract expiry and regulatory deadline first; much of the roadmap is already written.
- **"Draw the missing link."** For every technology item, name the capability and business driver it serves; for every driver, the item that addresses it.
- **"What would make this item obsolete?"** For each big bet, name the substitute technology and the signal that would show it arriving.
- **"Move one dot."** On the Wardley map, ask what happens if a key component commoditises two years early.
- **"Hold list."** Ask the team for three technologies to stop investing in.
- **"Fund the uncertainty."** Turn low-confidence items into small, time-boxed experiments with a decision date.

## Challenge and pitfalls

- **Roadmap as Gantt chart:** dates without confidence or decision points create false commitments. Use committed, planned and exploring bands.
- **Technology push:** layers drawn bottom-up from what engineers find interesting, with no market link.
- **Set and forget:** no owner, no review cadence, no trigger for change.
- **One roadmap for every audience:** executives need decisions and investment; engineers need sequencing and dependencies. Derive views from one source.
- **Ignoring run costs and skills:** a new platform needs people to operate it and budget beyond year one.
- **Tool before method:** buying a roadmapping tool before agreeing layers, owners and cadence.
- **Challenge the premise:** "Would a shorter list of three bets and a hold list serve the decision better than a full roadmap?"
- **Red-team question:** "If budget were cut by a third tomorrow, which items would you drop, and does the roadmap show why?"

## Output shapes

- **Multi-layer roadmap table:** rows market/business, capability/product, technology/resources; columns time buckets (Now/Next/Later, or years); confidence band and decision gates marked.
- **Link grids:** drivers × features and features × technologies with scores.
- **Capability heat map:** capability, importance, current health, target, roadmap item.
- **Technology radar:** item, quadrant, ring, rationale, owner, date.
- **Obsolescence register:** component, version, end-of-support date, risk, action, owner.
- **Mermaid gantt** for sequencing, with milestones for decision gates.

## Related references

`strategic-foresight.md` · `portfolio-management.md` · `innovation-pipeline.md` · `product.md` · `digital-strategy.md`
