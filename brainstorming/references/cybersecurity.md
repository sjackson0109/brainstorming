# Cybersecurity Strategy and Programme Design

> **Load when:** shaping an organisation's overall cyber security strategy or programme, choosing a governing framework (NIST CSF 2.0, ISO/IEC 27001, NCSC CAF, Cyber Essentials), prioritising investment by risk, reporting cyber risk to a board, or working out which specialist security topic a request belongs to.
> **Not for:** any specialist topic in the routing table below: load that file instead, or alongside this one when the strategy context matters. Enterprise risk methods in general (→ `risk-management-frameworks.md`); board structures in general (→ `governance-frameworks.md`).
> **Boundary:** a thinking aid, not legal or certification advice. Regulatory deadlines and standard editions change; flag date-sensitive facts and tell the user to confirm with counsel, their regulator or certification body.

## Opening questions

Ask one at a time; the first answer often routes to a sibling file.

1. **What are you trying to do?** Set strategy, meet a specific obligation, test defences, run or improve operations, or respond to an incident. Use the routing table.
2. **What must not fail?** Crown-jewel services and data, and the impact of losing confidentiality, integrity or availability of each.
3. **Who would attack you, and why?** Ransomware crews, fraudsters, state actors, insiders, hacktivists, or opportunistic scanning. This sets the bar, not "all threats".
4. **What are you obliged to do?** Sector and geography: NIS2, DORA, UK NIS / CAF, GDPR, PCI DSS v4.0.1, CMMC, SEC disclosure, customer contracts, cyber insurance terms.
5. **Where are you now?** Last assessment, recent incidents and near-misses, audit findings, team size and budget.
6. **Who is the audience?** Board, executive, regulator, customers or the security team itself.

## Frameworks and tools

### Routing table (load the specialist file)
| If the request is about… | Load |
|---|---|
| Control baseline and prioritised safeguards | `cis-controls.md` |
| ISO/IEC 27001 and other ISO management systems | `iso-standards-compliance.md` |
| NIST CSF 2.0 profiles, SP 800-53, SP 800-171, RMF | `nist-cybersecurity-frameworks.md` |
| US defence supply chain (CMMC, CUI) | `cmmc-cybersecurity.md` |
| US federal cloud (FedRAMP, GovRAMP) | `fedramp-authorisation.md` |
| Product evaluation (Common Criteria, EUCC) | `common-criteria.md` |
| EU financial-sector ICT resilience and TLPT | `dora-resilience.md` |
| EU NIS2 scope, security measures and incident reporting | `nis2-directive.md` |
| EU Cyber Resilience Act (making products with digital elements) | `cyber-resilience-act.md` |
| SOC 2 / SOC 1 attestation reports | `soc2-attestation.md` |
| Personal data protection duties | `gdpr-compliance-frameworks.md` |
| US health data (HIPAA) | `hipaa-compliance.md` |
| Payment card security (PCI DSS) | `pci-dss.md` |
| AI system obligations under EU law | `eu-ai-act-compliance.md` |
| Enterprise risk methods, appetite, quantification | `risk-management-frameworks.md` |
| Governance structures; IT governance; internal control | `governance-frameworks.md` · `cobit-governance.md` · `coso-framework.md` |
| Compliance technology and regulatory change tooling | `regulatory-technology.md` |
| Supplier and third-party risk | `vendor-management.md` |
| Vulnerability and patch prioritisation | `vulnerability-management-strategy.md` |
| SOC design and operations | `security-operations-center.md` |
| Incident response planning and playbooks | `incident-response-strategy.md` |
| Digital forensics and evidence | `digital-forensics-analysis.md` |
| Threat intelligence | `threat-intelligence-operations.md` |
| Threat hunting | `cyber-threat-hunting.md` |
| Red team and threat-led testing | `red-team-operations-planning.md` |
| Penetration testing: network, web, API, mobile, cloud, wireless | `network-penetration-testing.md` · `web-application-penetration-testing.md` · `api-security-testing.md` · `mobile-application-penetration-testing.md` · `cloud-penetration-testing.md` · `wireless-network-penetration-testing.md` |
| People and premises testing | `social-engineering-assessment.md` · `physical-security-assessment.md` |
| Secure software development | `secure-web-development.md` |
| Business-level crisis handling | `crisis-management.md` |

### Strategy canvases
- **NIST CSF 2.0** (February 2024): six functions, **Govern, Identify, Protect, Detect, Respond, Recover**. Govern is new and covers context, risk strategy, roles, policy, oversight and supply-chain risk. Build a **current profile** and **target profile**, and use the four **tiers** (Partial, Risk Informed, Repeatable, Adaptive) to describe rigour, not as a score to maximise.
- **ISO/IEC 27001:2022** (plus Amendment 1:2024 on climate change): a certifiable ISMS. Clauses 4–10 are the management system; Annex A lists 93 controls in four themes (organisational, people, physical, technological). The transition from the 2013 edition has ended, so 2013 certificates are no longer valid.
- **NCSC Cyber Assessment Framework v4.0** (August 2025): four objectives, 14 principles, 41 contributing outcomes; used by UK NIS regulators and increasingly beyond. v4.0 strengthened coverage of threat-actor methods, monitoring and threat hunting, and AI-related risk. Record the CAF version and profile used.
- **Cyber Essentials** (UK, NCSC/IASME): five technical controls (firewalls, secure configuration, security update management, user access control, malware protection). Requirements v3.3 with the "Danzell" question set apply to assessments from late April 2026, with stricter MFA and auto-fail conditions. Cyber Essentials Plus adds independent technical verification. Often the right first step for SMEs and a supply-chain requirement in UK public contracts.
- **Zero trust:** NIST SP 800-207 tenets and the CISA Zero Trust Maturity Model v2.0 (identity, devices, networks, applications and workloads, data). Treat it as a direction for architecture, not a product.

### Risk-based prioritisation
1. List crown-jewel services; for each, the top threat scenarios (actor + method + impact).
2. Score likelihood and impact on the organisation's existing risk scale; quantify the top few with **FAIR** (Open FAIR) where a monetary range will change a decision.
3. Map current controls to CSF 2.0 categories or CIS Controls v8.1 safeguards; mark gaps that sit on the path of a top scenario.
4. Prioritise by risk reduction per unit of cost and effort; identity, backups and patching of internet-facing systems usually rank high.
5. Record accepted risks with an owner and review date.

### Regulatory clocks to check (verify before advising)
- **NIS2:** early warning within 24 hours, incident notification within 72 hours, final report within one month; national transposition varies.
- **EU Cyber Resilience Act:** manufacturers' reporting of actively exploited vulnerabilities and severe incidents applies from 11 September 2026; most other obligations from December 2027.
- **US SEC Form 8-K Item 1.05:** material cybersecurity incidents disclosed within four business days of determining materiality.
- **UK Cyber Security and Resilience Bill:** still before Parliament at last check (late 2026); check current status and commencement.

### Board reporting
Use the UK **Cyber Governance Code of Practice** (DSIT/NCSC, April 2025) as the checklist of board responsibilities: risk management, strategy, people, incident planning and response, and assurance and oversight. Report in business terms: crown-jewel exposure, top risks against appetite, trend of a few outcome metrics (e.g. time to patch internet-facing critical vulnerabilities, MFA coverage, backup restore tests passed, time to detect in exercises), major incidents and decisions needed.

## Idea-generation moves

- **"Govern first."** Ask who owns cyber risk, what the appetite is and how the board oversees it before choosing tools.
- **"Three scenarios, not three hundred controls."** Build the strategy around the few scenarios that would really hurt, then test each control against them.
- **"Profile the gap."** Current vs target CSF 2.0 profile per function; the largest gaps on critical services become the roadmap.
- **"Prove recovery."** Ask when a full restore of a critical service was last tested from isolated backups.
- **"Follow the identities."** Map privileged, service and third-party identities across on-premises, cloud and SaaS; that map usually finds the biggest risks.
- **"One framework to run, others to map."** Choose a primary framework for operating the programme and map obligations onto it, rather than running several in parallel.

## Challenge and pitfalls

- **Tool-first strategy.** Buying platforms before deciding outcomes and owners leads to unused capability.
- **Activity metrics.** Counting blocked attacks or training completions says little about risk; prefer outcome and coverage measures.
- **Compliance as security.** Certification scope can exclude the systems that matter; check what the certificate actually covers.
- **Ignoring SaaS, identity and suppliers.** Many breaches start with stolen credentials, misconfigured SaaS or a supplier.
- **Untested recovery.** Backups that have never been restored, or that ransomware can reach, are not a control.
- **Stale facts.** Standards, question sets and reporting rules change; date every claim in a strategy document.
- **Red-team question:** "If a capable attacker had our network diagram and our last audit report, which gap would they use first, and would we notice?"

## Output shapes

- **Strategy on a page:** mission, crown jewels, top threat scenarios, risk appetite, 3–5 strategic objectives, roadmap, metrics.
- **CSF 2.0 profile table:** function · category · current tier/state · target · gap · owner · initiative.
- **Risk-ranked roadmap:** initiative · scenario addressed · risk reduction · cost · quarter.
- **Board report:** top risks vs appetite, key metrics with trend, incidents, regulatory changes, decisions required.
- **Obligations register:** law or standard · applies? · key duties · deadline or clock · owner · evidence.

## Related references

`cis-controls.md` · `iso-standards-compliance.md` · `risk-management-frameworks.md` · `incident-response-strategy.md` · `security-operations-center.md` · `soc2-attestation.md`
