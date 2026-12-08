# Systems Thinking

> **Load when:** a problem keeps coming back, a fix made things worse, outcomes emerge from many interacting parts, or the user needs to trace knock-on effects of a decision across functions, stakeholders and time (cross-domain impact analysis).
> **Not for:** finding the cause of one specific incident or defect (→ `root-cause-analysis.md`), building quantified future scenarios (→ `scenario-modelling.md`), horizon scanning and long-range futures (→ `strategic-foresight.md`), borrowing solutions from other fields by analogy (→ `analogical-reasoning.md`), redesigning reporting lines and roles (→ `organisational-design.md`).
> **Boundary:** a hand-drawn causal map is a hypothesis, not a model. Do not present loop diagrams as predictions; quantified claims need a simulation built and validated against data.

## Opening questions

Ask one at a time; skip any already answered.

1. **What behaviour over time worries you?** Ask for a sketch: rising, falling, oscillating, S-curve, overshoot and collapse. A trend, not a single event, is the unit of analysis.
2. **What has already been tried, and what happened next?** Fixes that worked briefly then faded are the strongest clue to the structure.
3. **Where is the boundary?** What is inside the system, what is treated as outside, and who decided? Moving the boundary often moves the answer.
4. **What kind of problem is this?** Clear, complicated, complex or chaotic (Cynefin below). It decides whether to analyse or to probe.
5. **Who sees it differently?** Name the groups whose account of "the problem" would contradict the user's. Their view is part of the system.
6. **What delays sit between action and result?** Months-long delays explain most overshoot and most "it isn't working" panics.

## Frameworks and tools

### Iceberg model: the opening ladder
Walk down four levels: **events** (what happened) → **patterns** (what keeps happening) → **structures** (rules, incentives, flows, feedback that produce the pattern) → **mental models** (beliefs that keep the structure in place). Interventions at the event level are reactive; most leverage sits in structure and mental models. Use it in the first ten minutes to move the user off the latest incident.

### Stocks and flows
- **Stock:** anything that accumulates (cash, backlog, trust, skilled staff, technical debt, customers). **Flow:** the rate in or out (hires and leavers per month).
- How to run it: name the stock the user cares about, list every inflow and outflow, then ask which flow they control and how fast. A stock changes only through its flows, so "improve morale" has to become "raise this inflow or cut that outflow".
- Bathtub check: if inflow exceeds outflow, the stock rises even while the inflow is falling. Use this to correct "hiring is slowing, so headcount is falling" errors.

### Feedback loops and causal loop diagrams (CLDs)
Build a CLD with the user step by step:
1. List 6–12 variables as **nouns that can rise or fall** ("staff workload", not "overwork problem").
2. Draw links and mark polarity: **+** (moves the same way) or **−** (moves the opposite way).
3. Find closed loops. Count the − links: even = **reinforcing (R)**, odd = **balancing (B)**.
4. Mark **delays** (‖) on slow links.
5. Read each loop aloud as a story. If the story does not match observed behaviour, the diagram is wrong.
Reinforcing loops drive growth or collapse; balancing loops seek a goal and resist change. Policy resistance usually means a hidden balancing loop.

Worked mini-example (support team backlog):
- **B1 (the fix):** backlog ↑ → overtime ↑ → tickets closed ↑ → backlog ↓.
- **R1 (the side effect, delayed):** overtime ↑ → fatigue ↑ ‖ → error rate ↑ → reopened tickets ↑ → backlog ↑.
- **R2 (the spiral):** fatigue ↑ ‖ → leavers ↑ → experienced staff ↓ → tickets closed ↓ → backlog ↑.
- Reading: overtime works for weeks, then the delayed loops take over. This is "fixes that fail". Leverage is capacity and error prevention, not more overtime.

```mermaid
graph LR
  Backlog -->|+| Overtime
  Overtime -->|+| Closed[Tickets closed]
  Closed -->|−| Backlog
  Overtime -->|+ delay| Fatigue
  Fatigue -->|+| Errors[Error rate]
  Errors -->|+| Reopened[Reopened tickets]
  Reopened -->|+| Backlog
```

### Behaviour-over-time patterns
| Pattern | Usual structure | First question |
|---|---|---|
| Exponential growth or collapse | Dominant reinforcing loop | What feeds itself here? |
| Goal-seeking | Balancing loop | What is the goal, and who set it? |
| Oscillation | Balancing loop with a delay | Where is the delay between action and effect? |
| S-curve | Reinforcing loop meeting a limit | What is the limit, and when will it bind? |
| Overshoot and collapse | Growth that erodes its own resource | Is the resource renewable, and how fast? |

### When to quantify (system dynamics)
Jay Forrester founded system dynamics at MIT; John Sterman's *Business Dynamics* (2000) is the standard text. Build a simulation only when the decision is large, data exist for the key stocks and flows, and qualitative maps disagree about which loop dominates. Software such as Vensim or Stella supports this; check current versions and licences. For workshop mapping, a whiteboard or Mermaid is enough.

### System archetypes (popularised by Senge, *The Fifth Discipline*, 1990)

| Archetype | Diagnostic question | Typical leverage |
|---|---|---|
| Fixes that fail | Did the quick fix bring the problem back worse, later? | Name the delayed side effect; fund the fundamental fix |
| Shifting the burden | Is a symptomatic fix eroding the ability to do the real fix (dependency on consultants, heroics, overtime)? | Strengthen the fundamental solution; wean off the crutch |
| Limits to growth | Did growth slow despite more effort? | Stop pushing growth; find and remove the limiting constraint |
| Success to the successful | Does early winning get more resources, starving the alternative? | Separate allocation from past wins; ring-fence the other option |
| Tragedy of the commons | Are individuals rationally overusing a shared resource? | Make total usage visible; govern the commons (rules, quotas, pricing) |
| Escalation | Is each party reacting to the other's threat (price war, arms race)? | Unilateral de-escalation or a shared, bigger goal |
| Eroding goals | Is the target being lowered to close the gap? | Anchor goals to external standards; make the drift visible |
| Growth and underinvestment | Is capacity investment waiting until demand proves itself, which caps demand? | Invest ahead of the signal; set the standard before the shortfall |

Use them as hypotheses: "this looks like shifting the burden; does the evidence fit?"

### Meadows' leverage points
From Donella Meadows, *Leverage Points: Places to Intervene in a System* (1999). Ranked from weakest (12) to strongest (1): 12 constants and parameters (taxes, targets); 11 buffer sizes; 10 structure of stocks and flows; 9 lengths of delays; 8 strength of balancing loops; 7 gain of reinforcing loops; 6 structure of information flows (who sees what); 5 rules (incentives, constraints); 4 power to self-organise; 3 goals; 2 paradigm; 1 power to transcend paradigms.
How to apply: list every proposed intervention, place each on the ladder, and challenge any plan whose ideas all sit at 10–12. Most budgets and KPIs are at level 12. Higher levels have more leverage but face more resistance and are slower; pair one high-level move with a quick parameter win.

### Cynefin (Dave Snowden): what kind of problem is this?
| Domain | Cause and effect | Approach |
|---|---|---|
| Clear (formerly simple, obvious) | Self-evident | Sense–categorise–respond; best practice |
| Complicated | Discoverable by experts | Sense–analyse–respond; good practice |
| Complex | Visible only in hindsight | Probe–sense–respond; safe-to-fail experiments |
| Chaotic | None perceivable | Act–sense–respond; stabilise first |
| Confusion (centre) | Unknown which domain applies | Break the problem into parts and place each |
Use it before choosing a method: CLDs and archetypes suit complicated and complex problems; in a chaotic situation, act first (→ `crisis-management.md`). Snowden's terminology has changed over time; check his current writing if precise labels matter.

### Soft Systems Methodology (Peter Checkland)
For messy situations where people disagree about what the problem is. Draw a **rich picture** (people, conflicts, concerns, informal power), then write **root definitions** for several viewpoints using **CATWOE**: Customers, Actors, Transformation (input → output), Weltanschauung (worldview that makes it meaningful), Owners (who can stop it), Environmental constraints. Compare each conceptual model with reality and look for changes that are "systemically desirable and culturally feasible". Writing two conflicting root definitions of the same activity is often the insight.

### Boundary critique (Werner Ulrich, Critical Systems Heuristics)
Where the boundary is contested, ask each question twice, as "is" and "ought":
- **Motivation:** who benefits, and what is the purpose?
- **Control:** who decides, and what resources do they control?
- **Knowledge:** whose expertise counts, and what guarantees success?
- **Legitimacy:** who is affected but not involved, and who speaks for them?
Gaps between "is" and "ought" answers show whose interests the current boundary leaves out.

### Viable System Model (Stafford Beer)
For diagnosing why an organisation cannot cope with its environment. Map five functions: **S1** operations that deliver value; **S2** coordination between them; **S3** control and resource allocation (with **S3\*** audit); **S4** intelligence about the outside and the future; **S5** policy and identity. Look for a missing or starved function (commonly S4, or S2 replaced by ad hoc escalation) and check **requisite variety** (Ashby): a controller must have as much variety as what it controls, so either amplify management capacity or reduce the variety it must handle.

### Unintended consequences
Robert Merton (1936) named the causes: ignorance, error, immediate interest overriding long-term interest, basic values, and self-defeating prophecy. Check every proposal for:
- **Goodhart's law:** a measure that becomes a target ceases to be a good measure.
- **Perverse incentives:** the "cobra effect" story is probably apocryphal; use a documented local example instead.
- **Displacement:** the problem moves to a neighbouring team, region or time period.
- **Compensation:** people adjust to cancel the gain (risk compensation, induced demand from new road capacity).

## Cross-domain impact analysis

Use when a decision in one function or sector will ripple into others.

- **Futures wheel (Jerome Glenn):** put the change at the centre, write first-order effects around it, then second- and third-order effects off each. Ask "and then what?" at least twice. Flag effects that loop back to the centre; they become CLD loops.
- **Cross-impact matrix:** list 5–10 domains or events on both axes (e.g. operations, finance, people, customers, regulators, suppliers, IT). In each cell, mark how a change in the row affects the column: sign (+/−), strength (0–3) and lag (now, months, years). Row totals show drivers, column totals show the most exposed domains.
- **Who is missing?** Run the change past each function and stakeholder not in the room: the CFO, the regulator, frontline staff, a key supplier, a future customer. Write the one sentence each would say.
- **Time slices:** list effects at one week, one year and five years. Short-term gains with long-term costs are the signature of fixes that fail.

## Idea-generation moves

- **"Draw the behaviour, not the event."** Sketch the trend line before discussing causes.
- **"What would make this problem worse?"** Then reverse each answer; it often exposes the loops.
- **"Find the balancing loop."** If effort is not working, what is pushing back, and what goal is it seeking?
- **"Climb the ladder."** For each idea, propose a version one Meadows level higher.
- **"Shorten the delay."** Faster feedback (daily data, nearer decision-makers) often beats a bigger intervention.
- **"Change who sees what."** Make an invisible flow visible to the people whose actions drive it (level 6).
- **"Move the boundary."** Redraw the system to include the supplier, the customer or the regulator and ask what changes.
- **"Run the archetype list."** Ask of each archetype: "is this happening here?"

## Challenge and pitfalls

- **Challenge the premise:** is this really a systemic problem, or a single clear failure that a simple fix will solve? Not everything needs a loop diagram.
- **Everything-connects-to-everything maps.** Diagrams of 40+ variables explain nothing. Cap a CLD at about a dozen variables and the two or three loops that explain the behaviour.
- **Vague variables.** "Culture" and "communication" cannot rise or fall measurably. Rename them until they can.
- **Ignoring delays.** Most oscillation and over-correction comes from acting before the last action has worked.
- **Confusing correlation with a causal link.** Every arrow is a claim; ask what evidence supports it.
- **Systems thinking as a reason not to act.** Complexity calls for small, safe-to-fail probes, not paralysis.
- **Leaving out power.** SSM and stakeholder views matter because those who own the system may prefer the current behaviour.
- **Red-team question:** "If this intervention works exactly as planned, who or what will push back, and how soon?"

## Output shapes

- **Iceberg table:** events / patterns / structures / mental models, with one intervention per level.
- **CLD in Mermaid:** `graph LR` with links labelled `+` or `−` and loops tagged R1, B1; one paragraph per loop.
- **Stock-and-flow sketch:** the key stock, its inflows and outflows, and which ones the user controls.
- **Archetype diagnosis:** archetype, evidence for, evidence against, leverage point.
- **Leverage ladder:** proposed interventions ranked on Meadows' 12 levels with feasibility.
- **Cross-impact matrix:** domain × domain with sign, strength and lag.
- **Futures wheel:** first-, second- and third-order effects, with loops back to the centre flagged.
- **CATWOE grid:** one column per stakeholder worldview.

## Related references

`root-cause-analysis.md` · `scenario-modelling.md` · `strategic-foresight.md` · `analogical-reasoning.md` · `organisational-design.md`
