# COBIT and I&T Governance

> **Load when:** designing or assessing enterprise governance of information and technology (I&T) with COBIT. This covers tailoring a governance system, prioritising objectives, setting capability targets, mapping COBIT to other frameworks, and planning a move from COBIT 2019 to COBIT 7.
> **Not for:** board and corporate governance in general (→ `governance-frameworks.md`), internal control over financial reporting (→ `coso-framework.md`), enterprise risk methods (→ `risk-management-frameworks.md`), ISO certification (→ `iso-standards-compliance.md`), security control catalogues (→ `cis-controls.md`).
> **Boundary:** COBIT is a framework, not a certifiable standard, so organisations cannot be "COBIT certified" (individuals can hold COBIT certificates). For audit opinions or regulatory submissions, involve a qualified assessor.

## Version status (flag to the user)

- **COBIT 7** launched in November 2026 on a web platform (ISACA's earlier date was October 2026; it slipped). ISACA says it keeps **5 domains and 40 objectives**. It adds a three-tier assessment (Board-Level, High-Level, Detailed) and cuts the design workflow from four steps to three. It adds two design factors (Organizational Health Context; Information/Data Management Strategies) and AI risk scenarios in the I&T risk profile factor.
- **COBIT 2019** is still widely used and is the basis of most existing assessments. ISACA says COBIT 2019 access sunsets on 31 Dec 2027. The last day to buy COBIT 2019 Foundation and Design & Implementation exams is 30 Jun 2027.
- The structures below are **COBIT 2019** unless marked. Tell the user to check COBIT 7 materials for changes to principles, components and capability scales; these were not confirmed at the time of writing. COBIT 5 (5 principles, 37 processes, ISO/IEC 15504 capability scale) is retired. Do not use its terms.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What triggered this?** An audit finding, a regulator (DORA, banking supervisors), a board request, a merger, an AI programme or a cost review. The trigger decides which objectives come first.
2. **Design, assess or map?** Designing a tailored governance system, assessing current capability, or mapping COBIT to frameworks already in use.
3. **Which version are you on?** COBIT 5, 2019 or 7, and whether there is a deadline or certificate concern.
4. **How big and how regulated are you?** Enterprise size is a design factor, and a 50-person firm needs a small subset of objectives.
5. **What already exists?** ITIL 4, ISO/IEC 27001, ISO/IEC 38500, NIST CSF 2.0, COSO, an enterprise risk register. COBIT should sit above these, not replace them.
6. **Who owns I&T governance?** Board committee, CIO, CRO. Without a sponsor at the EDM level the design stays on paper.

## Frameworks and tools

### Principles (COBIT 2019)
- **Six governance-system principles:** provide stakeholder value; holistic approach; dynamic governance system; governance distinct from management; tailored to enterprise needs; end-to-end governance system.
- **Three governance-framework principles:** based on a conceptual model; open and flexible; aligned to major standards.

### 40 governance and management objectives

| Domain | IDs | Use in a session |
|---|---|---|
| Evaluate, Direct and Monitor (governance) | EDM01–EDM05 | Board-level: framework setting, benefits, risk optimisation (EDM03), resources, stakeholder engagement |
| Align, Plan and Organise | APO01–APO14 | Strategy, architecture, innovation, portfolio, budget, people, relationships, service agreements, vendors (APO10), quality, risk (APO12), security (APO13), data (APO14) |
| Build, Acquire and Implement | BAI01–BAI11 | Programmes, requirements, solutions, availability, organisational change, IT changes (BAI06), assets, configuration, projects (BAI11) |
| Deliver, Service and Support | DSS01–DSS06 | Operations, requests and incidents (DSS02), problems, continuity (DSS04), security services (DSS05), business process controls |
| Monitor, Evaluate and Assess | MEA01–MEA04 | Performance, internal control (MEA02), external compliance (MEA03), assurance (MEA04) |

### Seven components of the governance system (COBIT 2019)
Processes; organisational structures; principles, policies and procedures; information; culture, ethics and behaviour; people, skills and competencies; services, infrastructure and applications. For each priority objective, ask which component is the weakest. It is often culture or skills, not process.

### Design factors: the tailoring engine
COBIT 2019 has **11**: enterprise strategy; enterprise goals; risk profile; I&T-related issues; threat landscape; compliance requirements; role of IT; sourcing model for IT; IT implementation methods; technology adoption strategy; enterprise size. COBIT 7 adds the two named above.
How to apply: score each factor for the organisation, use the ISACA design toolkit (spreadsheet in 2019, web platform in 7) to get objective importance scores, then refine. The COBIT 2019 steps were: understand context and strategy, determine initial scope, refine scope, resolve conflicts and conclude design. Use the goals cascade (stakeholder drivers → enterprise goals EG01–EG13 → alignment goals AG01–AG13 → objectives) to justify each priority.

### Focus areas (COBIT 2019 published guides)
Small and medium enterprises, information security, I&T risk, DevOps. They apply variants of the core model to a context, so use them instead of inventing a custom subset.

### Capability and maturity (COBIT 2019, CMMI-based)
Process **capability levels 0–5** (0 incomplete, 1 initial, 2 managed, 3 defined, 4 quantitative, 5 optimising) apply to process activities within an objective. **Maturity levels** apply to focus areas. Set a *target* level for each priority objective from the design, not "level 3 everywhere". COBIT 7 adds a three-tier assessment model; check how its scale relates before mixing results.

### Mapping to neighbours
ISO/IEC 38500 (board-level principles) ↔ EDM. ITIL 4 ↔ DSS and BAI06. ISO/IEC 27001:2022 ↔ APO13, DSS05. COSO 2013 ↔ MEA02. NIST CSF 2.0 Govern function ↔ EDM and APO12. EU DORA ICT risk framework ↔ APO12, DSS04, BAI06, APO10.

## Idea-generation moves

- **"Design factors first, objectives second."** Refuse to pick objectives until the 11 (or 13) factors are scored. This stops the 40-objective boil-the-ocean plan.
- **"Top ten, not forty."** Ask which ten objectives would most change the board's next decision, and park the rest with a review date.
- **"Who sits in EDM?"** Name the governance body for each EDM objective. A blank cell is the finding.
- **"Component sweep."** For one priority objective, walk all seven components and ask which one would fail first under audit.
- **"AI through the cascade."** Trace an AI initiative from enterprise goal to APO12, APO14 and BAI03, and see where accountability breaks.

## Challenge and pitfalls

- **Teaching COBIT 5 as current.** Five principles, 37 processes and ISO/IEC 15504 levels are out of date. Correct them early.
- **Capability inflation.** A target of level 4–5 everywhere is cost without benefit. Targets must trace to design-factor scores.
- **Framework stacking.** COBIT is an umbrella. Duplicating ITIL or ISO 27001 content inside COBIT documents creates two sources of truth.
- **Governance mistaken for management.** If EDM decisions are made by the CIO's team alone, principle 4 is broken.
- **Small organisation overkill.** Use the SME focus area, or a lighter approach, before adopting the full model.
- **Version timing.** Starting a big COBIT 2019 programme in 2027 without a COBIT 7 bridge plan creates rework.
- **Red-team question:** "Which board decision in the last year would have been different if this governance system had existed?"

## Output shapes

- **Design-factor worksheet:** factor, assessed value, rationale, effect on objectives.
- **Objective priority heatmap:** 40 objectives × importance score × current versus target capability.
- **Governance RACI:** EDM and key APO objectives × board, executive committee, CIO, CRO, CISO, business owners.
- **Component gap table:** priority objective × seven components → gap and action.
- **Framework crosswalk:** COBIT objective ↔ ISO/IEC 27001 / ITIL 4 / NIST CSF 2.0 / DORA articles.
- **COBIT 2019 → 7 bridge plan:** what carries over, what to re-assess, and certificate timing.

## Related references

`governance-frameworks.md` · `coso-framework.md` · `risk-management-frameworks.md` · `iso-standards-compliance.md` · `dora-resilience.md`
