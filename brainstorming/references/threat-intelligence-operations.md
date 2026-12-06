# Threat Intelligence Operations

> **Load when:** setting up, scoping or improving a cyber threat intelligence (CTI) function: writing intelligence requirements, planning collection, choosing sources and platforms, structuring analysis, expressing confidence, sharing under TLP, or deciding what intelligence products different consumers need.
> **Not for:** running hunts against your own telemetry (→ `cyber-threat-hunting.md`); SOC operating model and alert triage (→ `security-operations-center.md`); handling a live incident (→ `incident-response-strategy.md`); market or competitor intelligence (→ `competitive-intelligence.md`); planning a threat-led red team exercise (→ `red-team-operations-planning.md`).
> **Boundary:** collect lawfully. Do not plan access to criminal forums, leaked data or paid underground services without legal advice and an agreed policy; respect data-protection law for any personal data in intelligence, and honour TLP and sharing-agreement terms.

## Opening questions

Ask one at a time.

1. **Who consumes the intelligence, and what decisions do they make?** Board and CISO (strategic), security architecture and risk (operational), SOC, hunt and detection engineering (tactical). Requirements follow decisions.
2. **What are the crown jewels and the threats you already worry about?** Ransomware, fraud, espionage, insider, hacktivism, supply chain. This bounds collection.
3. **What can you act on?** A team without detection engineering capacity gains little from 10,000 IOCs a day.
4. **What do you already receive?** Vendor feeds, ISAC/ISAO membership, government advisories (NCSC, CISA), EDR vendor intelligence, open sources. Most programmes have more input than requirements.
5. **What is the team and tooling?** Analysts, platform (MISP, OpenCTI, commercial TIP), and integration with SIEM/SOAR/EDR.

## Frameworks and tools

### Intelligence cycle and requirements
Run the cycle explicitly: **direction → collection → processing → analysis → dissemination → feedback**.
- **Priority intelligence requirements (PIRs):** 5–10 standing questions owned by named consumers. Break each into specific requirements and collection tasks.
- **PIR test:** "What decision does this inform, for whom, by when, and what would change if the answer were yes?" If nothing changes, drop it.

| PIR | Consumer | Decision | Sources | Product and cadence |
|---|---|---|---|---|
| Which ransomware groups target our sector and how do they get in? | CISO, SOC lead | Control and detection priorities | ISAC, vendor reporting, NCSC/CISA advisories | Quarterly assessment; ad hoc flash |
| Are our brands, domains or credentials being abused? | Fraud, IAM | Takedowns, forced resets | Brand monitoring, breach notifications | Weekly digest |

### Products by level
| Level | Consumer | Question answered | Typical product |
|---|---|---|---|
| Strategic | Board, CISO, risk | Who is likely to target us, why, and what is the trend? | Annual or quarterly threat assessment |
| Operational | Security architecture, IR, red team | How do relevant campaigns unfold, and what should we prepare for? | Actor profiles, campaign reports, scenarios for exercises |
| Tactical | SOC, hunt, detection engineering | Which behaviours and indicators should we detect now? | ATT&CK-mapped technique briefs, Sigma ideas, STIX indicators |

### Analytical models
- **Lockheed Martin Cyber Kill Chain (2011):** seven stages; useful for explaining intrusion progress to non-specialists and for "where could we have broken the chain?".
- **MITRE ATT&CK:** the common language for behaviour. Map reported TTPs to techniques, compare with detection coverage in ATT&CK Navigator. Use the current release (versioned roughly twice a year; tactics and technique IDs change).
- **Diamond Model of Intrusion Analysis** (Caltagirone, Pendergast, Betz, 2013): adversary, capability, infrastructure, victim. Use it to pivot from one known vertex to the others and to cluster activity.
- **Pyramid of Pain** (David Bianco, 2013): hashes and IPs are trivial for adversaries to change; TTPs are costly. Weight products towards behaviours.
- **Structured analytic techniques:** Analysis of Competing Hypotheses, key assumptions check, red-team review of key judgements.

### Grading and confidence
- **Source and information grading:** the Admiralty (NATO) system, source reliability A–F and information credibility 1–6; record both for every key report.
- **Probability language:** use a fixed yardstick such as the UK PHIA probability yardstick (remote chance ≈0–5%, highly unlikely ≈10–20%, unlikely ≈25–35%, realistic possibility ≈40–<50%, likely or probable ≈55–75%, highly likely ≈80–90%, almost certain ≈95–100%) or the US ICD 203 terms. Keep **likelihood** separate from **analytic confidence** (high/moderate/low, based on sources and assumptions).

### Sharing and standards
- **TLP 2.0** (FIRST, August 2022): TLP:RED, TLP:AMBER+STRICT, TLP:AMBER, TLP:GREEN, TLP:CLEAR (replaced TLP:WHITE). Mark every product and honour inbound markings.
- **STIX 2.1 and TAXII 2.1** (OASIS): structured objects (indicator, attack-pattern, threat-actor, relationship, sighting) and the transport for feeds.
- **Communities:** sector ISACs (e.g. FS-ISAC, Health-ISAC), ISAOs, and government sharing schemes (CISA's AIS in the US; the NCSC decommissioned its CiSP platform in November 2025, so check its current sharing channels). DORA Art. 45 allows information-sharing arrangements for EU financial entities.
- **Platforms (choose by context):** MISP, OpenCTI, or a commercial TIP; enrichment and pivoting tools such as VirusTotal, URLscan, passive DNS and certificate transparency search.

## Idea-generation moves

- **"Decision first, feed second."** Write the decision, then the question, then the source. Kill feeds that answer no PIR.
- **"From report to ATT&CK to detection."** For each relevant advisory, extract techniques, check coverage, hand gaps to detection engineering or hunt as hypotheses.
- **"Pivot one vertex."** From a single domain or sample, use the Diamond Model to find related infrastructure, capabilities and victims.
- **"Who else is in our supply chain's threat model?"** Extend requirements to key suppliers and managed providers.
- **"What would change our mind?"** For each key judgement, list the indicators that would raise or lower confidence and set collection against them.
- **"Product per audience."** One-page strategic assessment for the board; technique-level brief for the SOC; machine-readable STIX for tools.

## Challenge and pitfalls

- **Feed hoarding.** Volume without requirements floods the SIEM and burns analyst time. Measure intelligence by decisions supported, detections created and incidents shortened.
- **IOC-only programmes.** Indicators age in days; invest in behavioural (TTP) intelligence.
- **Attribution for its own sake.** Naming a state actor rarely changes the defence; spend effort on "what will they do next here" instead, and never assert attribution beyond the evidence.
- **Unlabelled confidence.** "Likely" without a yardstick means different things to different readers.
- **No feedback loop.** If consumers never tell you what was useful, the requirements drift.
- **Ignoring sharing obligations.** Breaching TLP or an ISAC agreement damages trust and access.
- **Red-team question:** "Which of our PIRs would a well-informed attacker be glad we are not asking?"

## Output shapes

- **PIR register:** requirement · consumer · decision · sources · product · cadence · last reviewed.
- **Collection plan:** requirement × source matrix, showing gaps and cost.
- **Threat profile:** actor or archetype, motivation, targeting, ATT&CK techniques, likelihood statement with confidence.
- **ATT&CK coverage heatmap:** threat-relevant techniques coloured by detection coverage, feeding hunt and detection backlogs.
- **Flash alert template:** TLP marking, BLUF, assessed likelihood and confidence, actions for each audience, indicators in STIX.

## Related references

`cyber-threat-hunting.md` · `security-operations-center.md` · `incident-response-strategy.md` · `red-team-operations-planning.md` · `vulnerability-management-strategy.md`
