# EU Cyber Resilience Act

> **Load when:** a business that makes, imports, distributes or stewards hardware or software with digital elements for the EU market is working out whether the Cyber Resilience Act (Regulation (EU) 2024/2847) applies, which product class and conformity route it faces, how to meet the Annex I essential requirements, how to set a support period, or how to run Art. 14 vulnerability and incident reporting.
> **Not for:** running an internal vulnerability and patch programme for your own estate (→ `vulnerability-management-strategy.md`); secure SDLC and web application hardening practice (→ `secure-web-development.md`); Common Criteria and EUCC evaluations in depth (→ `common-criteria.md`); obligations of organisations that operate essential services (→ `nis2-directive.md`); AI system classification (→ `eu-ai-act-compliance.md`); responding to an incident in your own systems (→ `incident-response-strategy.md`).
> **Boundary:** a brainstorming aid, not legal or conformity-assessment advice. Classification, conformity routes and CE marking need qualified counsel and, for third-party assessment, a notified body. Standards, guidance and delegated acts are still arriving: state "checked December 2026" and tell the user to confirm current status.

## Opening questions

Ask one at a time; each changes the answer.

1. **Is it a product with digital elements, placed on the EU market in the course of a commercial activity?** Hardware or software (including components sold separately) with a direct or indirect data connection to a device or network. Pure SaaS is out unless it is a **remote data processing solution** without which the product cannot perform a function.
2. **Is it covered by a sectoral regime instead?** Medical devices (MDR/IVDR), type-approved motor vehicles, civil aviation, marine equipment and products developed solely for national security or defence are excluded or carved out.
3. **Which role are you?** Manufacturer, importer, distributor, authorised representative, or open-source software steward? Do you rebrand or substantially modify someone else's product (which makes you the manufacturer, Arts 21–22)?
4. **What is its core function?** This decides default, important (class I or II) or critical, and so the conformity route.
5. **Is it already on the market?** Art. 14 reporting applies to products on the market now, not only to those placed after 11 Dec 2027.
6. **How long will customers use it?** The answer drives the support period and the cost of security updates.

## Frameworks and tools

### Timeline (verify; as of December 2026)
| Date | What applies |
|---|---|
| 10 Dec 2024 | Entry into force |
| 11 Jun 2026 | Rules on notifying conformity assessment bodies (Chapter IV) |
| **11 Sep 2026** | **Art. 14 reporting** of actively exploited vulnerabilities and severe incidents, for all in-scope products on the market. ENISA's **Single Reporting Platform** (SRP) went live the same day |
| **11 Dec 2027** | Full application: essential requirements, conformity assessment, CE marking, market surveillance |

### Scope and role test
1. Product with digital elements + commercial activity + EU market? If any is no, stop and record why.
2. Excluded sector? Note it: the sectoral act may carry its own cyber requirements.
3. Free and open-source software: out of scope if not monetised. A legal person that systematically supports FOSS intended for commercial activities is an **open-source software steward** (Art. 24): a security policy, cooperation with market surveillance, and Art. 14 reporting to the extent it is involved in development; stewards cannot be fined. A manufacturer that integrates FOSS components must exercise due diligence on them.
4. Role duties: **manufacturer** (Art. 13: everything below); **importer** (Art. 19: check conformity, CE marking, documentation, contact details); **distributor** (Art. 20: due-care checks); all must act on non-conformity.

### Essential requirements (Annex I)
**Part I, product properties:** designed on the basis of a cybersecurity risk assessment; no known exploitable vulnerabilities at release; secure-by-default configuration with reset; security updates, automatic by default with opt-out where appropriate; access control; confidentiality and integrity of data and commands; data minimisation; availability and resilience against denial of service; minimal impact on other devices and networks; limited attack surface; exploitation mitigation; security logging and monitoring with opt-out; secure deletion and data transfer.

**Part II, vulnerability handling:** an **SBOM** covering at least top-level dependencies (kept in technical documentation, not necessarily published); fix vulnerabilities without delay; regular security testing; public disclosure of fixed vulnerabilities with advisories; a coordinated vulnerability disclosure policy and contact address; secure update distribution; security updates free of charge, separate from feature updates where technically feasible.

### Support period (Art. 13(8)–(9))
Set it to reflect expected time in use; **at least five years** unless the product is expected to be used for less. Commission guidance stresses five years is a floor, not a default. Show the end date at purchase. Keep each security update available for at least 10 years after issue or for the rest of the support period, whichever is longer. Keep technical documentation for 10 years or the support period, whichever is longer.

### Product classes and conformity routes
Classification follows **core functionality**; embedding a component that would itself be important does not by itself reclassify the product. Commission Implementing Regulation (EU) 2025/2392 gives technical descriptions of each category.

| Class | Examples (Annexes III and IV) | Route |
|---|---|---|
| Default (most products) | Apps, games, most IoT, printers | Self-assessment (Module A) |
| Important class I | Identity management and privileged access, browsers, password managers, anti-malware, VPNs, network management, SIEM, boot managers, PKI, operating systems, routers and modems, smart-home security and assistants, connected toys, health wearables | Module A only if harmonised standards, common specifications or an EU certificate are fully applied; otherwise EU-type examination (B + C) or full quality assurance (H) |
| Important class II | Hypervisors and container runtimes, firewalls, intrusion detection and prevention, tamper-resistant microprocessors and microcontrollers | Third-party: B + C, H, or EU certification at "substantial" level |
| Critical | Hardware devices with security boxes, smart meter gateways, smartcards and secure elements | EU certification (EUCC) where a delegated act under Art. 8 requires it; otherwise as class II |

FOSS in important classes may self-assess if its technical documentation is public. Then: EU declaration of conformity, **CE marking**, technical documentation (Annex VII), user information (Annex II).

### Harmonised standards (check status)
Standards are developed by CEN-CENELEC and ETSI under request M/606. Horizontal standards **EN 40000-1-1 and EN 40000-1-2** were ratified in November 2026; further horizontal parts (including vulnerability handling) and the product-specific vertical standards were still in drafting or vote. At last check **none was cited in the Official Journal**, so no presumption of conformity yet. Track citations before choosing Module A for an important product.

### Art. 14 reporting (applies since 11 Sep 2026)
Notify via the SRP, which routes to the CSIRT coordinator of the main establishment and to ENISA.

| | Actively exploited vulnerability | Severe incident affecting product security |
|---|---|---|
| Early warning | **24h** from awareness | **24h** |
| Notification | **72h** | **72h** |
| Final report | Within **14 days** of a corrective measure being available | Within **one month** of the notification |

Inform affected users (and, where needed, the public) of the issue and mitigations. Micro and small enterprises cannot be fined for missing the 24h early warning, but must still report.

### Penalties (Art. 64; set nationally within these caps)
Annex I and Art. 13–14 breaches: up to **€15m or 2.5%** of worldwide turnover. Other obligations: **€10m or 2%**. Incorrect or misleading information: **€5m or 1%**.

### Interactions
- **Radio Equipment Directive:** Delegated Regulation (EU) 2022/30 (cyber requirements for wireless devices, EN 18031 series) applies now and is **repealed from 11 Dec 2027** by Delegated Regulation (EU) 2026/339, when the CRA takes over. Plan one evidence set that serves both.
- **NIS2:** CRA regulates the product maker; NIS2 regulates the operator. In-scope NIS2 customers will ask for CRA evidence in procurement (`nis2-directive.md`).
- **AI Act:** a high-risk AI system that is also a product with digital elements and meets CRA essential requirements is presumed to meet the AI Act's cybersecurity requirement (CRA Art. 12); check which conformity procedure governs.
- **Product Liability Directive (EU) 2024/2853:** software is a product; missing security updates and non-compliance with mandatory cybersecurity requirements can support a defect claim. Applies to products placed on the market after 9 Dec 2026 (transposition deadline the same day; check national status).
- **Digital Omnibus** (proposal, Nov 2025): a single incident-reporting entry point building on the SRP. Not law at last check.

## Idea-generation moves

- **"Are you actually in scope?"** Run the scope test per product line. Internal tools, pure SaaS and non-monetised FOSS often fall out; connected hardware with an app and cloud backend usually falls in.
- **"Classify by core function, then design to stay default."** Can the security-critical function be a separately sourced component rather than the product's core?
- **"Price the support period."** Expected life × update cost × install base: make it a product-management decision, not a legal footnote.
- **"Run the 24-hour drill now."** A researcher reports active exploitation on Friday evening: who triages, who files on the SRP, who drafts the user advisory?
- **"SBOM from the build, not a spreadsheet."** Generate SPDX or CycloneDX in CI and tie it to release artefacts.
- **"Turn CRA evidence into a sales asset"** for NIS2 and DORA customers' supplier assessments.

## Challenge and pitfalls

- **"CRA is a 2027 problem."** Reporting has applied since 11 Sep 2026, including to legacy products still on the market.
- **Assuming a vendor's "class I" label.** Check the core-function test and Implementing Regulation 2025/2392.
- **Planning on harmonised standards that are not yet cited.** For important class I, that may force third-party assessment.
- **Treating the SBOM as public disclosure.** It must be available to authorities; publishing it is a choice.
- **Forgetting importer and distributor duties** for white-label and marketplace products.
- **Quoting the Digital Omnibus or vendor proposals as adopted law.**
- **Red-team question:** "Name a product you will still be selling in 2028 whose support period you cannot fund, and say what you will tell customers."

## Output shapes

- **Product inventory:** product × role × in scope? × class × conformity route × support period × SRP owner.
- **Annex I gap matrix:** requirement × evidence × standard used × status × owner.
- **Vulnerability-handling runbook** (Mermaid): intake → triage → actively exploited? → 24h / 72h / final reports → advisory → fix release.
- **Support-period business case:** cost per year of updates against revenue and liability exposure.
- **Readiness roadmap** to 11 Dec 2027, with "check status" markers for standards and delegated acts.

## Related references

`vulnerability-management-strategy.md` · `secure-web-development.md` · `common-criteria.md` · `nis2-directive.md` · `eu-ai-act-compliance.md`
