# PCI DSS

> **Load when:** scoping, reducing or planning validation against the Payment Card Industry Data Security Standard (PCI DSS v4.0.1) as a merchant or service provider: cardholder data environment (CDE) scoping and segmentation, SAQ or ROC choice, e-commerce payment page script controls, tokenisation and outsourcing decisions, or choosing between the defined and customised approaches.
> **Not for:** overall security strategy and framework choice (→ `cybersecurity.md`), secure design of the web application itself (→ `secure-web-development.md`), ISO/IEC 27001 certification (→ `iso-standards-compliance.md`), designing or running the penetration tests PCI DSS requires (→ `web-application-penetration-testing.md`, `network-penetration-testing.md`), vulnerability prioritisation at scale (→ `vulnerability-management-strategy.md`), payment provider selection as a commercial decision (→ `vendor-management.md`).
> **Boundary:** a thinking aid, not a compliance opinion. Only a Qualified Security Assessor (QSA), the acquirer or the card brands can confirm scope, SAQ eligibility and validation level. PCI DSS is a contractual standard set by the PCI Security Standards Council (PCI SSC); brand programmes and acquirer demands vary. Flag date-sensitive points and tell the user to check the PCI SSC document library and FAQs.

## Opening questions

Ask one at a time; each changes scope or validation route.

1. **Merchant, service provider, or both?** A SaaS platform that touches its customers' card payments is often a service provider, with stricter requirements and more frequent testing.
2. **How are cards accepted, channel by channel?** E-commerce (iframe, redirect, JavaScript form or direct post), card-present terminals (standalone, integrated, P2PE), mail and telephone order, virtual terminal, recurring billing. Each channel can fall into a different SAQ.
3. **Where does account data ever exist?** Stored, processed or transmitted: PAN, sensitive authentication data, call recordings, logs, support tickets, data warehouses, backups. Ask "where has a full card number ever turned up by accident?"
4. **What does the acquirer say?** Merchant level, validation document (SAQ or ROC) and deadline come from the acquirer and the brands, not from the user's preference.
5. **What sits on the same network or identity plane as the CDE?** Shared Active Directory, jump hosts, CI/CD, monitoring and admin workstations decide how far scope spreads.
6. **What triggered this?** First validation, an acquirer letter, a breach or forensic investigation (PFI), a platform migration or a failed assessment.

## Frameworks and tools

### Key facts (verify current status)
- **PCI DSS v4.0.1** (June 2024) is the only active version: a limited revision with clarifications, no new requirements. v4.0 was retired on 31 Dec 2024; v3.2.1 on 31 Mar 2024.
- The 51 future-dated v4.0 requirements became **mandatory on 31 March 2025**. Assessments after that date test them all.
- PCI SSC ran a request for comments on v4.0.1 (3 June–20 July 2026) to shape the next version; its presentations show an estimated publication window across 2026–2028. Do not quote a "v5" date.

### The 12 requirements (six goals)
| Goal | Requirements |
|---|---|
| Build and maintain a secure network and systems | 1 Network security controls · 2 Secure configurations |
| Protect account data | 3 Protect stored account data · 4 Strong cryptography in transmission over open, public networks |
| Maintain a vulnerability management programme | 5 Anti-malware · 6 Secure systems and software (incl. 6.4.3 payment page scripts) |
| Implement strong access control | 7 Need-to-know access · 8 Identification and authentication (MFA for all CDE access, 8.4.2) · 9 Physical access |
| Monitor and test networks | 10 Logging and monitoring (automated log review, 10.4.1.1) · 11 Testing (authenticated internal scans 11.3.1.2; payment page tamper detection 11.6.1) |
| Maintain an information security policy | 12 Policies, risk analyses, third-party management, incident response, annual scope confirmation (12.5.2) |

### Scoping and segmentation: the real cost driver
1. **Find the data:** data-flow diagrams per channel plus a PAN discovery scan of file shares, databases, logs and tickets.
2. **Classify every system:** CDE (stores, processes or transmits account data), connected-to or security-impacting (can affect CDE security: identity, logging, patching, jump hosts), or out of scope (no connectivity and no impact).
3. **Segment:** isolate the CDE with network security controls so other systems cannot reach it. Segmentation is optional but without it the whole network is in scope.
4. **Prove it:** segmentation penetration tests yearly for merchants and every six months for service providers (11.4.5, 11.4.6); scope confirmed yearly (12.5.2), every six months for service providers.
Scoring rule for options: rank each idea by (systems removed from scope) × (requirements no longer applicable) ÷ (cost and delivery risk).

### Scope-reduction levers
| Lever | Effect | Watch for |
|---|---|---|
| Hosted payment page (iframe or full redirect) | E-commerce site never receives PAN; may allow SAQ A | The parent page can still be attacked: see script controls below |
| Tokenisation (provider or network tokens) | Systems hold tokens, not PAN | Detokenisation systems and the token vault stay in scope |
| Validated P2PE solution | Card-present scope shrinks to SAQ P2PE | Only PCI-listed P2PE solutions count; "encrypted terminal" is not the same |
| Telephone payments via DTMF masking or IVR | Agents and call recordings drop out of scope | Check that recordings and screens truly never capture PAN |
| Outsourcing to a PCI-compliant service provider | Moves work, not accountability | Get the provider's AOC and a responsibility matrix (12.8, 12.9) |
| Stop storing PAN | Removes most of requirement 3 | Recurring billing, refunds and chargebacks often need redesign |

### Validation route
- **Levels** are set by each card brand and enforced by the acquirer. Commonly cited Visa merchant bands: Level 1 above 6m transactions a year (annual ROC by a QSA, or by an internal auditor where the brand allows), Level 2 1–6m, Level 3 20,000–1m e-commerce, Level 4 below that. A compromise can move a merchant to Level 1 regardless of volume. Check the current brand programme.
- **SAQ types:** A (fully outsourced card-not-present), A-EP (e-commerce site that affects payment security, e.g. direct post or JavaScript forms), B and B-IP (standalone terminals), C-VT (virtual terminal), C (payment application connected to the internet), P2PE, D (everything else; separate versions for merchants and service providers). Eligibility is per channel; one ineligible channel pushes you to a broader SAQ.
- **Deliverables:** ROC or SAQ, plus Attestation of Compliance (AOC); quarterly ASV external scans where the SAQ requires them.

### E-commerce script controls (6.4.3 and 11.6.1)
- **6.4.3:** inventory every script on the payment page, justify why each is needed, and authorise it and assure its integrity.
- **11.6.1:** detect unauthorised changes to payment page HTTP headers and content as the browser receives them, at least weekly or at a frequency set by a targeted risk analysis.
- **SAQ A change (January 2025):** PCI SSC removed 6.4.3 and 11.6.1 from SAQ A and added an eligibility criterion that the merchant's site is not susceptible to attacks from scripts that could affect its e-commerce systems. FAQ 1588 (Feb 2025) says meeting 6.4.3 and 11.6.1 (or using a provider's solution that does) is one way to show this. QSAs read it differently; agree the evidence with yours before assessment.

### Defined vs customised approach
- **Defined:** meet the requirement as written and its testing procedures. Compensating controls remain available for documented constraints. SAQs use the defined approach.
- **Customised:** meet the stated objective with your own control; needs a controls matrix and a targeted risk analysis per requirement (12.3.2), and a QSA designs the testing. Suits mature organisations with strong evidence; it usually costs more, not less.
- **Targeted risk analyses (12.3.1):** required wherever a requirement lets you set the frequency (e.g. log review, script change detection). Write them down, review them yearly.

### Related PCI SSC standards (briefly)
PIN Security and PTS POI (PIN entry devices); P2PE; 3DS Core Security Standard (for 3DS servers and access control servers, not merchants using 3DS); Software Security Framework (Secure Software Standard and Secure SLC Standard, which replaced PA-DSS in 2022; Secure SLC v2.0 consulted on in 2026); MPoC for accepting payments on commercial off-the-shelf mobile devices.

## Idea-generation moves

- **"Challenge the premise: why do you touch card data at all?"** Most merchants can design PAN out of their systems; compare the cost of a full SAQ D or ROC with re-platforming onto hosted fields, tokens and P2PE.
- **"Follow one card number end to end."** Every hop it takes, including logs, screenshots and support tools, is scope.
- **"Draw the blast radius from the CDE outward."** Anything that can administer, authenticate to or push code into the CDE is connected-to scope.
- **"Assess per channel."** Separate channels or legal entities can sometimes validate separately with narrower SAQs.
- **"Ask the provider for its AOC and responsibility matrix before signing."** Not after the assessor asks.
- **"Turn 6.4.3 into engineering hygiene."** Content Security Policy, Subresource Integrity and a script inventory owned by the web team cut skimming risk well beyond compliance.

## Challenge and pitfalls

- **"Compliant" is not "secure".** Organisations have been breached while holding a valid AOC; validation is a point-in-time snapshot.
- **Under-scoping shared services.** Identity, logging, backup and CI/CD systems that support the CDE are in scope.
- **Treating an iframe as zero risk.** The page hosting it can be compromised; that is what the SAQ A eligibility criterion targets.
- **Choosing an SAQ yourself.** The acquirer decides what it accepts; a wrong SAQ fails validation.
- **Storing sensitive authentication data after authorisation** (CVV, full track, PIN block). Never allowed, even encrypted.
- **Missing targeted risk analyses** for every flexible-frequency requirement after 31 March 2025.
- **Outsourcing as abdication.** The merchant still owns compliance and must monitor the provider's status yearly.
- **Red-team question:** "If an attacker added one line of JavaScript to our checkout tonight, what would detect it, who would be alerted, and how long would cards be skimmed?"

## Output shapes

- **Channel-by-channel scoping table:** channel → data flow → systems → classification (CDE, connected, out) → SAQ type → owner.
- **Data-flow diagram** (Mermaid) per channel, with segmentation boundaries marked.
- **Scope-reduction options table** using the scoring rule above, with cost, timeline and SAQ effect.
- **Requirements responsibility matrix:** requirement → in-house, provider or shared → evidence → provider AOC date.
- **Script inventory register** for 6.4.3: script, purpose, source, authorisation, integrity method, change-detection coverage.
- **Targeted risk analysis log** and an annual compliance calendar (scans, tests, scope confirmation, AOC renewals).

## Related references

`cybersecurity.md` · `secure-web-development.md` · `vendor-management.md` · `vulnerability-management-strategy.md` · `iso-standards-compliance.md`
