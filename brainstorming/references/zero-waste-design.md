# Zero-Waste Design

> **Load when:** designing products, packaging, services or operations to eliminate waste: circular business models, material choice, design for disassembly and repair, end-of-life ownership, and the EU and UK rules that now drive them (ESPR, Digital Product Passport, packaging EPR, right to repair).
> **Not for:** corporate reporting and greenwashing law in general (→ `sustainability-frameworks.md`), assessing an energy or industrial technology (→ `cleantech.md`), logistics and supplier network design (→ `supply-chain-optimisation.md`), farm and food waste at source (→ `agtech-agriculture.md`).
> **Boundary:** regulatory dates are as at December 2026 and many depend on delegated acts still being adopted. Flag them for confirmation before a product or compliance decision.

## Opening questions

Ask one at a time; skip what is known.

1. **Which waste stream matters most** by mass, cost, environmental impact or visibility? Start with the biggest, not the easiest.
2. **Who owns the product at end of life today,** and who could? Ownership drives incentives.
3. **What is the product's real failure mode:** it breaks, wears out, goes out of fashion, or becomes obsolete through software?
4. **Which markets do you sell into,** and which product groups? This sets EU ESPR, PPWR, EPR and repair obligations.
5. **What claim do you want to make** ("zero waste", "recyclable", "compostable")? Claims carry legal risk.

## Frameworks and tools

### Definitions to fix first
- **Zero Waste International Alliance (ZWIA) definition:** "The conservation of all resources by means of responsible production, consumption, reuse, and recovery of products, packaging, and materials without burning and with no discharges to land, water, or air that threaten the environment or human health." Under it, incineration with energy recovery is **not** zero waste.
- "Zero waste to landfill" is a narrower operational claim and often relies on incineration. Say which one the user means.

### Waste hierarchy and R-ladder
- **Waste hierarchy** (EU Waste Framework Directive 2008/98/EC; UK equivalent): prevention → preparing for reuse → recycling → other recovery (including energy) → disposal.
- **R-ladder (9R)**, widely used in Dutch circular-economy policy research: R0 Refuse, R1 Rethink, R2 Reduce, R3 Reuse, R4 Repair, R5 Refurbish, R6 Remanufacture, R7 Repurpose, R8 Recycle, R9 Recover (energy).
- **How to use:** generate at least one option per rung, highest first. Recycling is the last material option, not the first idea.

### Circular economy: Ellen MacArthur Foundation
- **Three principles:** eliminate waste and pollution; circulate products and materials at their highest value; regenerate nature.
- **Butterfly diagram:** a *technical cycle* (share, maintain and prolong, reuse and redistribute, refurbish and remanufacture, recycle; inner loops preserve more value) and a *biological cycle* (cascade, anaerobic digestion or composting, return nutrients). Place every material in one cycle; materials that mix both (coated paper, blended textiles) are a design problem.
- **ISO 59004:2024, ISO 59010:2024 and ISO 59020:2024** give circular-economy vocabulary and principles, business model guidance, and measurement of circularity.

### Design for disassembly and repair checklist
- Reversible fasteners (screws, clips) over adhesives and welds; standard tool types.
- Mono-materials or easily separated materials; mark polymer types.
- Modular wear parts and batteries replaceable by users or independent repairers.
- Spare parts and repair information available for the product's expected life.
- Software support long enough that the hardware is not obsoleted early.
- Score each design on time to disassemble key components and the share of mass recoverable as clean streams.

### Circular business models
Product-as-a-service and leasing, take-back and resale, refurbishment, refill and reuse systems, sharing platforms. For each, ask: who owns the asset, who pays for reverse logistics, and does the margin survive the return rate?

### Regulatory drivers (December 2026; verify)
- **EU Ecodesign for Sustainable Products Regulation (ESPR)**, Regulation (EU) 2024/1781, in force July 2024: product-group delegated acts set durability, repairability, recycled content and information requirements. **Ban on destroying unsold apparel and footwear** applies to large companies from 19 July 2026 (medium companies later).
- **Digital Product Passport:** the EU DPP registry became operational on 20 July 2026. The iron and steel delegated act is indicated for late 2026 and textiles, tyres and aluminium for 2027; battery passports become mandatory on 18 February 2027 under the Batteries Regulation (EU) 2023/1542. The Commission calls these dates indicative.
- **EU Packaging and Packaging Waste Regulation (PPWR)**, Regulation (EU) 2025/40, applying from 12 August 2026, with recyclability, recycled-content, reuse and minimisation targets phasing in to 2030 and beyond.
- **Right to Repair Directive (EU) 2024/1799:** member states apply it from 31 July 2026. Manufacturers of listed products (e.g. washing machines, phones, vacuum cleaners) must offer repair beyond warranty at a reasonable price and must not block independent repair; the legal guarantee is extended when consumers choose repair.
- **UK packaging EPR:** producers have paid PackUK disposal fees since 2025; from 2026–27 fees are modulated by recyclability (red at 1.2× amber, rising to 1.6× and 2.0× in following years). A drinks-container deposit return scheme is planned from October 2027; check current status.
- **Claims:** "recyclable", "biodegradable" and "compostable" claims fall under the EU Empowering Consumers Directive (from 27 September 2026) and the UK CMA Green Claims Code.

### Life-cycle check
Use ISO 14040/14044 LCA (see `cleantech.md`) when a circular option may shift burden: a reusable container needs enough trips to beat single use; a lighter mixed-material pouch may be less recyclable than a heavier mono-material one.

## Idea-generation moves

- **Climb the ladder:** for the target waste stream, one idea per R, starting from Refuse.
- **Delete the part:** which component could disappear entirely if the product were designed for its actual use?
- **Own it forever:** "If we owned this product for its whole life and paid for its disposal, what would we change?"
- **Next user's view:** design for the repairer, refurbisher or recycler as a user; interview one.
- **Waste as feedstock:** who nearby could use this stream as input (industrial symbiosis)?
- **Service swap:** could the customer buy the outcome (clean clothes, light, mobility) instead of the product?

## Challenge and pitfalls

- **Recycling-first thinking.** It preserves the least value and depends on infrastructure that may not exist.
- **Biodegradable is not circular.** Many "compostable" plastics need industrial composting, contaminate recycling streams and break down poorly in the open.
- **Take-back without volumes.** Reverse logistics at low return rates can cost more and emit more than the waste saved.
- **Durability nobody values.** Long-life products fail commercially if fashion or software drives replacement; tackle the obsolescence driver.
- **Shifting burden** from waste to energy, water or transport; check with LCA.
- **Claims exposure:** "zero waste" or "100% recyclable" without evidence of real-world collection and recycling.
- **Challenge the premise:** is the product needed at all, or is the waste a symptom of the business model?
- **Red-team question:** "Where does this product physically end up in five years, and who will have paid for that?"

## Output shapes

- **Material flow map** (Mermaid flowchart or Sankey-style table) from inputs to every end-of-life route, with tonnages.
- **R-ladder option table:** rung, idea, waste avoided, cost, feasibility, owner.
- **Design-for-disassembly scorecard** per product variant.
- **Regulatory timeline:** obligation, product group, market, date, status (adopted / indicative).
- **Claims risk check:** claim, evidence, rule, verdict.

## Related references

`sustainability-frameworks.md` · `cleantech.md` · `supply-chain-optimisation.md` · `design-thinking.md` · `value-chain-analysis.md`
