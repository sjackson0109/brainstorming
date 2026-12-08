# Algorithmic Bias Detection

> **Load when:** testing, auditing or mitigating unfair outcomes from a model, score or automated decision system: choosing fairness metrics, finding where bias enters, planning a bias audit, or meeting legal duties on discrimination in automated decisions.
> **Not for:** EU AI Act classification, roles and full compliance programme (→ `eu-ai-act-compliance.md`), model deployment, monitoring and pipeline tooling (→ `machine-learning-operations.md`), lawful basis and DPIAs for personal data (→ `gdpr-compliance-frameworks.md`), workforce diversity programmes and pay gaps (→ `diversity-inclusion.md`), hiring process design (→ `talent-acquisition.md`), whether to build the system at all on ethical grounds (→ `ethical-decision-making.md`).
> **Boundary:** this is not legal advice. Discrimination law differs by jurisdiction, and some mitigations (group-specific thresholds) can themselves be unlawful. Send employment, credit, housing, insurance and public-sector uses for legal review.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision does the system make or inform, about whom, and what happens to people on each side of it?** A loan refusal, a missed diagnosis and a fraud flag have different harms, so different errors matter.
2. **Which groups could be treated unfairly, and do you hold (or may you lawfully process) the attribute data to check?** No attribute data means proxies, inference or a separate audit dataset.
3. **What is the ground-truth label, and is it itself biased?** Arrest is not offending; past hiring is not job performance; healthcare cost is not health need.
4. **Do base rates differ between groups?** If they do, the fairness metrics conflict (see below) and someone must choose.
5. **Where is it deployed, and what jurisdiction's law applies?** EU AI Act high-risk area, NYC hiring, UK public sector, US credit.
6. **Who acts on the output, and can they override it?** Human review changes where bias shows up.

## Frameworks and tools

### Where bias enters: lifecycle map
Use Suresh and Guttag's framework ("A Framework for Understanding Sources of Harm Throughout the Machine Learning Life Cycle", 2021) to walk the pipeline and ask where each harm could arise:

| Source | Question to ask | Example |
|---|---|---|
| Historical | Does the world the data reflects already encode inequality? | Past hiring favoured one group |
| Representation | Are some groups under-sampled or missing? | Face datasets skewed to lighter skin (Buolamwini and Gebru, *Gender Shades*, 2018) |
| Measurement | Is the label or feature a poor proxy for what matters? | Cost used as proxy for health need (Obermeyer et al., *Science*, 2019) |
| Aggregation | Does one model fit groups whose patterns differ? | Clinical thresholds that differ by population |
| Learning | Does the objective trade minority accuracy for average accuracy? | Optimising overall accuracy |
| Evaluation | Does the benchmark represent the deployed population? | Test set from a different region |
| Deployment | Is it used for something other than designed, or does it change behaviour? | Risk score used for sentencing; feedback loops in predictive policing |

**NIST SP 1270** (*Towards a Standard for Identifying and Managing Bias in Artificial Intelligence*, March 2022) adds a useful three-way split: **systemic**, **statistical/computational** and **human-cognitive** bias. Use it to stop the conversation collapsing into "just fix the data". Pair with the NIST AI RMF 1.0 (Jan 2023) "Measure" and "Manage" functions.

### Fairness metrics: pick deliberately
Let Y be the true outcome, Ŷ the prediction, A the group.

| Metric | Condition | Use when |
|---|---|---|
| **Demographic (statistical) parity** | P(Ŷ=1 \| A=a) equal across groups | Selection rates themselves matter (e.g. allocation), labels untrustworthy |
| **Impact ratio / four-fifths rule** | Lowest group selection rate ÷ highest ≥ 0.8 | US employment screening convention (EEOC Uniform Guidelines, 1978); a rule of thumb, not a safe harbour. Required reporting under NYC LL144 |
| **Equalised odds** | Equal true-positive and false-positive rates across groups | Errors in both directions harm people |
| **Equal opportunity** | Equal true-positive rates | Missing deserving people is the main harm |
| **Predictive parity / calibration** | P(Y=1 \| Ŷ, A=a) equal across groups | A score must mean the same thing for everyone (credit, clinical risk) |
| **Individual fairness** | Similar individuals get similar outputs | A defensible similarity measure exists (rare) |
| **Counterfactual fairness** | Output unchanged if the protected attribute had differed, via a causal model | You can defend a causal graph |

### The incompatibility results (the point experts check)
- **Kleinberg, Mullainathan and Raghavan** ("Inherent Trade-Offs in the Fair Determination of Risk Scores", 2016): calibration within groups and balance for the positive and negative classes cannot all hold at once, except with equal base rates or a perfect predictor.
- **Chouldechova** (2017): if prevalence differs between groups, a score with equal predictive value cannot also have equal false-positive and false-negative rates.
- The ProPublica–Northpointe COMPAS dispute (2016) is the canonical case: both sides were right about different metrics.
- **So:** fairness is a choice about which error to equalise and who bears the cost. Make the choice explicit, record who made it and why, and revisit it with affected stakeholders.

### Audit method
1. **Define the decision and harms** (opening questions), and the groups including intersections (e.g. older women, not just age and sex separately); check sample sizes per cell.
2. **Choose metrics and tolerances** before seeing results, tied to the harm analysis and legal tests.
3. **Disaggregate performance:** confusion matrix, selection rates, calibration curves and error rates per group, with confidence intervals.
4. **Probe causes:** feature importance by group, proxy detection (how well can features predict the protected attribute?), label audit.
5. **Mitigate** at the right stage: pre-processing (reweighting, resampling, better labels), in-processing (fairness constraints, e.g. reductions approach), post-processing (threshold adjustment; legal caveat below). Re-measure accuracy and every chosen metric after mitigation.
6. **Document:** model cards (Mitchell et al., 2019), datasheets for datasets (Gebru et al., 2018/2021), audit report with decisions and residual risk.
7. **Monitor in production:** drift by group, override rates, complaints, outcome follow-up. Hand to `machine-learning-operations.md` for pipelines.
For internal audits, Raji et al.'s SMACTR framework (2020: Scoping, Mapping, Artefact collection, Testing, Reflection) is a usable structure. Independent external audits carry more weight with regulators and the public.

### Tools (verify versions at use)
- **Fairlearn** (Python; community project begun at Microsoft): metrics by group (`MetricFrame`) and mitigation; actively released through 2026.
- **AI Fairness 360** (IBM origin, Linux Foundation AI & Data): broad metric and mitigation library; check recent release activity before relying on it.
- **Aequitas** (Carnegie Mellon / Data Science for Social Good): audit-oriented reports; extended as Aequitas Flow (2024). Check maintenance status.
- Tools compute metrics; they do not choose them. Do not let a toolkit's defaults decide your fairness definition.

### Law and regulation (dated; check current status)
- **EU AI Act** (Regulation (EU) 2024/1689): Art. 10 data governance for high-risk systems requires examining datasets for possible biases and taking measures to detect, prevent and mitigate them. Processing special-category data for bias detection was allowed narrowly under Art. 10(5); the Digital Omnibus on AI (Regulation (EU) 2026/1744) adds Art. 4a extending this, with strict-necessity and safeguard conditions. Annex III high-risk obligations (including employment, credit scoring, essential services) apply from **2 Dec 2027**, Annex I product-embedded from 2 Aug 2028. Art. 5 prohibitions (e.g. emotion recognition in workplaces and education) already apply. Route to `eu-ai-act-compliance.md`.
- **NYC Local Law 144** (enforced since 5 July 2023): employers and agencies using automated employment decision tools need an independent bias audit within the past year, published summary results (impact ratios by sex and race/ethnicity and intersections), and candidate notice. A December 2025 NY State Comptroller audit found DCWP enforcement weak; expect more scrutiny.
- **Other US:** Colorado's AI Act (SB 24-205) was delayed to 30 June 2026 with further amendment expected; check current status. Federal agencies were directed in 2025 to deprioritise disparate-impact enforcement, but state law and private claims remain.
- **UK Equality Act 2010:** indirect discrimination (s19) occurs when a neutral rule disadvantages a protected group and cannot be justified as a proportionate means of achieving a legitimate aim; this is the usual route for algorithmic harm. Using the protected characteristic directly (e.g. different thresholds per group) risks direct discrimination (s13), which generally cannot be justified. Public bodies also carry the Public Sector Equality Duty (s149).
- **ICO** *Guidance on AI and data protection* (fairness chapter restructured, distinguishing data-protection fairness, algorithmic fairness, bias and discrimination), plus updated automated decision-making guidance following the Data (Use and Access) Act 2025 (consulted on in 2026). Check the ICO site for final versions.

## Idea-generation moves

- **"Whose error is it?"** For each error type, name who pays for a false positive and who pays for a false negative.
- **Swap the label.** Ask what a less biased target variable would be (health need instead of cost; job performance instead of past hiring).
- **Proxy hunt.** Try to predict the protected attribute from the features; anything that succeeds is a proxy to examine.
- **Intersection sweep.** Look at the smallest subgroups you can measure reliably; averages hide the worst-served.
- **Fix the process, not the model.** Could a human step, an appeal route or a different decision design remove the harm more cheaply?
- **Challenge the premise:** "Should this decision be automated at all? Is a model being used to make a contested judgement look objective?"

## Challenge and pitfalls

- **Fairness through unawareness.** Dropping the protected attribute does not remove bias; proxies (postcode, name, school, career gaps) carry it.
- **One metric declared "the" fairness test.** The incompatibility results mean you are choosing a trade-off; say so.
- **Too-small subgroups.** Ratios on twenty people are noise; report intervals and minimum cell sizes.
- **Mitigating without re-measuring.** Post-processing can fix one metric and break another, or accuracy for everyone.
- **Audit once, deploy forever.** Populations, policies and feedback loops change; schedule re-audits.
- **Treating legal minimums as fairness.** Passing a four-fifths test does not show the system is fair or lawful elsewhere.
- **Collecting sensitive data without a lawful basis.** Bias testing needs a lawful basis and safeguards under GDPR/UK GDPR.
- **Red-team question:** "If a journalist with our data picked the group we checked least, what would the headline be?"

## Output shapes

- **Lifecycle bias map:** stage × source × risk × check × owner (table above).
- **Fairness metric decision record:** harms, chosen metrics and tolerances, trade-off accepted, who decided, review date.
- **Disaggregated results table:** group and intersection, n, selection rate, impact ratio, TPR, FPR, calibration, with intervals.
- **Audit report:** scope, data, methods, findings, mitigations, residual risk, monitoring plan; model card attached.
- **Monitoring sheet:** metric, threshold, frequency, owner, action on breach.

## Related references

`eu-ai-act-compliance.md` · `machine-learning-operations.md` · `gdpr-compliance-frameworks.md` · `ethical-decision-making.md` · `diversity-inclusion.md`
