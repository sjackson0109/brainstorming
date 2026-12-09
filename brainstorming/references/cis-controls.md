# CIS Critical Security Controls

> **Load when:** choosing, prioritising or gap-assessing a security baseline using the CIS Critical Security Controls (v8.1), sizing a programme by Implementation Group, or deciding how the CIS Controls relate to CIS Benchmarks and other frameworks.
> **Not for:** broad security strategy or operating model (→ `cybersecurity.md`), ISO/IEC 27001 certification (→ `iso-standards-compliance.md`), patch and vulnerability programmes in depth (→ `vulnerability-management-strategy.md`), US defence supply-chain certification (→ `cmmc-cybersecurity.md`), enterprise risk frameworks (→ `risk-management-frameworks.md`), NIST CSF 2.0 profiles and SP 800-53 (→ `nist-cybersecurity-frameworks.md`).
> **Boundary:** the CIS Controls are a voluntary best-practice framework, not a law or certification. If the user needs to prove compliance to a regulator, insurer or customer, check what that party actually requires.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Why CIS, and who is asking?** Internal baseline, cyber-insurance questionnaire, customer due diligence, a regulator's "recognised framework", or a mapping exercise to ISO 27001 / NIST CSF 2.0. The driver decides how much evidence you need.
2. **What size and sensitivity?** Headcount, IT staff (in-house or MSP), and whether you hold regulated or sensitive data. This sets the target Implementation Group.
3. **Do you know what you own?** Is there a current inventory of devices, software, cloud accounts and SaaS? If not, start with Controls 1 and 2.
4. **What does the estate look like?** On-premises, cloud, SaaS-heavy, OT or remote-first. Some safeguards land differently (e.g. Control 12 network infrastructure in a SaaS-only firm).
5. **What has already been measured?** A previous CIS CSAT assessment, an insurer scan, a pen test, or nothing. Start from evidence, not opinion.

## Frameworks and tools

### Get the model right (common error)
- **Current version: CIS Controls v8.1**, released June 2024 as an iterative update to v8 (May 2021). It has **18 Controls** and **153 Safeguards**. v8.1 added a **Governance** security function (aligning to NIST CSF 2.0, six functions in all), revised asset classes and Safeguard wording. CIS has said it is thinking about v9; as of late 2026 none was published, so tell Claude to check cisecurity.org before quoting the version.
- **Implementation Groups (IGs) are tiers of Safeguards, not groups of Controls.** Each IG cuts across all 18 Controls:

| IG | Safeguards | Who it is for |
|---|---|---|
| IG1 "essential cyber hygiene" | 56 | Every organisation; small firms with limited IT expertise and mostly non-sensitive data |
| IG2 | IG1 + 74 = 130 | Organisations with dedicated IT staff, multiple departments, or regulated/sensitive data |
| IG3 | IG2 + 23 = 153 | Organisations with security specialists, highly sensitive data, or exposure to targeted attacks |

- Older material that calls the groups "Basic / Foundational / Organisational" or maps Controls 1–6 to IG1 is the **v7** model (20 Controls). Correct it if the user quotes it.

### The 18 Controls (v8.1)
1 Inventory and Control of Enterprise Assets · 2 Inventory and Control of Software Assets · 3 Data Protection · 4 Secure Configuration of Enterprise Assets and Software · 5 Account Management · 6 Access Control Management · 7 Continuous Vulnerability Management · 8 Audit Log Management · 9 Email and Web Browser Protections · 10 Malware Defenses · 11 Data Recovery · 12 Network Infrastructure Management · 13 Network Monitoring and Defense · 14 Security Awareness and Skills Training · 15 Service Provider Management · 16 Application Software Security · 17 Incident Response Management · 18 Penetration Testing.

### CIS Controls vs CIS Benchmarks
- **Controls** say *what* to do (e.g. Safeguard 4.1, establish and maintain a secure configuration process).
- **Benchmarks** say *how*, per product: consensus hardening guides for operating systems, cloud platforms, databases, browsers and network devices, with Level 1/Level 2 profiles. **CIS Hardened Images** and **CIS-CAT Pro** apply and check them.
- A firm can "use CIS Benchmarks" and still fail most Controls (no inventory, no backups tested, no incident plan). Do not let the user treat them as the same thing.

### Supporting CIS resources (real, name them by context)
- **CIS Controls Navigator**: searchable Safeguards with mappings to other frameworks (NIST CSF 2.0, ISO/IEC 27001, PCI DSS and others). Check the Navigator for the mapping the user needs.
- **CIS Controls Self Assessment Tool (CSAT)**: tracks implementation status per Safeguard.
- **CIS Risk Assessment Method (CIS RAM)**: risk-based way to justify which Safeguards to apply or defer. Use it when "IG2 in full" is unaffordable.
- **CIS Community Defense Model**: maps Safeguards to ATT&CK-based attack patterns (ransomware, web app hacking, insider misuse) to show which Safeguards defend against what.

### Gap-assessment method
1. Pick the target IG from the opening answers. Default to IG1 for small organisations; do not start at IG3.
2. For each Safeguard in scope, score status: not implemented / partly / implemented on some assets / implemented on all assets, plus whether it is automated and evidenced.
3. Weight gaps by the Community Defense Model or the user's top threats (ransomware is usually the first).
4. Sequence: inventory (1, 2) → secure configuration and accounts (4, 5, 6) → backups and recovery (11) → vulnerability management (7) → logging (8) → awareness and incident response (14, 17). Controls 1 and 2 are prerequisites for measuring nearly everything else.
5. Record exceptions with a risk owner rather than silently skipping Safeguards.

## Idea-generation moves

- **"Inventory first, tools second."** Before buying any product, ask which Safeguard it would evidence and whether you can measure coverage without an asset list.
- **"What does IG1 cost here?"** List the 56 IG1 Safeguards and mark which existing tools (MDM, EDR, M365/Google admin, backup) already cover them. The gap is often smaller than feared.
- **"Ransomware walk-through."** Trace a ransomware attack step by step and name the Safeguard that should stop or detect each step (phishing → 9, 14; credential use → 5, 6; lateral movement → 12, 13; encryption → 11).
- **"Shift the Safeguard to the provider."** For SaaS and MSP-run services, ask which Safeguards the provider covers and how Control 15 will verify it.
- **"Benchmark one estate, not all."** Pilot a CIS Benchmark on one OS image or cloud account before rolling out, and track the exceptions you had to make.
- **"Map once, report many."** Use one Safeguard status table to answer insurer, customer and ISO 27001 Annex A questions.

## Challenge and pitfalls

- **IG confusion.** Treating IGs as groups of Controls, or calling IG1 "Controls 1–6", is the most common error. Each IG has Safeguards in almost every Control.
- **Over-reaching.** A 40-person firm aiming at IG3 will stall. IG1 done well and evidenced beats IG2 on paper.
- **Coverage vs existence.** "We have EDR" is not Safeguard 10.1 implemented. Ask what percentage of enterprise assets have it, and how you know.
- **Untested recovery.** Control 11 is often "backups exist" but restores have never been tested, or backups are reachable from the same admin credentials as production.
- **Static assessment.** A one-off spreadsheet goes stale. Tie Safeguard status to live data sources (MDM, EDR console, identity provider).
- **Framework claims.** CIS is not certifiable. Some insurers and regulators reference it, but check the exact wording of what they require; do not tell the user they are "CIS compliant" as if it were a certificate.
- **Red-team question:** "If an attacker phished one user today, which three Safeguards would actually stop them, and do you have evidence those Safeguards work on every device?"

## Output shapes

- **Target-IG decision note:** size, data sensitivity, staff, chosen IG and why, deferred Safeguards with risk owners.
- **Safeguard gap table:** Control · Safeguard ID · IG · status · coverage % · evidence source · owner · target date.
- **Threat-weighted roadmap:** quarters × Controls, ordered by Community Defense Model impact and dependencies (inventory first).
- **Crosswalk:** Safeguard → NIST CSF 2.0 / ISO/IEC 27001:2022 Annex A / insurer question, built from the CIS Navigator mappings.
- **Benchmark rollout plan:** platforms, Benchmark profile (Level 1 or 2), tooling (CIS-CAT Pro or equivalent), exception register.

## Related references

`cybersecurity.md` · `vulnerability-management-strategy.md` · `iso-standards-compliance.md` · `risk-management-frameworks.md` · `security-operations-center.md` · `nist-cybersecurity-frameworks.md`
