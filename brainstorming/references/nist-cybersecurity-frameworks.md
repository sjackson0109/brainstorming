# NIST Cybersecurity Frameworks

> **Load when:** using NIST publications as the working framework: building a CSF 2.0 current and target profile, running a CSF gap assessment, selecting SP 800-53 Rev. 5 controls and baselines, applying the Risk Management Framework (SP 800-37), protecting CUI to SP 800-171, or crosswalking NIST to ISO/IEC 27001 or the CIS Controls.
> **Not for:** choosing a security strategy or which framework to govern by (→ `cybersecurity.md`), CIS Safeguards and Implementation Groups (→ `cis-controls.md`), CMMC levels, scoping and assessments for defence contractors (→ `cmmc-cybersecurity.md`), FedRAMP cloud authorisation (→ `fedramp-authorisation.md`), ISO/IEC 27001 certification (→ `iso-standards-compliance.md`), enterprise risk methods beyond cyber (→ `risk-management-frameworks.md`), running an IR capability (→ `incident-response-strategy.md`), secure SDLC practice (→ `secure-web-development.md`).
> **Boundary:** NIST guidance is voluntary for most private organisations and becomes binding only through law, contract or regulation (FISMA for federal systems, DFARS clauses, FedRAMP, sector rules). Publications are revised often: give the version and date, and tell the user to check csrc.nist.gov before quoting anything as current.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Why NIST, and who is asking?** Voluntary programme design, a board wanting a common language, a federal contract, a CUI clause, a regulator or insurer naming "NIST", or a customer questionnaire. "NIST compliant" means nothing until you know which publication and which party.
2. **Which publication is actually in play?** CSF 2.0 (outcomes), SP 800-53 (control catalogue), SP 800-171 (CUI requirements), SP 800-37 (authorisation process). Users often say "NIST" and mean a different one from the one that binds them.
3. **What is the scope?** Whole enterprise, a business unit, one system, or one data type (e.g. CUI). CSF profiles suit the first two; 800-53 baselines and 800-171 suit the last two.
4. **What already exists?** ISO/IEC 27001 certificate, CIS Controls status, SOC 2 report, previous assessment. Reuse evidence; do not start a parallel programme.
5. **Who will own the target?** A CSF target profile without an executive owner and budget becomes a wish list.

## Frameworks and tools

### NIST CSF 2.0 (February 2024)
- **Core:** six Functions, **Govern (GV), Identify (ID), Protect (PR), Detect (DE), Respond (RS), Recover (RC)**, broken into 22 Categories and 106 Subcategories (outcomes, not controls). Govern is new in 2.0: organisational context, risk strategy, roles, policy, oversight and **cybersecurity supply-chain risk management (GV.SC)**, which moved out of Identify.
- **Organisational Profiles:** a **Current Profile** (outcomes achieved now) and a **Target Profile** (outcomes wanted, with priority). The gap drives the action plan. **Community Profiles** are shared target profiles for a sector or use case (e.g. SP 800-61 Rev. 3 for incident response; the draft Cyber AI Profile, NIST IR 8596, preliminary draft December 2025, check status).
- **Tiers:** Partial, Risk Informed, Repeatable, Adaptive. They describe the rigour of governance and risk management practice. They are **not** a maturity score per Subcategory and a higher tier is not automatically better; pick the tier the risk justifies.
- **Supporting resources:** Implementation Examples (notional actions per Subcategory), Quick-Start Guides (e.g. small business, organisational profiles, tiers, ERM, supply chain; an Informative References QSG, SP 1347, was finalised in 2026), Informative References and the CSF 2.0 Reference Tool / OLIR crosswalks to SP 800-53, CIS Controls and others.

### Running a CSF profile and gap assessment in a conversation
1. **Scope and context (GV.OC):** mission, critical services, legal and contractual duties, risk appetite. One sentence each.
2. **Pick Subcategories:** all 106 for a full profile, or the 20–30 that sit on the path of the top two or three threat scenarios for a first pass. Say which you skipped.
3. **Score current state** per Subcategory: not achieved / partly / largely / fully, plus evidence source. Use Implementation Examples to make "achieved" concrete.
4. **Set target and priority** per Subcategory (high, medium, low), justified by risk, obligation or customer demand, not by "best practice".
5. **Gap table → action plan:** group gaps into initiatives, owner, cost band, dependency; Govern gaps (no owner, no risk appetite) usually come first because they block the rest.
6. **Choose a tier** for the organisation and say what would have to change to move up one.

Worked mini-example: a 300-person logistics firm, ransomware as top scenario. Thin-slice profile on 25 Subcategories across GV.RM, GV.SC, PR.AA, PR.DS, DE.CM, RS.MA and RC.RP. Biggest gaps: no stated risk appetite (GV.RM), backups reachable with domain admin credentials (PR.DS), untested recovery plan (RC.RP). First initiatives: board-approved appetite statement, immutable backups with a separate admin path, a restore test of the dispatch system.

| Function | Category | Current | Target | Priority | Gap | Initiative | Owner |
|---|---|---|---|---|---|---|---|
| GV | GV.SC supply-chain risk | Partly | Largely | High | No supplier tiering | Supplier risk tiers and contract clauses | Procurement + CISO |

### SP 800-53 Rev. 5 and SP 800-53B
- **SP 800-53 Rev. 5** (September 2020): catalogue of security **and privacy** controls in **20 families** (e.g. AC, AU, CM, IA, IR, RA, SC, SI; PT personally identifiable information processing and transparency and SR supply chain risk management were added in Rev. 5). Controls are outcome-based and not tied to federal systems only.
- **Release 5.2.0 (27 August 2025):** focused on secure software updates and patching under Executive Order 14306; new enhancements and assessment procedures include SA-15(13), SA-24 and SI-02(07), with revised discussion in controls such as SI-02, SI-07, SA-15, CA-07 and IR-04. NIST publishes releases via the Cybersecurity and Privacy Reference Tool (CPRT) and OSCAL; check for later releases.
- **SP 800-53B** holds the **Low, Moderate and High** security baselines plus a privacy baseline. Select by **FIPS 199** impact level, then **tailor** (scoping, parameters, compensating controls, overlays). SP 800-53A Rev. 5 gives assessment procedures.
- Use 800-53 directly when a federal system, FedRAMP or a contract requires it; otherwise use it as the control library behind CSF outcomes, not as a checklist to implement in full.

### SP 800-171 Rev. 3 and 800-171A (CUI)
- **SP 800-171 Rev. 3** (May 2024): 97 requirements in 17 families, derived from the 800-53 Moderate baseline, with organisation-defined parameters (ODPs). **SP 800-171A Rev. 3** gives the assessment procedures. Rev. 2 had 110 requirements in 14 families.
- **Which revision binds you is a contract question.** CMMC Level 2 and DFARS 252.204-7012 still reference **Rev. 2** via DoD class deviation; moves towards Rev. 3 (DoD reform, a proposed FAR CUI rule) were unsettled as of late 2026. Route CMMC detail to `cmmc-cybersecurity.md`.
- For non-federal firms holding CUI for civilian agencies, check the contract clause; many still cite Rev. 2.

### SP 800-37 Rev. 2: Risk Management Framework (December 2018)
Seven steps: **Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor.** Use it when a system needs an authorisation to operate (ATO) or when the user wants a system-level life cycle tied to 800-53. It is heavy for a private SME; translate it into "categorise, choose controls, prove them, accept residual risk, watch" rather than importing federal paperwork.

### Neighbouring NIST publications (route, don't duplicate)
- **SP 800-61 Rev. 3** (April 2025): incident response recast as a CSF 2.0 Community Profile across all six Functions, replacing the old four-phase life cycle → `incident-response-strategy.md`.
- **SP 800-218 SSDF v1.1** (February 2022): practice groups PO, PS, PW, RV. A v1.2 draft (SP 800-218 Rev. 1) was published December 2025; check whether it is final. OMB **M-26-05** (January 2026) rescinded M-22-18/M-23-16, so the common secure-software attestation form is no longer mandatory government-wide; agencies may still ask for it or for an SBOM → `secure-web-development.md`.
- **SP 800-30 Rev. 1** risk assessment and **NIST IR 8286** series (cyber risk into ERM) → `risk-management-frameworks.md`.
- **SP 800-207** zero trust architecture → `cybersecurity.md`.

### Crosswalks
- **CSF 2.0 ↔ ISO/IEC 27001:2022:** CSF outcomes map to ISO clauses 4–10 (Govern ≈ context, leadership, planning, performance evaluation) and to Annex A controls. ISO gives a certifiable management system; CSF gives a profile and a board language. Many firms certify to ISO and report in CSF.
- **CSF 2.0 ↔ CIS Controls v8.1:** CIS Safeguards are a prioritised implementation set for CSF outcomes; use the CIS Controls Navigator mapping and CIS IGs as the "how" for small firms.
- Use NIST's OLIR / CSF 2.0 Reference Tool mappings rather than hand-made spreadsheets, and record mapping strength (equal, subset, intersects); a mapping is not evidence.

## Idea-generation moves

- **"Govern first."** Ask who owns cyber risk, what the risk appetite says and how the board sees it. If GV is empty, every other gap is unprioritised.
- **"Thin-slice profile."** Profile one critical service end to end (e.g. payments) before the whole enterprise.
- **"Profile the threat, not the framework."** Walk a ransomware or supplier-compromise scenario through the six Functions and mark the Subcategories it tests.
- **"One control, many outcomes."** Find the 800-53 controls that satisfy CSF, 800-171 and ISO Annex A at once (account management, logging, configuration) and fund those first.
- **"Borrow a Community Profile."** Start the target from a sector or use-case profile and adjust, rather than drafting from blank.
- **"Tier one notch."** Ask what it would take to go from Risk Informed to Repeatable in one area, not everywhere.

## Challenge and pitfalls

- **Challenge the premise:** does the user need NIST at all, or just a credible framework a customer will accept? If they sell in the UK or EU, ISO/IEC 27001 or Cyber Essentials may matter more; if a contract names 800-171, CSF alone will not satisfy it.
- **CSF 1.1 leftovers.** Five functions, "Implementation Tiers as maturity levels", ID.SC for supply chain: correct to 2.0.
- **Tiers as scores.** Averaging Subcategory scores into "we are Tier 2.7" is meaningless; tiers describe practice, not a number.
- **800-53 maximalism.** Implementing the High baseline in a firm that needs Moderate (or none) wastes years. Start from FIPS 199 categorisation and tailor.
- **Revision mismatch.** Building to 800-171 Rev. 3 when the contract and assessor use Rev. 2 (or the reverse) produces evidence nobody accepts. Ask which revision the clause cites.
- **Mapping as evidence.** A crosswalk shows where controls overlap; it does not prove any control works.
- **Profiles that never update.** Tie the current profile to live sources (identity provider, EDR, ticketing) and revisit after major change or incident.
- **Red-team question:** "If a regulator or customer asked which CSF Subcategories you claim as 'fully achieved', which one would collapse first under a request for evidence?"

## Output shapes

- **CSF 2.0 profile table:** Function · Category · Subcategory · current · target · priority · gap · initiative · owner · evidence.
- **Tier statement:** chosen tier per area, rationale, the one change that would move it up.
- **800-53 control selection record:** FIPS 199 categorisation, baseline, tailoring decisions, inherited controls, ODP values.
- **800-171 gap table:** requirement ID · family · status · evidence · POA&M item · revision cited by contract.
- **Crosswalk:** CSF Subcategory ↔ 800-53 control ↔ ISO/IEC 27001 Annex A ↔ CIS Safeguard, with mapping strength.
- **Mermaid roadmap:** quarters × Functions, Govern initiatives first.

## Related references

`cybersecurity.md` · `cis-controls.md` · `cmmc-cybersecurity.md` · `fedramp-authorisation.md` · `iso-standards-compliance.md` · `risk-management-frameworks.md`
