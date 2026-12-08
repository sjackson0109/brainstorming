# A/B Testing and Online Controlled Experiments

> **Load when:** turning an idea into an online controlled experiment (A/B, A/B/n, multivariate, bandit), sizing it, choosing metrics, reading results or building an experimentation programme or platform.
> **Not for:** framing hypotheses, p-values, evidence quality in general (→ `hypothesis-testing.md`), updating beliefs and priors outside a test (→ `bayesian-strategy-updating.md`), cheap pre-product validation such as smoke tests and concierge MVPs (→ `lean-startup-methodology.md`), qualitative research on why users behave as they do (→ `user-research.md`).
> **Boundary:** experiments on people raise consent, data protection and harm questions. Flag them before design detail (see Ethics below); do not help design tests meant to exploit vulnerable users.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision rides on this test, and what would you do with each result?** If every outcome leads to the same decision, do not run it.
2. **What is the unit of randomisation?** User, session, device, account, page, region or time slot. It must match the unit the change acts on and the unit of analysis.
3. **How much traffic and what baseline?** Weekly eligible units and the current rate or mean of the primary metric. This decides whether a test is even feasible.
4. **What is the smallest effect worth acting on (MDE)?** Set it from the economics ("a 2% lift pays for the build"), not from what the traffic can detect.
5. **What must not get worse?** Revenue, latency, unsubscribes, complaints, support contacts. These become guardrails.
6. **Can users of one arm affect the other?** Marketplaces, social features, shared inventory or budgets mean interference and a different design.

## Frameworks and tools

The standard reference is Kohavi, Tang and Xu, *Trustworthy Online Controlled Experiments* (Cambridge University Press, 2020). Use its vocabulary.

### Test design canvas (fill before launch)

| Field | What to write |
|---|---|
| Hypothesis | "Changing X for segment S will move metric M by at least MDE because R." |
| Unit and allocation | Randomisation unit, split (50/50 is most powerful), eligibility trigger |
| OEC (primary) | One metric, or a pre-agreed weighted combination, that predicts long-term value |
| Guardrails | Business guardrails (revenue, retention, latency) and trust guardrails (sample ratio, logging health) |
| Secondary / diagnostic | Metrics that explain the mechanism; not used to declare a win |
| MDE, alpha, power | e.g. 2% relative, α = 0.05 two-sided, 80% power |
| Sample size and duration | Computed, rounded up to whole weeks |
| Stopping rule | Fixed horizon or a named sequential method, decided now |
| Decision rule | "Ship if OEC positive and significant and no guardrail breach; else…" |

### Overall evaluation criterion (OEC) and guardrails
- The OEC should be measurable in the test window **and** causally linked to long-term value (retention, lifetime value). Clicks and time-on-page are often poor OECs: they can rise while satisfaction falls.
- Guardrails are metrics the change is not meant to move but must not harm. Agree a threshold per guardrail in advance.
- Ask "how could we game this OEC?" If the answer is easy, add a counter-metric.

### Power, MDE and sample size
- Rule of thumb for 80% power at α = 0.05 (two-sided): **n per arm ≈ 16 σ² / δ²**, where δ is the absolute difference to detect. For a conversion rate p, σ² = p(1 − p).
- Worked example: baseline 5%, MDE 10% relative (δ = 0.5 percentage points). σ² = 0.0475; n ≈ 16 × 0.0475 / 0.000025 ≈ **30,400 per arm**. With 10,000 eligible users a week that is about six weeks: say so plainly, and discuss a larger MDE, a more sensitive metric or not testing.
- Run whole weeks to cover weekday effects; avoid launch during atypical periods (sales, holidays) unless that is the target.
- Underpowered tests do not just miss effects; the "wins" they produce exaggerate the true effect (the winner's curse, a Type M error).

### Trust checks before reading results
- **Sample ratio mismatch (SRM):** compare actual allocation with the design using a chi-squared test. A very small p-value (Kohavi et al. use p < 0.001 as a warning) means bias in assignment, logging or bots. Do not interpret the results until it is explained.
- **A/A tests:** run them on the platform periodically; about 5% should be "significant" at α = 0.05. Far more means the variance estimate or pipeline is wrong.
- **Twyman's law:** any figure that looks interesting or unusual is probably wrong. Check instrumentation before celebrating.

### Peeking and sequential testing
- Checking a fixed-horizon test daily and stopping at the first p < 0.05 inflates the false-positive rate well above 5%.
- If you need to look early, choose a method in advance: group sequential designs with alpha spending (e.g. O'Brien–Fleming boundaries), or always-valid inference such as the mixture sequential probability ratio test (Johari et al., 2017) used by several commercial platforms.
- Stopping early for harm on a guardrail is fine; stopping early for a win needs the pre-planned rule.

### Variance reduction (CUPED)
CUPED (Deng, Xu, Kohavi and Walker, 2013) adjusts each unit's metric using its pre-experiment value of the same or a correlated metric. It can cut the required sample substantially when pre-period behaviour predicts the outcome well, and does little for new users with no history. Also consider trimming or capping heavy-tailed metrics (revenue) and using more sensitive surrogate metrics.

### Effects that distort the answer
- **Novelty and primacy effects:** users react to change itself. Plot the treatment effect by day or by user cohort (first exposure date); a decaying effect suggests novelty. Consider a long-running holdout.
- **Network interference (SUTVA violations):** in marketplaces, social products and ad auctions, treatment leaks into control. Use cluster-randomised designs (by graph cluster or region), switchback designs (alternate by time slot) or budget-split designs, and accept less power.
- **Multiple variants and metrics:** many arms or segments raise false positives; see `hypothesis-testing.md` for corrections.
- **Heterogeneous effects:** segment results are for generating hypotheses unless the segments were pre-registered.

### Bandits versus A/B tests

| Use a fixed A/B test when | Use a multi-armed bandit (e.g. Thompson sampling) when |
|---|---|
| You need an unbiased effect estimate to inform a lasting decision | You need to earn while learning and the choice is short-lived (headlines, promotions) |
| Long-term or guardrail effects matter | The reward is immediate and well measured |
| You must explain the result to stakeholders or regulators | Many arms, and losing arms are cheap to drop |

Bandits shift traffic, which complicates inference and can bias effect estimates; they do not remove the need for guardrails.

### Experimentation platforms (check current status)
Method matters more than tooling. If asked: commercial options include Optimizely, VWO, AB Tasty, LaunchDarkly, Amplitude Experiment, Statsig (acquired by OpenAI, announced September 2025) and Eppo (acquired by Datadog, May 2025, now "Eppo by Datadog"); open-source or self-hosted options include GrowthBook and PostHog. Google Optimize was shut down in September 2023: do not recommend it. Ask whether the platform supports SRM alerts, CUPED-style variance reduction, sequential testing and warehouse-native analysis.

### Ethics and consent
- Experiments that change prices, information, mood or access can harm people. The 2014 Facebook "emotional contagion" study (Kramer et al., *PNAS*) is the standard cautionary case.
- Apply a lightweight review for tests touching price discrimination, vulnerable users, health, finance or safety: is the risk above everyday product change? Would users object if told?
- Data protection: tracking and assignment often rely on cookies or device identifiers, so ePrivacy consent rules (and GDPR/UK GDPR for personal data) apply in Europe; consent-gated traffic is a biased sample. Check local rules for personalised pricing and manipulative design (e.g. EU DSA Art. 25 on dark patterns for online platforms).

## Idea-generation moves

- **"What would change your mind?"** Write the result that would make you *not* ship before the test starts.
- **Painted door first.** Before building, test demand with a fake entry point or a waitlist; reserve the A/B test for the built version.
- **Shrink the MDE problem.** If traffic is too small, test a bolder change, a more sensitive upstream metric, or pool across markets.
- **Holdback.** Keep 1–5% of users on the old experience for months to measure long-term and cumulative effects.
- **Reverse test.** Remove a feature for a small group to measure what it is worth today.
- **Experiment portfolio.** Track win rate and effect sizes across tests; at mature companies most ideas do not improve the OEC, so plan for many cheap tests.

## Challenge and pitfalls

- **Challenge the premise:** does this need an experiment? If the change is legally required, trivially reversible, or the traffic cannot detect any economically meaningful effect, decide on judgement plus monitoring instead.
- **OEC chosen after seeing results.** Fix it in writing beforehand.
- **"Not significant" read as "no effect".** Report the confidence interval; a wide interval means "we do not know".
- **SRM ignored.** It invalidates the test however good the result looks.
- **Shipping on a secondary metric** when the primary did not move. This is p-hacking with extra steps.
- **Testing on non-representative traffic** (consented users only, one browser, one market) and generalising.
- **Strategy "A/B tests" with no randomisation** (two regions, two teams). These are quasi-experiments: use difference-in-differences or synthetic control and say so.
- **Red-team question:** "If this result were a false positive, what in our data would have told us?"

## Output shapes

- **Experiment brief:** the design canvas above, one page, signed off before launch.
- **Sizing table:** scenario × MDE × required n per arm × weeks at current traffic.
- **Results readout:** SRM check, OEC effect with 95% CI, guardrails, segment notes (labelled exploratory), decision and next test.
- **Experiment log:** ID, hypothesis, dates, result, decision, learning; feeds `decision-tracking.md`.

## Related references

`hypothesis-testing.md` · `bayesian-strategy-updating.md` · `lean-startup-methodology.md` · `product.md` · `decision-tracking.md`
