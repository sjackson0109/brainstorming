# Digital Markets Act

> **Load when:** working out whether the EU Digital Markets Act (Regulation (EU) 2022/1925) applies, designing gatekeeper compliance, or, more often, finding opportunities for business users and rivals in DMA rights (alternative app stores, steering, interoperability, data access, choice screens).
> **Not for:** content moderation, notice-and-action and platform transparency (→ `digital-services-act.md`), personal-data consent mechanics (→ `gdpr-compliance-frameworks.md`), platform business-model design without a regulatory angle (→ `platform-strategy.md`, `network-effect-analysis.md`).
> **Boundary:** a brainstorming aid, not legal advice. Designation, specification proceedings and complaints need qualified competition counsel. The DMA is being actively enforced and reviewed: flag date-sensitivity and tell the user to check the Commission's DMA site for current designations and decisions.

## Opening questions

Ask one at a time.

1. **Which side are you on?** Designated gatekeeper, a firm near the thresholds, or a **business user, app developer, advertiser or competitor** of a gatekeeper? Most users are the last group; branch accordingly.
2. **Which core platform service (CPS)?** Online intermediation (app stores, marketplaces), search, social networking, video-sharing, number-independent messaging, operating system, web browser, virtual assistant, cloud computing or online advertising.
3. **Which gatekeeper and which designated CPS?** Obligations apply per designated service, not company-wide.
4. **What outcome do you want?** Distribution outside an app store, steering customers to your own offers, interoperability with an OS feature or messenger, access to your own data, ranking fairness, or switching.
5. **Where are your users?** The DMA protects business users and end users in the EU; designs often differ inside and outside the EU.

## Frameworks and tools

### Key facts (verify current status)
- In force 1 Nov 2022, applicable from 2 May 2023. First gatekeepers designated 6 Sept 2023; their obligations applied from **7 March 2024** (six months after designation).
- Gatekeepers per the Commission's 2025 report: **Alphabet, Amazon, Apple, Booking, ByteDance, Meta, Microsoft**, covering 23 CPS. Check the Commission's gatekeeper list for changes.
- **Cloud:** no cloud CPS designated as at the last check. Market investigations into AWS and Azure (and whether the DMA fits cloud) opened Nov 2025; the Commission has reportedly reached a preliminary view to designate. Check for a final decision. Cloud switching is separately regulated by the **Data Act**.
- **First non-compliance decisions (23 April 2025):** Apple €500m (App Store anti-steering, Art. 5(4)); Meta €200m ("consent or pay", Art. 5(2)). Both appealed.
- **First review** (Art. 53, due by 3 May 2026; COM(2026) 178): reportedly kept the CPS list unchanged, did not add generative AI or extend Art. 7 to social networks. Verify the text before relying on it.

### Gatekeeper designation (Art. 3)
Qualitative test (Art. 3(1)), all three: significant impact on the internal market; CPS is an important gateway for business users to reach end users; entrenched and durable position.
Rebuttable presumption (Art. 3(2)), all three met:

| Criterion | Threshold |
|---|---|
| Size | EU annual turnover ≥ **€7.5bn in each of the last three financial years**, or average market capitalisation / fair market value ≥ **€75bn in the last financial year**, and the same CPS offered in **at least three Member States** |
| Gateway | ≥ **45 million monthly active end users** in the EU and ≥ **10,000 yearly active business users** established in the EU, in the last financial year |
| Entrenchment | The gateway thresholds met in **each of the last three financial years** |

Notify the Commission within **two months** of meeting the thresholds. Rebuttal arguments (Art. 3(5)) are narrow. The Commission can also designate below the thresholds after a **market investigation** (Art. 17).

### Obligations map

| Article | Obligation (summary) | Opportunity for business users and rivals |
|---|---|---|
| 5(2) | No combining or cross-using personal data across CPS or with third-party services without GDPR-valid consent | Less data advantage for gatekeeper ad and recommendation products |
| 5(3) | No price or condition parity (MFN) clauses on business users' other channels | Offer better prices on your own site or other marketplaces |
| 5(4) | Allow business users to promote offers and conclude contracts with end users acquired via the CPS, free of charge | Steer app users to web checkout and your own offers |
| 5(5) | End users can access content and subscriptions bought outside the CPS via the business user's app | Sell subscriptions off-store; honour them in-app |
| 5(6) | No preventing complaints to public authorities | Raise non-compliance without retaliation |
| 5(7) | No requiring use of the gatekeeper's identification service, browser engine or payment service | Use your own payments or ID provider |
| 5(8) | No tying registration or subscription to other CPS | — |
| 5(9)–(10) | Daily price and fee information to advertisers and publishers | Audit ad-tech fees |
| 6(2) | No using business users' non-public data to compete with them | Evidence of misuse can support a complaint |
| 6(3) | Easy uninstall, change of defaults; **choice screens** for search, browser and virtual assistant | Distribution via choice screens |
| 6(4) | Allow third-party apps and **alternative app stores** (with proportionate integrity measures) | Sideloading, alternative distribution |
| 6(5) | No self-preferencing in ranking, indexing and crawling; FRAND ranking conditions | Challenge favoured placement of the gatekeeper's own services |
| 6(6) | No restricting switching between apps and services | — |
| 6(7) | Free, effective **interoperability** with OS and virtual-assistant hardware and software features | Request access to features (e.g. NFC, notifications, device pairing); specification decisions set detail |
| 6(8) | Ad performance measurement tools and data for advertisers and publishers | Independent verification |
| 6(9)–(10) | End-user data portability; business-user access to data they generate | Switching offers, analytics |
| 6(11) | FRAND access to search ranking, query, click and view data for rival search engines | Rival search quality |
| 6(12) | FRAND general access conditions for app stores, search and social networks | Contest access terms |
| 6(13) | Proportionate termination conditions | — |
| 7 | **Messaging interoperability** for designated number-independent interpersonal communications services only: 1:1 text and media first, group messaging within 2 years, voice and video calls within 4 years of designation, via a published reference offer | Build a messaging client that interoperates |

Plus: compliance reports within six months of designation and annually (Art. 11); notify all acquisitions in the digital sector (Art. 14); independent audit of consumer-profiling techniques (Art. 15); anti-circumvention (Art. 13); compliance function (Art. 28).

### Enforcement
Fines up to **10%** of worldwide turnover, **20%** for repeat infringement (Art. 30); periodic penalties up to 5% of average daily turnover (Art. 31). **Systematic non-compliance** (three non-compliance decisions in eight years) can lead to behavioural or structural remedies and acquisition bans (Art. 18). Specification proceedings (Art. 8) let the Commission dictate how to comply (e.g. Apple interoperability decisions, 2025).

## Idea-generation moves

- **"Read the compliance report, then test it."** Gatekeepers' Art. 11 reports describe their implementation; look for the gap between report and reality.
- **"Price the fee stack."** Model revenue under each gatekeeper option (in-app, link-out, alternative store) including core technology or store-services fees before choosing a route.
- **"Which Art. 6(7) feature would unlock our product?"** List OS features the gatekeeper's own apps use and request interoperability for the one that matters most.
- **"Choice screen as acquisition channel."** Design onboarding for users who pick you on a choice screen.
- **"What would a malicious-compliance design look like?"** (For gatekeepers) then avoid it; it invites specification proceedings and fines.

## Challenge and pitfalls

- **Confusing DMA with DSA or competition law.** DMA obligations apply ex ante to designated CPS without proving abuse; content moderation is the DSA.
- **Assuming the whole company is in scope.** Only designated CPS carry obligations; check the designation decision.
- **Listing obligations that do not exist.** No social-network interoperability duty (review clause only); no cloud obligations without designation; "content moderation transparency" is DSA.
- **Ignoring fees and conditions.** Formal access with unviable terms is a known compliance battleground; quantify it.
- **Forgetting GDPR.** Art. 5(2) consent must meet GDPR standards; portability and data-access designs need privacy review.
- **Red-team question:** "If the gatekeeper changed its terms tomorrow, which part of our DMA-based strategy would collapse, and what is our fallback?"

## Output shapes

- **Applicability triage:** role (gatekeeper / near-threshold / business user / rival) → relevant CPS → articles → action.
- **Threshold tracker** (for near-threshold firms): turnover, market cap, end and business users by year, Member State count.
- **Obligations-opportunity matrix:** article × CPS × gatekeeper implementation × our opportunity × cost and risk.
- **Distribution economics model:** channel option × fees × conversion × user friction.
- **Complaint or engagement plan:** evidence, article, Commission contact, timeline.

## Related references

`digital-services-act.md` · `platform-strategy.md` · `network-effect-analysis.md` · `gdpr-compliance-frameworks.md` · `competitive-intelligence.md`
