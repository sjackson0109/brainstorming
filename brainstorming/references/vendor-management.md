# Vendor Management

> **Load when:** deciding how to source a category, running an RFx, comparing total cost of ownership, shaping contract terms (SLAs, exit, IP, data protection), assessing and monitoring third-party risk, managing supplier performance and relationships, or planning an exit from a supplier.
> **Not for:** network design, inventory and chain-wide resilience (→ `supply-chain-optimisation.md`), co-equal alliances and joint ventures (→ `strategic-partnerships.md`), supplier part quality, PPAP and SPC (→ `quality-assurance.md`), detailed DORA obligations for financial entities (→ `dora-resilience.md`), GDPR duties beyond the processor contract (→ `gdpr-compliance-frameworks.md`), obtaining your own SOC 2 report (→ `soc2-attestation.md`).
> **Boundary:** contract wording, public-procurement procedure and regulatory notifications need procurement and legal sign-off. Help structure the thinking and the questions; do not draft binding clauses as final.

## Opening questions

Ask one at a time; skip any already answered.

1. **What happens if this vendor disappears tomorrow?** Downtime, regulatory breach, lost data, nothing much. This sets the governance tier.
2. **How much do you spend, and what would it cost to switch?** Spend share and switching cost together decide your leverage.
3. **What is the vendor's role: commodity supply, a service you rely on, or something that touches your data or customers?** Data and customer contact add privacy and security duties.
4. **Which regimes apply to you?** Financial entity (DORA, EBA outsourcing guidelines, UK PRA SS2/21), NIS2 essential or important entity, public body (UK Procurement Act 2023, EU procurement directives), regulated product.
5. **Is this a new sourcing decision, a renewal, a problem supplier or an exit?** Each needs a different playbook.
6. **Who owns the relationship day to day, and do they have time and authority?** Contracts without an owner drift.

## Frameworks and tools

### Kraljic matrix (Kraljic, HBR 1983)
**When:** before any sourcing or governance decision. **How:** plot each category on **profit impact** (spend, effect on product or service quality) against **supply risk** (number of suppliers, switching cost, scarcity, regulation).
| Quadrant | Strategy | Governance tier |
|---|---|---|
| **Strategic** (high impact, high risk) | Partnership, joint planning, long-term contracts, exit plan | Executive sponsor, quarterly business reviews, full risk monitoring |
| **Leverage** (high impact, low risk) | Competitive tender, volume consolidation, e-auctions | Category manager, annual re-test of market |
| **Bottleneck** (low impact, high risk) | Secure supply: buffer stock, alternatives, redesign to remove dependency | Risk monitoring, contingency plan |
| **Non-critical** (low impact, low risk) | Simplify: catalogues, purchasing cards, aggregation | Minimal, automated |
Re-plot after market changes; vendors move quadrants. Also ask how the vendor sees you (supplier preferencing): a strategic vendor that sees you as a nuisance account behaves differently.

### RFx process
1. **Requirements:** outcomes and must-haves, not a copy of the incumbent's product sheet.
2. **RFI** to learn the market; **RFP** for solutions; **RFQ** for price on a defined specification.
3. **Evaluation model fixed before bids open:** weighted criteria (for example price or TCO, capability, risk, ESG, references), scoring scale defined, evaluators scoring independently before moderation.
4. **Due diligence** on the shortlist (below), then negotiation with a known BATNA (best alternative to a negotiated agreement).
5. Public bodies: follow the applicable procedure (the UK Procurement Act 2023 has applied since 24 February 2025); do not improvise.

### Total cost of ownership
Sum over the contract life: purchase or subscription price, implementation and integration, internal staff time, training, running and support, price escalators, change requests, risk costs (expected downtime, compliance), and exit costs (data extraction, parallel running, re-procurement). Discount to present value when terms differ in length. Compare at least two realistic options, including "improve what we have".

### Contract essentials
- **SLAs:** measurable service levels, measurement method, reporting, **service credits** (a price adjustment, rarely real compensation), and termination rights for persistent failure. Consider experience-level measures (XLAs) where user experience matters more than uptime.
- **Exit:** exit plan agreed at signing, transition assistance, data return in a usable format and deletion certificate, step-in rights for critical services, no punitive termination fees. For cloud services in the EU, the Data Act gives switching rights and bans switching and data-egress charges from 12 January 2027 (cost-based charges only before then).
- **IP:** who owns deliverables, background IP licences, escrow for critical software.
- **Data protection:** a GDPR/UK GDPR Article 28 processor agreement (DPA): instructions, confidentiality, security, sub-processor approval, assistance, deletion, audit. International transfers need a mechanism (EU SCCs, UK IDTA or addendum, adequacy).
- **Security and audit:** security requirements, incident notification times, audit and access rights, sub-contracting limits.
- **Liability:** caps relative to the real loss, carve-outs for data breach and confidentiality.

### Third-party risk management and due diligence
Tier vendors by inherent risk (criticality × data access × regulatory exposure), then scale due diligence: financial health, ownership and sanctions screening, information security (questionnaire plus evidence such as ISO/IEC 27001 certificate scope or SOC 2 Type II report), business continuity, ESG and human rights (route chain-wide due-diligence law to `supply-chain-optimisation.md`), and **fourth parties** (the vendor's critical sub-contractors). Monitor continuously for the top tier; re-assess on renewal or material change. Watch **concentration**: many vendors on one cloud region or one payments processor fail together.

### ICT third parties in financial services (DORA)
Financial entities in the EU must apply DORA (since 17 January 2025): keep a **register of information** on all ICT third-party contractual arrangements, submitted to supervisors annually (deadlines set by each national authority); include the mandatory contract provisions in DORA Article 30 (stronger for services supporting critical or important functions); and have exit strategies. The ESAs designated the first critical ICT third-party providers in November 2025. Route detail to `dora-resilience.md`; for UK firms also check PRA SS2/21 and the critical third parties regime.

### Performance management and SRM
- **Scorecard:** quality, cost, delivery, service, ESG, plus innovation for strategic vendors. Five to eight measures, each with a target, data source and owner. Review monthly operationally and quarterly with the vendor's leadership.
- **Supplier relationship management (SRM):** for strategic vendors only: joint objectives, shared roadmap, executive sponsors on both sides, issue escalation path, and a 360° view (how the vendor rates you as a customer).
- **Problem supplier:** escalation ladder from performance meeting → improvement plan with dates → commercial remedies → exit planning.

### Exit planning
For every strategic and bottleneck vendor, write an exit plan before you need it: triggers, alternative suppliers, data and asset return, knowledge transfer, parallel running, timeline and cost, and who decides. Test it on paper annually for critical services.

## Idea-generation moves

- **Disappear tomorrow.** "If this vendor vanished overnight, what breaks in the first hour, day and month?"
- **Move the quadrant.** "How could we turn this bottleneck into non-critical: standardise the spec, qualify a second source, or design it out?"
- **Price the exit.** "What would leaving cost us today? If that number is frightening, what clause or architecture choice would lower it?"
- **Fourth-party trace.** "Whose failure would take down three of our vendors at once?"
- **Be a better customer.** "What do we do that makes this vendor's job harder or more expensive?"
- **TCO surprise hunt.** "Which cost will show up in year three that is not in the bid?"

## Challenge and pitfalls

- **Treating all vendors the same.** Spreading effort evenly over-governs pens and under-governs the core platform.
- **Lowest price over TCO.** The cheapest bid often wins on price and loses on change requests and exit.
- **Service credits as protection.** They rarely cover your loss; rely on design, resilience and exit rights.
- **Questionnaire theatre.** Self-assessment answers without evidence or follow-up.
- **No exit plan until the crisis.** Exit terms negotiated at signing are cheap; at termination they are expensive.
- **"Vendor management system" ambiguity.** In staffing, a VMS is a contingent-labour platform; clarify what the user means.
- **Challenge the premise:** "Should this be bought at all, or is it core enough to build or bring in-house?"
- **Red-team question:** "If our most critical vendor were breached tonight, when would we find out, and what does the contract force them to tell us?"

## Output shapes

- **Segmentation table:** vendor, category, Kraljic quadrant, annual spend, switching cost, risk tier, governance tier, owner.
- **RFx evaluation matrix:** criteria, weights, scoring guidance, scores per bidder, moderated total.
- **TCO model:** cost lines by year for each option, present value, assumptions.
- **Third-party risk register:** vendor, risk type (concentration, financial, cyber, ESG, fourth party, regulatory), rating, controls, monitoring, owner, review date.
- **Exit plan:** triggers, alternatives, steps, data return, timeline, cost, decision owner.

## Related references

`supply-chain-optimisation.md` · `strategic-partnerships.md` · `dora-resilience.md` · `gdpr-compliance-frameworks.md` · `risk-management-frameworks.md` · `nis2-directive.md`
