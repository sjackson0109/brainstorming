# Scenario Modelling

> **Load when:** building and using scenarios to test a strategy, plan or portfolio: choosing a scenario method, constructing a scenario set, quantifying scenarios into model inputs, climate scenario analysis (NGFS, IFRS S2), robust decision-making, signposts, and scenario-based wargames.
> **Not for:** horizon scanning, weak signals, trend-or-fad tests, Three Horizons and backcasting (→ `strategic-foresight.md`), point or probabilistic forecasts of a series (→ `forecasting-and-prediction-models.md`), financial stress, reverse stress and covenant tests (→ `financial-modelling-stress-testing.md`), enterprise risk registers (→ `risk-management-frameworks.md`).
> **Boundary:** climate and sustainability disclosure rules are changing; date every rule cited and tell the user to confirm current requirements with their auditor or regulator.

## Opening questions

Ask one at a time; skip any already answered.

1. **Which decision or strategy will the scenarios test?** Scenarios without a decision become storytelling.
2. **Is the uncertainty measurable or deep?** If history and data give usable ranges, forecast or simulate (→ `forecasting-and-prediction-models.md`). If experts disagree about how the system even works, use plausibility-based scenarios.
3. **What horizon and scope?** A 2-year commercial plan, a 10-year capital investment or a 30-year climate pathway need different methods.
4. **Does anyone need numbers?** A board, lender or disclosure (IFRS S2, UK SRS S2) may need quantified impacts; a leadership team reframing its thinking may not.
5. **What is already assumed?** Find the official plan's implicit scenario; it is usually "the present, slightly better".
6. **Who must believe the scenarios?** Involve them in building them, or they will be dismissed as "not our world".

## Frameworks and tools

### Scenarios versus forecasts
| | Forecast | Scenario |
|---|---|---|
| Question | What is most likely? | What could plausibly happen, and are we ready? |
| Uncertainty | Measurable, from data | Deep or structural |
| Output | Point or interval with probability | Several distinct, internally consistent futures |
| Judged by | Accuracy | Decision usefulness: did it change or strengthen the strategy? |
Do not relabel high, base and low cases as "scenarios": they vary one number and share one story.

### Method chooser
| Need | Method | How |
|---|---|---|
| A few memorable, contrasting worlds for leaders | **Intuitive logics 2x2** (Wack at Shell, 1985; Schwartz, *The Art of the Long View*, 1991) | Focal question → driving forces → rank by impact and uncertainty → two independent critical uncertainties as axes → four narratives → implications → signposts. Full steps in `strategic-foresight.md`. |
| Reframing a messy, contested situation with many stakeholders | **Oxford Scenario Planning Approach** (Ramírez and Wilkinson, *Strategic Reframing*, 2016) | Built for turbulent, uncertain, novel and ambiguous conditions. Scenarios are a learning device to challenge the current framing; judge by plausibility, not probability. Start from the user's "official future" and build scenarios that unsettle it. |
| Many uncertain dimensions, need a systematic set | **Morphological analysis** (Zwicky; developed for policy by Ritchey) | List 4–7 dimensions, each with 2–4 states; remove inconsistent combinations with a cross-consistency matrix; choose 3–5 contrasting, consistent configurations. |
| Events that make each other more or less likely | **Cross-impact analysis** (Gordon and Helmer, 1960s) | Matrix of "if A happens, how does B's likelihood change?"; use it to check the internal consistency of narratives. |
| Many strategies tested against thousands of futures | **Robust Decision Making** (Lempert and colleagues, RAND; the wider Decision Making under Deep Uncertainty field) | Run the model across a large ensemble of plausible inputs, find the conditions where each strategy fails ("vulnerabilities"), then design adaptive strategies and signposts for those conditions. |
| Testing against competitor or adversary moves | **Wargaming** | Teams play the firm, competitors, regulators and customers over rounds within a scenario (→ `challenge-red-team.md`, `game-theory-applications.md`). |

### Building a scenario set (any method)
1. **Focal question and horizon:** "Should we build a second plant in Spain by 2030?"
2. **Official future:** write down the assumptions the current plan relies on.
3. **Driving forces:** collect from a scan (→ `strategic-foresight.md`); separate **predetermined elements** (ageing, contracted prices) from **critical uncertainties**.
4. **Structure:** choose axes, morphological states or model ranges.
5. **Narratives:** for each scenario, the causal path from today, what the world looks like at the horizon, winners and losers, and a vivid name. Each must be internally consistent.
6. **Check the set:** distinct from each other, all plausible, at least one that challenges the official future, none a wish.
7. **Wind-tunnel:** test each strategic option in each scenario: robust, needs a hedge, or fails.
8. **Signposts:** decide what you will watch to see which world is emerging.

### Plausibility, not probability
In intuitive logics and the Oxford approach, scenarios are deliberately **not** given probabilities: weighting them invites teams to plan for the "likely" one and ignore the rest. If a decision needs expected values (pricing, capital, provisioning), say so explicitly and switch to probabilistic methods: Monte Carlo over quantified drivers, or the probability-weighted scenarios used in IFRS 9 expected credit loss. Do not mix the two in one exercise without explaining why.

### Quantifying scenarios
1. Translate each narrative into **driver values over time**: market growth, price, cost inflation, carbon price, FX, rates.
2. Keep drivers consistent within the scenario (high carbon price goes with faster electrification and higher capex).
3. Run each through the same model (→ `financial-modelling-stress-testing.md`) and compare outputs side by side.
4. Show which outputs differ most across scenarios; those are the strategic exposures.
5. For exploratory modelling, sample widely across ranges (Monte Carlo or Latin hypercube) and look for the regions where the strategy fails, not just the average.

### Signposts and early-warning indicators
For each scenario list 2–4 observable indicators, each with a **source, threshold and review cadence**, the **action** triggered when it is crossed, and an owner. Prefer leading indicators (policy consultations, cost curves, adoption data, competitor capex) over lagging ones. Review them on a fixed cycle, so the scenarios stay live.

### Climate scenario analysis (dated: check current versions)
- **NGFS scenarios** (Network for Greening the Financial System): long-term **Phase V** published November 2024, with scenarios grouped as orderly, disorderly, hot house world, and too little, too late. NGFS has flagged academic critique of the Phase V GDP damage estimates based on Kotz et al. (2024); other Phase V outputs are unaffected. Phase VI was announced for 2026; check ngfs.net for whether it has been released. NGFS also published short-term (five-year) scenarios in 2025.
- **Other sets:** IPCC Shared Socioeconomic Pathways (SSPs) for physical and socio-economic context; IEA World Energy Outlook scenarios for energy-system transition.
- **Disclosure:** **IFRS S2** requires climate-related scenario analysis to assess climate resilience, using an approach commensurate with the entity's circumstances (qualitative is acceptable where proportionate). The ISSB issued targeted amendments to IFRS S2 in December 2025. TCFD was disbanded in 2023, with monitoring passed to the IFRS Foundation. UK SRS S1 and S2 were published in February 2026 and are voluntary unless a regulator mandates them; the FCA has moved to apply them to listed issuers (check the current FCA rules and dates). EU companies in scope of the CSRD use ESRS E1, but scope and timing changed through the 2025–26 Omnibus simplification; confirm current status.
- **How to run it:** choose at least one orderly (well below 2°C), one disorderly and one hot house scenario; map transition drivers (carbon price, technology, demand, policy) and physical drivers (acute and chronic hazards by site) to the business; quantify over short, medium and long horizons; state the assumptions and limits.

## Idea-generation moves

- **Kill the official future.** "Write the scenario in which our plan's main assumption is false by year three."
- **The uncomfortable quadrant.** "Which scenario did we want to leave out? Build it properly."
- **Swap the axes.** Try two other critical uncertainties and see whether the strategic implications change; if not, the first pair was not critical.
- **Name it to remember it.** A vivid scenario name ("Cheap Electrons, Expensive Water") makes it usable in meetings.
- **Robust, hedge, option.** For each option, ask what works in all scenarios, what protects against the worst one, and what cheap move keeps a door open.
- **Play the competitor.** "In this scenario, what does our toughest rival do on day one?"

## Challenge and pitfalls

- **Challenge the premise:** "Is the uncertainty really deep, or are we avoiding a forecast we could make and be held to?"
- **Base, upside, downside dressed as scenarios.** One story, three numbers; no reframing.
- **Probable-future bias.** The team quietly treats one scenario as the plan, and the others as decoration.
- **Inconsistent narratives.** Rapid growth with collapsing consumer confidence and no explanation; use a consistency matrix.
- **Axes that are not independent** produce two near-identical quadrants.
- **No decisions, no signposts.** If the strategy is unchanged and nobody watches indicators, the exercise was entertainment.
- **Climate scenarios used as forecasts,** or a single orderly scenario used to claim resilience.
- **Red-team question:** "Which scenario would make our largest investment of the last five years worthless, and what would we see 18 months before it happened?"

## Output shapes

- **Scenario matrix:** 2x2 or morphological table with named scenarios, key drivers and predetermined elements.
- **Scenario narrative cards:** name, path from today, end state, winners and losers, key numbers.
- **Driver table:** scenario × driver values by year, feeding the financial model.
- **Wind-tunnel table:** strategic options × scenarios → robust, hedge, fail, with the required response.
- **Signpost dashboard:** indicator, source, threshold, scenario it points to, action, owner, review date.
- **Climate resilience summary:** scenarios used, horizons, transition and physical impacts, assumptions and limits.

## Related references

`strategic-foresight.md` · `financial-modelling-stress-testing.md` · `forecasting-and-prediction-models.md` · `challenge-red-team.md` · `sustainability-frameworks.md`
