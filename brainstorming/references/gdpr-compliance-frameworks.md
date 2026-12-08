# GDPR and UK GDPR

> **Load when:** designing, reviewing or troubleshooting how an organisation processes personal data under the EU GDPR (Regulation (EU) 2016/679) or the UK GDPR as amended by the Data (Use and Access) Act 2025: lawful basis, DPIAs, breaches, subject requests, international transfers, vendor terms.
> **Not for:** AI-specific obligations (→ `eu-ai-act-compliance.md`), public-sector data re-use, data intermediaries and connected-device data sharing (→ `data-governance-act.md`), security control design (→ `cybersecurity.md`, `incident-response-strategy.md`), general data-platform design (→ `data-architecture.md`), compliance tooling (→ `regulatory-technology.md`), US health privacy (→ `hipaa-compliance.md`), age-assurance duties under UK online safety law (→ `uk-online-safety-act.md`).
> **Boundary:** not legal advice. For binding decisions, enforcement contact or litigation, recommend a qualified data protection lawyer or the organisation's DPO. EU and UK rules diverged in 2025–26 and EU reform proposals are live: date your statements and flag them.

## Opening questions

Ask one at a time; skip what is already answered.

1. **Which regime, which role?** EU GDPR, UK GDPR or both (Art. 3 territorial scope catches non-EU firms targeting or monitoring EU people). Controller, joint controller or processor for this processing?
2. **What data and whose?** Special category (Art. 9) or criminal offence data (Art. 10), children, employees, large scale?
3. **What is the purpose, and what decides about people?** Any profiling or solely automated decisions with legal or similarly significant effects (Art. 22; UK Arts. 22A–22D)?
4. **Where does data go?** Processors, sub-processors and countries outside the EEA or UK, including remote support access.
5. **What triggered this?** New product, breach, regulator letter, DSAR backlog, M&A due diligence or audit. The trigger sets the urgency and the deliverable.
6. **Size and maturity?** DPO in place, RoPA up to date, existing DPIAs.

## Frameworks and tools

### Lawful-basis picker (Art. 6)
Choose before collecting; you cannot swap bases later to rescue processing.
| Basis | Use when | Watch for |
|---|---|---|
| Consent (6(1)(a)) | Genuine choice, withdrawable without detriment | Power imbalance (employers, public bodies) makes it invalid; must be as easy to withdraw as give |
| Contract (6(1)(b)) | Strictly necessary to deliver what the person asked for | Not for advertising or "service improvement" (EDPB guidance, CJEU *Meta v Bundeskartellamt*, C-252/21) |
| Legal obligation (6(1)(c)) | A specific law requires it | Name the law |
| Vital interests (6(1)(d)) | Life-or-death, no other basis | Rarely the right answer |
| Public task (6(1)(e)) | Official functions with a legal basis | Mostly public bodies |
| Legitimate interests (6(1)(f)) | Most commercial processing that people would reasonably expect | Run and record the three-part LIA: purpose, necessity, balancing. Not available to public authorities for their tasks |

UK only: **recognised legitimate interests** (DUAA, Annex 1 to UK GDPR) such as crime prevention, safeguarding, emergencies, national security and some democratic engagement need no balancing test. Special category data also needs an Art. 9 condition (and in the UK often a DPA 2018 Schedule 1 condition plus an appropriate policy document).

### DPIA screening (Art. 35)
A DPIA is mandatory before processing that is likely to result in high risk. Art. 35(3) always triggers: systematic and extensive profiling with legal or similar effects; large-scale special category or criminal data; large-scale systematic monitoring of publicly accessible areas. Then apply the EDPB-endorsed WP248 criteria (evaluation or scoring, automated decisions, systematic monitoring, sensitive data, large scale, matching datasets, vulnerable subjects, innovative technology, blocking access to a service): **two or more usually means a DPIA**. Check the national supervisory authority's list (and the ICO's list in the UK). If residual risk stays high, prior consultation (Art. 36). AI systems almost always meet the threshold.

### Clocks and thresholds
| Obligation | EU GDPR | UK GDPR (post-DUAA) |
|---|---|---|
| Breach notice to authority (Art. 33) | Within 72 hours of awareness, unless unlikely to result in risk | Same |
| Notice to individuals (Art. 34) | Without undue delay if high risk | Same |
| Processor to controller | Without undue delay | Same |
| Subject access and other rights (Art. 12(3)) | One month, extendable by two further months for complex or numerous requests | Same, plus statutory "stop the clock" while awaiting clarification and searches limited to what is reasonable and proportionate |
| Complaints to controller | No equivalent duty | Must have a complaints process and acknowledge within 30 days (in force 19 June 2026) |
| Maximum fines | €20m or 4% of worldwide turnover; €10m or 2% for lower tier (Art. 83) | £17.5m or 4%; PECR fines raised to the same level by DUAA |

### EU and UK divergence (DUAA 2025, Royal Assent 19 June 2025; data protection changes commenced in stages, largely 5 Feb 2026, complaints 19 June 2026)
- **Automated decisions:** UK Arts. 22A–22D allow solely automated significant decisions on most bases with safeguards (information, human review, contest); the stricter restriction is kept for special category data. EU Art. 22 remains a general prohibition with exceptions.
- **Cookies (PECR):** new UK exemptions from consent for some analytics and functionality cookies. The EU ePrivacy Directive is unchanged.
- **Research and further processing:** broader UK definition of scientific research and clearer compatible-purpose rules.
- **Transfers:** UK "data protection test" (protection not materially lower) replaces the adequacy wording.
- **Regulator:** the ICO is being restructured into the Information Commission; check whether that has taken effect.
- The EU renewed its UK adequacy decisions in December 2025, valid to 27 Dec 2031.

### International transfers (Chapter V)
1. **Adequacy?** EU-US Data Privacy Framework (Decision (EU) 2023/1795, July 2023) for certified US importers only; the General Court upheld it in *Latombe* (T-553/23, 3 Sept 2025); appeal pending at the CJEU (C-703/25 P). Check status. UK equivalent: the UK Extension ("data bridge"), since 12 Oct 2023.
2. **No adequacy:** EU SCCs (Decision (EU) 2021/914, four modules: C2C, C2P, P2P, P2C); UK IDTA or the UK Addendum to the EU SCCs (in force since 21 Mar 2022; old SCCs ended 21 Mar 2024 in the UK). BCRs for intra-group.
3. **Transfer impact assessment** for SCC and IDTA transfers (*Schrems II*, C-311/18; EDPB Recommendations 01/2020); ICO TRA tool in the UK.
4. **Art. 49 derogations** only for occasional, non-repetitive transfers.

### Accountability backbone
RoPA (Art. 30); processor contracts with Art. 28(3) terms and sub-processor approval; DPO where Art. 37 requires (core activities of large-scale monitoring or special category data, or public body); EU or UK representative for non-established controllers (Art. 27); privacy by design and default (Art. 25); security appropriate to risk (Art. 32).

### Live EU reform (flag, do not apply)
- **GDPR Procedural Regulation (EU) 2025/2518:** harmonises cross-border enforcement procedure; applies from 2 Apr 2027 to cases opened after that date. No change to substantive rights.
- **Digital Omnibus (COM(2025) 837):** proposes changes to GDPR (including personal data definition, AI training on legitimate interests, breach notice thresholds) and cookie rules. Still in the legislative process as of late 2026; the Council's October 2026 position reportedly dropped the narrower personal data definition. Treat everything in it as proposed until adopted.

## Idea-generation moves

- **"Data map before policy."** Trace one record from collection to deletion: systems, vendors, countries, retention. Most gaps show up on the map.
- **"What would the person expect?"** The reasonable-expectations test decides most legitimate interests and transparency questions.
- **"Minimise first, protect second."** Ask what fields, retention or identifiability can be dropped before adding controls.
- **"Run the breach drill against the clock."** Walk a realistic incident through detection, assessment and the 72-hour decision.
- **"Answer one DSAR end to end."** Reveals unknown systems, unstructured data and processor gaps faster than an audit.
- **"Design once for both regimes."** Build to the stricter of EU and UK and document the delta, unless a UK-only flexibility has real value.

## Challenge and pitfalls

- **Consent as default.** It is fragile, revocable and often invalid for employees; another basis usually fits better.
- **Calling it a "PIA".** GDPR requires a DPIA with Art. 35(7) contents; a generic privacy review is not enough.
- **Processors without Art. 28 terms**, or controllers who are really joint controllers (*Fashion ID*, C-40/17).
- **Cookie banners with dark patterns** (pre-ticked boxes, no reject button on the first layer).
- **Assuming DPF covers every US vendor.** Only certified organisations; check the DPF list and keep SCCs as fallback.
- **Quoting Digital Omnibus changes as law.**
- **Red-team question:** "If your biggest processor told you at 17:00 on Friday that it had been breached, who decides by Monday whether to notify, using what record?"

## Output shapes

- **RoPA extract or data map:** purpose, lawful basis, categories, recipients, transfers and safeguard, retention, owner.
- **DPIA:** description, necessity and proportionality, risks to individuals, measures, residual risk, DPO advice, sign-off.
- **Lawful-basis register with LIAs** for each legitimate-interests purpose.
- **Breach runbook and decision log:** timeline, risk assessment, notify or not, rationale.
- **Transfer register:** importer, country, mechanism, TIA status, review date.
- **EU vs UK delta table** for organisations operating in both.

## Related references

`eu-ai-act-compliance.md` · `data-governance-act.md` · `incident-response-strategy.md` · `vendor-management.md` · `regulatory-technology.md` · `hipaa-compliance.md`
