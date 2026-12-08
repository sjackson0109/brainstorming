# Incident Response Strategy

> **Load when:** building or reviewing a cyber incident response capability: IR plan and governance, severity model, playbooks, tabletop exercises, regulatory notification, ransomware decision-making, or a post-incident review.
> **Not for:** running the SOC's day-to-day detection and triage (→ `security-operations-center.md`); evidence handling and forensic method (→ `digital-forensics-analysis.md`); DORA major-incident classification and templates (→ `dora-resilience.md`); enterprise crisis structures beyond cyber (→ `crisis-management.md`); reputational messaging (→ `crisis-management.md`), NIS2 scope and significant-incident duties (→ `nis2-directive.md`).
> **Boundary:** a brainstorming aid, not legal advice. Notification, sanctions and ransom-payment decisions need counsel and, where relevant, regulators and law enforcement. Reporting rules are moving fast: flag date-sensitivity.

## Opening questions

Ask one at a time and skip any already answered.

1. **Are we planning or responding?** If an incident is live, switch to the "first hour" checklist below and keep brainstorming short.
2. **Where are you regulated?** Jurisdictions, sector (financial, health, critical infrastructure, listed company) and whether you process personal data. This sets the reporting clocks.
3. **Who decides?** Who can declare a major incident, isolate production, call in a retainer firm, notify a regulator, or authorise a ransom discussion? Name people and deputies.
4. **What would hurt most?** Data theft and extortion, encryption of operations, OT/safety impact, a supplier or SaaS compromise. Playbook priorities follow.
5. **What do you already have?** IR retainer, cyber insurance (and its panel-firm and notification conditions), out-of-band comms, offline backups, logging retention, last exercise date.

## Frameworks and tools

### NIST SP 800-61 Rev. 3 (April 2025): the current model
Rev. 3 supersedes Rev. 2's four-phase lifecycle (Preparation; Detection and Analysis; Containment, Eradication and Recovery; Post-Incident Activity). It is a **CSF 2.0 Community Profile**: incident response is spread across all six CSF 2.0 Functions.

| CSF 2.0 Function | Role in IR | Brainstorm prompts |
|---|---|---|
| Govern (GV) | Policy, roles, risk appetite, supplier obligations | Who owns IR? Are supplier notification duties in contracts? |
| Identify (ID) | Assets, risks and **Improvement (ID.IM)**, where lessons learned now sit | Is the asset inventory good enough to scope an incident? Do lessons become tracked actions? |
| Protect (PR) | Preventive controls that shrink incidents | Which controls would have limited the last incident? |
| Detect (DE) | Continuous monitoring, adverse-event analysis | What tells us, and how fast? |
| Respond (RS) | Incident management, analysis, reporting and communication, mitigation | Who declares, who contains, who notifies? |
| Recover (RC) | Recovery plan execution and communication | What is restored first, and how do we know it is clean? |

Use Rev. 3 to connect IR to the wider risk programme; keep operational playbooks for the hands-on steps. Complement with **ISO/IEC 27035** (Part 1:2023 principles and process; Part 2 planning and preparation; Part 3 ICT incident response operations; Part 4 (2024) multi-organisation coordination; check current editions) and the **NCSC CAF** where UK regulators use it.

### Severity model (build one, keep it short)
Score on business impact, not technical noise: affected services and customers, data type and volume, safety or OT impact, regulatory trigger, attacker still present. Map each severity to who is paged, who leads (technical vs crisis lead), update cadence and whether legal and comms join. Classification must also feed each regulator's own threshold (e.g. NIS2 "significant", DORA "major", SEC "material").

### Regulatory reporting clocks (verify before relying on any line)

| Regime | Trigger | Clock |
|---|---|---|
| EU/UK GDPR Art. 33–34 | Personal data breach | Supervisory authority within **72h** of awareness unless unlikely to pose a risk; individuals without undue delay if high risk. EU Digital Omnibus proposes high-risk-only and **96h**: still a proposal, check status |
| NIS2 Art. 23 (EU) | Significant incident (essential and important entities) | Early warning **24h**; incident notification **72h**; final report **1 month** after notification. National transpositions differ in detail |
| DORA (EU financial) | Major ICT-related incident | 4h after classification / 24h after awareness; 72h; 1 month. Detail in `dora-resilience.md` |
| SEC Form 8-K Item 1.05 (US listed) | Incident determined **material** | **Four business days after the materiality determination** (not discovery); determine without unreasonable delay; limited national-security delay via the Attorney General. Industry petitions to rescind are pending: check |
| UK NIS Regulations 2018 | NIS incident (OES, RDSPs) | 72h to competent authority. **Cyber Security and Resilience Bill** would move to a 24h initial and 72h full report, with NCSC notified at the same time; still in Parliament late 2026, Royal Assent expected 2027 |
| US CIRCIA | Covered critical-infrastructure incidents; ransom payments | Statute: 72h for incidents, 24h for payments. **Not in force until CISA's final rule**; the rule slipped repeatedly and was at OMB review in late 2026 |
| EU Cyber Resilience Act Art. 14 | Manufacturer: actively exploited vulnerability or severe incident in a product | From **11 Sept 2026**: 24h early warning, 72h notification, final report, via ENISA's Single Reporting Platform (see `vulnerability-management-strategy.md`) |

Add sector rules (e.g. HIPAA, PCI DSS, telecoms, payments), contractual customer clauses and insurer notice conditions. A single incident often starts several clocks with different triggers.

### Ransomware decision points
Decide these before an incident, in writing:
- **Containment vs evidence:** isolate, do not wipe or rebuild before capturing what forensics needs.
- **Backup integrity:** are backups offline or immutable, tested, and free of the attacker's persistence? How long would a full rebuild take?
- **Data exfiltration:** paying does not make stolen data disappear; plan notification on the assumption it is out.
- **Sanctions:** in the US, OFAC's updated advisory (21 Sept 2021) warns that facilitating payments to sanctioned persons risks civil penalties; licence applications face a presumption of denial; prompt reporting and cooperation with law enforcement are mitigating factors. In the UK, payments to designated persons may breach UK sanctions (OFSI).
- **UK guidance:** NCSC with ABI, BIBA and IUA, *Guidance for organisations considering payment in ransomware incidents* (May 2024): don't rush, involve law enforcement, record the decision rationale. The UK government announced (Dec 2026) a payment ban for the public sector and CNI and a pre-notification regime for others; **not yet law**, check status.
- **Legal privilege:** have counsel commission the forensic work where privilege matters; agree who writes what.

### Playbooks and exercises
- **Playbooks** for the top scenarios: ransomware, business email compromise, cloud account takeover, SaaS or supplier compromise, insider data theft, DDoS, critical vulnerability under active exploitation. Each: triggers, decision owners, first actions, evidence to keep, comms, regulatory check.
- **Tabletop exercises:** CISA Tabletop Exercise Packages (CTEPs) and NCSC **Exercise in a Box** give ready scenarios. Run separate executive and technical tabletops; test decisions (pay? disclose? shut down?) not just technical steps.

## Idea-generation moves

- **"Run every clock at once."** Take one scenario and lay GDPR, NIS2/NIS, SEC, contractual and insurer clocks on one timeline. Where do they collide?
- **"Assume the email is down."** Out-of-band comms, contact lists on paper, alternative identity provider for responders.
- **"The attacker is still watching."** Plan comms and containment as if the adversary reads your Teams and Slack.
- **"Supplier first."** Rehearse an incident that starts at your MSP, payroll SaaS or CI/CD provider.
- **"Inject the awkward fact."** Exercise injects: journalist calls, ransom deadline halves, backups found encrypted, regulator asks a question you cannot answer.
- **"Who can say stop?"** Pre-authorise containment actions so responders do not wait for a board call at 3am.

## Challenge and pitfalls

- **Plans nobody has exercised.** A plan untested in the last 12 months is a hypothesis.
- **Confusing the IR lifecycle with CSF 2.0 Functions.** Rev. 3 is a risk-management profile, not a replacement runbook; you still need playbooks.
- **Severity by alert count.** Severity must reflect business impact and regulatory triggers.
- **Rebuild before evidence.** Destroys root cause and the basis for notification decisions (→ `digital-forensics-analysis.md`).
- **Single clock thinking.** "We have 72 hours" ignores 24h early warnings and the SEC's materiality trigger.
- **Insurance surprises:** panel-firm requirements, consent before costs, notification deadlines.
- **Lessons learned without owners.** Track actions to closure under ID.IM.
- **Red-team question:** "If the domain controllers and backups were encrypted on Friday night, who decides by Saturday morning whether to rebuild, negotiate or disclose, and what do they need in front of them?"

## Output shapes

- **IR governance RACI:** decision × role (incident lead, crisis lead, legal, DPO, comms, CISO, exec sponsor, retainer firm).
- **Severity matrix:** level × criteria × who is engaged × update cadence × regulatory check.
- **Regulatory clock map:** regime × trigger × deadline × owner × template location.
- **Playbook set:** one page per scenario with decisions highlighted.
- **Tabletop pack:** objectives, scenario, timed injects, decisions to test, observer checklist, after-action report template.
- **Incident flow** (Mermaid): detect → triage → declare → contain → notify → eradicate → recover → review.

## Related references

`security-operations-center.md` · `digital-forensics-analysis.md` · `dora-resilience.md` · `crisis-management.md` · `gdpr-compliance-frameworks.md` · `hipaa-compliance.md`
