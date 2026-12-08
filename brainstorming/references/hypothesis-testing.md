# Hypothesis Testing and Evidence-Based Decisions

> **Load when:** turning a belief into a falsifiable hypothesis, deciding what evidence would settle it, interpreting p-values, effect sizes and confidence intervals, appraising the quality of evidence behind a claim, or running an evidence-based management decision.
> **Not for:** designing and reading online A/B tests in detail (→ `ab-testing-integration.md`), updating probabilities as evidence arrives (→ `bayesian-strategy-updating.md`), quantitative forecasts (→ `forecasting-and-prediction-models.md`), startup build–measure–learn loops (→ `lean-startup-methodology.md`), recording decisions and reviewing them later (→ `decision-tracking.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What exactly do you believe, and what decision depends on it?** A hypothesis with no decision attached is trivia.
2. **What would you expect to see if you were wrong?** If nothing could count against it, it is not yet testable.
3. **What evidence do you already have, and where did it come from?** Your own data, published research, expert judgement, stakeholder views, a vendor report or a remembered statistic.
4. **How big an effect matters?** The smallest difference that would change the decision.
5. **What is the base rate?** How often does this kind of thing work for comparable organisations or projects?
6. **What is the cost of being wrong each way?** Acting on a false positive versus missing a real effect decides how much evidence is enough.

## Frameworks and tools

### Writing a falsifiable hypothesis
A hypothesis is testable when it names a population, a change, a measurable outcome, a direction and a size, and could be shown false by a feasible observation.

**Hypothesis card** (combines the Lean UX "we believe… we'll know we're right when…" format from Gothelf and Seiden with Strategyzer's Test Card from Bland and Osterwalder, *Testing Business Ideas*, 2019):

| Field | Example |
|---|---|
| We believe that… | SMB customers churn because onboarding takes too long |
| So if we… | cut onboarding from 14 to 3 days for new SMB accounts |
| We will know we are right when… | 90-day logo churn falls by ≥3 points versus control |
| We will know we are wrong when… | churn changes by <1 point, or the CI rules out a 3-point fall |
| Test and sample | randomised rollout, ~2,000 new accounts, 90 days |
| Evidence strength | weak (survey) / medium (behavioural) / strong (randomised) |

Afterwards fill a **learning card**: we believed… we observed… we learned… therefore we will…

### Prioritising which assumption to test: assumption mapping
Plot each assumption on **importance** (does the idea fail if it is false?) × **evidence** (how much do we already have?). Test the important, low-evidence quadrant first (David J. Bland's assumption mapping). Sort assumptions into desirability, feasibility and viability.

### Null and alternative, p-values and the ASA statement
- H₀ is usually "no effect"; H₁ is the effect you care about. Decide the test, α and sample size before collecting data.
- The p-value is the probability of data at least as extreme as observed **if H₀ and all model assumptions were true**. It is not the probability that H₀ is true, nor the probability the result is a fluke.
- The American Statistical Association's 2016 statement (Wasserstein and Lazar, *The American Statistician*) sets six principles: p-values indicate incompatibility with a model; they do not measure the probability a hypothesis is true; decisions should not rest only on crossing a threshold; proper inference needs full reporting and transparency; a p-value does not measure effect size or importance; and alone it is not a good measure of evidence. Apply these when anyone says "p < 0.05, so it works".

### Effect sizes and confidence intervals
- Always report the effect size in decision units (percentage points, £ per customer, days saved) with a 95% confidence interval.
- Read the interval against the decision threshold: entirely above it → act; straddling it → uncertain, get more data or decide on other grounds; entirely below → stop.
- Statistical significance is not practical significance: a large sample makes trivial effects "significant".
- For standardised comparisons, Cohen's d or odds ratios help, but Cohen's "small/medium/large" labels are context-free conventions, not benchmarks.

### Multiple comparisons and researcher degrees of freedom
- Testing 20 metrics or segments at α = 0.05 gives about one false positive by chance. Correct with Holm–Bonferroni (controls family-wise error) or Benjamini–Hochberg (controls the false discovery rate; better for many exploratory metrics).
- The "garden of forking paths" (Gelman and Loken): flexible choices about exclusions, metrics and subgroups inflate false positives even without deliberate fishing.
- **HARKing** (Kerr, 1998): hypothesising after results are known. Label post-hoc findings as exploratory.

### Pre-registration checklist
Write down before data collection (an internal doc, or OSF/AsPredicted for research): hypothesis and direction; primary outcome; sample size and how it was chosen; stopping rule; exclusion rules; analysis method; secondary and exploratory outcomes, labelled as such.

### Evidence-based management: the six As
The Center for Evidence-Based Management (CEBMa; Barends, Rousseau and Briner, 2014) describes evidence-based practice as combining four sources: **scientific literature, organisational data, practitioner expertise and stakeholder values and concerns**. Run the cycle:

1. **Ask:** turn the issue into an answerable question (problem, intervention, comparison, outcome).
2. **Acquire:** gather evidence from all four sources, not only the one that agrees.
3. **Appraise:** judge trustworthiness and relevance of each item.
4. **Aggregate:** weigh and combine.
5. **Apply:** fold the evidence into the decision.
6. **Assess:** evaluate the outcome and feed it back.

### Appraising evidence quality
Rough hierarchy for causal claims (strongest first): systematic reviews and meta-analyses of randomised studies → randomised controlled trials and A/B tests → controlled before-and-after, difference-in-differences, natural experiments → cohort and case-control studies → cross-sectional surveys and correlations → case studies, expert opinion, anecdotes. Consultancy and vendor surveys usually sit near the bottom unless they publish method, sample and questions.

**GRADE** (Grading of Recommendations, Assessment, Development and Evaluation, used in health) rates certainty as high, moderate, low or very low. Randomised evidence starts high, observational evidence starts low; downgrade for risk of bias, inconsistency, indirectness, imprecision and publication bias; upgrade for large effects, dose–response and when plausible confounding would reduce the effect. Borrow its logic for business evidence even when the formal scheme does not fit.

Quick appraisal questions: Who funded it? Was there a comparison group? How big was the sample, and how were people selected? Was it replicated? Does the population resemble ours? Is the outcome the one we care about?

### Label what Claude knows
When brainstorming, tag each claim as **verified** (sourced, checked), **recalled** (from training, unverified; statistics especially), **inferred** (reasoned from other facts) or **assumed** (a working premise). Never present a recalled statistic as fact; tell the user to check it.

### Base rates and reference classes
Before judging a specific case, ask how often similar cases succeed (reference-class forecasting, from Kahneman and Tversky's work and Flyvbjerg's application to projects). Start from the base rate, then adjust for specific evidence; see `bayesian-strategy-updating.md` for how far to adjust.

## Idea-generation moves

- **Kill criteria first.** "What result next month would make us stop?" Write it before testing.
- **Cheapest discriminating test.** Ask which observation would best separate "true" from "false" for the lowest cost; often an interview, a fake door or existing data beats a new study.
- **Rival hypotheses.** For any observed pattern, list three other explanations (chance, selection, confounding, reverse causation, measurement change) and the evidence that would rule each out.
- **Triangulate.** Seek three independent sources (different methods, different owners) before treating a claim as established.
- **Steelman the null.** Argue as well as possible that nothing happened.
- **Survivorship check.** "Who tried this and failed, and why don't we hear about them?"

## Challenge and pitfalls

- **Challenge the premise:** is a formal test needed? When a decision is cheap and reversible, act and monitor; reserve rigour for costly or irreversible choices.
- **Unfalsifiable framing:** "customers want a better experience" cannot fail. Push for a number and a deadline.
- **Absence of evidence read as evidence of absence:** an underpowered null result says little.
- **Correlation presented as cause**, especially from dashboards and surveys.
- **Simpson's paradox:** aggregate and segment trends can reverse; check the split by major segments.
- **Regression to the mean:** interventions applied after an extreme bad period will "work" anyway. Use a control group.
- **Single-study and press-release evidence:** headline findings often shrink or fail on replication.
- **Authority and vendor bias:** a famous firm's survey is not a controlled study.
- **Red-team question:** "If we had found the opposite result, would we have explained it just as confidently?"

## Output shapes

- **Hypothesis card and learning card** (tables above).
- **Assumption map:** 2×2 of importance × evidence with the next test named for each top-right item.
- **Claim–evidence table:** claim | evidence | source type | quality (GRADE-style rating) | gaps | what would change our view.
- **Pre-registration note:** one page, dated, before data collection.
- **Evidence summary for a decision:** question, findings from each of the four CEBMa sources, overall certainty, recommendation, review date.

## Related references

`ab-testing-integration.md` · `bayesian-strategy-updating.md` · `lean-startup-methodology.md` · `decision-tracking.md` · `domain-expert-integration.md`
