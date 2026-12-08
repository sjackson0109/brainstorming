# UK Online Safety Act

> **Load when:** scoping or designing compliance with the UK Online Safety Act 2023 (OSA) for a user-to-user service, search service or pornography provider: illegal content and children's risk assessments, age assurance, Ofcom codes of practice, categorisation, fees, or responding to Ofcom information requests and investigations.
> **Not for:** EU platform rules (→ `digital-services-act.md`), personal-data duties, including the data protection side of age checks (→ `gdpr-compliance-frameworks.md`), measuring or listening on social channels (→ `social-media-analytics.md`), platform business models (→ `platform-strategy.md`), EU AI rules for chatbots (→ `eu-ai-act-compliance.md`).
> **Boundary:** a brainstorming aid, not legal advice. Scope decisions, Ofcom investigations and enforcement responses need qualified UK counsel. Ofcom's codes, guidance and enforcement change month to month: date every statement and tell the user to check Ofcom's online safety pages.

## Opening questions

Ask one at a time; each changes which duties apply.

1. **What can users do?** Share or upload content that other users encounter (user-to-user), search across sites or databases (search), or does the provider publish its own pornographic content (Part 5)? Classify by feature: a shop with reviews, a game with chat and an app with an AI chatbot can each be in scope.
2. **Is there a UK link?** A significant number of UK users, the UK as a target market, or a material risk of significant harm to UK users. Being based outside the UK does not take a service out of scope.
3. **Does an exemption apply?** Schedule 1 covers, among others, email, SMS and MMS-only services, one-to-one live voice calls, limited-functionality services (for example, comments and reviews on the provider's own content only) and internal business tools. Test the exemption feature by feature.
4. **Can children access it?** Is it possible for children to access it, and is there a significant number of child users, or is it likely to attract them? Only highly effective age assurance lets you conclude children cannot access it; terms of service do not.
5. **How many UK users, and with which functions?** These decide categorisation (Category 1, 2A or 2B) and the additional duties.
6. **What triggered the question?** New launch, Ofcom information notice, enforcement letter, fees notification or a board asking about personal liability. The trigger sets the urgency and the deliverable.

## Frameworks and tools

### Timeline (verify current status)
| Date | Milestone |
|---|---|
| 26 Oct 2023 | Royal Assent |
| 17 Jan 2025 | Part 5 duty in force: pornography publishers need highly effective age assurance |
| 16 Mar 2025 | Deadline for first illegal content risk assessments |
| 17 Mar 2025 | Illegal content duties enforceable; illegal harms codes of practice in force |
| 16 Apr 2025 | Deadline for first children's access assessments (Part 3 services) |
| 24 Jul 2025 | Deadline for first children's risk assessments |
| 25 Jul 2025 | Child-safety duties and protection of children codes in force, including highly effective age assurance where required |
| 10 Jul 2026 | Ofcom published the register of categorised services and a list of emerging Category 1 services |
| 2026/27 | First fees charging year (qualifying period: calendar year 2024) |

Still moving as of late 2026: additional duties for categorised services (fraudulent advertising measures expected to be finalised in 2027), the government's July 2026 response to its "Growing up in the online world" consultation (an under-16 social media ban, likely from 2027, and curbs on AI chatbots), and any amendments these need. Treat them as proposed until legislated.

### Risk assessment (Ofcom's four-step method)
1. **Understand the harms:** the priority illegal content kinds in Ofcom's Register of Risks (terrorism, CSEA, grooming, fraud, hate, harassment, intimate image abuse and others), plus, for children, primary priority content (pornography, suicide, self-harm, eating disorders) and priority content (bullying, abuse, violence, dangerous stunts and challenges).
2. **Assess risk:** use Ofcom's risk profiles: functionalities such as anonymous profiles, direct messaging, livestreaming, recommender feeds, group chats and file sharing raise specific risks. Rate likelihood and impact for each harm, using evidence (complaints, moderation data, external research), not opinion.
3. **Decide measures:** apply the codes of practice, or document why alternative measures meet the duty.
4. **Report, review, update:** record the assessment, name the accountable person, and redo it before significant changes to design or operation. Category 1 and 2A services must also send records to Ofcom and publish summaries.

### Codes of practice and the safe harbour
Following the measures in Ofcom's codes (illegal content codes for user-to-user and search; protection of children codes) is treated as compliance with the matching duties. Deviating is allowed but needs a written justification that the alternative is at least as effective, with regard to freedom of expression and privacy. Map each code measure to: applies? (by service size and risk level) → implemented? → evidence → owner.

### Categorisation (thresholds in the 2025 regulations; check the register)
| Category | Broad threshold | Additional duties |
|---|---|---|
| Category 1 | User-to-user with a content recommender system and more than 34m UK users, or more than 7m UK users plus forwarding or resharing | Transparency reports; user empowerment tools for adults; user identity verification; protection of journalistic, news publisher and democratically important content; terms-of-service enforcement; fraudulent advertising |
| Category 2A | Search services with more than 7m UK users (vertical search excluded) | Transparency reports; fraudulent advertising |
| Category 2B | User-to-user with more than 3m UK users plus direct messaging | Transparency reports; duties on information about deceased child users (these apply to all categories) |
The register is reviewed: services move between categories (Quora moved from Category 1 to 2B), so check the current Ofcom register before assuming a competitor's status.

### Fees regime
Providers with qualifying worldwide revenue (QWR) of £250m or more must notify Ofcom and pay annual fees, unless UK-referable revenue is below £10m. Ofcom's early estimate was roughly 0.02%–0.03% of QWR. Notification windows run annually; check Ofcom's fees page for the current window.

### Enforcement toolkit
- Fines up to **£18m or 10% of qualifying worldwide revenue**, whichever is greater.
- **Business disruption measures:** court orders (ss. 144–147) requiring payment, advertising or internet access providers to withdraw services or block access. Check whether Ofcom has yet sought one.
- **Senior manager liability:** Ofcom can require a named senior manager for information notices; that person commits an offence if the entity fails to comply (ss. 103, 110). Other offences cover false information and obstruction.
- **Actions to date (verify):** 4chan fined £20,000 (Oct 2025) for ignoring information requests, then £450,000 plus further penalties (Mar 2026) for lacking age assurance; 4chan has refused to pay. AVS Group fined £1m plus £50,000 (Dec 2025) for weak age checks across 18 adult sites. Itai Tech fined £50,000 (Nov 2025) for a nudification site without age checks. Dozens of age assurance investigations are open; check Ofcom's enforcement bulletin.

### Privacy tensions to surface early
- **Age assurance and data protection:** Ofcom's list of methods that can be highly effective includes photo-ID matching, facial age estimation, credit card checks, mobile network operator checks, open banking and digital identity services; self-declaration and general terms do not qualify. Each method is personal-data processing under UK GDPR: run a DPIA, minimise retention, prefer third-party providers that return only an over/under-age signal, and check the ICO's guidance. Facial estimation raises accuracy, bias and biometric questions; get legal advice before relying on it.
- **Encryption and technology notices:** s. 121 lets Ofcom require accredited technology to find terrorism or CSEA content, after a skilled-person report (s. 122). Critics call it the "spy clause" because it could reach end-to-end encrypted messaging. Ofcom published guidance on using the power in May 2026; whether any technology is accredited, and whether a notice can require weakening encryption, remain contested. Do not tell a user they are safe or exposed without checking current guidance.

### Compared with the EU DSA
| Point | OSA | DSA |
|---|---|---|
| Core logic | Proactive safety duties driven by harm-type risk assessments | Notice-and-action liability regime; no general monitoring duty |
| Tiering | Categories by UK users and functionality | Tiers by service type; VLOP/VLOSE at 45m EU users |
| Children | Highly effective age assurance for the highest-harm content | Art. 28 proportionate measures and guidelines |
| Regulator | Ofcom | Digital Services Coordinators and the Commission |
| Maximum fine | £18m or 10% of QWR | 6% of worldwide turnover |
Build one trust and safety system with jurisdiction-specific layers; do not assume compliance with one covers the other.

## Idea-generation moves

- **"Challenge the premise: do you need UK users?"** Some small providers geo-block the UK or remove the in-scope feature (DMs, open uploads) instead of building compliance. Weigh that honestly against revenue and reputation.
- **"Risk-assess the feature, not the platform."** List every functionality against Ofcom's risk factors; the one that drives most risk is often the cheapest to redesign.
- **"Design age assurance as a funnel."** Which content or features actually need gating? Gate those, not the whole service, and pick the least data-hungry method that is highly effective.
- **"Write the alternative-measures justification first."** If you plan to deviate from a code measure, draft the justification now; if you cannot, adopt the measure.
- **"Draft Ofcom's information notice."** What would Ofcom ask about the risk assessment, moderation volumes and age checks? Can the named senior manager answer it truthfully within the deadline?
- **For users, researchers and campaigners:** use the complaints routes, the super-complaints regime (check commencement) and published transparency reports as levers.

## Challenge and pitfalls

- **"We're too small."** There is no size exemption for the core illegal content duties; size changes which code measures apply, not whether the Act applies.
- **Treating the risk assessment as a one-off.** It must be kept up to date and redone before significant changes.
- **Self-declared ages or "18+" click-throughs.** Not highly effective age assurance.
- **Ignoring information notices.** The first fines were for failing to respond, and they create personal exposure for named senior managers.
- **Over-removal.** Duties include regard to freedom of expression and privacy; blanket takedowns create appeal volumes and, for Category 1, breach other duties.
- **Copying the DSA statement-of-reasons flow and calling it done.** The OSA asks for different risk assessments, harm categories and age checks.
- **Assuming VPN use ends the analysis.** Circumvention does not remove the duty; check Ofcom's current position on services that promote VPNs.
- **Red-team question:** "If Ofcom opened an investigation tomorrow, which record would show that our children's access assessment was honest about who actually uses the service?"

## Output shapes

- **Scope triage table:** feature → user-to-user, search or Part 5 → exemption check → UK link → children's access → category.
- **Risk assessment register:** harm kind × functionality × likelihood × impact × code measure × evidence × owner × review date.
- **Codes mapping matrix** with safe-harbour status and written justifications for alternative measures.
- **Age assurance option table:** method × highly effective? × data collected × retention × DPIA status × user friction.
- **Compliance calendar:** risk assessment reviews, record submissions, transparency reports, fees notification, register changes.
- **OSA vs DSA delta table** for services operating in both markets.

## Related references

`digital-services-act.md` · `gdpr-compliance-frameworks.md` · `social-media-analytics.md` · `platform-strategy.md` · `regulatory-technology.md`
