# DORA: Digital Operational Resilience Act

> **Load when:** an EU financial entity, or an ICT provider serving one, is scoping, building or testing compliance with the Digital Operational Resilience Act (Regulation (EU) 2022/2554): ICT risk management, major-incident reporting, resilience testing and TLPT, ICT third-party risk and the register of information, or critical ICT third-party provider (CTPP) oversight.
> **Not for:** DORA DevOps metrics (deployment frequency, lead time, change failure rate, time to restore) (→ `devops-culture.md`); generic incident handling (→ `incident-response-strategy.md`); generic supplier management (→ `vendor-management.md`); enterprise risk frameworks outside financial services (→ `risk-management-frameworks.md`).
> **Boundary:** a brainstorming aid, not legal or supervisory advice. Scope, proportionality and reporting decisions need the entity's compliance function, qualified counsel and its competent authority. Technical standards and the Digital Omnibus are still moving: flag date-sensitivity.

## Opening questions

Ask one at a time.

1. **What are you?** One of the 20 financial-entity types in Art. 2 (credit institution, payment or e-money institution, investment firm, CASP, insurer, fund manager, CCP, trading venue and so on), an **ICT third-party service provider** to them, or neither? Providers are not directly regulated unless designated as CTPPs, but inherit contractual duties.
2. **How big and complex?** Art. 16 entities (e.g. small, non-interconnected investment firms, exempt payment institutions) use a **simplified ICT risk framework**; microenterprises get lighter treatment in several articles; proportionality (Art. 4) runs throughout.
3. **Which functions are critical or important?** This drives contract clauses, testing depth and register entries.
4. **Have you been designated for TLPT?** Competent authorities identify entities that must run threat-led penetration testing.
5. **EU, UK or both?** UK firms face the PRA/FCA operational resilience rules and the UK critical third parties regime, which differ from DORA.

## Frameworks and tools

### Key facts (verify current status)
- Regulation (EU) 2022/2554 plus Directive (EU) 2022/2556 (amending sector directives). **Applies from 17 January 2025.** Lex specialis to NIS2 for in-scope financial entities.
- Penalties for financial entities are set by **Member States** (Art. 50), so they vary; CTPPs face periodic penalty payments of up to **1% of average daily worldwide turnover**, for up to six months, imposed by the Lead Overseer.
- **First CTPP list published 18 Nov 2025** by the ESAs (EBA, EIOPA, ESMA), drawing on registers of information; updated annually. Covers hyperscale cloud, data-centre, infrastructure and financial-sector technology providers.
- **Digital Omnibus** (proposal, 19 Nov 2025): a single EU incident-reporting entry point covering NIS2, GDPR, DORA and others. Commentary indicates DORA's timelines would stay the same. Still a proposal at last check.

### The five pillars

| Pillar | Articles | Key deliverables |
|---|---|---|
| ICT risk management | Arts 5–16; RTS (EU) 2024/1774 | Management-body accountability (Art. 5); documented ICT risk management framework reviewed at least annually (Art. 6); asset and dependency identification, protection, detection, response and recovery, backup, learning and communication (Arts 8–14); digital operational resilience strategy |
| ICT incident management, classification and reporting | Arts 17–23; RTS (EU) 2024/1772 (classification); RTS (EU) 2025/301 and ITS (EU) 2025/302 (reporting content, timelines and templates) | Incident process; classification against criteria (clients, duration, geography, data loss, critical services, economic impact); major-incident reporting; voluntary notification of significant cyber threats |
| Digital operational resilience testing | Arts 24–27; RTS (EU) 2025/1190 (TLPT) | Risk-based testing programme; tests of systems supporting critical or important functions at least yearly; **TLPT at least every three years** for designated entities, aligned with TIBER-EU, on live production systems |
| ICT third-party risk | Arts 28–30 (principles); Arts 31–44 (CTPP oversight); ITS (EU) 2024/2956 (register); RTS (EU) 2024/1773 (policy on ICT services supporting critical functions) | Third-party strategy and policy; **register of information** on all ICT contracts (Art. 28(3)); pre-contract due diligence; concentration-risk assessment (Art. 29); mandatory contract terms (Art. 30); exit strategies |
| Information sharing | Art. 45 | Optional cyber-threat intelligence sharing arrangements, notified to the competent authority |

### Major-incident reporting timelines (RTS (EU) 2025/301)

| Report | Deadline |
|---|---|
| Initial notification | Within **4 hours of classification as major**, and no later than **24 hours after becoming aware** of the incident |
| Intermediate report | Within **72 hours of the initial notification** (and updates as status changes) |
| Final report | Within **one month** of the latest intermediate report |

Deadlines falling on weekends or bank holidays have limited relief. Check national competent authority guidance and the ESAs' reporting instructions. Clients must be told without undue delay where their financial interests are affected.

### Register of information
Standard templates under ITS (EU) 2024/2956. First collection: competent authorities passed registers to the ESAs by **30 April 2025**, with earlier national deadlines (e.g. reference date 31 March 2025 in Luxembourg). Data quality (LEIs, function mapping, subcontractor chains) is a common weak point; the ESAs use the register to identify CTPPs.

### Contract terms (Art. 30)
All ICT contracts: service description, data location, data protection and access, availability, incident assistance, cooperation with authorities, termination rights. Contracts supporting **critical or important functions** add: service levels with quantitative targets, notice periods, business-continuity and testing participation (including TLPT), unrestricted audit and access rights, exit strategies and transition periods. Subcontracting of critical functions has its own RTS (2025); check the final text.

### UK parallels (not DORA)
- **PRA/FCA operational resilience** (PRA SS1/21, FCA PS21/3): important business services, impact tolerances, mapping and scenario testing; firms had to be able to remain within tolerance by **31 March 2025**.
- **UK critical third parties regime** (FSMA 2023): rules in force from 1 January 2025; HM Treasury designates CTPs. Check current designations.

## Idea-generation moves

- **"Start from the function, not the system."** List critical or important functions, then map ICT assets, data, people and third parties behind each.
- **"Run the clock."** Tabletop a major incident against the 4h / 24h / 72h / 1-month deadlines; who classifies, who signs off, who files?
- **"Read your register as a supervisor would."** Sort by provider: where is concentration? Which critical function has no exit plan?
- **"Ask the provider for its DORA pack."** Standard Art. 30 addendum, audit-pooling options, incident-notification SLAs, subcontractor list.
- **"Treat TLPT as a threat-intelligence exercise."** Scenarios come from targeted threat intelligence on your institution, not a generic pentest scope.
- **For ICT providers:** turn DORA readiness into a sales asset: pre-negotiated clauses, pooled audits, reporting support.

## Challenge and pitfalls

- **Confusing DORA the regulation with DORA the DevOps metrics.** Check which the user means before going further.
- **Treating DORA as an IT project.** Art. 5 makes the management body responsible; it must approve the framework and keep its ICT knowledge current.
- **Register-of-information data quality:** missing LEIs, wrong function mapping, incomplete subcontractor chains. It feeds CTPP designation and supervision.
- **Contracts missing Art. 30 terms**, especially audit rights and exit for hyperscalers and SaaS.
- **Treating TLPT as an annual pentest.** It is intelligence-led, red-team style, on production, with supervisory oversight and attestation.
- **Single-hyperscaler concentration** with no tested exit or substitution plan.
- **Assuming CTPP designation shifts responsibility.** Financial entities stay fully responsible for their own compliance.
- **Red-team question:** "If our largest cloud provider were unavailable for 48 hours, which critical function breaks first, and could we report it on time?"

## Output shapes

- **Five-pillar gap analysis:** pillar × requirement × current state × gap × owner × evidence.
- **Resilience map:** critical or important function → ICT assets → third parties (and subcontractors) → RTO/RPO or impact tolerance → test status.
- **Incident reporting runbook** (Mermaid flow): detection → classification → initial / intermediate / final reports with owners and clocks.
- **Third-party register extract and concentration heatmap:** provider × functions supported × substitutability × exit readiness.
- **Testing programme calendar:** vulnerability scans, scenario tests, BCP tests, TLPT cycle.

## Related references

`incident-response-strategy.md` · `vendor-management.md` · `risk-management-frameworks.md` · `crisis-management.md` · `devops-culture.md` · `nis2-directive.md`
