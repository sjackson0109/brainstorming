# NIS2 Directive

> **Load when:** an organisation is working out whether the EU NIS2 Directive (Directive (EU) 2022/2555) applies to it, whether it is an essential or important entity, how to meet the Art. 21 risk-management measures and Art. 23 incident reporting, what management-body accountability means in practice, or how NIS2 fits alongside DORA, CER, the Cyber Resilience Act, GDPR and the UK NIS regime.
> **Not for:** EU financial entities' ICT resilience rules (→ `dora-resilience.md`); security duties of manufacturers of products with digital elements (→ `cyber-resilience-act.md`); overall security strategy and framework choice (→ `cybersecurity.md`); running an incident response capability (→ `incident-response-strategy.md`); ISO/IEC 27001 certification (→ `iso-standards-compliance.md`); supplier management in general (→ `vendor-management.md`); personal-data breach duties (→ `gdpr-compliance-frameworks.md`).
> **Boundary:** a brainstorming aid, not legal advice. Scope is decided by national transposition law, which differs between Member States and is still incomplete in some. Confirm with counsel and the national competent authority; flag every date as "checked December 2026".

## Opening questions

Ask one at a time; each changes the answer.

1. **What do you actually do, and where?** Map activities, not company labels, against Annex I and Annex II sectors, in every Member State where you provide services or are established. A manufacturer of electrical equipment and a cloud provider land in different places.
2. **How big are you?** Headcount, turnover and balance sheet under Recommendation 2003/361/EC, including partner and linked enterprises. Below medium size you are usually out, unless a size-independent rule applies (see below).
3. **Are you already covered by a sector-specific regime?** DORA for financial entities is lex specialis; check whether any other sector act has been recognised as equivalent under Art. 4.
4. **Is the real driver law or customers?** Many firms are out of scope but receive NIS2 clauses from in-scope customers under Art. 21(2)(d) supply-chain security.
5. **Who is accountable today?** Does the management body approve and oversee cyber risk measures, and has it been trained (Art. 20)?
6. **UK operations?** The UK is outside NIS2; it runs the NIS Regulations 2018 and is legislating a successor.

## Frameworks and tools

### Scope test (run in order)
1. **Sector:** is the activity in **Annex I** (sectors of high criticality: energy, transport, banking, financial market infrastructure, health, drinking water, waste water, digital infrastructure, ICT service management (B2B), public administration, space) or **Annex II** (other critical sectors: postal and courier, waste management, chemicals, food, manufacturing of medical devices, computers and electronics, electrical equipment, machinery, motor vehicles and other transport equipment, digital providers, research)?
2. **Size cap (Art. 2(1)):** in scope if at least **medium-sized**: 50 or more staff, or annual turnover and balance sheet both above €10m. Apply partner and linked enterprise rules before concluding you are small.
3. **Size-independent cases (Art. 2(2)–(4)):** public electronic communications networks or services, trust service providers, TLD name registries and DNS service providers, sole providers of an essential service in a Member State, entities whose disruption would have significant systemic or cross-border impact, CER critical entities, certain public administration bodies, and domain-name registration services (for Art. 28 only).
4. **Essential or important (Art. 3):** essential = large entities (250+ staff, or turnover above €50m and balance sheet above €43m) in Annex I, plus qualified trust service providers, TLD registries and DNS providers regardless of size, medium public electronic communications providers, central government bodies, CER critical entities and those a Member State designates. Everyone else in scope = important.
5. **Jurisdiction (Art. 26):** normally each Member State where you provide services; DNS, TLD, cloud, data centre, CDN, managed and managed security service providers and digital providers fall under the State of their **main establishment**.
6. **Registration:** Member States had to list entities by 17 April 2025; entities must register with the national authority (and digital-infrastructure types also via ENISA's registry, Art. 27).

| | Essential | Important |
|---|---|---|
| Supervision | Proactive, ex ante: audits, inspections, security scans (Art. 32) | Reactive, ex post, triggered by evidence of non-compliance (Art. 33) |
| Maximum fine floor (Art. 34) | At least **€10m or 2%** of worldwide annual turnover, whichever is higher | At least **€7m or 1.4%** |
| Personal consequences | Temporary ban on exercising managerial functions possible (Art. 32(5)) | Not available under the Directive |

### Art. 21(2): the ten minimum measures
Run as a gap table (measure × current state × evidence × owner). The measures are all-hazards and proportionate to risk, size and exposure.

| | Measure |
|---|---|
| (a) | Risk analysis and information-system security policies |
| (b) | Incident handling |
| (c) | Business continuity: backup management, disaster recovery, crisis management |
| (d) | Supply-chain security, including supplier-specific vulnerabilities and secure development practices |
| (e) | Security in acquisition, development and maintenance, including vulnerability handling and disclosure |
| (f) | Policies and procedures to assess the effectiveness of the measures |
| (g) | Basic cyber hygiene and cybersecurity training |
| (h) | Cryptography and, where appropriate, encryption |
| (i) | Human-resources security, access control and asset management |
| (j) | Multi-factor or continuous authentication, secured voice, video and text, secured emergency communications |

**Commission Implementing Regulation (EU) 2024/2690** (17 Oct 2024) makes these measures detailed and binding for DNS providers, TLD registries, cloud, data-centre and CDN providers, managed (security) service providers, online marketplaces, search engines, social networking platforms and trust service providers, and sets their "significant incident" thresholds. ENISA's technical implementation guidance (26 June 2025, non-binding) maps each requirement to evidence examples and standards. For other sectors, national law and authority guidance fill the detail; ISO/IEC 27001:2022 and NIST CSF 2.0 make good crosswalks but do not equal compliance.

### Art. 23 reporting of significant incidents
"Significant" = has caused or can cause severe operational disruption or financial loss, or considerable damage to others. Report to the national CSIRT or competent authority:

| Report | Deadline | Content |
|---|---|---|
| Early warning | **24h** from awareness | Suspected unlawful or malicious act? Possible cross-border impact? |
| Incident notification | **72h** from awareness | Initial assessment, severity, impact, indicators of compromise |
| Intermediate report | On authority request | Status updates |
| Final report | **One month** after the notification (progress report if still ongoing) | Root cause, mitigation, cross-border impact |

Recipients of the service must be told without undue delay where the incident is likely to affect them.

### Management body (Art. 20)
Management bodies must **approve** the risk-management measures, **oversee** implementation and can be held **liable** for infringements. Members must follow **training**; entities are encouraged to train staff regularly. Turn this into: a board-approved policy, a recurring board agenda item with metrics, named accountable director, training records.

### Interplay with other regimes
- **DORA:** lex specialis for in-scope financial entities (Art. 4 NIS2); DORA applies instead for ICT risk, incidents and testing. Information still flows to NIS2 authorities.
- **CER Directive (EU) 2022/2557:** covers physical and all-hazards resilience of critical entities; those entities are automatically essential under NIS2.
- **Cyber Resilience Act:** regulates the products NIS2 entities buy; use CRA support periods, SBOMs and vulnerability handling in your Art. 21(2)(d)–(e) supplier assessment.
- **GDPR:** an incident can start both a NIS2 and a GDPR Art. 33 clock; authorities must cooperate, and a GDPR fine bars a NIS2 fine for the same conduct (Art. 35(2)).

### Status check (verify before advising; as of December 2026)
- Transposition deadline was **17 Oct 2024**; measures apply from 18 Oct 2024 under national law. The Commission sent reasoned opinions to 19 Member States on 7 May 2025 and, in July 2026, referred **Ireland, Spain, France and the Netherlands** to the Court of Justice (the Netherlands reportedly adopted its law shortly after). Several States completed transposition during 2026; always check the Commission's NIS transposition page for the user's States.
- **Germany:** NIS2 Implementation Act (NIS2UmsuCG) in force since **6 Dec 2025**, with BSI registration due within three months (6 March 2026 for entities in scope from day one).
- **Proposals, not law:** targeted NIS2 amendments alongside a revised Cybersecurity Act (COM(2026) 13, January 2026), and the Digital Omnibus single incident-reporting entry point run by ENISA (November 2025). Check stage before planning around them.

### UK (not NIS2)
- **NIS Regulations 2018** (as amended): operators of essential services and relevant digital service providers (online marketplaces, search engines, cloud); sector regulators; NCSC Cyber Assessment Framework; fines up to £17m.
- **Cyber Security and Resilience (Network and Information Systems) Bill:** extends scope to managed service providers, data centres and designated critical suppliers, and tightens reporting to a 24h initial notification and 72h full report. Passed the Commons in June 2026; Lords stages ran to early November 2026; Royal Assent expected in 2027 with detail in secondary legislation. Check current stage.

## Idea-generation moves

- **"Are you actually in scope?"** Walk the scope test with the user's real numbers and activities before any gap analysis. Many projects start from a vendor's claim, not the annex.
- **"Map entity by entity."** List each legal entity × Member State × activity × size; the group answer is often several different answers.
- **"Who would notice first?"** For each critical service, who detects, who classifies as significant, who files at 24h, and who tells customers.
- **"Read Art. 21 as a supplier."** If out of scope, package evidence (policies, MFA, patching, incident notification SLA) for in-scope customers instead of building a full programme.
- **"One control set, many regulators."** Build on ISO/IEC 27001 or CSF 2.0 and map NIS2, DORA, GDPR and CRA requirements to it once.
- **"Brief the board in their liability terms."** Art. 20 and Art. 32(5) turn cyber into a personal governance matter; frame decisions as approvals they must sign.

## Challenge and pitfalls

- **Assuming the Directive is the law.** Obligations bite through national transpositions, which add sectors, change thresholds and set registration portals.
- **Ignoring linked enterprises** when applying the size cap; a small subsidiary of a large group can be medium or large.
- **Treating NIS2 as an IT project.** The management body approves, oversees and trains; without minutes and training records, the defence is weak.
- **Supply-chain security as a questionnaire exercise.** Art. 21(2)(d) expects risk-based assessment of direct suppliers, contract terms and monitoring.
- **One clock at a time.** A ransomware event can trigger NIS2, GDPR, DORA, contractual and insurer notices simultaneously.
- **Quoting proposals as law** (single reporting entry point, NIS2 amendments, UK Bill provisions).
- **Red-team question:** "If the authority inspected tomorrow, could you show the board approval, the Art. 21 gap register with owners, the training log and a tested 24-hour early-warning process?"

## Output shapes

- **Scope memo:** entity × Member State × Annex activity × size × essential/important × competent authority × registration status.
- **Art. 21 gap register:** the ten measures × requirement source (Directive, 2024/2690, national law) × current state × evidence × owner × due date.
- **Reporting runbook** (Mermaid flow): detection → significance assessment → 24h / 72h / one-month reports → customer notice, with owners.
- **Board pack:** scope decision, top risks, measure status, training completion, decisions requested.
- **Regime overlap matrix:** NIS2 × DORA × CER × CRA × GDPR × UK NIS for the user's entities.

## Related references

`cybersecurity.md` · `incident-response-strategy.md` · `dora-resilience.md` · `cyber-resilience-act.md` · `vendor-management.md`
