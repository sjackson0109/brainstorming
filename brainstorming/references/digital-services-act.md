# Digital Services Act

> **Load when:** scoping or designing compliance with the EU Digital Services Act (Regulation (EU) 2022/2065) for an intermediary, hosting service, online platform, marketplace or search engine: notice-and-action, moderation and appeals, ad and recommender transparency, protection of minors, or VLOP/VLOSE systemic-risk work.
> **Not for:** gatekeeper competition obligations (→ `digital-markets-act.md`), personal-data processing and consent (→ `gdpr-compliance-frameworks.md`), AI system classification (→ `eu-ai-act-compliance.md`), platform business models and growth (→ `platform-strategy.md`), UK online safety duties (→ `uk-online-safety-act.md`).
> **Boundary:** a brainstorming aid, not legal advice. Service classification, VLOP designation challenges and enforcement responses need qualified EU counsel. Enforcement practice and guidance are moving fast: flag date-sensitivity and tell the user to check the Commission's DSA pages for current status.

## Opening questions

Ask one at a time; each changes which tier of obligations applies.

1. **What does the service actually do with third-party content?** Pure transmission or caching, storing it (hosting), or storing **and disseminating it to the public** (online platform)? Is there a marketplace letting consumers contract with traders? A search engine?
2. **How many EU users?** Average monthly active recipients in the EU (the figure online platforms must publish every six months under Art. 24(2)). Is it anywhere near **45 million**?
3. **How big is the company?** Micro or small enterprise (Recommendation 2003/361/EC) is exempt from most online-platform and marketplace duties (Arts 19 and 29) unless designated a VLOP.
4. **Is it established in the EU?** If not, it needs a legal representative (Art. 13). Which Member State's Digital Services Coordinator (DSC) is competent?
5. **Are minors likely to use it?** Art. 28 applies to platforms "accessible to minors", read broadly in the Commission's July 2025 guidelines; terms of service alone do not take you out of scope.
6. **Is the user the provider, or someone else?** A business user, advertiser, researcher, trusted flagger or rights-holder has different questions (how to file notices, get data access, contest decisions).

## Frameworks and tools

### Key facts (verify current status)
- Entered into force 16 Nov 2022; VLOP/VLOSE duties applied from four months after designation (first designations April 2023); **full application to all providers from 17 Feb 2024**.
- Enforcement: DSCs for most providers; the **Commission** has exclusive powers over VLOP/VLOSE systemic obligations. Commission fines up to **6% of worldwide annual turnover**; up to 1% for incorrect or incomplete information; periodic penalties up to 5% of average daily worldwide turnover.
- First non-compliance decision: **X fined €120m on 5 Dec 2025** (deceptive blue-checkmark design, ad repository, researcher data access).
- Researcher data access delegated act under Art. 40 adopted July 2025, in force 29 Oct 2025. Art. 28 minors guidelines published 14 July 2025.

### Tiered obligations (cumulative: each tier adds to the one above)

| Tier | Who | Core articles |
|---|---|---|
| All intermediaries | Mere conduit, caching, hosting | Liability exemptions Arts 4–6; no general monitoring obligation Art. 8; act on authority orders Arts 9–10; points of contact Arts 11–12; legal representative Art. 13; clear T&Cs, incl. moderation tools and algorithmic decision-making, Art. 14; annual transparency report Art. 15 |
| Hosting services | Cloud storage, web hosting, plus everything below | Notice-and-action mechanism Art. 16; statement of reasons for every restriction Art. 17 (submitted to the Commission's transparency database by platforms); notify suspected serious criminal offences threatening life or safety Art. 18 |
| Online platforms | Social media, app stores, marketplaces, content-sharing (micro/small exempt per Art. 19) | Internal complaint handling Art. 20; out-of-court dispute settlement Art. 21; priority for **trusted flaggers** (designated by DSCs, not by the platform) Art. 22; measures against misuse Art. 23; transparency reporting and user numbers Art. 24; **no dark patterns** Art. 25; ad transparency, no ads profiled on special-category data Art. 26; recommender-system transparency Art. 27; protection of minors, no profiling-based ads to minors Art. 28 |
| Marketplaces | Platforms letting consumers conclude contracts with traders (micro/small exempt per Art. 29) | Trader traceability (KYBC) Art. 30; compliance by design for trader information Art. 31; right to information about illegal products Art. 32 |
| VLOPs and VLOSEs | ≥ 45m average monthly active EU recipients, designated by the Commission (Art. 33) | Annual systemic-risk assessment Art. 34 and mitigation Art. 35; crisis response Art. 36; annual independent audit Art. 37; at least one recommender option not based on profiling Art. 38; public ad repository Art. 39; data access for vetted researchers Art. 40; compliance function Art. 41; six-monthly transparency reports Art. 42; supervisory fee Art. 43 |

### Systemic-risk assessment (Arts 34–35)
Assess four risk categories: (1) dissemination of illegal content; (2) negative effects on fundamental rights; (3) civic discourse, electoral processes and public security; (4) gender-based violence, public health, minors, and physical and mental well-being. For each, consider design, recommender and ad systems, moderation, T&Cs enforcement and data practices. Run it at least annually and **before launching functionalities likely to have a critical impact**. Codes of conduct (Art. 45) and crisis protocols (Art. 48) feed into mitigation.

### Notice-to-redress flow (any hosting provider and up)
Notice received (Art. 16) → triage (trusted-flagger priority on platforms) → decision → statement of reasons (Art. 17) → internal complaint (Art. 20) → out-of-court body (Art. 21). Map each step to owner, SLA, tooling and log. Automated decisions still need statements of reason, and complaints must be decided by qualified staff, not solely by automated means.

### Designation mechanics (Arts 24, 33)
- Online platforms and search engines publish average monthly active EU recipients **every six months**; the Commission can request the methodology.
- Designation follows the 45m threshold; obligations apply **four months after** notification of designation. Designation is revoked if the service stays below 45m for a full year.
- Check the Commission's current VLOP/VLOSE list before assuming a competitor's status.

### Neighbouring regimes to check
- **UK Online Safety Act 2023** (Ofcom; → `uk-online-safety-act.md`): illegal-content duties enforceable from 17 March 2025, children's safety duties from 25 July 2025. Different concepts (risk assessments by harm type, age assurance); do not assume DSA compliance covers it.
- **GDPR** for profiling, minors' data and ad targeting; **AVMSD** for video-sharing platforms; **Terrorist Content Online Regulation** (one-hour removal orders); **P2B Regulation** for business-user terms; **DMA** where the provider is also a gatekeeper.

## Idea-generation moves

- **"Classify each feature, not the company."** A product can be a hosting service in one feature and an online platform in another; scope by feature.
- **"Follow one piece of content end to end."** Upload → recommendation → notice → takedown → complaint → reinstatement. Where does the audit trail break?
- **"Design the statement of reasons first."** If you cannot explain a moderation decision in an Art. 17 statement, the policy or tooling is wrong.
- **"Turn transparency into product."** Non-profiling feeds, ad-explanation panels and appeal status pages can be user-facing features, not just filings.
- **"What would the Commission's RFI ask?"** Draft the request for information you would least like to receive, then answer it now.
- **For non-providers:** use DSA rights as tools: structured notices, Art. 20 appeals, Art. 21 bodies, Art. 40 research access, complaints to the DSC.

## Challenge and pitfalls

- **Treating "harmful" as "illegal".** Notice-and-action targets illegal content under EU or Member State law; lawful-but-harmful content is a T&Cs and (for VLOPs) systemic-risk question.
- **Platforms creating their own "trusted flaggers".** Status is awarded by DSCs; you can run a priority programme, but it is not Art. 22.
- **Missing statements of reason** for shadow-banning, demonetisation or downranking; Art. 17 covers visibility restrictions too.
- **Dark patterns in consent, cancellation and recommender settings.** Art. 25 overlaps with UCPD and GDPR; check all three.
- **Under-counting users** to stay below 45m. The Commission can designate on other information; methodology must be defensible.
- **Age assurance as an afterthought.** Art. 28 guidelines expect proportionate measures built into design defaults.
- **Statements of reason that only cite T&Cs.** Art. 17 needs facts, legal or contractual ground, whether automation was used, and redress options.
- **Ad and influencer content.** Art. 26 labelling covers commercial communications users declare; build the declaration flow.
- **Red-team question:** "If a journalist screenshot our appeals flow and moderation logs tomorrow, which DSA article would they say we breach?"

## Output shapes

- **Applicability triage table:** feature → service type → tier → articles → owner → status.
- **Obligations checklist** by tier, with evidence column (policy, process, log, report).
- **Notice-to-redress swimlane** (Mermaid) with SLAs and statement-of-reasons triggers.
- **Systemic-risk register (VLOPs):** risk category × system (recommender, ads, moderation) × likelihood/severity × mitigation × KPI × audit evidence.
- **Transparency calendar:** Art. 15/24/42 reports, user-number publication, audit cycle, risk assessment, transparency-database submissions.

## Related references

`digital-markets-act.md` · `gdpr-compliance-frameworks.md` · `eu-ai-act-compliance.md` · `platform-strategy.md` · `regulatory-technology.md` · `uk-online-safety-act.md`
