# COSO Internal Control and ERM

> **Load when:** designing, assessing or reporting on internal control or enterprise risk management with the COSO frameworks. This covers SOX 404 and ICFR programmes, UK Corporate Governance Code Provision 29 declarations, internal control over sustainability reporting, and ERM design.
> **Not for:** I&T governance design (→ `cobit-governance.md`), board structure and wider corporate governance (→ `governance-frameworks.md`), risk method choice such as ISO 31000 or bow-ties (→ `risk-management-frameworks.md`), real-time risk sensing (→ `dynamic-risk-assessment.md`), financial stress tests (→ `financial-modelling-stress-testing.md`).
> **Boundary:** not legal, audit or accounting advice. Material weakness conclusions, SEC filings and board declarations need the company's auditors and counsel.

The Committee of Sponsoring Organizations of the Treadway Commission (COSO) publishes the frameworks. COSO does not regulate anyone. Laws, listing rules and codes make the frameworks matter.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What is driving this?** SOX 404 (US-listed), UK Code Provision 29 (UK-listed), a lender or regulator, sustainability assurance, or management wanting better ERM. Each has a different scope and evidence standard.
2. **Which objectives are in scope?** Operations, reporting (financial or non-financial, internal or external) or compliance. ICFR alone is narrower than Provision 29.
3. **Who is the declaring party?** Management (SOX 404(a)), the external auditor (404(b)) or the board (Provision 29). What is the filer status or listing category?
4. **What exists today?** Risk and control matrices, process narratives, ITGC testing, internal audit, a risk register, a risk appetite statement.
5. **When is the first reporting date?** For Provision 29 and new SOX filers, the balance sheet date drives back-planning of design, testing and remediation.

## Frameworks and tools

### Internal Control – Integrated Framework (2013): 5 components, 17 principles
The current version. It superseded the 1992 framework in December 2014. Effective control needs every component and relevant principle **present and functioning**, and the components **operating together**.

| Component | Principles (gap-analysis prompt) |
|---|---|
| Control environment | 1 Commitment to integrity and ethical values · 2 Board independence and oversight · 3 Structures, reporting lines, authorities · 4 Commitment to competence · 5 Accountability |
| Risk assessment | 6 Suitable, clear objectives · 7 Identifies and analyses risk · 8 Considers fraud risk · 9 Identifies and assesses significant change |
| Control activities | 10 Selects and develops control activities · 11 General controls over technology · 12 Deploys through policies and procedures |
| Information and communication | 13 Relevant, quality information · 14 Internal communication · 15 External communication |
| Monitoring activities | 16 Ongoing and/or separate evaluations · 17 Evaluates and communicates deficiencies |

Use it as a checklist. For each principle ask: "What evidence would show this is present and functioning?" The 2013 framework also lists 77 "points of focus". These are considerations, not required checklists.

### COSO companion guidance worth naming
- **Achieving Effective Internal Control over Sustainability Reporting (ICSR), March 2023:** applies the 17 principles to ESG data. Use it for CSRD, ISSB or SEC climate-adjacent work. Check whether those rules currently apply to the user, because they have been delayed or changed.
- **Fraud Risk Management Guide, 2nd ed. (COSO and ACFE, 2023):** expands principle 8.
- **Achieving Effective Internal Control over Generative AI (February 2026):** applies the 2013 framework to GenAI risks such as prompt manipulation, model drift and configuration changes.
- COSO also issued 2026 ERM application guidance and board-oversight guidance. These are application guides; the 2013 and 2017 frameworks have not been replaced.

### ERM – Integrating with Strategy and Performance (2017): 5 components, 20 principles

| Component | Principles |
|---|---|
| Governance and culture | 1 Board risk oversight · 2 Operating structures · 3 Desired culture · 4 Commitment to core values · 5 Attracts, develops, retains capable people |
| Strategy and objective-setting | 6 Analyses business context · 7 Defines risk appetite · 8 Evaluates alternative strategies · 9 Formulates business objectives |
| Performance | 10 Identifies risk · 11 Assesses severity · 12 Prioritises risks · 13 Implements responses · 14 Develops portfolio view |
| Review and revision | 15 Assesses substantial change · 16 Reviews risk and performance · 17 Pursues improvement in ERM |
| Information, communication and reporting | 18 Leverages information and technology · 19 Communicates risk information · 20 Reports on risk, culture and performance |

Use ERM for strategy-level risk (appetite, portfolio view, strategy choice) and the 2013 framework for control over specific objectives. Do not force one into the other.

### Regulatory drivers

| Regime | What it requires | Notes |
|---|---|---|
| SOX 302 / 404(a) (US) | CEO/CFO certifications; management's annual ICFR assessment using a suitable framework (COSO 2013 in practice) | SEC 2007 interpretive guidance for management |
| SOX 404(b) | External auditor attests to ICFR, under PCAOB AS 2201 | Accelerated and large accelerated filers only. A May 2026 SEC proposal would exempt all non-accelerated filers and raise the large accelerated filer threshold to $2bn public float. **Proposed, not adopted; check status** |
| UK Corporate Governance Code 2024, Provision 29 | Board monitors the risk management and internal control framework and declares the **effectiveness of material controls as at the balance sheet date**, explaining any that were not effective | Applies to financial years beginning **on or after 1 January 2026**, so first declarations appear in 2027 reports. Comply or explain. Covers financial, operational, reporting and compliance controls. Materiality is company-specific. The FRC does not require auditors to test material controls for it |
| Deficiency ladder (US) | Control deficiency → significant deficiency → material weakness (reasonable possibility of a material misstatement not being prevented or detected on time) | A material weakness means ICFR is not effective |

Also relevant: the IIA Three Lines Model (2020) talks about roles (governing body, management in first and second line roles, internal audit) rather than rigid "lines". The IIA Global Internal Audit Standards took effect 9 January 2025.

## Idea-generation moves

- **"Principle × evidence."** For each of the 17 principles, name one artefact an auditor would ask for. Blanks are the gap list.
- **"Top-down, risk-based."** Start from material accounts and disclosures (ICFR) or principal risks (Provision 29), then key controls. Do not start from an inventory of every control.
- **"Which controls would the board stake its name on?"** A Provision 29 framing for selecting material controls.
- **"Override drill."** Ask how a senior manager could bypass each key control: journal entries, estimates, vendor master changes.
- **"ITGC dependency trace."** For each automated or key report control, name the ITGC (access, change, operations) it relies on.
- **"Appetite to threshold."** Turn a vague risk appetite statement into KRIs with tolerances (ERM principle 7).

## Challenge and pitfalls

- **Using 1992 vocabulary** ("management philosophy and operating style" as a standalone element) instead of the 17 principles.
- **Over-controlling low risk.** Hundreds of key controls create testing cost without assurance. Rationalise to the risks that matter.
- **Key vs non-key confusion.** Only key controls need testing for the opinion, so document why each one is key.
- **ITGCs left out.** Automated controls are only as reliable as access and change management.
- **Testing design but not operation.** Provision 29 and 404 both need operating effectiveness evidence, though the board, not the auditor, owns that evidence for Provision 29.
- **Copying SOX into Provision 29.** Provision 29 is broader than financial reporting, but needs proportion, not a SOX-scale programme.
- **ERM as a register.** A list of risks with no link to strategy, appetite or decisions is not ERM under the 2017 framework.
- **Red-team question:** "If a material weakness were disclosed next quarter, which control would it most likely be, and why have we not tested it?"

## Output shapes

- **17-principle gap table:** principle, current evidence, assessment (present/functioning), gap, owner, action.
- **Risk and control matrix (RCM):** process, risk, assertion, control, key?, type (manual/automated, preventive/detective), frequency, owner, ITGC dependency, test approach.
- **Material controls inventory (Provision 29):** principal risk, material control, assurance source (1st, 2nd or 3rd line, or external), last evidence date, effectiveness conclusion.
- **Deficiency evaluation worksheet:** deficiency, likelihood, magnitude, compensating controls, classification, remediation date.
- **ERM canvas:** strategy, objectives, appetite statement, top risks, responses, KRIs, portfolio view.
- **Reporting timeline:** back-planned from the balance sheet date through design, walkthroughs, testing, remediation and dry-run declaration.

## Related references

`cobit-governance.md` · `governance-frameworks.md` · `risk-management-frameworks.md` · `dynamic-risk-assessment.md` · `regulatory-technology.md`
