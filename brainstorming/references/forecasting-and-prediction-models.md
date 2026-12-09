# Forecasting and Prediction Models

> **Load when:** producing or improving a forecast: demand, revenue, volumes, staffing, prices or one-off events. Covers choosing a method, baselines, statistical, ML and judgemental forecasting, prediction intervals, accuracy metrics, calibration and forecast value added.
> **Not for:** exploratory futures where probabilities are not meaningful (→ `scenario-modelling.md`, `strategic-foresight.md`), stressing a financial model against adverse cases (→ `financial-modelling-stress-testing.md`), updating beliefs about a strategy as evidence arrives (→ `bayesian-strategy-updating.md`), designing experiments to test a hypothesis (→ `hypothesis-testing.md`), running ML models in production (→ `machine-learning-operations.md`).
> **Boundary:** forecasts that drive decisions about individuals (credit, hiring, insurance pricing, policing) raise discrimination and data-protection duties (UK GDPR/GDPR Art. 22, EU AI Act high-risk categories); flag them and route to legal review.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision will this forecast change, and by when?** No decision, no forecast. The decision sets the horizon, granularity and acceptable error.
2. **What does being wrong cost, in each direction?** Over-forecasting stock costs write-offs; under-forecasting costs lost sales or service failures. Asymmetric costs mean you want a quantile, not the mean.
3. **How much history, at what frequency, and what changed?** Structural breaks (COVID-19, a price change, a new channel, a definition change) can make old data misleading.
4. **Is this a repeating series or a one-off event?** Repeating series suit statistical models; one-offs ("will the regulator approve by Q3?") need judgemental forecasting and base rates.
5. **What is the current method, and how accurate has it been?** If nobody has measured it, measure it before changing it.
6. **Who adjusts the forecast after the model, and why?** Overrides are where value is added or lost.

## Frameworks and tools

### The forecasting process
Define the decision and target → gather data and context → **set a naive baseline** → fit candidate methods → evaluate on held-out data with time-series cross-validation (rolling origin) → produce **probabilistic** output → apply documented judgement → record the forecast → score it against actuals → learn. Hyndman & Athanasopoulos, *Forecasting: Principles and Practice* (free at OTexts: 3rd edition in R, fpp3; Python edition built on Nixtla's libraries, online 2025, in print 2026) is the standard practical text for this loop.

### Baselines first
Every model must beat these on your data, or it is not earning its complexity:
- **Naive:** next value = last value.
- **Seasonal naive:** next value = same period last season.
- **Mean or drift:** the historical average, or a straight line from first to last.
The Makridakis competitions (M3, M4 2018, M5 2020) repeatedly found simple methods and combinations hard to beat. In M5, tree-based ML (LightGBM) won on accuracy for large hierarchical retail data.

### Method chooser
| Situation | Start with | Watch for |
|---|---|---|
| Short history, few series | Naive, seasonal naive, ETS | Over-fitting anything complex |
| Clear trend and seasonality | **ETS** (exponential smoothing, state-space) or **ARIMA** (auto-selected) | Structural breaks; check residuals |
| Many related series (SKUs, stores) | Global ML models (gradient boosting) with lag and calendar features; hierarchical reconciliation (e.g. MinT) so totals add up | Leakage from future information in features |
| Intermittent demand (many zeros) | Croston-type methods, or forecast probabilities of demand | MAPE is meaningless here |
| Known drivers (price, promotions, weather) | Regression or dynamic regression with ARIMA errors | You must forecast the drivers too |
| Daily data with holidays, business users | **Prophet** is easy to explain, but the project is largely in maintenance mode and often fails to beat tuned ETS/ARIMA; benchmark it | Treating its defaults as validated |
| Little or no data | Time-series foundation models (e.g. TimesFM, Chronos, Moirai) zero-shot, or judgement plus base rates | Unproven on your series; always compare with baselines |
| One-off event | Judgemental forecasting (below) | Inside-view optimism |

### Probabilistic forecasts and prediction intervals
- Give a range with a stated coverage ("80% interval: 9,400–11,800") or quantiles (P10, P50, P90), not a single number.
- Choose the quantile from cost asymmetry: if a stock-out costs three times an excess unit, plan to roughly the P75 (newsvendor critical ratio = 3/(3+1)).
- Check **interval coverage**: an 80% interval should contain the actual about 80% of the time. Most intervals are too narrow, because they ignore parameter and model uncertainty.
- Fan charts communicate widening uncertainty with horizon.

### Accuracy metrics
| Metric | Use | Pitfall |
|---|---|---|
| **MAE** | Scale-dependent, robust, targets the median | Cannot compare across series of different scales |
| **RMSE** | Penalises large errors, targets the mean | Dominated by outliers |
| **MAPE** | Familiar to executives | Undefined at zero, explodes near zero, penalises over-forecasts more than under-forecasts, so it rewards under-forecasting |
| **MASE** (Hyndman & Koehler, 2006) | Scale-free; < 1 means better than the in-sample naive method | Less intuitive; explain the benchmark |
| **Bias** (mean error) | Detects systematic over or under-forecasting | Can be zero while errors are huge |
| **Pinball loss / CRPS** | Scores quantile and full-distribution forecasts | Requires probabilistic output |

Report bias and one scale-free accuracy measure, both against the naive baseline.

### Judgemental forecasting and superforecasting
Based on Tetlock's Good Judgment Project (IARPA forecasting tournaments) and Tetlock & Gardner, *Superforecasting* (2015):
1. **Outside view first (reference class forecasting).** Find the base rate in a set of comparable cases ("How often do similar IT projects finish on budget?"). Grounded in Kahneman and Tversky's planning-fallacy work and applied to projects by Flyvbjerg; the UK Green Book's optimism-bias adjustments follow the same logic.
2. **Then the inside view.** Adjust the base rate for specifics of this case, modestly.
3. **Decompose (Fermi-ise).** Break the question into estimable parts.
4. **Use precise probabilities** (65%, not "likely"), and record them.
5. **Update incrementally** as news arrives; avoid both under and over-reaction.
6. **Aggregate** independent forecasts from several people; averaging usually beats most individuals.
Write questions that resolve unambiguously: "Will X happen by date Y, as reported by source Z?"

### Calibration and Brier scores
- **Brier score** (Brier, 1950) = mean of (forecast probability − outcome)², outcome 1 or 0. 0 is perfect; always saying 50% on binary questions scores 0.25.
- **Calibration:** of all events you called 70%, about 70% should happen. Plot a reliability diagram once you have 30+ resolved forecasts.
- Keep a **forecast log** (question, date, probability, rationale, resolution) so people and methods can be scored.

### Forecast value added (FVA)
Michael Gilliland's FVA analysis: measure the accuracy at each step of the process (naive → statistical model → analyst override → consensus meeting) and compare. Any step that does not improve accuracy over the previous one is waste or bias, often from targets leaking into forecasts. Keep **forecast** (what we think will happen), **target** (what we want) and **plan** (what we will do) separate.

## Idea-generation moves

- **"Beat the naive."** Before discussing models, compute seasonal-naive error. It reframes every later claim.
- **"What is the reference class?"** List three possible reference classes and see how different their base rates are.
- **Pre-mortem the forecast.** "It is a year later and the forecast was badly wrong. Why?" Each answer is a driver to monitor or an interval to widen.
- **Flip the loss.** "Would you rather be 10% over or 10% under?" The answer picks the quantile.
- **Leading indicators.** "What do we see 4–12 weeks before demand moves?" (pipeline, web traffic, permits, search volume).
- **Forecast the forecastability.** Some series are noise; invest in responsiveness (shorter lead times, buffers) instead of accuracy.

## Challenge and pitfalls

- **Challenge the premise:** "Do you need a better forecast, or a decision that is robust to a bad one?" Shorter lead times or flexible capacity may beat any model.
- **No baseline.** Claims of "92% accuracy" mean nothing without the naive comparison and the metric's definition.
- **In-sample evaluation.** Fit statistics on training data overstate accuracy; use rolling-origin out-of-sample tests.
- **Leakage.** Features that would not be known at forecast time (final sales, revised data).
- **Point forecasts treated as certain.** Plans built on P50 fail about half the time.
- **Targets disguised as forecasts.** Sales optimism or sandbagging; FVA exposes it.
- **Overfitting to the last shock.** Models retuned after every surprise chase noise.
- **Red-team question:** "If our forecast and the naive forecast disagreed sharply next quarter, which would you bet your bonus on, and why?"

## Output shapes

- **Forecast table:** period, P10, P50, P90, method, baseline, key assumptions.
- **Fan chart** of history and forecast intervals.
- **Accuracy scorecard:** method × MASE, bias, interval coverage, vs naive.
- **FVA waterfall:** accuracy at each process step.
- **Forecast log** for judgemental questions: question, resolution criteria, date, probability, rationale, outcome, Brier score.
- **Driver tree** (Mermaid) from target to forecastable components and leading indicators.

## Related references

`scenario-modelling.md` · `financial-modelling-stress-testing.md` · `bayesian-strategy-updating.md` · `decision-tracking.md` · `workforce-planning.md`
