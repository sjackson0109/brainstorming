# ISO Management System Standards

> **Load when:** choosing, scoping, integrating or planning certification to ISO management system standards (quality, environment, information security, privacy, continuity, AI, health and safety, anti-bribery), or planning a transition to a new edition.
> **Not for:** security control catalogues (→ `cis-controls.md`), product security evaluation (→ `common-criteria.md`), US defence supply chain (→ `cmmc-cybersecurity.md`), EU AI Act obligations (→ `eu-ai-act-compliance.md`), GDPR duties (→ `gdpr-compliance-frameworks.md`), quality testing practice (→ `quality-assurance.md`), ESG reporting (→ `sustainability-frameworks.md`), SOC reports and attestation scoping (→ `soc2-attestation.md`), NIS2 obligations (→ `nis2-directive.md`), NIST CSF and SP 800-53 (→ `nist-cybersecurity-frameworks.md`), payment card security (→ `pci-dss.md`).
> **Boundary:** not certification or legal advice. Editions and transition dates change; tell the user to confirm them with their certification body (CB) or accreditation body before committing to a plan.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Who is asking for it?** A customer contract, tender pre-qualification, regulator, insurer or the board. The answer decides the standard, and whether a certificate is needed at all.
2. **Certificate, or conformance?** Accredited third-party certification, a customer (second-party) audit, or self-declared alignment. Each costs different amounts and is trusted differently.
3. **What scope?** Which legal entities, sites, products or services and processes. A scope that is too narrow can be useless to the buyer who asked for it.
4. **What do you already run?** Existing certificates and their editions, other frameworks (SOC 2, NIST CSF, Cyber Essentials) and how mature the documentation is.
5. **What is the deadline?** A tender date, a contract renewal or a transition deadline. A first certification usually takes months: system build, then a full cycle of internal audit and management review before stage 2.
6. **Size and jurisdiction?** Headcount, sites and countries affect audit days, CB choice and which national accreditation body (UKAS, ANAB, DAkkS and so on) matters to the customer.

## Frameworks and tools

### Standard chooser (status as checked December 2026; re-verify)

| Need | Standard and current edition | Certifiable? | Edition notes |
|---|---|---|---|
| Quality | ISO 9001:2026 | Yes | Published 16 Sep 2026. Three-year transition from 9001:2015, ending 30 Sep 2029 per ISO/TC 176. Accreditation bodies set the date after which only 2026 initial certificates are issued (around March 2028; UKAS and ISO dates differ slightly). Adds emphasis on quality culture and ethical behaviour (5.1, 7.3), separates risks from opportunities in 6.1, and adds an informative Annex A |
| Environment | ISO 14001:2026 | Yes | Published April 2026. About three-year transition (to around April/May 2029; sources differ, so check the CB). A targeted revision that keeps the HS |
| Information security | ISO/IEC 27001:2022 + Amd 1:2024 | Yes | The transition from the 2013 edition ended 31 Oct 2025, so 2013 certificates are no longer valid. Annex A has 93 controls in four themes; guidance is in ISO/IEC 27002:2022. No new 27001 edition has been announced |
| Privacy | ISO/IEC 27701:2025 | Yes | Standalone since Oct 2025, so it no longer needs a 27001 certificate underneath. Transition rules from the 2019 edition were still being set by IAF and accreditation bodies; check |
| Business continuity | ISO 22301:2019 + Amd 1:2024 | Yes | Revision is at committee-draft stage; expect a new edition, but not before 2027 |
| AI management | ISO/IEC 42001:2023 | Yes | No ISO amendment yet. Adopted as EN ISO/IEC 42001:2026 in Europe with unchanged text. Accredited certification is emerging; check that the CB is accredited for 42001 specifically. Pair with ISO/IEC 42005:2025 (AI impact assessment) |
| Health and safety | ISO 45001:2018 + Amd 1:2024 | Yes | Revision at DIS stage; publication expected 2027 (not settled) |
| Anti-bribery | ISO 37001:2025 | Yes | Second edition, Feb 2025, adds anti-bribery culture and conflicts of interest. UKAS transition deadline 28 Feb 2027; other accreditation bodies may differ |
| Energy | ISO 50001:2018 + Amd 1:2024 | Yes | |
| IT service management | ISO/IEC 20000-1:2018 | Yes | Check for revision status before planning |
| Risk management | ISO 31000:2018 | **No** (guidelines) | Use to shape risk method across all MSS |
| Social responsibility | ISO 26000:2010 | **No** (guidance) | Any "ISO 26000 certificate" is a red flag |

### Harmonized Structure (HS): build one system, not six
Most current management system standards (MSS) follow the HS in Annex SL of the ISO/IEC Directives, Part 1 (called the High-Level Structure before 2021). The February 2024 climate amendments added the same text to clause 4.1 and a note to 4.2 across many MSS: "The organization shall determine whether climate change is a relevant issue."

| Clause | Shared core | Where standards diverge |
|---|---|---|
| 4 Context | Issues, interested parties, scope, the MS itself | 27001 scope must reflect interfaces and dependencies |
| 5 Leadership | Commitment, policy, roles | 9001:2026 adds quality culture and ethics |
| 6 Planning | Risks and opportunities, objectives, planning changes | 27001 6.1.3 risk treatment and Statement of Applicability (SoA); 14001 aspects and compliance obligations; 42001 AI impact assessment |
| 7 Support | Resources, competence, awareness, communication, documented information | |
| 8 Operation | Operational planning and control | Each discipline's specific requirements |
| 9 Performance evaluation | Monitoring, internal audit, management review | |
| 10 Improvement | Nonconformity, corrective action, continual improvement | |

Use this as an integration map: one policy set, one internal audit programme, one management review, with discipline annexes.

### Certification versus conformance
- **Accredited certification:** CB accredited to ISO/IEC 17021-1 by a national body that signs the IAF MLA. Verify in IAF CertSearch or the accreditation body's directory. Buyers and regulators usually expect this.
- **Unaccredited certification:** cheap and fast, and often rejected by procurement teams. Check before the user pays.
- **Second-party audit or self-declaration:** fine when a customer only wants evidence of a working system.
- **Cycle:** stage 1 (documentation and readiness), then stage 2 (implementation), certificate, annual surveillance audits, and recertification in year three. Transitions are usually done at a surveillance or recertification audit with extra audit time.

### Version-specific traps to correct
- No "quality manual" or "preventive action" requirement since ISO 9001:2015. Risk-based thinking replaced preventive action, and "documented information" replaced manuals and procedures.
- The ISO/IEC 27001 SoA must list all 93 Annex A controls, with justification for including or excluding each, and link them to the risk treatment plan.
- ISO does not certify anyone. CBs do, and ISO itself publishes no certificates or logos for certified organisations.

## Idea-generation moves

- **"Start from the buyer's sentence."** Quote the tender or contract clause and design the smallest certificate scope that satisfies it, then ask what a slightly wider scope would unlock.
- **"One system, many certificates."** Map existing processes to HS clauses 4–10 before writing anything new. Gaps are usually in clause 6 discipline specifics and clause 9 evidence.
- **"Transition as a free review."** Use the 9001:2026 or 14001:2026 transition to remove documents nobody reads.
- **"Reuse the risk register."** One method based on ISO 31000, with filters for each discipline (information security, environmental aspects, OH&S hazards, AI impacts).
- **"Control once, map many."** Map 27001 Annex A to SOC 2, NIST CSF 2.0 and Cyber Essentials so one control produces evidence for every framework.

## Challenge and pitfalls

- **Certificate-chasing.** A certificate without management review and corrective action decays into an audit-season project. Ask who reads the management review output.
- **Scope gaming.** A 27001 scope that leaves out the product the customer buys will fail procurement due diligence.
- **Over-documenting.** Few documents are mandatory. Write procedures only where competence alone will not deliver consistent results.
- **Stale editions.** Old consultancy templates cite 9001:2008 concepts or 27001:2013 Annex A (114 controls). Check the edition on every template.
- **Missed transition deadlines.** Certificates still on an old edition after the deadline are withdrawn, and recovery means a new initial certification.
- **Assuming 42001 means AI Act compliance.** It can support EU AI Act work, but it is not a harmonised standard under the Act. Flag this, and check its current status in the Official Journal.
- **Red-team question:** "If the CB auditor pulled one random process tomorrow, could the person doing it explain the objective, the risk and the evidence?"

## Output shapes

- **Standard selection matrix:** driver (customer, regulator, risk) × candidate standard × certifiable? × effort × value.
- **Scope statement draft:** entities, sites, products and services, exclusions with justification. For 27001, also interfaces and dependencies.
- **HS integration map:** clause 4–10 × standard, showing shared and discipline-specific processes and owners.
- **Gap assessment table:** clause, requirement, current evidence, gap, action, owner, due date.
- **Certification or transition timeline:** build, internal audit, management review, stage 1, stage 2, surveillance, with transition deadlines marked as hard stops.
- **Control crosswalk:** 27001 Annex A ↔ SOC 2 / NIST CSF 2.0 / CIS Controls v8.1.

## Related references

`quality-assurance.md` · `cis-controls.md` · `gdpr-compliance-frameworks.md` · `eu-ai-act-compliance.md` · `risk-management-frameworks.md` · `soc2-attestation.md`
