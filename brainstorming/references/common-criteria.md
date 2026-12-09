# Common Criteria Product Evaluation

> **Load when:** a vendor or buyer is deciding whether and how to get an IT product evaluated under Common Criteria (ISO/IEC 15408), choosing a scheme (NIAP, EUCC, other CCRA schemes), picking a Protection Profile, scoping the Target of Evaluation, or planning certificate maintenance.
> **Not for:** organisation-level ISO/IEC 27001 certification (→ `iso-standards-compliance.md`), US defence supplier certification (→ `cmmc-cybersecurity.md`), product security engineering in general (→ `cybersecurity.md`, `secure-web-development.md`), product penetration testing (→ `vulnerability-management-strategy.md`).
> **Boundary:** not legal advice. Scheme rules, transition dates and EU delegated acts change; confirm with the chosen certification body or evaluation lab (ITSEF) and, for EU regulatory obligations, qualified counsel.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **Who is demanding the certificate, and where?** US national security systems (NIAP), EU public sector or the Cyber Resilience Act (EUCC), another government (e.g. Canada, Australia, Japan, Korea, India), or a private customer. The buyer decides the scheme, PP and assurance level.
2. **What kind of product is it?** Firewall, VPN gateway, network device, mobile device, OS, hypervisor, smartcard or secure element, HSM, application. This tells you whether an approved PP or cPP exists.
3. **What exactly is the TOE?** Which version, which hardware platforms, which features and interfaces. A smaller, stable TOE is cheaper and survives longer.
4. **What is your release cadence?** Monthly releases fight with a certificate tied to one version; plan assurance continuity from the start.
5. **Budget and deadline?** Is there a procurement or tender date? Evaluations take many months and depend on lab capacity; ask the lab for a schedule rather than quoting one.
6. **Do you also need FIPS 140-3?** Many government buyers want CC and a validated cryptographic module.

## Frameworks and tools

### The standard (current versions)
- **CC:2022 Release 1** = ISO/IEC 15408-1 to -5:2022 (five parts: introduction and model; security functional components; security assurance components; framework for evaluation methods and activities; pre-defined assurance packages). Methodology: **CEM:2022** = ISO/IEC 18045:2022. CC:2022 adds PP-Modules, PP-Configurations, exact conformance and the formal basis for evaluation activities used by cPPs.
- **Transition from CC v3.1 R5** (CCRA policy, April 2023): new initial v3.1 evaluations could start until 30 June 2024; evaluations against v3.1 exact-conformance PPs were allowed until 31 December 2025, and some schemes have extended this until six months after a CC:2022 successor PP is published; CC:2022 Security Targets may claim v3.1 PPs until 31 December 2027. Check the scheme's current notice.
- **Security Functional Requirement classes (Part 2):** FAU audit, FCO communication, FCS cryptographic support, FDP user data protection, FIA identification and authentication, FMT security management, FPR privacy, FPT protection of the TSF, FRU resource utilisation, FTA TOE access, FTP trusted path/channels.
- **Assurance (Part 3):** ADV development, AGD guidance, ALC life-cycle (including ALC_FLR flaw remediation), ASE security target, ATE tests, AVA vulnerability assessment (AVA_VAN.1–5 sets attacker potential).

### PP-based vs EAL-based evaluation
| Route | When | How it works |
|---|---|---|
| **PP / cPP exact conformance** | A PP exists for your product type and your buyer accepts it (NIAP requires it) | The ST claims exact conformance; the PP and its Supporting Documents fix SFRs and evaluation activities. No EAL is claimed. More repeatable and comparable |
| **EAL package (EAL1–EAL7)** | No suitable PP, or a buyer or sector (e.g. smartcards, EU high assurance) asks for a level such as EAL4+ AVA_VAN.5 | The vendor writes the ST and SFRs; assurance comes from the chosen EAL plus augmentations. Flexible but less comparable; easy to over-claim |

### Schemes and recognition
- **CCRA** (Common Criteria Recognition Arrangement): members are certificate-authorising or consuming nations. Mutual recognition covers certificates based on **cPPs**, or assurance up to **EAL2 plus ALC_FLR**. An EAL4+ certificate is not automatically recognised across all CCRA members. The UK has been a consuming member only since October 2019 (NCSC no longer issues CC certificates).
- **NIAP (US):** evaluates only against NIAP-approved PPs/cPPs with exact conformance; products go on the NIAP Product Compliant List. Required for national security systems under CNSSP 11.
- **EUCC (EU):** Commission Implementing Regulation **(EU) 2024/482**, adopted under the Cybersecurity Act (Regulation (EU) 2019/881), applies from **27 February 2025**; amended by (EU) 2024/3144 and (EU) 2025/2462. It replaces national CC schemes in EU Member States and the SOG-IS agreement (SOG-IS certificate issuance ended 27 February 2026).
  - Assurance levels: **substantial** = AVA_VAN.1 or .2; **high** = AVA_VAN.3, .4 or .5.
  - Certificates are valid for up to **five years** and carry ongoing duties: vulnerability handling and disclosure, reporting to the certification body, and possible suspension or withdrawal. Patch management can be included in the certification.
  - EUCC is voluntary unless EU or national law makes it mandatory. Check ENISA's certification portal for current state-of-the-art documents.
- **EUCC and the Cyber Resilience Act** (Regulation (EU) 2024/2847): reporting obligations apply from 11 September 2026 and most obligations, including essential requirements and conformity assessment, from 11 December 2027. Under CRA Article 27, a certificate under a Cybersecurity Act scheme can give a presumption of conformity once a Commission delegated act specifies it; the Commission planned the EUCC act for Q4 2026. CRA Article 8 lets the Commission require EU certification for critical products listed in Annex IV. **Flag both as "check current status": adoption and scope of these delegated acts may have moved.**

### Neighbouring scheme: FIPS 140-3
- Cryptographic module validation by **CMVP** (NIST and the Canadian Centre for Cyber Security), based on ISO/IEC 19790:2012 and ISO/IEC 24759. Security levels 1–4.
- FIPS 140-2 validations moved to the **Historical list on 21 September 2026**: usable for existing systems only, not for new procurements. Make sure the module the product depends on has a FIPS 140-3 certificate.
- CC and FIPS are separate: a CC certificate does not validate the crypto module, and FIPS 140-3 does not evaluate the product's other security functions. Many NIAP PPs require CAVP-tested algorithms; check each PP.

### Evaluation flow
1. Choose scheme and lab (ITSEF/CCTL) based on the buyer.
2. Pick the PP/cPP (or EAL package) and define the TOE boundary and operational environment.
3. Write the **Security Target**: TOE description, threats, assumptions, organisational security policies → security objectives → SFRs → TOE Summary Specification.
4. Produce assurance evidence (design, guidance, life-cycle, tests); the lab evaluates using CEM and the PP's evaluation activities, including vulnerability analysis and testing.
5. Certification body issues the certificate and report; plan **assurance continuity** (maintenance with an impact analysis report for minor changes, re-evaluation for major ones).

## Idea-generation moves

- **"Start from the buyer's list."** Look up the NIAP PCL, the EUCC certificate list or the target country's list for competitors; copy the PP, not the marketing claim.
- **"Shrink the TOE."** Ask which features the buyer actually needs evaluated; exclude the rest in an evaluated configuration.
- **"Design for maintenance."** Separate security-relevant components so routine releases qualify for assurance maintenance rather than re-evaluation.
- **"Two markets, one evidence pack."** If you need NIAP and EUCC, check whether a cPP evaluation can serve both, and what EUCC adds (vulnerability handling, AVA_VAN level).
- **"Crypto first."** Lock the cryptographic library and get its FIPS 140-3 and algorithm validations in train before the CC evaluation starts.
- **"CRA readiness lens."** For EU products, ask whether EUCC would also support CRA conformity, and what it would not cover (e.g. CRA reporting duties apply regardless).

## Challenge and pitfalls

- **"EAL4+ gets us everywhere."** It does not: CCRA recognition stops at EAL2 + ALC_FLR or cPPs, and NIAP does not accept EAL claims.
- **Old version assumptions.** Planning a new CC v3.1 R5 evaluation in 2026 is generally not possible; check transition notices.
- **SOG-IS and national EU schemes.** These have been replaced by EUCC; don't plan around them.
- **TOE scope creep.** Every extra interface adds SFRs, tests and vulnerability analysis; buyers often only need the evaluated configuration.
- **Over-claiming SFRs in an EAL ST.** Claims you cannot evidence become findings or narrow the certificate's usefulness.
- **Certificate ≠ secure product.** A certificate covers one version, one configuration and one threat model. Make sure users deploy the evaluated configuration.
- **Ongoing EUCC obligations.** Vulnerability handling and reporting continue for the certificate's life; budget for them.
- **Wrong sector.** CC is used for security products and government procurement, not as a general assurance route for business applications such as banking or health records systems.
- **Red-team question:** "If a buyer reads only your certificate and Security Target, which of your marketing claims would they find unsupported?"

## Output shapes

- **Market-to-scheme decision table:** target market · buyer requirement · scheme · PP/cPP or EAL · recognition · FIPS needed?
- **TOE boundary diagram (Mermaid):** evaluated components, excluded features, operational environment, interfaces.
- **Security Target skeleton:** threats → objectives → SFRs → TSS rationale, with PP references.
- **Evaluation plan:** lab, scheme, evidence owners, crypto dependencies, milestones agreed with the lab, assurance continuity approach.
- **Lifecycle register:** certificate ID, version, expiry, maintenance submissions, vulnerability reports (EUCC).

## Related references

`iso-standards-compliance.md` · `cybersecurity.md` · `vulnerability-management-strategy.md` · `cmmc-cybersecurity.md` · `secure-web-development.md` · `cyber-resilience-act.md`
