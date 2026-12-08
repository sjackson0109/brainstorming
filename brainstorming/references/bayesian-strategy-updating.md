# Bayesian Strategy Updating

> **Load when:** someone holds a strategic belief (this market will grow, this product will hit target, this competitor will enter) and needs to set a starting probability, weigh new evidence, decide how far to move, and know when the belief is strong enough to act on.
> **Not for:** building statistical or time-series forecasts and scoring forecasters (→ `forecasting-and-prediction-models.md`), writing falsifiable hypotheses and appraising evidence quality (→ `hypothesis-testing.md`), designing A/B tests (→ `ab-testing-integration.md`), keeping a decision journal and reviewing outcomes (→ `decision-tracking.md`), building multiple plausible futures (→ `scenario-modelling.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What exactly is the belief, stated so that it will be clearly true or false by a date?** "The EU launch reaches 1,000 paying customers by 30 June."
2. **What is the base rate?** How often does this kind of thing happen for comparable cases? This is the starting prior.
3. **How confident are you now, as a number?** Words like "likely" mean very different numbers to different people (Sherman Kent's classic problem of estimative language); force a percentage.
4. **What new evidence do you have, and how much more likely is it if the belief is true than if it is false?**
5. **At what probability would you act, and at what probability would you stop?** These thresholds come from the costs of each mistake.
6. **What could you learn cheaply before deciding, and what would it be worth?**

## Frameworks and tools

### Bayes in odds form (use this in conversation)
**Posterior odds = prior odds × likelihood ratio**, where the likelihood ratio (LR) = P(evidence | belief true) / P(evidence | belief false).

Worked example: 10% of comparable product launches hit their year-one target (prior odds 1:9). A pilot customer renews early. You judge that a successful product produces an early renewal 80% of the time, a failing one 30% of the time: LR = 0.8 / 0.3 ≈ 2.7. Posterior odds ≈ 2.7:9 ≈ 0.30, so the probability ≈ **23%**. Encouraging, but nowhere near "this will work".

Steps:
1. Set the prior from the base rate, then adjust a little for case specifics.
2. For each piece of evidence, estimate the LR. Evidence that is about as likely either way (LR near 1) should barely move you, however vivid it is.
3. Multiply the odds; convert back to a probability.
4. Treat evidence from the same source or cause as one piece, not several (avoid double counting).

### Likelihood ratio and Bayes factor guide
A Bayes factor is the likelihood ratio between two hypotheses. A common reading (Kass and Raftery, 1995) on the BF scale: 1–3 barely worth mentioning; 3–20 positive; 20–150 strong; above 150 very strong. Most business evidence (a good meeting, a pilot, an analyst comment) has an LR between 1.5 and 3. Be suspicious of anyone treating one data point as decisive.

### Base-rate neglect
People judge from how well a case fits a story and ignore how common the outcome is (Kahneman and Tversky). Always state the reference class and its rate before the case details. If there are several plausible reference classes, compute each and discuss the spread.

### Practical updating rules
- **Update often, in small steps.** Tetlock and Gardner's *Superforecasting* (2015) reports that the best forecasters in the Good Judgment Project revised frequently and mostly by small amounts, balancing under- and over-reaction.
- **Move proportionally to diagnosticity, not to emotion.** Ask "would I have seen this anyway?"
- **Avoid 0% and 100%.** A prior of zero can never be updated.
- **Write the prior down before seeing the evidence**, or hindsight will rewrite it.
- **Look for disconfirming evidence** with the same effort as confirming evidence.

### Calibration
A forecaster is calibrated if things they call 70% happen about 70% of the time. Train with calibration exercises (ranges and binary questions with known answers) as in Hubbard's *How to Measure Anything*. Score forecasts with the **Brier score** (Brier, 1950: mean squared error between probability and outcome, lower is better); scoring practice belongs in `forecasting-and-prediction-models.md`.

### Decision thresholds
Act when P(success) exceeds the break-even probability: **p* = cost of acting wrongly / (cost of acting wrongly + cost of failing to act when right)**. If a failed launch costs £2m and a missed opportunity costs £6m, p* = 2/8 = 25%: act at 30% belief even though failure is more likely than not. Set a "go", a "stop" and a "gather more evidence" zone in advance.

### Value of information
Before commissioning research, estimate what it is worth. The expected value of perfect information (EVPI) is the expected payoff if you knew the answer minus the expected payoff of deciding now; never pay more than EVPI for a study, and an imperfect study is worth less still. Hubbard's applied information economics finds that the most measured variables are often not the ones with the highest information value. If no plausible result would move you across a threshold, the information is worth nothing to this decision.

### Beta–binomial updating for rates
For conversion, churn or win rates, use a Beta(α, β) prior; after s successes in n trials the posterior is **Beta(α + s, β + n − s)**, with mean (α + s)/(α + β + n).

Example: past campaigns converted at about 4%; encode as Beta(2, 48) (mean 4%, worth about 50 observations). A new campaign converts 30 of 500. Posterior Beta(32, 518), mean ≈ 5.8%. The data pull the estimate up but the prior moderates a small sample. Compare two variants by sampling from both posteriors and computing P(B > A); see `ab-testing-integration.md` for why this still needs a stopping rule and guardrails.

### Belief log
Keep one row per belief: date, statement, resolution date, prior with reasoning, each update (evidence, LR, new probability), threshold, decision taken, outcome. Review resolved beliefs quarterly for calibration and patterns of bias. The log format overlaps with the decision journal in `decision-tracking.md`.

## Idea-generation moves

- **"What would I expect to see if I were wrong?"** Then go and look for it.
- **Diagnostic evidence hunt.** List possible observations and estimate the LR of each; pursue those far from 1 that are cheap to get.
- **Outside view first.** "Ignore our plan: what happens to companies like us that try this?"
- **Pre-commit the update.** "If the pilot renews, we move to X%; if it churns, to Y%." Writing this before the result removes motivated reasoning.
- **Competing hypotheses table.** Score each piece of evidence against every hypothesis (the logic of Heuer's Analysis of Competing Hypotheses); evidence consistent with all of them is useless.
- **Threshold reverse.** "What probability would we need to act, and how far are we from it?"

## Challenge and pitfalls

- **Challenge the premise:** is the belief binary and resolvable? If not, split it into resolvable sub-claims or switch to scenarios (`scenario-modelling.md`).
- **Made-up precision.** Numbers make reasoning explicit; they do not make it accurate. Use ranges when unsure and show how the conclusion changes across them.
- **Double counting correlated evidence:** five articles quoting one analyst are one piece of evidence.
- **Anchoring on an internal plan as the prior.** Plans are optimistic by design; use the reference class.
- **Conservatism and over-reaction:** people both under-update on statistical evidence and over-react to vivid anecdotes.
- **Strong priors as dogma:** if no feasible evidence could move the belief, say so openly.
- **Red-team question:** "Which piece of evidence moved us most, and what is its likelihood ratio if we are honest?"

## Output shapes

- **Belief table:** hypothesis | prior (and reference class) | evidence | LR | posterior | action threshold | next evidence to seek.
- **Update chart:** probability over time with each piece of evidence annotated.
- **Decision threshold sheet:** costs of each error, p*, go/stop/gather zones.
- **VOI note:** the decision, the uncertain variable, what each study result would change, and the most worth paying.

## Related references

`forecasting-and-prediction-models.md` · `decision-tracking.md` · `hypothesis-testing.md` · `ab-testing-integration.md` · `scenario-modelling.md`
