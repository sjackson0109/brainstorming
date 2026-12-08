# Machine Learning Operations (MLOps and LLMOps)

> **Load when:** taking ML or generative AI models from prototype to reliable production, or fixing ones already there: lifecycle and pipelines, MLOps maturity, feature stores, experiment tracking, model registry, deployment and monitoring for drift, LLM/GenAI evaluation, guardrails, prompt and RAG management, cost and latency, and model risk management.
> **Not for:** fairness measurement and mitigation method (→ `algorithmic-bias-detection.md`), whether the EU AI Act applies and which obligations bite (→ `eu-ai-act-compliance.md`), data platform and lakehouse design (→ `data-architecture.md`), general CI/CD and team practices (→ `devops-culture.md`), experiment design for online tests (→ `ab-testing-integration.md`), forecasting technique (→ `forecasting-and-prediction-models.md`).
> **Boundary:** regulatory classification and model-risk sign-off belong to the organisation's compliance, legal and model risk functions. Systems that decide on employment, credit, insurance, education or access to essential services are likely high-risk under the EU AI Act (Annex III) and regulated elsewhere: route there before designing. Do not help build emotion recognition in the workplace or education (prohibited in the EU since 2 Feb 2025).

## Opening questions

Ask one at a time; skip any already answered.

1. **What does the model decide, and what does a wrong prediction cost?** Who is harmed, and can a human catch it before it lands? This sets the rigour of evaluation, monitoring and governance.
2. **How often does the world change under the model?** Stable (document classification) or fast-moving (fraud, pricing, demand). This sets the retraining cadence and how much automation pays off.
3. **Classical ML, a fine-tuned model or a hosted foundation model behind prompts and retrieval?** The operational problems differ (see LLMOps below).
4. **How many models, and who maintains them?** One model by one data scientist does not need a platform; fifty models across teams do.
5. **Who gets paged when it goes wrong, and what do they do?** No on-call owner and no rollback path means it is not in production yet.
6. **Which regulation or internal policy applies?** Bank model risk rules, EU AI Act role and risk tier, sector regulators, ISO/IEC 42001 certification ambitions.

## Frameworks and tools

### Lifecycle (use as a checklist of hand-offs)
Problem framing and success metric → data sourcing and validation → feature engineering → training and experiment tracking → evaluation (offline, against a baseline and slices) → registration and approval → deployment (shadow, canary, A/B) → monitoring → retraining or retirement. For each arrow, ask: who owns it, what artefact passes, and what is checked automatically.

### MLOps maturity (Google Cloud, "MLOps: continuous delivery and automation pipelines in machine learning")

| Level | What it looks like | Move up when |
|---|---|---|
| **0: manual** | Notebooks, manual hand-off of a model file, rare releases | More than a couple of models, or data changes faster than you retrain by hand |
| **1: ML pipeline automation** | Automated, repeatable training pipeline; continuous training on new data; feature store and metadata tracking | Many pipelines, frequent changes to pipeline code itself |
| **2: CI/CD pipeline automation** | Pipelines themselves are built, tested and deployed through CI/CD | You run an ML platform for many teams |

Recommend the lowest level that meets the change rate and risk. Pair with **The ML Test Score** (Breck et al., 2017) as a rubric (data tests, model tests, infrastructure tests, monitoring tests) and **"Hidden Technical Debt in Machine Learning Systems"** (Sculley et al., NeurIPS 2015) for smells: glue code, pipeline jungles, undeclared consumers, feedback loops, entanglement.

### Components: decide whether you need each
- **Experiment tracking:** parameters, code version, data version, metrics per run (MLflow, Weights & Biases or the cloud platform's equivalent). Needed as soon as more than one person trains models.
- **Feature store:** shared, versioned features with point-in-time correct training data and the same logic online and offline (Feast, Vertex AI Feature Store, SageMaker Feature Store, Databricks). Worth it when features are reused across models or training/serving skew has bitten; overkill for one batch model.
- **Model registry:** versions, lineage to data and code, stage (candidate, approved, production, retired), approver, model card. Platforms: MLflow, Vertex AI Model Registry, Amazon SageMaker AI, Azure Machine Learning.
- **Documentation:** **model cards** (Mitchell et al., 2019) and **datasheets for datasets** (Gebru et al.). These double as evidence for AI Act technical documentation and model risk validation.
- Prefer method over tools; pick tooling that matches the existing cloud and skills. Legacy names to correct: "Google AI Platform" is now **Vertex AI**; AutoML on AWS is **SageMaker Autopilot**, whose UI moved into **SageMaker Canvas** (late 2023).

### Deployment patterns
Batch scoring (simplest, often enough), online API, streaming, edge. Release with **shadow mode** (score in parallel, act on nothing), then **canary**, then **A/B** against the incumbent on the business metric. Always keep a rollback to the previous model or a rules-based fallback.

### Monitoring matrix

| Signal | What to watch | Typical response |
|---|---|---|
| Data quality | Schema breaks, nulls, out-of-range values | Block scoring or fall back |
| Data drift | Input distribution shift (PSI, KS test, embedding drift) | Investigate; retrain if performance drops |
| Concept drift | Relationship between inputs and outcome changes | Retrain, re-feature or re-frame |
| Model performance | Accuracy, calibration, per-slice metrics once labels arrive | Roll back or retrain |
| Fairness | Metric gaps across groups (→ `algorithmic-bias-detection.md`) | Escalate to model owner and risk |
| Business KPI | Conversion, losses, complaints, override rate | Product decision |
| Operational | Latency, errors, cost per prediction | Scale, optimise or cache |

Note label delay: when outcomes arrive weeks later, drift metrics are leading indicators and performance metrics are lagging.

### LLMOps: generative AI in production
- **Evaluation first.** Build a versioned evaluation set from real tasks (including hard and adversarial cases) before tuning prompts. Combine automated checks (exact match, schema validity, groundedness, LLM-as-judge with spot human review to calibrate it) with human rating on a sample. Re-run on every prompt, model or retrieval change; treat it as a regression suite.
- **Prompt and configuration management:** version prompts, system instructions, tool definitions, model versions and parameters together; release them like code with review and rollback.
- **RAG quality:** evaluate retrieval (recall of the right passages) separately from generation (faithfulness to retrieved text, answer relevance). Most RAG failures are retrieval, chunking or stale-index failures.
- **Guardrails:** input and output filtering, PII redaction, grounding checks, tool-permission limits and human approval for consequential actions. Threat-model with the **OWASP Top 10 for LLM Applications (2025)** and, for agents, the **OWASP Top 10 for Agentic Applications (2026 edition)**: prompt injection, sensitive data disclosure, excessive agency, tool misuse.
- **Observability:** trace each request (prompt, retrieved context, tool calls, output, latency, tokens, cost) with privacy controls; sample for human review.
- **Cost and latency budgets:** set a target cost and p95 latency per task; levers include smaller or routed models, caching, shorter context, batching. Provider model deprecations are routine: plan for re-evaluation when a model version is retired.

### Model risk management
- **US banking:** Fed **SR 26-2** "Revised Guidance on Model Risk Management" (17 Apr 2026, issued jointly with the OCC and FDIC) superseded **SR 11-7** and SR 21-8. It takes a materiality-based approach and is described as most relevant to banking organisations over $30 billion in assets; core expectations remain sound development, documentation, independent validation, ongoing monitoring, governance and third-party model oversight. Older material citing SR 11-7 is out of date.
- **UK banking:** PRA **SS1/23** model risk management principles (effective May 2024).
- **NIST AI RMF 1.0** (Jan 2023): Govern, Map, Measure, Manage, with the **Generative AI Profile (NIST AI 600-1, July 2024)**. NIST has said the RMF is being revised; check for a new version.
- **ISO/IEC 42001:2023:** certifiable AI management system; useful when customers ask for assurance (→ `iso-standards-compliance.md`).
- **EU AI Act** (Regulation (EU) 2024/1689): high-risk providers need risk management, data governance, technical documentation, automatic logging, human oversight, accuracy and robustness, and post-market monitoring, much of which an MLOps platform can evidence. Annex III dates moved in 2026; check current timelines in `eu-ai-act-compliance.md`.

## Idea-generation moves

- **"Ship the baseline first."** A heuristic or simple model in production with monitoring beats a perfect model in a notebook; it also sets the bar.
- **"What would make us roll back?"** Write the rollback criteria before the launch criteria.
- **"Trace one prediction end to end."** From raw data to the decision it influenced; every untraceable step is a debt item.
- **"Eval set before prompt."** For any GenAI idea, write twenty real test cases first; they often change the design.
- **"Who is the human in the loop, really?"** Measure override and rubber-stamp rates rather than assuming oversight works.
- **"Retire a model."** Ask which production models nobody would miss; each one carries monitoring and risk cost.

## Challenge and pitfalls

- **Platform before problem:** buying a full MLOps stack for two models.
- **Training/serving skew:** features computed differently offline and online.
- **Aggregate metrics only:** good average accuracy hiding failure on a segment.
- **Data leakage** in evaluation (future information, duplicates across train and test) inflating offline results.
- **Feedback loops:** the model's own decisions shaping its future training data (credit, policing, recommendations).
- **LLM demos mistaken for products:** no eval set, no cost model, no injection testing.
- **Governance as paperwork:** model cards written after launch and never updated.
- **Challenge the premise:** "Does this need a model at all? What would a rule, a lookup or a better form achieve?"
- **Red-team question:** "If the input data silently shifted tomorrow, how many days until someone noticed, and who would that be?"

## Output shapes

- **Mermaid pipeline diagram:** data → validation → features → training → evaluation → registry → deployment → monitoring → retraining trigger, with owners on each node.
- **Monitoring matrix** (table above) filled per model, with thresholds and named responders.
- **Maturity assessment:** current Google level, ML Test Score gaps, next three investments.
- **Model card / model inventory entry:** purpose, owner, data, metrics by slice, limitations, risk tier, approval, review date.
- **LLM evaluation plan:** task, eval set source and size, metrics, judge method, pass thresholds, cost and latency budgets, red-team cases.

## Related references

`algorithmic-bias-detection.md` · `eu-ai-act-compliance.md` · `data-architecture.md` · `devops-culture.md` · `ab-testing-integration.md` · `iso-standards-compliance.md`
