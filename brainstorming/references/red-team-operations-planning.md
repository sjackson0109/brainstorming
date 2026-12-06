# Red Team Operations Planning

> **Load when:** planning, scoping, governing or reviewing an authorised, objectives-based red team or threat-led exercise (including TIBER-EU, CBEST, STAR-FS, DORA TLPT or iCAST), designing its control group, deconfliction, exercise infrastructure governance and teardown, or turning results into purple-team improvements.
> **Not for:** scoped vulnerability-finding pentests (→ `network-penetration-testing.md`, `web-application-penetration-testing.md`, `cloud-penetration-testing.md`, `api-security-testing.md`); phishing, vishing and pretexting in depth (→ `social-engineering-assessment.md`); physical intrusion (→ `physical-security-assessment.md`); producing the threat intelligence itself (→ `threat-intelligence-operations.md`); DORA obligations beyond TLPT (→ `dora-resilience.md`); "red-teaming" a plan or idea as a thinking technique (→ `challenge-red-team.md`, `adversarial.md`).
> **Boundary:** authorised exercises only. Confirm written authorisation from someone with authority over every in-scope asset, a signed scope and rules of engagement before discussing exercise detail. Unauthorised access is a criminal offence (UK Computer Misuse Act 1990, US Computer Fraud and Abuse Act), and third-party, cloud and SaaS assets need the owner's or provider's permission or published testing policy. Stay at planning and methodology level: no exploit code, payloads, C2 build instructions or detection-evasion recipes.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who has authorised this, in writing, and over what?** Named sponsor, legal entity, assets, third parties (MSSP, cloud, outsourced IT) and their consent. No authorisation, no planning beyond governance.
2. **What decision will the result inform?** Board assurance, a regulator (TIBER-EU, CBEST, DORA TLPT, iCAST), SOC investment, or validating a specific control. This sets objectives and evidence standards.
3. **What are the crown jewels and "flags"?** Critical or important functions, data or capabilities the exercise must demonstrate access to, expressed as safe proof (a planted flag file, screenshot of a privilege, not real data extraction).
4. **Full chain or assumed breach?** Start from external reconnaissance, or from an agreed "leg-up" (a provisioned workstation or account) to spend the time on detection and response.
5. **Who knows?** The white cell / control group membership, whether the SOC and any MSSP are blind, and how the exercise is deconflicted from a real incident.
6. **What is off limits?** Safety-critical, production-fragile, medical, OT, personal accounts, specific pretexts, times of day, and the abort criteria.

## Frameworks and tools

### Threat-led testing schemes (verify current versions before citing)
| Scheme | Who | Key planning points |
|---|---|---|
| **TIBER-EU** (ECB; updated Feb 2025 to align with DORA) | EU financial entities; voluntary or as DORA TLPT route | Phases: preparation, testing (threat intelligence then red team), closure. Roles: control/white team, TIBER Cyber Team (authority), TI provider, red team provider, blue team. Purple teaming in closure is mandatory in the 2025 version |
| **DORA TLPT** (RTS (EU) 2025/1190, applies from 18 June 2025) | Entities designated by their competent authority; at least every three years | Live production systems supporting critical or important functions; active red-team phase of at least 12 weeks; blue and red teams replay results together; remediation plan. See `dora-resilience.md` |
| **CBEST** (Bank of England / PRA / FCA) | UK systemically important firms and FMIs | Regulator-led, intelligence-led; CREST-accredited TI and pentest providers |
| **STAR-FS** (PRA / FCA, introduced 2024) | Wider set of UK financial firms | Firm-led variant of CBEST with regulator oversight; optional detection and response assessment |
| **iCAST** (HKMA, under C-RAF) | Hong Kong authorised institutions at higher maturity | Intelligence-led attack simulation; C-RAF 2.0 added a blue-team element |

Outside regulated schemes, borrow the same structure: threat intelligence first, scenarios second, control group throughout, joint replay at the end.

### Planning checklist (build the plan in this order)
1. **Objectives and flags** tied to business impact, not "get domain admin".
2. **Threat profile** from CTI: 2–3 relevant actors or archetypes, their motives and ATT&CK-mapped behaviour (→ `threat-intelligence-operations.md`).
3. **Scenarios**: each = actor + entry vector class + objective (e.g. "financially motivated group, help-desk social engineering for MFA reset, reach payments approval").
4. **ATT&CK mapping**: tactics and technique classes per scenario (current ATT&CK release; it is versioned roughly twice a year and tactic names have changed, so check). Use ATT&CK Navigator layers.
5. **Rules of engagement**: in/out of scope, permitted technique classes, prohibited actions (destructive actions, denial of service, real data exfiltration, persistence beyond the window), working hours, evidence standards.
6. **Control group and deconfliction**: white cell members, trusted agent in the SOC if any, a 24/7 deconfliction line, and a rule that the blue team escalates normally and the white cell confirms or denies exercise activity.
7. **Safety and abort**: stop conditions (real incident detected, production instability, safety or welfare concern, scope breach), who can call it, and how to resume.
8. **Reporting and replay**: red team report, blue team report, joint replay, remediation plan with owners.

### Exercise infrastructure governance (planning level only)
- **Ownership and inventory:** all domains, hosts, cloud tenants and accounts used by the red team are registered to the provider for this engagement, listed in a restricted annex and shared with the white cell for deconfliction.
- **Attribution and OPSEC for the exercise:** the aim is that the blue team experiences a realistic adversary, while the white cell can always attribute activity to the red team in seconds. Never impersonate real third parties or use infrastructure in ways that breach a provider's acceptable-use policy.
- **Protection of the team's own infrastructure:** it will hold client data and credentials, so apply access control, MFA, logging of every operator action (needed for replay) and separation between clients.
- **Data handling:** collect the minimum; prefer flags and screenshots to copies; encrypt at rest; agree retention and destruction dates in the contract.
- **Teardown:** remove tools, accounts and artefacts from client systems against the action log; decommission infrastructure; provide a signed clean-up and data-destruction statement; hand indicators to the blue team so they can confirm removal.

### Purple-team outcomes
Use the replay to fill a **TTP-to-detection matrix**: for each executed technique, was it logged, alerted, triaged, contained? Tools that support this: MITRE ATT&CK Navigator, VECTR (tracking), MITRE Caldera or Atomic Red Team for re-running technique tests in controlled purple sessions, and the CTID Adversary Emulation Library for published emulation plans. The SCYTHE Purple Team Exercise Framework (PTEF) offers a structure.

## Idea-generation moves

- **"Start from the flag and walk backwards."** For each crown jewel, list the identities, systems and trust relationships an attacker would need, then pick scenarios that test the weakest links.
- **"Which control are we betting on?"** Name the control the organisation most relies on (MFA, EDR, segmentation, help-desk verification) and build a scenario that tests that assumption.
- **"Assume breach, then measure the clock."** With a leg-up, measure time to detect, escalate and contain, not just whether the red team succeeded.
- **"Detection, not stealth."** For each step, ask what the blue team should have seen; a step that goes unseen is a finding, not a trophy.
- **"Who is the weakest third party?"** Consider supply-chain and managed-service scenarios, but only with that party's written consent.
- **"Replay in daylight."** Plan for every technique to be re-run openly in purple sessions so detections are built and tested.

## Challenge and pitfalls

- **Treating evasion as the goal.** Success is measured in detection and response gaps closed, not undetected days. "Undetected throughout" is a finding about the defence, and the report must explain why.
- **Authorisation gaps.** The sponsor often cannot authorise outsourced, cloud or SaaS assets. Get each owner's consent or follow the provider's published policy.
- **No deconfliction path.** A blind SOC calling the police or an external IR firm on the red team is avoidable with a white cell that is reachable 24/7.
- **Objectives that are not business outcomes.** "Domain admin" proves little to a board; "could approve a payment" does.
- **Real data leaving the estate.** Use flags. Real exfiltration creates a data-protection incident.
- **Leaving residue.** Persistence mechanisms or accounts left behind become real vulnerabilities; reconcile teardown against the action log.
- **Welfare.** Blind blue teams and staff targeted by pretexts can be distressed; plan a respectful debrief and avoid blaming individuals.
- **Red-team question:** "If a real intrusion started during the exercise, how quickly would the white cell know it was not us, and who would stop the test?"

## Output shapes

- **Exercise charter:** sponsor, objectives, flags, scope, schemes, roles (white cell, red, blue, TI), dates, abort criteria, legal approvals.
- **Scenario table:** scenario · actor profile · entry vector class · ATT&CK tactics · flag · leg-up (yes/no).
- **Attack tree (Mermaid):** crown jewel at the root, alternative paths as branches, each node tagged with the control being tested.
- **Deconfliction card:** white cell contacts, verification phrase, escalation steps, stop/resume authority.
- **TTP-to-detection matrix:** technique · executed (date/time) · logged · alerted · triaged · contained · remediation owner.
- **Closure pack:** red report, blue report, joint replay notes, remediation plan, teardown and data-destruction statement.

## Related references

`threat-intelligence-operations.md` · `cyber-threat-hunting.md` · `security-operations-center.md` · `social-engineering-assessment.md` · `physical-security-assessment.md` · `dora-resilience.md`
