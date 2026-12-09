# SOC 2 and Service Organisation Attestation

> **Load when:** a service organisation (usually SaaS, cloud, data or managed services) is deciding whether to get a SOC 2, scoping a first report, choosing Type I or Type II, picking an auditor or compliance-automation platform, handling subservice organisations, or choosing between SOC 2, SOC 1, SOC 3, ISO/IEC 27001 and CSA STAR to satisfy customers.
> **Not for:** choosing or certifying ISO management system standards in their own right (→ `iso-standards-compliance.md`); reading and acting on a supplier's SOC report as the customer (→ `vendor-management.md`); ICFR, SOX 404 and internal control design (→ `coso-framework.md`); building the security programme the report describes (→ `cybersecurity.md`, `cis-controls.md`); EU AI Act duties (→ `eu-ai-act-compliance.md`); financial-sector ICT contract terms (→ `dora-resilience.md`).
> **Boundary:** not audit or legal advice. Only a licensed CPA firm can issue a SOC report, and the auditor decides what evidence is sufficient. The Trust Services Criteria are being revised (see below): flag date-sensitivity and tell the user to confirm with their auditor.

SOC reports are attestation engagements under AICPA standards. Nobody is "SOC 2 certified": a CPA firm gives an opinion on management's description of a system and on its controls.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Who is asking, and what sentence did they write?** A named enterprise prospect, a security questionnaire, a procurement policy, an investor or an insurer. Quote the request: "SOC 2 Type II covering Security" is a much smaller ask than "SOC 2 with all five categories".
2. **Where are your buyers?** US buyers default to SOC 2; UK and EU buyers more often ask for ISO/IEC 27001 (UK public sector also asks for Cyber Essentials). Selling to both may mean both, built on one control set.
3. **Does your service affect customers' financial reporting?** Payroll, billing, payments, fund administration or revenue systems may need a **SOC 1** for their auditors, as well as or instead of a SOC 2.
4. **What is the deal deadline?** A Type I can be ready in weeks once controls exist; a Type II needs an observation period on top. Back-plan from the date the report is needed.
5. **What runs where?** Which cloud providers, identity platform, payment processor and outsourced support sit behind the service? These become subservice organisations.
6. **What exists today?** Policies, access reviews, change management, logging, vendor reviews, incident response, background checks, any ISO certificate.

## Frameworks and tools

### The SOC family: pick the right report

| Report | Standard | Subject | Audience |
|---|---|---|---|
| **SOC 1** Type I / II | SSAE 18 (AT-C 320); internationally ISAE 3402 | Controls relevant to user entities' **internal control over financial reporting** | Customers' management and their financial auditors |
| **SOC 2** Type I / II | AT-C 205 with the Trust Services Criteria (TSP section 100) | Security, plus optionally Availability, Processing Integrity, Confidentiality, Privacy | Customers, prospects and regulators with enough knowledge to use it (restricted distribution, usually under NDA) |
| **SOC 3** | Same criteria as SOC 2 | Short opinion without the detailed control and test descriptions | General use; marketing and website |
| **SOC 2+** | SOC 2 with additional criteria | e.g. CSA Cloud Controls Matrix, HIPAA, NIST mappings | Buyers wanting one report for several frameworks |

**Type I** opines on the description and on control **design** at a point in time. **Type II** adds **operating effectiveness** over a period. The AICPA sets no minimum period; 3–6 months is common for a first Type II and 12 months thereafter, so that reports chain without gaps. Ask the auditor and the key customer what period they will accept.

### Trust Services Criteria: current state (checked December 2026)
- **In force:** 2017 Trust Services Criteria with **revised points of focus (2022)**. Criteria text unchanged in 2022; points of focus were updated (more on privacy, confidentiality and secure development). Points of focus are considerations, not a mandatory checklist.
- **Security** (the "common criteria", CC1–CC9) is mandatory and is organised around COSO 2013's 17 principles plus logical access, operations, change management and risk mitigation. Add other categories only if a customer needs them.
- **Proposed 2027 criteria:** the AICPA issued an exposure draft in October 2026 (comments to 15 Jan 2027). It reorganises the common criteria, splits change management into several criteria and adds considerations for AI and emerging technology. If approved, effective for engagements beginning **on or after 31 Dec 2027**, early adoption permitted. **Proposal only; check status.** Separately proposed Description Criteria changes would lower the threshold for disclosing incidents.
- **AI in SOC engagements:** AICPA Q&A section 9561 (Sept 2026) covers how a service organisation's use of AI affects SOC 1 and SOC 2 scope, description and controls. In October 2026 the AICPA and AIUC announced a combined SOC 2 + AIUC-1 engagement for AI systems. Both are new; check current guidance before relying on them.

### Scoping a first SOC 2 (and avoiding over-scoping)
1. **System boundary:** the customer-facing service(s) the buyer purchases, with its infrastructure, software, people, procedures and data. Internal corporate IT is in only where it touches that system (identity, laptops of engineers with production access, HR onboarding).
2. **Categories:** Security only, unless a customer explicitly needs Availability (SLA-driven) or Confidentiality. Privacy and Processing Integrity are the commonest over-scopes; Privacy rarely substitutes for GDPR work.
3. **Subservice organisations:** for each (e.g. the hyperscaler), choose **carve-out** (their controls excluded; you list the complementary subservice organisation controls (CSOCs) you rely on and monitor their SOC reports) or **inclusive** (their controls tested in your report, which needs their cooperation and is rare for hyperscalers). Carve-out is the default.
4. **Complementary user entity controls (CUECs):** controls your customers must operate (their own user provisioning, MFA settings, data they upload). Keep them few and genuine; long CUEC lists read as blame-shifting.
5. **Type and period:** Type I to unblock a deal now, with a Type II period starting immediately after; or go straight to Type II if the buyer will wait.
6. **Bridge letter:** between report end and the next report, **management** (not the auditor) issues a bridge or gap letter stating no material changes. Buyers usually accept roughly a quarter's gap; longer gaps raise questions.

### Readiness, auditor and platform choices
- **Readiness assessment:** map existing controls to the criteria, find gaps, fix, then collect evidence. A readiness firm cannot then audit the same controls it designed without independence issues; check AICPA independence rules with the auditor.
- **Choosing a CPA firm:** licensed CPA firm (check peer review), experience with your stack, report recognised by your buyers, sample report quality, fee and period flexibility, and whether its staff understand cloud-native controls. Big brand matters to some enterprise buyers, not most.
- **Compliance-automation platforms** (a category of tools that connect to cloud, identity and HR systems, track controls and collect evidence): useful for evidence collection and continuous monitoring. Caveats: the auditor must be independent of the platform vendor's sales incentives; a bundled "audit in a box" with a cheap, fast auditor may produce a report sophisticated buyers discount; template policies that nobody follows create Type II exceptions. Judge the auditor separately from the platform.

### SOC 2 vs ISO/IEC 27001 vs CSA STAR

| | SOC 2 | ISO/IEC 27001:2022 | CSA STAR |
|---|---|---|---|
| Output | CPA attestation report with test results | Accredited certificate (3-year cycle) | Registry listing: Level 1 self-assessment (CAIQ), Level 2 third-party (SOC 2+ with CCM, or ISO 27001 + CCM) |
| Strongest with | US enterprise buyers | UK, EU and global buyers, public sector | Cloud buyers wanting cloud-specific controls |
| AI extension | Proposed 2027 TSC; SOC 2 + AIUC-1 | ISO/IEC 42001:2023 (AI management system) | STAR for AI Level 2 (launched Nov 2025; 42001 or AICM-based) |

Map once: one control set produces evidence for SOC 2, 27001 Annex A and the CSA CCM. The AICPA publishes mappings from the TSC to other frameworks. Enterprise AI buyers increasingly ask for ISO/IEC 42001 alongside SOC 2; route 42001 scoping to `iso-standards-compliance.md`.

## Idea-generation moves

- **"Challenge the premise: does anyone actually need the report?"** Would a completed questionnaire, a pentest letter, a trust centre and a call with the CTO close this deal? Would an ISO 27001 certificate serve a UK/EU-heavy pipeline better? A SOC 2 is a recurring annual cost, not a one-off.
- **"Smallest scope that answers the buyer's sentence."** One product, Security only, carve-out subservices; widen next year if deals demand it.
- **"Type I now, Type II clock running."** Unblock the deal and start the observation period the same week.
- **"Write the system description first."** If you cannot describe the boundary, data flows and subservices in two pages, scoping is not done.
- **"Pre-mortem the exceptions."** Pick the five controls most likely to fail in a Type II (access reviews, offboarding within SLA, change approvals, vendor reviews, backup restore tests) and fix the process, not the evidence.
- **"Read it as the buyer's security team will."** Opinion type, exceptions, CUECs, carve-outs, period dates and bridge-letter gap.

## Challenge and pitfalls

- **"SOC 2 certified" or "SOC 2 compliant" language** in marketing. It is a report with an opinion; say "has a SOC 2 Type II report for [period]".
- **Over-scoping:** all five categories, every product and corporate IT in year one multiplies controls and exceptions.
- **Controls written for the auditor, not the business.** Type II tests what actually happened every week of the period.
- **Ignoring subservice monitoring.** Carve-out still requires you to review the hyperscaler's SOC report and the CSOCs you rely on.
- **Qualified opinions and exceptions.** Exceptions are normal; a qualified opinion is a sales problem. Know which controls you cannot evidence before the period starts.
- **Period gaps** between reports that a bridge letter cannot plausibly cover.
- **Treating SOC 2 as GDPR, DORA or AI Act compliance.** It is evidence for parts of them, not a substitute.
- **Red-team question:** "If the auditor sampled 25 leavers from the period, how many had production access removed within our stated SLA, and how do we know?"

## Output shapes

- **Report-choice matrix:** buyer requirement × SOC 1 / SOC 2 Type I / Type II / SOC 3 / ISO 27001 / STAR × effort × time to report.
- **Scope statement:** services, system components, categories, subservice organisations (carve-out or inclusive), CSOCs, CUECs, exclusions with reasons.
- **Readiness gap table:** criterion, control, owner, current evidence, gap, fix, due date.
- **Timeline** (Mermaid gantt): readiness, remediation, Type I date, observation period, fieldwork, report issue, bridge letter, next period.
- **Control crosswalk:** control ↔ TSC ↔ ISO 27001 Annex A ↔ CSA CCM ↔ ISO 42001 (if relevant).
- **Buyer-facing pack:** SOC 3 or summary, bridge letter, CUEC guidance, trust-centre page.

## Related references

`iso-standards-compliance.md` · `vendor-management.md` · `coso-framework.md` · `cybersecurity.md` · `cis-controls.md`
