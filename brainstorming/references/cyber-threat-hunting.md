# Cyber Threat Hunting

> **Load when:** starting or maturing a threat hunting capability, writing hunt hypotheses, checking whether telemetry can support a hunt, planning ATT&CK-based hunt coverage, or turning hunt findings into durable detections.
> **Not for:** producing threat intelligence and requirements (→ `threat-intelligence-operations.md`); SOC operating model and alert triage (→ `security-operations-center.md`); responding to a confirmed incident (→ `incident-response-strategy.md`); evidence handling for legal proceedings (→ `digital-forensics-analysis.md`); adversary emulation exercises (→ `red-team-operations-planning.md`).
> **Boundary:** hunt only on systems and data the organisation owns or is authorised to monitor, within its monitoring policy, employee privacy notices and data-protection law (e.g. UK GDPR / GDPR for user activity data). Escalate a confirmed compromise to incident response rather than continuing to "hunt" it.

## Opening questions

Ask one at a time.

1. **Why hunt now?** A new threat report, an incident elsewhere in the sector, a red-team finding, a compliance expectation (the NCSC CAF v4.0, August 2025, expanded its threat hunting content), or a desire to find unknown compromise.
2. **What telemetry do you actually have, and for how long?** EDR process and network events, Sysmon, Windows Security logs, DNS, proxy, NetFlow or Zeek, identity provider sign-ins, cloud audit logs (CloudTrail, Entra ID, M365 Unified Audit Log), SaaS logs. Retention decides how far back you can look.
3. **Who hunts, and how much time do they have?** Dedicated hunters, SOC analysts on rotation, or an MSSP. Hunting that competes with alert queues rarely happens.
4. **What happens to a finding?** Is there a detection engineering pipeline and an IR hand-off?
5. **Which threats matter most?** Use CTI priorities or crown jewels to choose where to look first.

## Frameworks and tools

### Hunting process models
- **PEAK** (Splunk SURGe, David Bianco and Ryan Fetterman, 2023): **Prepare → Execute → Act, with Knowledge** feeding every phase. Three hunt types: **hypothesis-driven**, **baseline** (exploratory data analysis of "normal"), and **model-assisted** (M-ATH, using ML or statistics). Hypotheses are structured with **ABLE**: Actor, Behaviour, Location, Evidence.
- **TaHiTI** (Dutch financial sector, FI-ISAC NL, v1.0 December 2018): **Initiate → Hunt → Finalise**, intelligence-driven, explicitly focused on the upper layers of the Pyramid of Pain. A later revision exists; check the current version.
- **Sqrrl Hunting Maturity Model** (HM0 Initial → HM4 Leading): use it to describe current state and the next step, e.g. moving from IOC sweeps (HM1) to hypothesis-driven procedures (HM2–HM3) to automating successful hunts (HM4).
- **Pyramid of Pain** (Bianco): prioritise behaviours and tools over hashes and IPs.

### Hypothesis template
"**[Actor or archetype]** using **[ATT&CK technique]** against **[location: system, identity or data]** would leave **[evidence]** in **[data source]**; we expect normal to look like **[baseline]**."

Example hypotheses to adapt (technique classes, not queries):
| Hypothesis | ATT&CK area | Evidence and data |
|---|---|---|
| Credential theft tooling is accessing LSASS memory on servers | Credential Access (OS Credential Dumping) | EDR process-access events; Sysmon Event ID 10 |
| Office or browser processes are spawning shells or script hosts | Execution | Parent-child process lineage from EDR |
| Attackers are persisting through malicious OAuth app consent in M365 | Persistence / Credential Access (cloud) | Entra ID audit logs, consent grants, app permissions |
| Kerberos service tickets are being requested in bulk for service accounts | Credential Access (Kerberoasting) | Domain controller event 4769 volumes and encryption types |
| Remote management tools not on the approved list are in use | Command and Control / remote access software | EDR software inventory, DNS, proxy |
| Data is being staged and sent to unusual cloud storage | Collection / Exfiltration | Proxy and DNS volumes per user, CASB logs |

### Data-source readiness
Before a hunt, score each required data source: **present / complete coverage / parsed / retained long enough / queryable at speed**. Tools such as **DeTT&CT** and the ATT&CK data components help map data sources to techniques. If a source fails, the hunt's first output is a logging requirement.

### From hunt to detection (the Act phase)
1. Write down the logic that separated malicious from benign, including the baseline used.
2. Estimate false-positive volume against 30 days of data; tune or add context until triage is workable.
3. Express it as a Sigma rule or native SIEM rule with ATT&CK tags, a triage guide and an owner.
4. Test it, ideally by re-running the technique in a controlled purple-team session.
5. Record what could not be detected and why (missing source, retention, parsing) as a logging requirement.

### Coverage and codification
- Map hunts and detections onto **MITRE ATT&CK** (current release) in ATT&CK Navigator; prioritise techniques that CTI says matter and that have no detection.
- Codify repeatable logic as **Sigma** rules (vendor-neutral; convert with pySigma or sigma-cli) so a successful hunt becomes a detection in any SIEM.
- Use **CIS Controls v8.1** (Control 8: audit log management; Control 13: network monitoring and defence) to justify logging investment.
- Tooling by context: SIEM query languages (KQL, SPL, ES|QL), Velociraptor or osquery for endpoint sweeps, Zeek for network metadata, Jupyter notebooks for baseline analysis.

## Idea-generation moves

- **"One report, three hypotheses."** Take the latest relevant advisory and write three ABLE hypotheses at different points in the attack.
- **"Hunt the gaps in the heatmap."** Pick techniques that are high-relevance and zero-coverage.
- **"Baseline before you hunt."** Profile normal admin tool use, service-account behaviour or OAuth apps; anomalies become the next hypotheses.
- **"Hunt your red team's path."** Re-run the hunting logic against the last red team or incident timeline: would it have caught them?
- **"Identity first."** Many modern intrusions live in identity and SaaS logs, not endpoints; give cloud identity a hunt every cycle.
- **"Ship or explain."** Every hunt ends with a detection shipped, a logging gap raised, or a documented reason why neither applies.

## Challenge and pitfalls

- **IOC sweeps called hunting.** Searching for yesterday's hashes is useful hygiene but sits at the bottom of the Pyramid of Pain.
- **Hunting without baselines.** Without knowing normal, every result is either nothing or noise.
- **Hunts that never become detections.** Without the Act phase, the same hunt is repeated manually forever.
- **Blind spots treated as clean.** "Found nothing" in a source with 30% coverage proves nothing; report coverage with the result.
- **Privacy creep.** User-activity hunts need a lawful basis and proportionality; involve the DPO for broad user-behaviour analytics.
- **Over-reliance on one vendor's telemetry.** EDR blind spots (unmanaged hosts, appliances, SaaS) are exactly where attackers sit.
- **Red-team question:** "Which technique could an attacker use here that leaves no evidence in any source we retain?"

## Output shapes

- **Hunt card:** title · hypothesis (ABLE) · ATT&CK technique · data sources and readiness score · analysis approach · result · detection or gap shipped · time spent.
- **Data-source readiness matrix:** source × (present, coverage, parsed, retention, query speed).
- **ATT&CK hunt and detection heatmap:** relevance from CTI × coverage, updated after each hunt cycle.
- **Hunt backlog:** hypotheses ranked by threat relevance, impact and data readiness.
- **Quarterly hunt report:** hunts run, findings, detections created, logging gaps raised, incidents escalated.

## Related references

`threat-intelligence-operations.md` · `security-operations-center.md` · `incident-response-strategy.md` · `digital-forensics-analysis.md` · `red-team-operations-planning.md`
