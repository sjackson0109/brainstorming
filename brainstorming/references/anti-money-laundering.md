# Anti-Money Laundering and Counter-Terrorist Financing (AML/CFT)

> **Load when:** designing, reviewing or scaling an AML/CFT programme for a regulated firm or fintech: business-wide risk assessment, customer due diligence and EDD, PEPs and beneficial ownership, sanctions screening, transaction monitoring and alert tuning, suspicious activity reporting, governance (MLRO/BSA officer), or planning for UK, EU, US and crypto rule changes.
> **Not for:** choosing, buying or building the compliance technology itself (→ `regulatory-technology.md`); building and running the ML models (→ `machine-learning-operations.md`); enterprise risk method and appetite in general (→ `risk-management-frameworks.md`); internal control testing outside financial crime (→ `coso-framework.md`); supplier due diligence (→ `vendor-management.md`).
> **Boundary:** help design lawful compliance programmes only. Do not help anyone evade detection, structure transactions below thresholds, defeat screening (name variants, nested accounts, mixers), avoid reporting or tip off a subject. Not legal advice: reporting decisions, sanctions licences and regulator engagement need the MLRO, counsel and the competent authority. Dates below were checked in December 2026 and several are still moving; flag them.

## Opening questions

Ask one at a time; each changes the design.

1. **What are you, and who supervises you?** Bank, EMI or payment institution, crypto-asset service provider, investment firm, money service business, or a professional firm (law, accountancy, trust and company services). Licence and supervisor set the rules and the evidence standard.
2. **Which jurisdictions?** Where you are licensed, where customers are and where money flows. UK MLRs, the EU AMLR from July 2027, the US BSA and crypto rules differ on thresholds, beneficial ownership and reporting.
3. **What products and channels?** Remote onboarding, cross-border payments, cash, prepaid, crypto, correspondent or nested relationships, marketplaces with third-party payouts. Each carries distinct typologies.
4. **What do you know about your customers today?** Data quality at onboarding, beneficial ownership coverage, refresh cycles, entity resolution across products.
5. **What is the trigger?** Launch, licence application, a supervisor visit or skilled-person review, an enforcement finding, a back-book remediation, or alert volumes swamping the team.
6. **Who owns it?** Named MLRO / nominated officer or BSA/AML officer, senior manager accountable (UK SMF17 where applicable), board reporting.

## Frameworks and tools

### Regime map (status checked December 2026; re-verify before relying on it)

| Regime | Settled | Still moving |
|---|---|---|
| **FATF Recommendations** | Feb 2025: R.1 and its Interpretive Note revised to stress **proportionality** and simplified measures for lower risk, to support financial inclusion (with INR.10 and INR.15 changes and new inclusion guidance). Jun 2025: **R.16 payment transparency** revised (richer, more structured originator/beneficiary data; card and other payment changes). | R.16 compliance expected from **2030**; FATF implementation guidance was out for consultation in mid-2026. |
| **UK** | Money Laundering Regulations 2017 (MLRs), amended by **SI 2026/621** (made 9 Jun 2026): targeted changes, staged commencement (30 Jun 2026, 1 Feb 2027, 25 Oct 2027), thresholds moved from euros to sterling, mandatory EDD for high-risk third countries narrowed toward a risk-based approach. POCA 2002 and TA 2000 reporting offences. Defence against money laundering (DAML) exemption threshold for certain firms raised from £1,000 to £3,000 in July 2025. | HM Treasury confirmed (Jun 2026) that the **FCA will become the single professional services supervisor**, replacing the professional body supervisors; legislation and a transfer date are still pending. FCA cryptoasset regime starts **25 Oct 2027**. |
| **EU** | **AMLR** (Reg. (EU) 2024/1624) single rulebook applies **10 Jul 2027** (football clubs and agents 2029): €10,000 cash payment cap, CDD on occasional cash transactions from €3,000. **AMLD6** (Dir. (EU) 2024/1640) mostly transposed by 10 Jul 2027. **AMLA** (Frankfurt) operating since Jul 2025. | AMLA selects up to **40** cross-border obliged entities during 2027 for **direct supervision from 1 Jan 2028**; its technical standards (CDD, monitoring, risk methodology) are still being finalised. |
| **US** | BSA as amended by the **AML Act of 2020**. Corporate Transparency Act beneficial ownership reporting **narrowed to foreign reporting companies** (interim final rule March 2025, made final August 2026); bank CDD rule on legal-entity customers is separate. OFAC record retention extended to **10 years** (2025). | FinCEN **proposed** (Apr 2026) a rule to redefine "effective, risk-based" AML/CFT programmes, replacing a 2024 proposal; not final at last check. GENIUS Act stablecoin issuers: FinCEN/OFAC AML, sanctions and CIP rules **proposed** in 2026. Investment adviser AML rule deferred to 1 Jan 2028. |
| **Crypto** | EU MiCA fully applicable since 30 Dec 2024; EU **Transfer of Funds Regulation (EU) 2023/1113** applies the travel rule to crypto transfers from 30 Dec 2024 (check the self-hosted wallet provisions in Arts 14 and 16 and EBA guidelines). UK travel rule for cryptoassets in force since Sep 2023. | UK authorisation window and transition to the 2027 regime; US stablecoin rules above. |

### Risk-based approach: build it in this order
1. **Business-wide risk assessment:** inherent risk by customer type, product, channel, geography and delivery; control effectiveness; residual risk; appetite (which customers and products you will not take). Refresh on new products, markets or typologies, and at least annually.
2. **Customer risk rating:** a transparent scoring model fed by the same factors. Document weights and overrides; supervisors ask why a customer is "low".
3. **CDD tiers:** simplified (where genuinely low risk and permitted), standard, enhanced. Identify and verify the customer, **beneficial owners** (25% ownership or control test in the UK and EU; check AMLR detail), purpose and intended nature of the relationship, source of funds, and for EDD source of wealth.
4. **PEPs:** domestic and foreign PEPs, family and close associates; senior management approval, source of wealth, enhanced ongoing monitoring. UK guidance expects domestic PEPs to be treated proportionately.
5. **Ongoing monitoring:** event-driven and periodic reviews; transaction monitoring calibrated to the risk assessment, not the vendor's default scenarios.
6. **Reporting:** internal escalation to the MLRO, investigation, SAR/STR filing (UK NCA, EU FIUs, US FinCEN SARs within 30 days of initial detection, generally), DAML/consent where applicable, no tipping off.
7. **Governance and assurance:** policies, training, MI to the board, independent testing or internal audit, record keeping (generally five years under UK/EU AML rules; longer for OFAC sanctions).

### Sanctions are not AML
Sanctions are **strict-liability-style prohibitions** on dealing with designated persons and sectors (UK OFSI and OTSI, US OFAC, EU restrictive measures applied nationally), with ownership and control tests (e.g. the 50% rules, which differ in detail). AML is **risk-based** detection of criminal proceeds. Run them as separate controls with separate owners: real-time payment and onboarding screening, list management, fuzzy-matching thresholds, ownership look-through, licensing and breach reporting. A good AML risk score does not clear a sanctions hit.

### Transaction monitoring and alert tuning
- Start from **typologies** relevant to your products (mule networks, APP-fraud proceeds, trade-based laundering, rapid in-out, crypto off-ramps), then write scenarios.
- Tune with data: **above-the-line and below-the-line testing**, segment customers before setting thresholds, track SAR conversion per scenario, and document every threshold change and its rationale.
- Measure **effectiveness, not volume**: useful SARs, law-enforcement feedback, time to decision, backlog age. Cutting alerts without below-the-line evidence is a classic enforcement finding.
- Entity resolution and network views often find more than per-transaction rules.

### Fintech scaling: what usually has to change at each stage

| Stage | Typical weak point | Move to make |
|---|---|---|
| Pre-licence / launch | Policies copied from templates; risk assessment not tied to the product | Write the business-wide risk assessment from the actual product flows; define appetite and prohibited customers |
| Early growth | Onboarding outsourced to an identity vendor with no oversight; one-person compliance team | Vendor oversight and QA sampling; MLRO deputy; documented escalation |
| Rapid growth | Alert backlog; investigators hired faster than trained; monitoring rules never re-tuned | Capacity model tied to customer growth; tuning cycle; backlog MI to the board |
| Multi-jurisdiction | One global policy that matches no local law; data cannot move to where it is needed | Group standard plus local addenda; data-sharing and FIU reporting mapped per country |
| Partner banking / BaaS | Sponsor bank and fintech each assume the other owns monitoring | Written allocation of every control, with shared MI and audit rights |

### Roles and lines
- **First line** (business and operations) owns onboarding quality and customer outcomes; **second line** (MLRO and compliance) sets policy, monitors and reports; **third line** (internal audit or independent testing) assures.
- The MLRO needs authority, independence, resources and direct board access. A part-time MLRO in a high-growth firm is a finding waiting to happen.
- Board MI should show risk, not activity: appetite breaches, backlog age, overdue reviews, SAR quality feedback, open audit findings.

### AI and ML in monitoring (with model-risk caveats)
Use ML to prioritise alerts, cluster entities, spot networks or reduce false positives, alongside rules rather than as an unexplained replacement at first. Require: model inventory and tiering, independent validation, reason codes an investigator can repeat to a supervisor, drift monitoring, challenger testing, and a human decision on SARs and exits. UK PRA SS1/23 and US SR 26-2 set model risk expectations for banks; the EU AI Act excludes AI used to detect financial fraud from Annex III high-risk, but GDPR and fairness duties still apply. Route model build to `machine-learning-operations.md` and tool selection to `regulatory-technology.md`.

## Idea-generation moves

- **"Challenge the premise: is the problem the controls or the customer book?"** Sometimes the cheapest risk reduction is not offering a product, corridor or customer segment. Equally, ask whether over-de-risking is excluding legitimate customers that FATF's 2025 proportionality changes are meant to protect.
- **"Typology first."** For each product, name the three ways a criminal would use it, then check onboarding, monitoring and reporting each catch it.
- **"Follow one pound (or euro, or dollar)."** Trace a payment from onboarding to SAR decision and time each hand-off.
- **"Prevention beats detection."** Which alerts disappear with better onboarding data, payout limits or confirmation of payee?
- **"Write the supervisor's question first."** "Why is this customer rated low?" "Why did this scenario never fire?" Design the evidence to answer it.
- **"Regulatory clock."** Map 2027–2030 dates (UK SI 2026/621 phases, AMLR, AMLA selection, R.16) onto the roadmap and spot overlapping change.

## Challenge and pitfalls

- **Paper risk assessment** not linked to scenarios, CDD tiers or staffing.
- **Vendor default scenarios** never tuned to the firm's products, or tuned only to cut volume.
- **Back-book neglect:** new onboarding is strong but legacy customers lack beneficial ownership or refreshed CDD.
- **Merging sanctions into AML risk scoring,** or screening only at onboarding.
- **Growth outrunning controls:** fintech volume scaling faster than investigators; supervisors treat this as a governance failure.
- **Defensive SARs** of low value, or SAR decisions undocumented.
- **Out-of-date frame:** citing AMLD5 after July 2027, assuming the US CTA still covers domestic companies, or treating proposed FinCEN rules as final.
- **Red-team question:** "If our largest corridor turned out to be a mule network for six months, which control should have caught it first, and what evidence shows it was working?"

## Output shapes

- **Business-wide risk assessment table:** risk factor × inherent risk × controls × residual risk × appetite × owner.
- **Customer risk-rating model sheet:** factors, weights, thresholds, overrides and rationale.
- **CDD/EDD matrix:** customer type × risk tier × identification, verification, beneficial ownership, source of funds/wealth, refresh cycle.
- **Typology-to-control map:** product × typology × onboarding control × monitoring scenario × reporting route.
- **Alert funnel and tuning log:** scenario, alerts, escalations, SARs, below-the-line results, threshold changes with dates and approvals.
- **Regulatory timeline** (Mermaid gantt): UK, EU, US and crypto dates marked "settled" or "check status".

## Related references

`regulatory-technology.md` · `risk-management-frameworks.md` · `machine-learning-operations.md` · `coso-framework.md` · `vendor-management.md`
