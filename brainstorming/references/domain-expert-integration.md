# Domain Expert and Crowd Judgement

> **Load when:** you need judgement the data cannot give: eliciting estimates or forecasts from experts, interviewing specialists for tacit know-how, running a Delphi or expert panel, aggregating many opinions, using a crowd, panel, beta community or prediction market to validate an idea.
> **Not for:** statistical forecasting from historical data (→ `forecasting-and-prediction-models.md`); updating a belief as evidence arrives (→ `bayesian-strategy-updating.md`); controlled experiments on real behaviour (→ `ab-testing-integration.md`, `hypothesis-testing.md`); customer discovery interviews and usability research (→ `user-research.md`); capturing and sharing organisational know-how (→ `knowledge-management.md`); running the workshop itself (→ `workshop-facilitation.md`).
> **Boundary:** real-money prediction markets are regulated gambling or derivatives in most jurisdictions and the law is moving (see below). Surveys and panels of staff or customers process personal data (UK GDPR / GDPR). Paid expert calls for investment decisions carry insider-information risk: never seek material non-public information.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision will the judgement feed, and what form must it take?** A number with a range, a probability, a ranking, a go/no-go, or an explanation of how something works. Form decides the method.
2. **Can you observe behaviour or data instead of asking opinions?** If a smoke test, pilot or dataset can answer it, opinion is the weaker evidence.
3. **Whose judgement is genuinely informative here, and why?** Expertise is domain-specific; a great surgeon is not an expert on hospital finance.
4. **Is there a "right answer" that will later be known?** If yes, you can score and weight judges (calibration). If it is a matter of values or preference, you need representativeness, not accuracy.
5. **How independent are the people you would ask?** Shared employer, training or information sources reduce the value of extra voices.
6. **What is the budget in time and goodwill?** A three-round Delphi with 15 experts takes weeks; a structured interview takes an hour.

## Frameworks and tools

### Method chooser

| Need | Method | Notes |
|---|---|---|
| Tacit know-how, cues, how experts actually decide | **Structured expert interview** (Critical Decision Method) | Ask about real incidents, not general opinions |
| Quantities or probabilities with uncertainty, small panel | **IDEA protocol** or **SHELF** | Four-point or quantile estimates, feedback, revision |
| High-stakes estimates where seed questions are possible | **Cooke's classical model** | Weights experts by measured performance |
| Consensus or convergence on a complex issue, remote panel | **Delphi** | Anonymous, iterated, with controlled feedback |
| Many independent estimators, one quantity | **Crowd aggregation** | Median or trimmed mean of independent guesses |
| Repeated forecasts of resolvable events | **Forecasting tournament** or **prediction market** | Needs many questions and resolution criteria |
| Preference, desirability, usability | **Survey, panel, beta community, behavioural test** | Representativeness and revealed preference matter more than expertise |

### Structured expert interviews
Use the **Critical Decision Method** (Klein, Calderwood and MacGregor, 1989), a cognitive task analysis technique:
1. **Pick an incident:** "Tell me about a time this was hard or went wrong, where your judgement made the difference."
2. **Timeline:** walk through it once, then mark the decision points.
3. **Deepen:** at each point ask "What were you noticing? What did you expect to happen? What options did you consider? What would a novice have done?"
4. **What-ifs:** "If X had been different, what would you have done?"
Other probes: "What do novices consistently miss?", "What cue tells you something is off before the data does?", "Which rule of thumb do you break, and when?" Interview several experts; where they disagree, you have found genuine uncertainty.

### IDEA protocol (Hemming, Burgman, Hanea, McBride and Wintle, *Methods in Ecology and Evolution*, 2018)
**Investigate, Discuss, Estimate, Aggregate.**
1. **Investigate:** each expert privately answers each question with a four-point estimate: lowest plausible, highest plausible, best estimate, and confidence (%) that the true value lies in their range.
2. **Discuss:** show anonymised estimates side by side; experts discuss reasoning and evidence, not authority. A facilitator clarifies question wording.
3. **Estimate:** each expert privately revises. No forced consensus.
4. **Aggregate:** combine mathematically (equal weights, or performance weights if seed questions were used). Works remotely and on a modest budget.

### Cooke's classical model (Roger Cooke, *Experts in Uncertainty*, 1991)
1. Write 10 or more **seed questions** from the experts' field whose answers the analyst knows (or will soon know) but the experts do not.
2. Experts give 5th, 50th and 95th percentiles for seed and target questions.
3. Score each expert on **calibration** (do the true values fall in their intervals as often as they should?) and **informativeness** (how narrow are their ranges?).
4. Weight target answers by performance. Report both performance-weighted and equal-weighted results; a large difference is itself a finding.
Wrong tool when good seed questions cannot be written; fall back to equal weights with IDEA.

### Delphi (developed at RAND in the 1950s and 1960s; Dalkey and Helmer)
1. Recruit a panel covering the relevant disciplines and viewpoints. Keep members anonymous to each other.
2. Round 1: open or quantitative questions. Summarise: median, interquartile range and anonymised reasons.
3. Round 2+: panellists see the summary and revise, justifying outlier positions.
4. Stop at a pre-set number of rounds or when change between rounds is small. Report the spread and the minority reasons, not just the median.
Pitfalls: convergence through fatigue or conformity rather than persuasion; attrition between rounds; poorly worded questions. Pre-define what "consensus" means.

### Expert biases and calibration
- **Overconfidence:** experts' 90% intervals typically contain the truth far less often than 90% of the time. Ask for the extremes first (lowest, highest), then the best guess, to reduce anchoring on a point estimate.
- **Calibration training:** practise with trivia intervals and the "equivalent bet" test (would you rather bet on your interval or on a 90% spin of a wheel?), as described in Douglas Hubbard's *How to Measure Anything*.
- **Domain limits:** Philip Tetlock's *Expert Political Judgment* (2005) found many experts forecast long-range political outcomes little better than simple baselines; his Good Judgment Project tournaments found trained, teamed, frequently updating forecasters did much better (*Superforecasting*, Tetlock and Gardner, 2015).
- **Motivational bias:** experts with a stake (budget, reputation, product) shade estimates. Collect declarations of interest.
- **Availability and recency:** vivid recent events dominate. Ask for base rates first: "Out of 100 similar projects, how many…?"

### Wisdom of crowds and its conditions
Francis Galton's 1907 report (*Nature*, "Vox Populi") found the median of ~800 guesses at an ox's weight was close to the true value. James Surowiecki (*The Wisdom of Crowds*, 2004) gives four conditions:
| Condition | Check | Breaks when |
|---|---|---|
| Diversity of opinion | Varied information and models | All respondents read the same report |
| Independence | Answers given before seeing others' | Votes or comments are visible (herding) |
| Decentralisation | People draw on local knowledge | Answers are filtered by a hierarchy |
| Aggregation | A rule turns judgements into one answer | Results are "read" by a facilitator |
Lorenz and colleagues (*PNAS*, 2011) showed that even mild social influence narrows the spread of estimates without improving accuracy. Collect independently, then discuss.

### Aggregation methods
- **Quantities:** median or trimmed mean resists outliers; the arithmetic mean is pulled by them.
- **Probabilities:** average the log-odds (geometric mean of odds) rather than raw probabilities when forecasters are informed; Good Judgment Project research found mild **extremising** of the average improved accuracy for independent forecasters. Do not extremise when forecasters share the same information.
- **Weighting:** equal weights are a robust default; performance weights (Cooke) only with good seed questions or a track record.
- **Always report spread.** The disagreement is information for the decision owner.

### Prediction markets and forecasting tournaments
- **Internal markets:** participants trade on outcomes ("Will the product ship by Q3?"). Need clear resolution criteria, enough active traders and questions that resolve within months. Low liquidity and political questions about the boss's project make prices meaningless.
- **Tournaments** (forecasters scored with Brier scores) are often simpler than markets inside an organisation and avoid trading mechanics.
- **Legal caveats (check current law; this changes fast):** in the US, real-money event contracts sit under CFTC oversight, and through 2026 many states have litigated against platforms (notably over sports contracts) with mixed court results; the CFTC has itself sued several states. In the UK, real-money betting on outcomes generally needs a Gambling Commission licence (Gambling Act 2005), and contracts that are financial instruments fall under the FCA. Prefer play-money or points-based internal markets, and take legal advice before any prize with monetary value.

### Crowdsourced validation (surveys, panels, beta communities)
- **Surveys:** test stated preference; pair with behaviour (pre-orders, sign-ups, fake-door clicks) because people overstate intent. Define the sampling frame and who is missing.
- **Standing panels:** recruit for representativeness, rotate to avoid "professional respondents", track who drops out.
- **Beta communities:** great for usability and bug discovery; poor for market sizing, because members self-select as enthusiasts.
- **Idea challenges and voting:** collect ideas openly, but vote independently and hide running totals.

## Idea-generation moves

- **"Who would know, who would disagree, and who would be surprised?"** Recruit one of each.
- **Seed before you weight.** Write three questions whose answers you already know and see who gets them right.
- **Outside-view first.** Ask each expert for the base rate before their case-specific estimate.
- **Split the question.** Break a big estimate into components (market size × share × price) and elicit each from the people closest to it.
- **Swap observation for opinion.** For every "would you…?" question, design the smallest test of whether people actually do.
- **Pay for disagreement.** Reward the panellist whose outlier view turns out right; it keeps independent thinking alive.

## Challenge and pitfalls

- **Challenge the premise:** is this a question of judgement at all? If the answer is knowable from data or a cheap test, eliciting opinions is procrastination.
- **Single-expert dependence.** One brilliant voice is one sample. Use at least three, preferably more, with different backgrounds.
- **Experts outside their domain.** Check the question sits within each expert's track record.
- **Herding and anchoring.** Visible votes, a senior first speaker or a worked example in the question all pull answers together.
- **Self-selected crowds.** Volunteers, fans and the loudest users are not the market.
- **Goodhart's law on votes.** Once vote counts drive funding, people campaign instead of judging.
- **False consensus.** A narrow Delphi range after attrition may mean dissenters left.
- **Red-team question:** "If the panel is wrong, which shared assumption or information source would they all have got wrong together?"

## Output shapes

- **Elicitation protocol:** decision, questions with exact wording and units, resolution criteria, panel and selection rationale, method, rounds, aggregation rule, interest declarations.
- **Aggregated estimate table:** question, each expert's low / best / high, aggregate (method stated), spread, key reasons for outliers.
- **Validation plan:** hypothesis → who judges (crowd, panel, expert) → method → threshold that changes the decision → decision.
- **Interview synthesis:** decision points, cues experts use, novice errors, rules of thumb, disagreements.

## Related references

`forecasting-and-prediction-models.md` · `bayesian-strategy-updating.md` · `user-research.md` · `hypothesis-testing.md` · `knowledge-management.md`
