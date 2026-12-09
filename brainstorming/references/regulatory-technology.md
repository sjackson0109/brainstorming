# Regulatory Technology (RegTech)

> **Load when:** choosing, designing or challenging technology for compliance work (AML/KYC, sanctions screening, transaction monitoring, regulatory reporting, regulatory change management, trade surveillance), building a RegTech product, or exploring SupTech from the supervisor's side.
> **Not for:** the substance of DORA ICT-risk obligations (→ `dora-resilience.md`), AI Act classification and duties (→ `eu-ai-act-compliance.md`), GDPR programme design (→ `gdpr-compliance-frameworks.md`), ML pipelines in general (→ `machine-learning-operations.md`), enterprise risk methods (→ `risk-management-frameworks.md`), AML/CFT programme design itself (→ `anti-money-laundering.md`).
> **Boundary:** not legal or compliance advice. Regulatory dates below were checked in December 2026 and several have moved before; tell the user to confirm current status with the regulator or counsel before committing to a plan.

## Opening questions

Ask one at a time; each changes the recommendation.

1. **Which side are you on?** A regulated firm buying or building tools, a RegTech vendor, a supervisor (SupTech), or an adviser. Vendors are usually not the regulated party, but their clients' obligations flow to them through contracts (DORA Art. 30, outsourcing rules).
2. **Which regime, regulator and entity type?** For example, EU credit institution vs UK payments firm vs US bank. Licence type and size decide which rules apply and when.
3. **Which obligation hurts most: volume, change rate or evidence?** Too many alerts, too many rule changes to track, or being unable to prove to a supervisor what was done and why.
4. **What does the regulator think about ML in this area?** Some supervisors expect explainable models and documented validation; some processes are still rule-based by expectation.
5. **What data do you actually have?** Customer, transaction, reference and lineage quality decide what any tool can achieve.

## Frameworks and tools

### Regulatory anchors to check (status at December 2026; flag date-sensitivity)

| Area | Settled position | Still moving |
|---|---|---|
| **EU AML package** | AMLA (Reg. (EU) 2024/1620) has applied since 1 Jul 2025, based in Frankfurt. The **AMLR** (Reg. (EU) 2024/1624), a single EU rulebook, applies from **10 Jul 2027** (football agents and clubs from 10 Jul 2029). **AMLD6** (Dir. (EU) 2024/1640) must mostly be transposed by 10 Jul 2027. | AMLA is expected to select up to about 40 cross-border entities in 2027 for direct supervision from 2028. AMLA technical standards (CDD, monitoring) are still being finalised; tools must track them. |
| **DORA** | Reg. (EU) 2022/2554 has applied since **17 Jan 2025**. It covers ICT risk, incident reporting, testing, third-party risk and the register of information. RegTech vendors are often ICT third-party service providers. | Level 2 standards and supervisory practice are still maturing. See `dora-resilience.md`. |
| **Basel 3.1 (EU)** | CRR3 (Reg. (EU) 2024/1623) has applied mostly since **1 Jan 2025**. The output floor phases in to 2030. **FRTB** market-risk rules were deferred to **1 Jan 2027** (Delegated Reg. (EU) 2025/1496). | In June 2026 the Commission adopted a further delegated act with temporary market-risk relief for three years from 1 Jan 2027, subject to scrutiny. Check its status. |
| **Basel 3.1 (UK)** | PRA **PS1/26** (Jan 2026): most rules apply from **1 Jan 2027**. FRTB internal models from **1 Jan 2028**. Transitional arrangements end on 1 Jan 2030. | — |
| **Basel III endgame (US)** | Agencies re-proposed it in March 2026 and withdrew the 2023 proposal. | No final rule confirmed. Do not quote US dates. |
| **Model risk** | UK **PRA SS1/23** (effective 17 May 2024, for banks with internal-model approval). US **SR 26-2** (Apr 2026) superseded SR 11-7 and SR 21-8. It is principles-based, mainly relevant above $30bn in assets, and **excludes generative and agentic AI** from scope. | US guidance on generative AI is pending. |
| **EU AI Act** | Annex III lists creditworthiness and credit scoring, and life and health insurance pricing, as high-risk, but **explicitly excludes AI used to detect financial fraud**. | The Digital Omnibus on AI (Reg. (EU) 2026/1744) moved Annex III high-risk obligations to **2 Dec 2027**. See `eu-ai-act-compliance.md`. |
| **Crypto** | MiCA has applied fully since 30 Dec 2024. Transfer-of-funds "travel rule" applies to crypto transfers. | National transitional periods for existing crypto-asset service providers ended by 1 Jul 2026 at the latest. |

### Obligations register → control → evidence map
Use this as the backbone of any RegTech business case.
1. Break each regulation into atomic obligations (article and paragraph, "must" or "must not", who it applies to).
2. Map each obligation to a control, its owner, the system that operates it, and the **evidence** it leaves.
3. Mark controls as manual, rule-automated or model-driven. Automation candidates are high-volume, rule-stable and evidence-heavy controls.
4. Add a change feed: who reads new rules, who decides impact, and how the register updates. Without an owner, a feed is noise.

### Alert-funnel economics (AML, sanctions, surveillance)
Model **alerts → triaged → investigated → escalated → reported (SAR/STR)**, with volume, handling time and cost per stage. Improvements should move the yield at the right stage, for example cutting false positives at triage without lowering true-positive recall. Always measure **below-the-line testing** (sampling just under thresholds) before raising thresholds.

### Explainability and model governance for compliance ML
- Give each model an **inventory entry**, tier, owner, intended use and limits (SS1/23 principles are a good template even outside UK banking).
- Produce **reason codes** per alert or decision that an investigator and a supervisor can read. Use SHAP-style attributions as support, not as the explanation itself.
- **Validate independently:** back-testing, stability, bias and drift monitoring, challenger models, and documented overrides.
- Keep **a human in the loop for adverse outcomes** (exit, SAR filing, credit refusal). Do not promise "automatic compliance correction"; supervisors hold the firm accountable for outputs.
- Treat data lineage as part of the model. BCBS 239 (2013) principles apply to risk data aggregation for systemically important banks.

### Build, buy or partner scorecard
Criteria: regulatory fit (jurisdictions, rule coverage), explainability and audit trail, data and integration effort, configurability without the vendor, model validation support, exit and portability, vendor resilience and DORA or outsourcing status, total cost over 3–5 years, and reference supervisors' experience. Weight the criteria before demos, not after.

### SupTech (the supervisor's side)
Examples: the Bank of England, FCA and industry's Transforming Data Collection programme; the BIS Innovation Hub's Project Aurora (2023) on network analytics for money laundering; the FATF's 2021 report on new technologies for AML/CFT. Useful to vendors as signals of what supervisors will be able to see, and therefore what firms must be able to explain.

## Idea-generation moves

- **"Which obligation produces the most evidence work per hour of judgement?"** That is the first automation target.
- **Shift from detection to prevention.** Ask which alerts could be avoided by better onboarding data or product design.
- **"Explain it to the examiner."** Draft the paragraph you would give a supervisor about why a model did not alert on a given customer. If you cannot write it, the design is not ready.
- **Network over transactions.** Entity resolution and network analytics often find more than per-transaction rules.
- **"One rule change, end to end."** Trace a recent regulatory change from publication to the deployed control and time each step.
- **For vendors:** "Which future rule (AMLR, AMLA standards, FRTB) makes clients' current tools obsolete?"

## Challenge and pitfalls

- **Black-box AML or credit models.** Supervisors expect documented rationale and validation. Ask how an investigator explains a no-alert decision.
- **Optimising alert volume, not outcomes.** Fewer alerts can mean lost detection. Insist on recall tests and below-the-line sampling.
- **Reg-change feeds without ownership.** Subscriptions do not equal compliance; somebody must decide impact.
- **Wrong regime or date.** Old "Basel III compliance", AMLD5 or SR 11-7 framing is out of date. Check which rule the user's region actually applies, and when.
- **Assuming the vendor is regulated.** Usually the client is; vendors carry obligations by contract (DORA, outsourcing, AI Act provider duties).
- **Red-team question:** "If a regulator asked tomorrow for every alert we closed last quarter and why, how long would it take, and would the answers match the model's logic?"

## Output shapes

- **Obligations register extract:** obligation, source article, applies to, control, owner, system, evidence, automation status.
- **Alert funnel:** a stage table with volumes, conversion rates and cost per stage, plus the target state.
- **Vendor scorecard:** weighted criteria × candidates, with evidence notes.
- **Model card for each compliance model:** purpose, data, features, limits, validation results, reason codes, owner, review date.
- **Regulatory timeline:** a Mermaid gantt of the relevant dates above, marked "settled" or "check status".

## Related references

`dora-resilience.md` · `eu-ai-act-compliance.md` · `gdpr-compliance-frameworks.md` · `machine-learning-operations.md` · `risk-management-frameworks.md` · `anti-money-laundering.md`
