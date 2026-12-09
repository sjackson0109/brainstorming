# FedRAMP Authorisation

> **Load when:** a cloud service provider (SaaS, PaaS, IaaS) is deciding whether and how to sell to US federal agencies: FedRAMP certification class or baseline, Rev5 versus the 20x path, agency sponsorship, 3PAO assessment, continuous monitoring, cost and timeline, or adjacent regimes (GovRAMP for state and local, DoD Impact Levels, UK and EU public-sector cloud assurance).
> **Not for:** the NIST control catalogues themselves (→ `nist-cybersecurity-frameworks.md`), CMMC and CUI handling by defence contractors (→ `cmmc-cybersecurity.md`), technical security testing of cloud estates (→ `cloud-penetration-testing.md`), migration strategy and landing zones (→ `cloud-migration.md`), ISO/IEC 27001 or SOC 2-style certification (→ `iso-standards-compliance.md`).
> **Boundary:** not legal or procurement advice. FedRAMP is mid-transition (Consolidated Rules for 2026, 20x, Rev5 sunset) and its rules, names and dates have changed repeatedly since 2024. Tell the user to confirm every date and requirement on fedramp.gov and with an agency sponsor or 3PAO before committing budget.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Is there a federal buyer?** A named agency with budget and a use case, a reseller or prime asking for it, or "the federal market looks big". This decides whether to start at all.
2. **What data will agencies put in the service?** Public, low-sensitivity, moderate (most PII and business data), or high (law enforcement, health, financial, emergency services). This sets the class/baseline; most commercial SaaS lands at Moderate.
3. **What is the architecture?** Do you run on an already-authorised IaaS/PaaS (AWS GovCloud, Azure Government, Google Cloud's authorised regions) and inherit controls? Multi-tenant commercial or a separate government instance? US-only data and support personnel?
4. **How automated is your security evidence?** Infrastructure as code, policy-as-code, continuous configuration and vulnerability data, or screenshots and spreadsheets? This decides whether 20x is realistic.
5. **What do you already hold?** SOC 2 Type II, ISO/IEC 27001, StateRAMP/GovRAMP, a DoD provisional authorisation. Reuse helps with evidence, not with the package itself.
6. **Who pays for the run cost?** Continuous monitoring is permanent; ask who owns it after the launch party.

## Frameworks and tools

### Legal basis and governance
- **FedRAMP Authorization Act**: section 5921 of the FY2023 NDAA (Public Law 117-263, enacted 23 December 2022). Codifies FedRAMP within GSA, creates the **FedRAMP Board**, and sets a **presumption of adequacy**: agencies should generally reuse an existing FedRAMP package rather than reassess.
- **OMB M-24-15** (25 July 2024): implementing guidance; agencies may overcome the presumption only for a demonstrable additional need or a deficient package. Agencies still issue their own authorisation to operate (ATO) under FISMA.
- **The JAB is gone.** The Joint Authorization Board and its provisional ATOs (P-ATOs) were replaced by the FedRAMP Board in 2024 and a single "FedRAMP Authorized" designation; FedRAMP stopped centralised monitoring of legacy JAB packages in March 2025. Correct anyone planning "a JAB P-ATO".
- **Terminology change:** the **Consolidated Rules for 2026 (CR26)**, published June/July 2026, rename "FedRAMP authorization" to **FedRAMP certification** (to separate it from an agency ATO) and introduce **Classes A–D**. Sources report CR26 becoming mandatory on 1 January 2027; confirm.

### Classes, baselines and paths (date-sensitive: verify before advising)

| CR26 class | Legacy Rev5 equivalent | Typical data | 20x path status (late 2026, reported) |
|---|---|---|---|
| A | Replaces the old "FedRAMP Ready" signal (mapping disputed) | Pre-certification | Pipeline opened August 2026 |
| B | Low and LI-SaaS (Tailored) | Low-impact, minimal PII | Pipeline opened 31 August 2026 |
| C | Moderate | Most PII and agency business data | Pipeline opened 31 August 2026; Moderate pilot (Phase 2, Nov 2025–Mar 2026) produced the first 20x Moderate certifications |
| D | High | Severe-impact data | No 20x route yet; Rev5 agency path only; 20x pilot expected 2027 |

- **Rev5 path:** NIST SP 800-53 Rev. 5 baselines with FedRAMP parameters; System Security Plan (SSP), Security Assessment Plan and Report (SAP/SAR) by a **3PAO** (accredited by A2LA), Plan of Action and Milestones (POA&M), agency sponsor issues ATO, FedRAMP reviews. Reported dates: **no new Rev5 applications after 11 June 2027**; Rev5 practices expire **no later than 31 December 2028**; CR26 grace periods end 1 February 2028.
- **FedRAMP 20x** (announced March 2025): automation-first; providers demonstrate **Key Security Indicators (KSIs)**, outcome themes with machine-readable, continuously validated evidence, instead of narrative control-by-control SSPs; the aim is to remove the need for an agency sponsor up front. KSI counts differ by document and class (figures between 40-odd and 60-odd are quoted); check the current CR26 text, do not quote a number.
- **Marketplace:** the FedRAMP Marketplace lists certified, in-process and Class A offerings; agencies search it first. Being listed is a sales asset; being "in process" without a sponsor is weak.

### Continuous monitoring (the real cost)
Monthly vulnerability scans and POA&M updates to the sponsor/FedRAMP, remediation deadlines by severity, annual 3PAO assessment of a control subset, incident reporting, and significant change requests before material architecture changes. Under 20x this shifts to continuous automated reporting. Budget it as a permanent team, not a project.

### Decision method: should we pursue it, and how?
1. **Demand test:** named agency, contract vehicle (GSA MAS, GWAC, reseller), deal size, timeline. No buyer, no FedRAMP.
2. **Class test:** run FIPS 199 on the data agencies would load; default to Class C/Moderate only if the data justifies it.
3. **Path test:** High → Rev5 agency path now. Low/Moderate with strong automation → 20x. Low/Moderate with document-driven evidence → fix automation first or accept Rev5 before the 2027 cut-off.
4. **Boundary test:** draw the authorisation boundary; inherit from an authorised IaaS; exclude corporate IT; check every third-party SaaS inside the boundary (each needs its own FedRAMP status or a justification).
5. **Cost and runway test:** build-out, 3PAO, tooling, US-person staffing, ConMon, opportunity cost of engineering time; compare with expected federal revenue over three years.

Worked mini-example: a 60-person HR SaaS has one agency pilot worth $400k a year, holds SOC 2, runs on AWS with Terraform and centralised logging. FIPS 199 on employee PII → Moderate (Class C). Automation is decent, so test the 20x Class C route first; carve out a separate GovCloud instance without the AI add-on and the third-party analytics SaaS to shrink the boundary; keep a Rev5 fallback only if the agency insists before the June 2027 cut-off. Decision point: proceed only if the agency confirms intent to use it within 12 months.

### Comparable and adjacent regimes
- **GovRAMP** (StateRAMP, operating as GovRAMP since February 2025): voluntary programme for state, local, education and other public bodies; built on NIST 800-53 with FedRAMP-aligned baselines and a fast-track for FedRAMP holders. Check which states mandate it.
- **DoD Cloud Computing SRG Impact Levels:** IL2 (public/non-controlled; reciprocity with FedRAMP Moderate), IL4 (CUI), IL5 (higher-sensitivity CUI and national security systems; FedRAMP High plus DoD "FedRAMP+" controls), IL6 (classified to SECRET). DISA issues DoD provisional authorisations. For contractors storing CUI, DFARS 252.204-7012 requires FedRAMP Moderate or equivalent (DoD equivalency memo, December 2023) → `cmmc-cybersecurity.md`.
- **UK:** no FedRAMP equivalent. **G-Cloud 15** (first G-Cloud under the Procurement Act 2023, launched autumn 2026; G-Cloud 14 call-offs had to be signed by 28 October 2026) is a procurement framework, not a security certification. Buyers rely on **NCSC Cloud Security Principles** (14 principles), **Cyber Essentials / Plus** (v3.3 "Danzell" requirements from 27 April 2026: MFA mandatory on cloud services that offer it, cloud services cannot be excluded from scope) and ISO/IEC 27001.
- **EU:** the **EUCS** cloud certification scheme under the Cybersecurity Act is still not adopted, stalled over sovereignty requirements; the Commission's revised Cybersecurity Act proposal (20 January 2026) aims to restart it. National schemes fill the gap: **BSI C5** (Germany), **SecNumCloud** (France). Flag as moving.
- **Australia:** IRAP assessments against the ISM. Check the current Hosting Certification Framework position before advising.

## Idea-generation moves

- **"Sell through someone already certified."** Partner, white-label or run inside a certified platform or prime before paying for your own certification.
- **"Shrink the boundary."** A separate government instance with fewer features and integrations often halves scope and cost.
- **"Evidence as code."** Turn each KSI or control into a query against cloud APIs or policy-as-code output; if you cannot, that is the 20x gap list.
- **"Start with GovRAMP or IL2?"** Test whether a state, local or DoD IL2 deal is a faster first public-sector revenue than a federal civilian agency.
- **"Ask the sponsor what they will reuse."** Under the presumption of adequacy, find agencies already using similar certified services and ask what extra they demand.
- **"Price ConMon into the contract."** Model federal pricing with the run cost included, not just the build.

## Challenge and pitfalls

- **Challenge the premise:** is the federal market worth it? Certification costs are not published by FedRAMP; vendor and consultancy estimates for Rev5 Moderate range from a few hundred thousand dollars to well over a million in year one, plus large annual ConMon, and historically 12–24+ months. If no agency is ready to buy within that window, the money may earn more elsewhere. 20x aims to cut time sharply, but treat its targets as goals, not results.
- **Legacy advice.** "Go for a JAB P-ATO", "FedRAMP Ready first, then authorisation", or "Rev5 forever" are now wrong or expiring. Ask for the date of any guide the user quotes.
- **Sponsor-less "in process".** Without an agency committed to issue an ATO (Rev5) or a clear 20x route, a package can stall indefinitely.
- **Boundary leaks.** Support tools, logging SaaS, CI/CD and offshore support staff inside the boundary are the classic findings.
- **Personnel and location.** Agencies and DoD levels often expect US-located data and support by vetted US persons; a follow-the-sun support model can break the offering. Check sponsor requirements early.
- **Certification is not a sale.** Being on the Marketplace does not create demand; budget for federal sales, contract vehicles and a capture team.
- **Over-classing.** Choosing High "to be safe" multiplies cost; let FIPS 199 on real data decide.
- **Moving rules.** CR26 dates, KSI sets and Class D timing were still shifting in late 2026. Build plans with decision points, not fixed dates.
- **Red-team question:** "If the agency's security team pulled your last three months of ConMon data tomorrow, would it show every high vulnerability fixed on time, and could you produce it automatically?"

## Output shapes

- **Go/no-go memo:** buyer evidence, class, path, cost range, runway, alternatives (partner, GovRAMP, IL2), decision and review date.
- **Boundary diagram (Mermaid):** components, data flows, inherited platform, external services with their FedRAMP status.
- **Path comparison table:** Rev5 vs 20x vs partner route · time · cost range · evidence effort · risks · dependencies.
- **KSI/control evidence matrix:** indicator or control · automated source · frequency · owner · gap.
- **ConMon operating model:** cadence, roles, tooling, remediation SLAs, change-request process, annual budget.
- **Regime map:** FedRAMP, GovRAMP, DoD IL, UK (G-Cloud, Cyber Essentials, NCSC principles), EU (EUCS status, C5, SecNumCloud): which buyers need which.

## Related references

`nist-cybersecurity-frameworks.md` · `cmmc-cybersecurity.md` · `cloud-migration.md` · `cloud-penetration-testing.md` · `iso-standards-compliance.md` · `soc2-attestation.md`
