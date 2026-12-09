# Security Operations Centre

> **Load when:** designing, sourcing, measuring or improving a SOC: operating model (in-house, MSSP, MDR, hybrid), log strategy, detection engineering, ATT&CK coverage, metrics, alert fatigue, automation and AI assistants.
> **Not for:** the IR plan, severity model and regulatory notification (→ `incident-response-strategy.md`); hypothesis-led hunting (→ `cyber-threat-hunting.md`); producing intelligence (→ `threat-intelligence-operations.md`); evidence handling (→ `digital-forensics-analysis.md`); patch and exposure prioritisation (→ `vulnerability-management-strategy.md`).
> **Boundary:** defensive operations. Monitoring of staff must respect employment and privacy law (e.g. UK GDPR, ICO employment monitoring guidance); be transparent and proportionate.

## Opening questions

Ask one at a time.

1. **What must the SOC protect, and against whom?** Crown-jewel services, top threat scenarios and regulatory drivers. A SOC without priority scenarios defaults to whatever the SIEM vendor ships.
2. **Build, buy or hybrid?** Current staff, budget, need for 24×7, and appetite to own detection content.
3. **What can you see?** Log sources (identity, endpoint/EDR, cloud control plane, SaaS, email, network, OT), retention, and gaps. Who pays ingest costs?
4. **Who responds at 3am, and what may they do?** Authority to isolate a host, disable an account or block an IP without waking an executive.
5. **How do you know it works today?** Last detection test, false-positive rate, mean time to triage, escaped incidents (found by someone else).

## Frameworks and tools

### Operating models

| Model | Fits when | Watch for |
|---|---|---|
| In-house | Large, regulated, distinctive environment; wants own detection IP | 24×7 staffing cost, attrition, single points of expertise |
| MSSP | Need log monitoring and compliance reporting at low cost | Ticket-forwarding without response; generic rules; who owns tuning |
| MDR | Endpoint- or identity-centred response with vendor-run 24×7 | Coverage limited to the vendor's telemetry; scope of response actions; data residency |
| Hybrid / co-managed | Own daytime team and detection engineering; provider covers nights and surge | Hand-offs, shared runbooks, clear escalation and authority |

**Staffing arithmetic:** a seat staffed 24×7 is 168 hours a week; one full-time analyst covers about 40 before leave and training, so roughly five to six FTE per continuously staffed seat. Use this to test whether "24×7 in-house" is realistic.

### Reference models
- **MITRE, *11 Strategies of a World-Class Cybersecurity Operations Center*** (2022): mission, structure, visibility, detection, response, metrics. Use it to structure a design workshop.
- **SOC-CMM** (SOC Capability Maturity Model): self-assessment across business, people, process, technology and services. Use for a baseline and a target, not as a scorecard to game.
- **NIST CSF 2.0** Detect (DE.CM, DE.AE) and Respond functions, and **NIST SP 800-61 Rev. 3** for how the SOC fits incident response.

### Detection engineering and detection-as-code
- Treat detections as software: version control, peer review, tests, deployment pipeline, owner and retirement date.
- Write portable logic in **Sigma** and convert to the SIEM's language; document each with an **Alerting and Detection Strategy** (Palantir ADS: goal, ATT&CK mapping, blind spots, false positives, validation, response).
- Validate with emulation (Atomic Red Team, MITRE Caldera, purple-team exercises) and keep the evidence.
- Prioritise the backlog by threat scenario × data availability × expected precision, not by technique count.

### ATT&CK coverage, without coverage theatre
Map detections to **MITRE ATT&CK** (Enterprise v20, Oct 2026; v19 restructured Defense Evasion, so re-baseline older heatmaps) using ATT&CK Navigator or DeTT&CT for data-source visibility. Caveats to state every time:
- A technique "covered" by one narrow rule is not covered; techniques have many procedures.
- Colour heatmaps by **tested** detection, not by rule existence or vendor claims.
- Weight by your threat profile; 100% coverage is neither possible nor the goal.
- Coverage says nothing about whether anyone responds well.

### Metrics that matter

| Measure | Why |
|---|---|
| Detection outcome mix: true positive, benign true positive, false positive per rule | Drives tuning and retirement |
| Escaped incidents: found by third party, customer or audit | The honest test of detection |
| Time to detect, triage, contain (median and 90th percentile, by severity) | MTTD/MTTR averages hide the tail |
| Tested coverage of priority scenarios | Linked to the threat model, not technique count |
| Log source health: silent sources, parsing failures, ingest lag | Blind spots appear quietly |
| Automation share and analyst hours saved, quality-checked | Avoids automating bad decisions |
| Analyst load, on-call burden, attrition | Burnout is a control failure |

### Automation, SOAR and AI assistants
- Automate enrichment, deduplication and evidence gathering first; automate containment only for high-confidence, reversible actions with an audit trail.
- **AI assistant guardrails:** human approval for response actions; treat alert and log content as untrusted input (prompt injection via attacker-controlled fields, see OWASP Top 10 for LLM Applications 2025); log prompts and outputs; check data residency and retention of the vendor; measure accuracy on your own closed cases before trusting summaries.

### Tooling to suggest (choose by context, never list them all)
Microsoft Sentinel, Splunk, Google SecOps or Elastic (SIEM); CrowdStrike, Microsoft Defender or SentinelOne (EDR/XDR); Tines, Splunk SOAR or Sentinel playbooks (automation); Sigma and pySigma (detection-as-code); ATT&CK Navigator, DeTT&CT (coverage); Atomic Red Team, Caldera (validation); TheHive or the SIEM's case management.

## Idea-generation moves

- **"Start from three scenarios."** Pick the three attacks that would hurt most; trace each to required logs, detections, responders and playbooks.
- **"Kill a rule a week."** Retire or fix the noisiest detection weekly; publish the result.
- **"Read last quarter's escapes."** Every incident found outside the SOC becomes a detection backlog item.
- **"Follow the identity."** Most modern intrusions are identity and SaaS abuse; check sign-in, token and OAuth-consent visibility before buying more network sensors.
- **"Price the log."** For each source: detection value, investigation value, cost. Route low-value logs to cheap storage rather than dropping them.
- **"Purple, not red."** Run joint exercises whose output is new or improved detections and runbooks.

## Challenge and pitfalls

- **Tool-first SOC.** Buying a SIEM before agreeing use cases and log sources.
- **L1 as ticket routers.** Tiered models that forward everything burn people out; empower triage with context and authority.
- **Alert fatigue as a staffing problem.** It is usually a detection quality problem.
- **MSSP contract without response authority or tuning obligations.**
- **Coverage theatre:** heatmaps full of green that were never tested.
- **Retention shorter than dwell time:** investigations die when logs roll over.
- **Red-team question:** "If an attacker used a stolen session token to read the CEO's mailbox for a week, which alert would fire, who would see it, and what could they do at 3am?"

## Output shapes

- **Operating-model decision matrix:** in-house / MSSP / MDR / hybrid × cost, coverage, control, risk.
- **Log source register:** source × use cases × retention × owner × health.
- **Detection backlog:** scenario × technique × data source × status × test evidence.
- **Tested ATT&CK heatmap** with a caveats box.
- **SOC metrics dashboard** using the table above.
- **Escalation and authority matrix:** action × who may take it × when approval is needed.

## Related references

`incident-response-strategy.md` · `cyber-threat-hunting.md` · `threat-intelligence-operations.md` · `digital-forensics-analysis.md` · `vulnerability-management-strategy.md`
