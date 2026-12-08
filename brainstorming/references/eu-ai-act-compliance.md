# EU AI Act

> **Load when:** working out whether and how Regulation (EU) 2024/1689 (the AI Act) applies to an AI system or general-purpose AI (GPAI) model, which role the user holds, which obligations bite and when, or planning an AI governance programme around it.
> **Not for:** personal-data questions about training data or outputs (→ `gdpr-compliance-frameworks.md`), fairness testing method (→ `algorithmic-bias-detection.md`), model lifecycle tooling (→ `machine-learning-operations.md`), recommender systems and content moderation duties of online platforms (→ `digital-services-act.md`), ISO/IEC 42001 certification (→ `iso-standards-compliance.md`), product cybersecurity under the CRA (→ `cyber-resilience-act.md`).
> **Boundary:** not legal advice. Classification and role decisions carry fines; for binding decisions, recommend qualified EU counsel and, for third-party conformity assessment, a notified body. Application dates changed in 2026: state the date of your information and tell the user to check current status.

## Opening questions

Ask one at a time; each changes the answer.

1. **What does the system do, and who does it affect?** What it decides, recommends or generates, and about whom (workers, students, borrowers, patients, the public). This drives Annex III classification.
2. **Which role are you?** Do you build it and place it on the EU market or put it into service under your name (provider), use it professionally (deployer), bring a non-EU system into the EU (importer), or resell it (distributor)? Do you fine-tune, rebrand or repurpose someone else's system or model?
3. **Is a GPAI model involved?** Are you training or substantially modifying a foundation model (GPAI provider), or calling one through an API to build a product (downstream provider or deployer)?
4. **Is there an EU nexus?** EU users, outputs used in the EU, or an EU establishment (Art. 2). Non-EU providers are in scope if the system or its output is used in the EU.
5. **Is it inside a regulated product?** Machinery, medical devices, toys, lifts, radio equipment and other Annex I legislation change both the route and the date.
6. **Size and sector?** SME and small mid-cap status lowers fine caps and unlocks sandboxes and simplified documentation; public bodies and credit or insurance deployers carry extra duties.

## Frameworks and tools

### Classification decision tree (run in this order)
1. **Is it an AI system?** Art. 3(1): machine-based, some autonomy, infers from input how to generate outputs. Use the Commission guidelines on the AI system definition (Feb 2025). Plain rule-based automation is usually out.
2. **Excluded?** Military, defence and national security; pure scientific R&D; personal non-professional use; most free and open-source systems that are not prohibited, high-risk or Art. 50 systems (Art. 2).
3. **Prohibited (Art. 5)?** If yes, stop: redesign or abandon.
4. **High-risk?** Art. 6(1): safety component of, or itself, an Annex I product needing third-party conformity assessment. Art. 6(2): an Annex III use case, unless the Art. 6(3) derogation applies.
5. **Transparency duty (Art. 50)?** Chatbots, synthetic content, deepfakes, emotion recognition or biometric categorisation.
6. **GPAI model?** Art. 53 duties; Art. 55 on top if it has systemic risk (presumed above 10^25 FLOPs training compute, Art. 51).
7. **Otherwise minimal risk:** only AI literacy (Art. 4) and voluntary codes.

### Prohibited practices (Art. 5, applicable since 2 Feb 2025)
| Art. 5(1) | Practice |
|---|---|
| (a) | Subliminal, manipulative or deceptive techniques that materially distort behaviour and cause or are likely to cause significant harm |
| (b) | Exploiting vulnerabilities due to age, disability or social or economic situation, with significant harm |
| (c) | Social scoring by public or private actors leading to detrimental treatment in unrelated contexts or disproportionate to the behaviour |
| (d) | Predicting a person's risk of committing a crime based solely on profiling or personality traits |
| (e) | Untargeted scraping of facial images from the internet or CCTV to build facial recognition databases |
| (f) | Emotion recognition in the workplace or education, except for medical or safety reasons |
| (g) | Biometric categorisation to infer race, political opinions, trade union membership, religious or philosophical beliefs, sex life or sexual orientation |
| (h) | Real-time remote biometric identification in publicly accessible spaces for law enforcement, except narrow listed cases with authorisation |

Use the Commission guidelines on prohibited practices (Feb 2025) for edge cases. The Digital Omnibus on AI reportedly adds a prohibition on systems generating non-consensual intimate imagery and child sexual abuse material from 2 Dec 2026; confirm against the final text.

### Annex III high-risk areas and the Art. 6(3) derogation
Annex III: biometrics (remote identification, categorisation, emotion recognition); critical infrastructure safety components; education and vocational training (admission, assessment, proctoring); employment (recruitment, screening, promotion, termination, task allocation, monitoring); access to essential services (public benefits, creditworthiness scoring, life and health insurance pricing, emergency call triage); law enforcement; migration, asylum and border control; administration of justice and democratic processes.
- **Art. 6(3):** an Annex III system is not high-risk if it only performs a narrow procedural task, improves a completed human activity, detects decision patterns without replacing human assessment, or does a preparatory task. **Never** available if the system profiles natural persons. The provider must document the assessment and still register the system (registration retained in simplified form by the 2026 Omnibus).
- Not in Annex III, whatever vendors claim: algorithmic trading, fraud detection for financial fraud (expressly carved out of the credit point), most marketing personalisation.

### Obligations by role
| Role (Art. 3) | Core duties |
|---|---|
| **Provider** of high-risk | Arts. 9–15 requirements (risk management, data governance, technical documentation per Annex IV, logging, instructions, human oversight, accuracy, robustness and cybersecurity); QMS (Art. 17); conformity assessment (Art. 43); EU declaration and CE marking (Arts. 47–48); registration (Art. 49); post-market monitoring (Art. 72); serious incident reporting (Art. 73: within 15 days, 10 days for a death, 2 days for widespread infringement or critical infrastructure disruption) |
| **Deployer** of high-risk | Use per instructions; assign competent human oversight; check input data relevance; monitor and report risks; keep logs at least six months; inform workers' representatives before workplace use; inform people subject to decisions (Art. 26); fundamental rights impact assessment only for public bodies, private bodies providing public services, and credit-scoring or life and health insurance deployers (Art. 27); explanations on request (Art. 86) |
| **Importer / distributor** | Verify conformity assessment, documentation, CE marking and authorised representative before placing on the market (Arts. 23–24) |
| **Any of them becomes a provider** | If they put their name or trademark on a high-risk system, make a substantial modification, or change the intended purpose so that it becomes high-risk (Art. 25) |
| **GPAI model provider** | Technical documentation (Annex XI); information for downstream providers (Annex XII); copyright policy honouring text-and-data-mining opt-outs; public summary of training content on the Commission template (Art. 53). Systemic risk adds evaluations, adversarial testing, incident reporting and cybersecurity (Art. 55). The GPAI Code of Practice (July 2025) is the main route to show compliance. Fine-tuners become GPAI providers only above a compute threshold (Commission GPAI guidelines, July 2025: roughly one third of the original training compute) |
| **All providers and deployers** | AI literacy (Art. 4); Art. 50 transparency where relevant |

### Timeline (as amended; flag date-sensitivity)
| Date | What applies |
|---|---|
| 1 Aug 2024 | Entry into force |
| 2 Feb 2025 | Definitions, AI literacy (Art. 4), prohibitions (Art. 5) |
| 2 Aug 2025 | GPAI obligations, governance, penalties regime, notified body rules |
| 2 Aug 2026 | Art. 50 transparency; Commission can fine GPAI providers (Art. 101); most remaining provisions |
| 2 Dec 2026 | Reported Omnibus grace period end for Art. 50(2) marking by generative systems already on the market before 2 Aug 2026 |
| 2 Aug 2027 | GPAI models placed on the market before 2 Aug 2025 must comply |
| 2 Dec 2027 | Annex III high-risk obligations (moved from 2 Aug 2026 by the Digital Omnibus on AI, Regulation (EU) 2026/1744, in force 27 Jul 2026) |
| 2 Aug 2028 | Annex I product-embedded high-risk obligations (moved from 2 Aug 2027) |

The delay was a proposal from November 2025 until adoption in July 2026. Older articles, vendor decks and even 2025 guidance still quote the original dates: correct them.

### AI literacy (Art. 4)
Applies to every provider and deployer, regardless of risk tier, since 2 Feb 2025. The 2026 Omnibus reportedly softened the wording to taking measures to support literacy rather than ensuring a sufficient level; check the final text. Either way, build role-based training: what the tool does, its limits, when to override, how to escalate. Keep evidence. Art. 99 has no dedicated fine tier for Art. 4, but regulators will read weak literacy into any other breach.

### Penalties (Art. 99, Art. 101)
Prohibited practices: up to €35m or 7% of worldwide annual turnover. Most other obligations: €15m or 3%. Incorrect information to authorities: €7.5m or 1%. GPAI providers: €15m or 3%, imposed by the Commission. For SMEs, the lower of the two amounts applies.

### Standards and tooling
ISO/IEC 42001:2023 (AI management system) and ISO/IEC 23894:2023 (AI risk management) support but do not confer presumption of conformity; harmonised standards from CEN-CENELEC JTC 21 do, once cited in the Official Journal (check status; they ran late). NIST AI RMF 1.0 is a useful non-EU crosswalk.

## Idea-generation moves

- **"Who is on the receiving end?"** List every person the output touches. A worker, student or applicant in the chain usually means Annex III.
- **"Can we design out of high-risk?"** Restrict the system to a preparatory or narrow procedural role (Art. 6(3)) and keep the human decision real, not rubber-stamped. Never valid where it profiles people.
- **"Whose name is on it?"** Trace the supply chain: GPAI model provider → system provider → deployer. Find where the user's rebranding or fine-tuning moves them up a role.
- **"Contract for the gaps."** Deployers depend on provider documentation; draft procurement clauses for instructions for use, logs, incident notice and Annex IV access.
- **"One inventory, many regimes."** Build one AI register that tags each system for AI Act tier, GDPR DPIA, DSA and sector rules.
- **"Literacy by role, not by slide deck."** Different training for builders, overseers, buyers and executives.

## Challenge and pitfalls

- **Treating emotion recognition as merely a transparency issue.** In workplaces and education it is prohibited.
- **Assuming FRIA applies to everyone.** Art. 27 covers specific deployers only; a DPIA under GDPR may still be needed.
- **Assuming the deployer role is light.** Art. 26 duties, worker information and GDPR overlap are real work.
- **Quoting pre-Omnibus dates** (2 Aug 2026 for Annex III) or treating the delay as a reason to pause: prohibitions, literacy, GPAI and Art. 50 already apply.
- **Calling a UK "AI Act".** The UK has no equivalent statute; it uses a principles-based, regulator-led approach. UK firms still fall under the EU Act if their output is used in the EU.
- **Ignoring substantial modification.** Retraining or repurposing a bought system can make the user the provider.
- **Red-team question:** "If a regulator asked tomorrow for your Art. 6(3) assessment, your AI literacy evidence and the instructions for use you received from your provider, what could you hand over?"

## Output shapes

- **AI system inventory:** system, owner, purpose, affected persons, role, tier, legal basis for tier, next deadline.
- **Classification memo:** one page per system walking the decision tree with article references and open questions for counsel.
- **Role × obligation matrix:** rows for each obligation, columns for provider, deployer, importer, distributor, with owner and evidence.
- **Readiness roadmap:** milestones keyed to the timeline table, with a "check current status" note dated to the session.
- **Mermaid flowchart** of the classification decision tree for the user's portfolio.

## Related references

`gdpr-compliance-frameworks.md` · `algorithmic-bias-detection.md` · `machine-learning-operations.md` · `iso-standards-compliance.md` · `digital-services-act.md`
