# SWOT and TOWS Analysis

> **Load when:** running a SWOT that leads to decisions: building evidence-backed Strengths, Weaknesses, Opportunities and Threats, prioritising them, and turning them into SO/ST/WO/WT strategies with a TOWS matrix.
> **Not for:** choosing the overall strategy and testing it (→ `strategic-planning.md`), environmental scanning and trend judgement (→ `strategic-foresight.md`), competitor profiling and intelligence gathering (→ `competitive-intelligence.md`), stakeholder mapping (→ `automated-stakeholder-analysis.md`), risk registers (→ `risk-management-frameworks.md`).
> **Boundary:** Claude does not gather data automatically here. Every entry needs a source the user can supply or verify; mark unsupported entries as assumptions to test.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision is this SWOT for?** "Should we enter market X?", "Should we launch product Y?" A SWOT of "the company in general" produces lists, not choices.
2. **What is the unit and the comparison set?** Which business, product or team, and against which competitors or alternatives? Strengths and weaknesses are only relative.
3. **What time frame?** Opportunities and threats in 12 months differ from those in five years.
4. **What evidence do you have?** Customer data, financials, win/loss records, market research, competitor information. This sets how much is fact and how much is assumption.
5. **Who is in the room?** Leadership-only SWOTs overstate strengths. Add sales, operations and customer-facing views.

## Frameworks and tools

### SWOT, rigorously
Origins lie in 1960s business policy teaching at Harvard (Learned, Christensen, Andrews and Guth, *Business Policy: Text and Cases*, 1965); the frequent attribution to Albert Humphrey at SRI is not well documented.
- **Internal** (controllable now): Strengths, Weaknesses. **External** (not controllable): Opportunities, Threats.
- **Classification test:** "Would this still exist if our organisation disappeared?" If yes, it is external. "A growing market" is an opportunity; "our strong position in a growing market" is a strength.
- **Strength test:** better than the comparison set **and** valued by customers. Run **VRIO** (Barney) on each claimed strength; one that fails Rare is only parity.
- **Weakness test:** worse than the comparison set **and** it matters to the decision.
- **Opportunity and threat test:** a specific external change, with a driver and timing; not "AI" or "the economy".

### Evidence-backed entries
Write every entry as a short claim plus evidence:

| Factor | Claim | Evidence (source, date) | Relative to whom | Confidence (H/M/L) |
|---|---|---|---|---|
| S | Fastest onboarding in segment | Median 2 days vs 9 for top 3 rivals (sales ops data, Q3) | Top 3 rivals | M |
| T | Largest customer re-tendering | Procurement notice, renewal due in 8 months | n/a | H |

Entries without evidence go into an **assumptions list** with a test (survey, data pull, win/loss interview).

### Avoiding list-making
- Cap each quadrant at **five entries** after prioritisation. Hill and Westbrook ("SWOT Analysis: It's Time for a Product Recall", *Long Range Planning*, 1997) found SWOT outputs were long, general, unprioritised and rarely used afterwards.
- Merge duplicates and split compound items.
- Delete anything that would be true of every competitor ("experienced team", "customer focus").
- End each quadrant with a "so what?" sentence.

### Scoring and prioritising
Use a weighted scoring adapted from Fred David's Internal and External Factor Evaluation (IFE/EFE) matrices:
- **Weight** each factor by importance to the decision (weights within internal factors sum to 1.0; same for external).
- **Rate** each factor 1–4 (internal: 1 major weakness, 4 major strength; external: how well the current strategy responds, 1 poor, 4 superior).
- Weight × rating gives a score; sort and keep the top five per quadrant.
- Treat the totals as a structured conversation, not a measurement. The weights are judgements; record who set them and why.
- For opportunities and threats, also score **likelihood** and **timing**, so that a near-certain threat in six months outranks a speculative one in five years.

### TOWS matrix
Heinz Weihrich, "The TOWS Matrix: A Tool for Situational Analysis", *Long Range Planning* (1982). Cross the prioritised factors to generate strategies:

|  | **Strengths** | **Weaknesses** |
|---|---|---|
| **Opportunities** | **SO (maxi–maxi):** use strengths to pursue opportunities | **WO (mini–maxi):** fix weaknesses to capture opportunities |
| **Threats** | **ST (maxi–mini):** use strengths to counter threats | **WT (mini–mini):** reduce weaknesses and avoid threats (defensive, retrench, partner, exit) |

How to run it:
1. Take the top three to five factors per quadrant.
2. For each pair (e.g. S2 × O1), ask "what could we do?" and write a specific action, citing the factor codes.
3. Score each pair's interaction strength (0 none, 1 some, 2 strong). Pairs scoring 2 are the strategic hot spots.
4. Collect 2–4 options per cell, then test the shortlist against the strategy kernel in `strategic-planning.md`.

**Mini-example (regional bakery chain, decision: expand or not):** S1 loyal local brand, W1 no online ordering, O1 rising demand for local, short-supply-chain food, T1 a supermarket launching an artisan range. SO: launch branded wholesale to local cafés. WO: add click-and-collect before expanding. ST: lean on provenance and freshness that the supermarket cannot match. WT: avoid opening new stores near the supermarket's flagship locations.

## Idea-generation moves

- **Customer's SWOT.** "Write our SWOT as our best customer would, then as a customer who left."
- **Competitor's SWOT of us.** "How would our sharpest competitor's strategy team describe our weaknesses?"
- **Strength as weakness.** For each strength, ask how it limits us (a loyal base that blocks a new segment; a legacy product that funds but anchors).
- **Threat to opportunity.** For each threat, ask who benefits from it, and could that be us.
- **Pairwise forcing.** Work through every S × O and W × T pair systematically; the non-obvious pairs often produce the best options.

## Challenge and pitfalls

- **Challenge the premise:** "Is a SWOT the right tool here, or do you need a specific decision analysis, a five forces view or customer research?"
- **No decision anchor.** A SWOT that is not tied to one decision becomes a list of everything.
- **Internal/external confusion.** "Brexit" or "AI" listed as a weakness, or "our strong brand" as an opportunity.
- **Opinion as fact.** Every strength needs evidence and a comparison set.
- **Static snapshot.** Factors change; date the analysis and set a review trigger.
- **Stopping at the 2x2.** SWOT without TOWS describes; TOWS turns it into options.
- **Red-team question:** "Which of our listed strengths would a customer fail to notice if we removed it tomorrow?"

## Output shapes

- **Evidence table:** factor, claim, evidence, comparison set, confidence, weight, rating, score.
- **Prioritised SWOT 2x2:** at most five per quadrant with a "so what?" line each.
- **TOWS matrix:** SO/ST/WO/WT cells with specific options citing factor codes, and interaction scores.
- **Assumptions list:** unsupported entries, the test for each, owner and date.
- **Decision memo:** the shortlisted options, the trade-offs and the recommended next step.

## Related references

`strategic-planning.md` · `competitive-intelligence.md` · `strategic-foresight.md` · `automated-stakeholder-analysis.md` · `risk-management-frameworks.md`
