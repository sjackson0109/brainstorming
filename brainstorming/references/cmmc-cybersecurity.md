# CMMC (Cybersecurity Maturity Model Certification)

> **Load when:** a US defence contractor or subcontractor (or a supplier or service provider to one) is working out which CMMC level applies, how to scope Federal Contract Information (FCI) or Controlled Unclassified Information (CUI), how to prepare for a self-assessment or third-party assessment, or how to plan against the contract rollout.
> **Not for:** general security programme design (→ `cybersecurity.md`), voluntary baselines (→ `cis-controls.md`), ISO/IEC 27001 (→ `iso-standards-compliance.md`), cloud architecture for its own sake (→ `cloud-migration.md`), NIST catalogues in general, including SP 800-171 Rev. 3 (→ `nist-cybersecurity-frameworks.md`), FedRAMP for cloud providers (→ `fedramp-authorisation.md`).
> **Boundary:** not legal advice. CMMC status and affirmations are representations to the US Government with False Claims Act exposure. For binding scoping, contract and affirmation decisions, recommend government-contracts counsel and, for assessment readiness, a CMMC Registered Practitioner or C3PAO.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What is your role in the chain?** Prime, subcontractor at which tier, or an External Service Provider (MSP, MSSP, cloud) to contractors. Primes must flow CMMC requirements down; ESPs are scoped differently.
2. **What information do you actually receive?** FCI only (Level 1), or CUI (Level 2 or 3)? Ask for the contract's DFARS clauses (252.204-7012, -7019, -7020, -7021) and CUI markings rather than assuming.
3. **Which contracts, and when?** Current contracts, upcoming solicitations, option dates. The level and timing are set per solicitation by the requiring activity.
4. **Where does CUI live today?** Whole corporate network, a separate enclave, a government cloud tenant (e.g. Microsoft GCC High), or scattered across email and file shares. This drives cost more than anything else.
5. **What is your current SPRS score and evidence?** Is there a System Security Plan (SSP), a score posted in SPRS, and plans of action? Is the score honest?
6. **Who is the Affirming Official?** A senior person must affirm compliance; make sure they understand what they are signing.

## Frameworks and tools

### Legal basis (settled law)
- **32 CFR Part 170** (CMMC Program rule): published 15 October 2024, effective **16 December 2024**. Defines levels, assessment types, scoping, POA&M rules and the ecosystem (Cyber AB, C3PAOs, assessors).
- **48 CFR (DFARS) rule**: published 10 September 2025, effective **10 November 2025**. Adds DFARS 252.204-7021 and solicitation provision 252.204-7025, making the required CMMC status a condition of award.
- **DFARS 252.204-7012** continues to apply in parallel: safeguarding "covered defense information" to NIST SP 800-171, 72-hour cyber incident reporting to DoD, and FedRAMP Moderate (or equivalent) for cloud services storing CUI.
- The standard is **NIST SP 800-171 Rev 2** for Level 2. DoD has kept Rev 2 by class deviation even though NIST published Rev 3 in May 2024. Moving to Rev 3 is under discussion; flag this as unsettled.

### Levels

| Level | Information | Requirements | Assessment | Frequency | POA&M |
|---|---|---|---|---|---|
| 1 | FCI | 15, from FAR 52.204-21(b)(1) | Self-assessment | Annual, plus annual affirmation | Not allowed |
| 2 | CUI | 110, NIST SP 800-171 Rev 2 (14 families) | Self-assessment **or** C3PAO, as the solicitation states | Every 3 years, plus annual affirmation | Limited (see below) |
| 3 | CUI, highest-priority programmes | Level 2 + 24 selected from NIST SP 800-172 (Feb 2021) | DIBCAC (government); requires Final Level 2 (C3PAO) first | Every 3 years, plus annual affirmation | Limited |

Results go into **SPRS** (Supplier Performance Risk System). Level 2 scoring follows the DoD Assessment Methodology (maximum 110; requirements weighted 1, 3 or 5 points; scores can be negative).

### POA&M rules (32 CFR 170.21)
- **Conditional** Level 2 status needs a score of at least 80% of the requirements (88 of 110). Only 1-point requirements may sit on a POA&M, with a narrow exception for SC.L2-3.13.11 where encryption is used but not FIPS-validated. Certain requirements can never be on a POA&M. Check the current text of 170.21 for the exclusion list before advising.
- The POA&M must be closed out, confirmed by a closeout assessment, within **180 days** of the conditional status date; otherwise the conditional status expires.
- A POA&M is not an open-ended "we'll get to it" list. Operational plans of action and enduring exceptions are separate concepts; don't blur them.

### Rollout: what the rule says and what is happening (date-sensitive, flag to the user)
The 32 CFR 170.3(e) schedule anchored to 10 November 2025:
- **Phase 1** (from 10 Nov 2025): Level 1 and Level 2 self-assessments as a condition of award where specified.
- **Phase 2** (from 10 Nov 2026): Level 2 (C3PAO) required in applicable solicitations.
- **Phase 3** (from 10 Nov 2027): Level 3 (DIBCAC) in applicable solicitations; C3PAO status needed for option periods.
- **Phase 4** (from 10 Nov 2028): full implementation, including option periods.

**Current position (December 2026):** in July 2026 the DoD (now also styled Department of War) CIO **suspended Phase 2** and later milestones pending a CMMC reform review; a DFARS class deviation (September 2026; check the DoD CIO and DPCAP sites for the current revision and number) limits new requirements to Level 1 (Self) and Level 2 (Self) for now and directs removal of C3PAO/DIBCAC requirements from existing solicitations and contracts. Phase 1 self-assessments, SPRS and DFARS 252.204-7012 still apply. A reform task force has reported (recommendations reportedly include moving to Rev 3 and a narrower Phase 2 restart), but outcomes are not settled. Tell the user to check the DoD CIO CMMC page and current class deviations before planning dates, and do not treat the suspension as permission to stop implementing NIST SP 800-171.

### Scoping (32 CFR 170.19 and the DoD Level 2 Scoping Guide)
Classify every asset:
- **CUI assets**: process, store or transmit CUI. Fully assessed.
- **Security Protection Assets**: provide security to the CUI environment (SIEM, IdP, EDR console, MSSP tools). Assessed.
- **Contractor Risk Managed Assets**: can but are not intended to handle CUI, controlled by policy. Documented in the SSP; not separated, but assessor may check.
- **Specialized Assets**: IoT, OT, government property, test equipment. Documented and managed by risk.
- **Out-of-scope**: cannot handle CUI, physically or logically separated.

Scoping levers:
- **Enclave**: put CUI and the people who need it in a separate, smaller environment (often a government cloud tenant or VDI). Cheaper to assess, but only if the enclave boundary is real.
- **External Service Providers**: an ESP that handles CUI or security protection data is in scope; it can bring its own CMMC assessment or be assessed within the client's scope. A **cloud service provider** storing CUI must be FedRAMP Moderate authorised (Class C "certified" under FedRAMP's Consolidated Rules for 2026) or meet FedRAMP Moderate equivalency (DoD memo, December 2023: full Moderate baseline, third-party assessed, with a body of evidence the contractor can produce). Get the provider's customer responsibility matrix.

## Idea-generation moves

- **"Follow one CUI document."** Trace a drawing or spec from receipt (email, portal) to storage, sharing with a sub, and disposal. Every system it touches is in scope.
- **"Shrink before you secure."** List who truly needs CUI. Often 10–20% of staff. Design the enclave around them.
- **"Buy the inherited controls."** Use a provider with a published shared-responsibility matrix to inherit physical, media and some system controls, then focus effort on the remainder.
- **"Score honestly, then plan."** Re-score SPRS against the DoD Assessment Methodology before an assessor does. An inflated score is a False Claims Act risk, not just an audit finding.
- **"Flow-down audit."** List every sub and supplier that receives FCI or CUI from you and what level they need.
- **"Level 1 is not nothing."** For FCI-only firms, the 15 requirements plus annual affirmation are achievable quickly; avoid buying a Level 2 programme they do not need.

## Challenge and pitfalls

- **CMMC 1.0 leftovers.** "17 domains", "171 practices", "5 levels" or "Level 3 = Good Cyber Hygiene" come from the withdrawn 1.0 model. CMMC 2.0 Level 2 uses the 14 NIST SP 800-171 families.
- **Assuming you have CUI (or don't).** Check contract markings and the CUI registry categories; don't treat all technical data as CUI or ignore unmarked export-controlled data.
- **Enclave leaks.** CUI in email, Teams chats, laptops or backup systems outside the enclave breaks the scope.
- **Commercial cloud.** Standard commercial M365 or a non-FedRAMP SaaS holding CUI fails DFARS 7012 cloud requirements regardless of CMMC.
- **POA&M as strategy.** Requirements above 1 point (MFA, FIPS-validated encryption, incident response) cannot be deferred to a POA&M; plan them first.
- **Timeline whiplash.** The suspension may lift or change shape. Plan readiness against the contracts and primes' demands, not just the federal calendar; many primes still ask for evidence.
- **Red-team question:** "If the DoD or a whistleblower asked tomorrow how your SPRS score was calculated, could your Affirming Official defend every point?"

## Output shapes

- **Applicability triage:** contract → clauses → FCI/CUI → required level and assessment type → due date (with the current suspension status noted).
- **Scoping diagram (Mermaid):** CUI flow, enclave boundary, asset categories, ESPs and cloud services with their FedRAMP status.
- **110-requirement gap table:** requirement ID · family · points · status (met/not met/partial) · evidence · inherited from provider? · owner · date.
- **SPRS and POA&M plan:** current score, target, POA&M-eligible items only, 180-day closeout plan.
- **Flow-down register:** supplier · information shared · required level · evidence received · renewal date.

## Related references

`cybersecurity.md` · `cis-controls.md` · `cloud-migration.md` · `risk-management-frameworks.md` · `vulnerability-management-strategy.md` · `fedramp-authorisation.md`
