# Digital Forensics

> **Load when:** planning forensic readiness, scoping a forensic investigation (incident, insider, fraud, litigation or HR), deciding what to collect and in what order, handling evidence that may go to court or a regulator, or investigating cloud and SaaS environments.
> **Not for:** running the overall incident and its notifications (→ `incident-response-strategy.md`); proactive hunting for undetected compromise (→ `cyber-threat-hunting.md`); building SOC detection (→ `security-operations-center.md`); root cause of non-security failures (→ `root-cause-analysis.md`).
> **Boundary:** investigate only systems and data the organisation is lawfully entitled to examine. Personal devices, employee communications, interception, cross-border data and law-enforcement handover need legal advice first. Stay at methodology level.

## Opening questions

Ask one at a time.

1. **What question must the investigation answer?** "How did they get in?", "What data left?", "Did this employee do it?" Each needs different artefacts and rigour.
2. **Where might this end up?** Internal decision, regulator, civil litigation, employment tribunal or criminal prosecution. The likeliest forum sets the evidential standard from the first action.
3. **Which jurisdictions and whose data?** Where systems, data subjects and custodians are; works councils or unions; privacy and interception rules.
4. **Is the system live, and can it stay up?** Business pressure to rebuild versus need to capture volatile data.
5. **What exists and for how long?** EDR telemetry, SIEM, cloud and SaaS audit logs, backups, and their retention clocks, which may already be running out.

## Frameworks and tools

### Standards and guidance
| Source | Use it for |
|---|---|
| **ISO/IEC 27037:2012** | Identification, collection, acquisition and preservation of digital evidence (first responder level) |
| **ISO/IEC 27041:2015** | Assuring that investigative methods and tools are suitable and validated |
| **ISO/IEC 27042:2015** | Analysis and interpretation, including competence and reporting |
| **ISO/IEC 27043:2015** | End-to-end investigation principles and process classes, including readiness |
| **ISO/IEC 27035** series | Where forensics sits inside incident management |
| **NIST SP 800-86** (2006) | Integrating forensic techniques into incident response; still the core NIST reference |
| **NIST IR 8006** (2020) | Cloud forensic challenges: use as a checklist of what you will not have |
| **RFC 3227** (2002) | Order of volatility and collection principles |
| **ACPO Good Practice Guide for Digital Evidence** (v5, 2012) | The four UK principles: do not change data; competence to explain actions; audit trail; person in charge responsible |

Check ISO editions before citing: 27037 was confirmed in 2018 and a revision is reported in progress.

### UK criminal evidence: Forensic Science Regulator
The **Forensic Science Regulator Act 2021** made the FSR Code statutory in England and Wales. **Code of Practice version 2** came into force on **2 October 2025**, replacing version 1 (Oct 2023). Providers doing in-scope forensic science activities for the criminal justice system, digital forensics included, must comply and declare compliance; accreditation is generally to ISO/IEC 17025 (and 17020 for some scene work) assessed by UKAS. If a corporate investigation might be handed to police, check which activities fall in scope and whether your provider can declare compliance. Civil cases follow different rules (in England and Wales, CPR Part 35 for experts).

### Order of volatility (RFC 3227), most to least volatile
1. CPU registers, cache. 2. Routing table, ARP cache, process table, kernel statistics, **memory**. 3. Temporary file systems. 4. Disk. 5. Remote logging and monitoring data. 6. Physical configuration and network topology. 7. Archival media.
Modern additions to plan for: EDR telemetry buffers, cloud instance memory and snapshots, ephemeral containers, and SaaS audit logs that expire on a fixed clock.

### Chain of custody
For each item: unique ID, description, source and location, who collected it, when, how (tool and version), hash values (e.g. SHA-256) at acquisition and on each verification, every transfer with signatures, storage location and access log. Analyse verified working copies, never originals. Keep contemporaneous notes.

### Cloud and SaaS retention realities (defaults; verify per tenant and licence)
- **Microsoft 365:** Purview Audit (Standard) keeps records **180 days** (since Oct 2023); Audit (Premium) one year by default, longer with add-ons. Entra ID sign-in and audit logs are kept much shorter (days to about a month, depending on licence) unless exported.
- **AWS:** CloudTrail Event history shows **90 days** of management events per Region; data events and longer retention need a configured trail.
- **Google Cloud:** Admin Activity audit logs **400 days**; Data Access logs are off by default (except BigQuery) and default to **30 days** when on.
- **Lesson:** forensic readiness in cloud means exporting logs to storage you control *before* the incident, and enabling high-value logs (mailbox access, data events) that are off by default. US federal agencies use OMB M-21-31 logging tiers as a benchmark.

### Forensic readiness
Decide in advance: which scenarios matter, what evidence each needs, where it is logged and for how long, who may collect, which tools are validated, which external firm is on retainer, and legal sign-off routes. Readiness is cheap compared with reconstruction after logs have expired.

### Legal and privacy constraints
Establish lawful basis and proportionality for processing personal data in an investigation (GDPR / UK GDPR); interception rules (UK Investigatory Powers Act 2016 and business interception regulations; US ECPA and Stored Communications Act); employee monitoring guidance; legal holds; privilege (have counsel instruct the investigation where it matters); cross-border transfer of evidence; disclosure duties if litigation follows.

### Tooling to suggest (choose by context, never list them all)
Velociraptor or KAPE (triage collection at scale); Volatility 3 (memory analysis); Plaso/log2timeline with Timesketch (timelines); Autopsy, X-Ways, Magnet AXIOM or OpenText Forensic (formerly EnCase) (disk analysis); FTK Imager (acquisition); Cellebrite or Magnet tools (mobile); Microsoft-Extractor-Suite or vendor APIs for M365 and cloud log collection; cloud-native snapshots for instance disks.

## Idea-generation moves

- **"Questions first, artefacts second."** Write the investigative questions, then map each to the artefacts that could answer it and where they live.
- **"What expires next?"** List every evidence source with its retention clock; preserve in that order.
- **"Assume it goes to court."** Collect to the higher standard early; downgrading later is easy, upgrading is impossible.
- **"Snapshot before you rebuild."** Negotiate with operations: memory and disk capture first, then restore.
- **"Try to prove yourself wrong."** Generate alternative hypotheses (another user, malware, time-zone or clock skew) and test them against the timeline.
- **"Readiness drill."** Pick one scenario and time how long it takes to retrieve 90-day-old sign-in logs today.

## Challenge and pitfalls

- **Rebooting, "cleaning" or reimaging before capture.** Destroys memory and often the root cause.
- **Analysing originals** or failing to hash and verify.
- **Tools used outside their validation** (ISO/IEC 27041): new OS versions or cloud APIs can change artefacts.
- **Overstated conclusions.** Forensics shows what happened on systems, not who was at the keyboard; attribution to a person or state actor needs other evidence.
- **Confirmation bias.** Examiners told "it was the insider" find the insider. Use peer review and blind checks where stakes are high.
- **Privacy breaches by investigators.** Over-collection of personal data creates its own incident.
- **Red-team question:** "If opposing counsel asked how we know this log was not altered and that our tool parsed it correctly, what would we show them?"

## Output shapes

- **Investigation plan:** question → artefacts → source and retention → collection method → owner → legal check.
- **Evidence register and chain-of-custody form** (fields above).
- **Volatility-ordered collection checklist** per platform (Windows, Linux, macOS, M365, AWS, GCP, mobile).
- **Timeline table:** timestamp (UTC), source, artefact, event, confidence, analyst note.
- **Forensic readiness matrix:** scenario × evidence × log source × retention × gap × fix.
- **Report structure:** scope and questions, methods and tool versions, findings with confidence, limitations, alternative explanations considered.

## Related references

`incident-response-strategy.md` · `cyber-threat-hunting.md` · `security-operations-center.md` · `gdpr-compliance-frameworks.md` · `cloud-penetration-testing.md`
