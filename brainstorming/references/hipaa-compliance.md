# HIPAA Compliance

> **Load when:** working out whether and how US HIPAA applies to a product, provider, health plan or vendor: covered entity or business associate status, BAAs, Privacy Rule uses and disclosures, Security Rule risk analysis and safeguards, breach notification, de-identification, health apps outside HIPAA, state health privacy laws, or AI tools that touch protected health information (PHI).
> **Not for:** EU or UK personal-data duties, including health data as special category data (→ `gdpr-compliance-frameworks.md`), enterprise risk methods in general (→ `risk-management-frameworks.md`), security programme design beyond HIPAA (→ `cybersecurity.md`), breach response playbooks (→ `incident-response-strategy.md`), EU AI Act classification of medical AI (→ `eu-ai-act-compliance.md`).
> **Boundary:** not legal advice. Status, enforcement exposure and breach decisions need US health privacy counsel. HHS rulemaking moved fast in 2024–26 and courts have vacated parts of it: date every statement and tell the user to check the HHS Office for Civil Rights (OCR) pages and the Federal Register.

## Opening questions

Ask one at a time; each changes which rules apply.

1. **Who are you in the data flow?** A covered entity (health plan, health care clearinghouse, or provider that bills electronically using standard transactions), a business associate (creates, receives, maintains or transmits PHI for one), a subcontractor of a business associate, or none of these?
2. **Where does the data come from?** From a covered entity under contract (HIPAA likely applies), or directly from consumers through an app or wearable (HIPAA usually does not; the FTC and state laws do)?
3. **What will you do with it?** Treatment, payment or health care operations; research; marketing; sale; AI model training; sharing with ad-tech or analytics vendors?
4. **Which sensitive categories?** Substance use disorder treatment records (42 CFR Part 2), psychotherapy notes, reproductive or gender-affirming care, genetic data, minors' data.
5. **Which states and which other countries?** State health privacy laws, and GDPR or UK GDPR if EU or UK patients or staff are involved.
6. **What triggered this?** New product, customer asking for a BAA, security questionnaire, suspected breach, OCR complaint letter or due diligence.

## Frameworks and tools

### Applicability triage
| Situation | Usually |
|---|---|
| Hospital, clinic or insurer handling patient data | Covered entity: Privacy, Security and Breach Notification Rules apply |
| Cloud host, EHR vendor, billing firm, AI scribe serving a covered entity | Business associate: Security Rule, BAA terms and parts of the Privacy Rule apply directly |
| Direct-to-consumer health or fitness app not acting for a covered entity | Outside HIPAA: FTC Act s. 5, FTC Health Breach Notification Rule, state laws |
| Employer holding employee sickness records as employer | Not PHI (employment records); other laws apply |
| De-identified data meeting 45 CFR 164.514 | Not PHI; re-identification risk and contracts still matter |
A conduit that only transmits data (e.g. a postal or internet carrier) is not a business associate; a cloud provider storing encrypted PHI is one, even without the key.

### Business associate agreements (45 CFR 164.504(e))
Must cover permitted uses and disclosures, safeguards, breach and incident reporting to the covered entity, flow-down to subcontractors, access and amendment support, return or destruction at termination, and HHS access to records. Check what the vendor may do with data for its own purposes (product improvement, model training, aggregation): this is where most negotiations fail.

### Privacy Rule essentials
- Uses and disclosures for treatment, payment and health care operations without authorisation; most others need written authorisation. Apply **minimum necessary** to everything except treatment.
- Individual rights: access, amendment, accounting of disclosures, restrictions, confidential communications.
- **2026 Privacy Rule final rule (announced 16 Nov 2026):** reported to shorten the access deadline from 30 to 15 calendar days (one 30-day extension), remove the written acknowledgement of the notice of privacy practices and bar fees for portal access, with effect in January 2027 and compliance from July 2027 (some sources say January 2028). Sources differ on exact dates: confirm from the Federal Register text.
- **2024 reproductive health privacy rule:** vacated nationally on 18 June 2025 (*Purl v. HHS*, N.D. Tex.); HHS did not appeal and the intervenors' appeal was dismissed in September 2025. Remove the vacated provisions from notices; some 2024 notice changes linked to Part 2 survived.
- **Part 2 alignment:** the February 2024 final rule allows a single consent for treatment, payment and operations, applies HIPAA-style breach notification and penalties to Part 2 records, and required compliance by 16 Feb 2026. OCR now enforces Part 2.

### Security Rule and risk analysis
- Administrative, physical and technical safeguards; implementation specifications are "required" or "addressable" (addressable means assess and document, not optional).
- **Risk analysis (164.308(a)(1)(ii)(A))** is the foundation and the most-cited failure. OCR's Risk Analysis Initiative had produced at least 13 enforcement actions by April 2026, alongside its ransomware and right-of-access initiatives (the 56th access action was announced in October 2026). Run it as: asset and data-flow inventory → threats and vulnerabilities per asset → likelihood and impact → current controls → risk level → risk management plan with owners and dates. The HHS/ONC Security Risk Assessment Tool suits small practices.
- **Proposed overhaul (NPRM published 6 Jan 2025):** would remove the required/addressable distinction and mandate encryption, MFA, asset inventories and network maps, 72-hour system restoration, regular vulnerability scanning and penetration testing, annual compliance audits and verification of business associates' safeguards. As of mid-2026 the regulatory agenda moved it to long-term actions with final action projected for July 2027. Treat it as proposed, but use it as a benchmark for "reasonable" security.

### Breach Notification Rule (45 CFR 164.400–414)
- An impermissible use or disclosure of **unsecured** PHI is presumed a breach unless a four-factor assessment shows a low probability of compromise (nature of data, who received it, whether it was actually viewed, mitigation).
- Notify individuals without unreasonable delay and within **60 days** of discovery; HHS within 60 days if 500 or more people are affected, otherwise in an annual log within 60 days of year end; prominent media where more than 500 residents of a state or jurisdiction are affected. Business associates notify the covered entity. Encryption to HHS guidance standards is the main safe harbour.
- State breach laws and contracts often run shorter clocks; map them all.

### Outside HIPAA but still regulated
- **FTC Health Breach Notification Rule** (amended 2024): covers vendors of personal health records, including health apps and connected devices; an unauthorised disclosure (e.g. to advertisers) counts as a breach. The FTC has also used s. 5 of the FTC Act against health apps (GoodRx, BetterHelp, Premom in 2023).
- **State laws:** Washington's My Health My Data Act (broad "consumer health data", consent and a separate authorisation for sale, geofencing ban, private right of action; first class action filed against Amazon in February 2025), Nevada and Connecticut consumer health data laws, California's CMIA and state comprehensive privacy laws. Check current state lists; they keep growing.
- **Tracking technologies:** OCR's guidance on pixels and analytics remains, but a federal court vacated (June 2024) its position that visits to unauthenticated public pages can on their own create PHI. Authenticated portal tracking still needs a BAA or authorisation.

### De-identification (45 CFR 164.514)
| Method | How | Choose when |
|---|---|---|
| Safe Harbor | Remove the 18 listed identifiers (including most dates and geographic units smaller than a state, with a three-digit ZIP exception) and have no actual knowledge of re-identifiability | Simple datasets, low analytical need for dates or location |
| Expert Determination | A qualified expert applies statistical methods, finds very small re-identification risk, documents it | You need dates, locations or rich features; linking datasets |
| Limited data set (not de-identified) | Strip direct identifiers, keep dates and towns; use under a data use agreement | Research, public health, operations |

### AI and PHI
- Treat an AI vendor (scribe, chatbot, coding tool) as a business associate; the BAA must say whether it may train on PHI. Prefer no training, or training only on properly de-identified data.
- Apply minimum necessary to prompts and context windows; log access; include AI systems in the risk analysis.
- Non-discrimination: HHS's 2024 Section 1557 rule (45 CFR 92.210) requires covered health programmes to identify and mitigate discrimination risks in patient care decision support tools, including AI. Parts of that rule have been litigated; check its current status.
- State AI and health laws are moving (e.g. disclosure duties for generative AI in patient communications); check the relevant states.

### Comparison with UK and EU health data (brief)
| Point | HIPAA | GDPR / UK GDPR |
|---|---|---|
| Scope trigger | Type of entity holding the data | Any processing of personal data |
| Health data | PHI; routine care uses need no consent | Special category (Art. 9): needs an Art. 9 condition as well as a lawful basis |
| Erasure | No general right | Right to erasure with exceptions |
| Breach clock | Up to 60 days to individuals | 72 hours to the regulator |
EU: the **European Health Data Space** (Regulation (EU) 2025/327) entered into force in March 2025; general application from 26 March 2027, with secondary-use rules and the first priority data categories from 2029 and further categories from 2031. UK: add the Caldicott Principles, the NHS Data Security and Protection Toolkit and the national data opt-out.

## Idea-generation moves

- **"Challenge the premise: do you need identifiable PHI?"** Many analytics, AI and product features run on de-identified or aggregated data, removing BAA, breach and access burdens.
- **"Draw the PHI map before the BAA."** Every system, vendor, log and AI tool that touches PHI; the map drives the risk analysis, BAAs and breach scope.
- **"Design to the strictest overlay."** Build for HIPAA plus Washington's MHMDA plus GDPR where relevant, then relax deliberately.
- **"Write the breach letter in advance."** If you cannot say which data, how many people and whether it was encrypted within days, logging is not good enough.
- **"Price the encryption safe harbour."** Strong encryption at rest and in transit often removes notification duties: compare its cost with a 60-day notification exercise.

## Challenge and pitfalls

- **"HIPAA compliant" vendor badges.** There is no HIPAA certification; ask for the BAA, risk analysis summary and independent audit reports.
- **Assuming HIPAA covers every health app.** Most consumer apps fall under the FTC and state laws instead, often with stricter consent rules.
- **A risk analysis that is really a checklist** or is years old; OCR penalises this more than any other failure.
- **Ad-tech pixels on patient portals** without a BAA.
- **Quoting the Security Rule NPRM or the vacated reproductive health rule as current law.**
- **Treating Safe Harbor as permanent.** Rich datasets plus external data can re-identify people; reassess when linking.
- **Red-team question:** "If OCR asked tomorrow for our most recent enterprise-wide risk analysis and the plan that followed it, what would we send, and how old is it?"

## Output shapes

- **Applicability decision tree** (Mermaid): entity type → data source → HIPAA, FTC or state regime.
- **PHI data-flow map and BAA register:** system or vendor, PHI types, BAA status, training rights, subcontractors.
- **Risk analysis register** and risk management plan with owners and dates.
- **Breach decision log:** discovery date, four-factor assessment, notify or not, all clocks (HIPAA, state, contract).
- **De-identification method choice** with expert report or Safe Harbor checklist.
- **HIPAA vs GDPR delta table** for organisations handling US and EU or UK patients.

## Related references

`gdpr-compliance-frameworks.md` · `risk-management-frameworks.md` · `cybersecurity.md` · `incident-response-strategy.md` · `vendor-management.md`
