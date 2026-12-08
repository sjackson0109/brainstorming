# Operational Excellence

> **Load when:** improving how work is done and keeping it improved. That covers Lean, Six Sigma, kaizen, PDCA, Toyota Kata, daily management and tiered huddles, standard work, production yield and OEE, excellence models (Shingo, EFQM), and adapting a "best practice" from elsewhere without cargo-culting it.
> **Not for:** mapping and redesigning a single workflow, flow metrics and automation choices (→ `workflow-optimisation.md`); finding the cause of one specific failure (→ `root-cause-analysis.md`); quality systems, inspection and ISO 9001 (→ `quality-assurance.md`); framing the whole operating model (→ `business-operations.md`); revenue yield from perishable capacity (→ `yield-optimisation.md`); capturing and sharing know-how in general (→ `knowledge-management.md`).

## Opening questions

Ask one at a time.

1. **What is the gap, in numbers?** Current versus required performance on one measure (lead time, defects, cost per unit, OEE). No number means the first step is measurement, not improvement.
2. **Is the problem waste, variation or capability?** Waste and slow flow point to Lean; unexplained variation and defects with data point to Six Sigma; "we fix things but they come back" points to daily management and standard work.
3. **What is the demand rhythm?** Volume, mix and variability. Takt time (available time ÷ customer demand) tells you whether the process can keep up at all.
4. **Who will do the improving?** Front-line teams, a central CI team or consultants. Gains made by outsiders usually decay.
5. **What does leadership do each day?** If leaders never go to where the work happens, expect tools without results.
6. **What has been tried before?** Previous Lean or Six Sigma waves and why they faded tell you which pitfall to plan for.

## Frameworks and tools

### Method chooser

| Situation | Use | Why |
|---|---|---|
| Small, frequent problems; quick tests | **PDCA** (Shewhart, popularised by Deming, who preferred PDSA: Plan–Do–Study–Act) | Cheap, fast learning loop |
| Chronic defects or variation, data available | **Six Sigma DMAIC** | Statistical rigour on causes |
| Slow flow, queues, rework across steps | **Lean** with value stream mapping | Sees the whole flow, not one step |
| Bounded process change in days | **Kaizen event** (focused team, typically 3–5 days) | Momentum and visible change |
| Building improvement as a daily habit | **Toyota Kata** | Develops people, not just fixes |
| One-page problem solving and alignment | **A3** (Toyota practice; Sobek and Smalley, *Understanding A3 Thinking*, 2008) | Forces clear thinking on one sheet |
| Gains slipping back | **Daily management + standard work** | Sustains the new level |

### Lean (Womack and Jones, *Lean Thinking*, 1996)
Five principles: **value** (as the customer defines it) → **value stream** → **flow** → **pull** → **perfection**.
Wastes: Ohno's seven (transport, inventory, motion, waiting, over-processing, over-production, defects: "TIMWOOD"), plus the later Western addition of **unused skills** ("TIMWOODS").
**Value stream mapping** (Rother and Shook, *Learning to See*, 1999), how to run it:
1. Pick one product family and one customer. Walk the flow; do not map from the office.
2. Record per step: cycle time, changeover, uptime, batch size, people, and the inventory or queue in front of it.
3. Draw the timeline: value-added time versus total lead time. Process cycle efficiency = value-added time ÷ lead time; in office processes it is often a few per cent.
4. Tag waste on the map, then draw a future state that targets flow, pull and levelling.
5. Turn the gap into a short list of kaizen bursts with owners.

Worked mini-example: a claims team reports average handling time of 40 minutes but lead time of 12 days. The VSM shows 11 days of waiting across three queues, and 30% of incoming calls are "where is my claim?" failure demand. The first countermeasures are a WIP limit at triage and a status update at each stage, not faster handling.

### Six Sigma DMAIC
Origin: Motorola (1980s), scaled by GE in the 1990s.
- **Define:** problem statement, customer CTQs (critical-to-quality), SIPOC, charter.
- **Measure:** operational definitions, measurement system analysis, baseline capability (Cp/Cpk, DPMO).
- **Analyse:** stratify, test hypotheses, confirm root causes with data (→ `root-cause-analysis.md`).
- **Improve:** generate and pilot solutions; use designed experiments where factors interact.
- **Control:** control plan, SPC charts, owner, and handover to the process owner.

Critiques to raise: the "3.4 defects per million" target assumes a contested 1.5-sigma long-term shift; belt hierarchies can turn into a certification bureaucracy; heavy process discipline can suppress exploratory innovation (a criticism widely reported at 3M in the 2000s); many problems need no statistics. Lean Six Sigma blends both. Pick the tool for the problem, not the badge.

### Toyota Kata (Mike Rother, *Toyota Kata*, 2009)
Improvement kata: (1) understand the direction or challenge; (2) grasp the current condition; (3) set the next target condition; (4) run PDCA experiments towards it.
Coaching kata, five questions asked daily by a coach:
1. What is the target condition?
2. What is the actual condition now?
3. What obstacles are preventing you from reaching it, and which one are you addressing now?
4. What is your next step, and what do you expect?
5. When can we go and see what we have learned from that step?
Use it when the aim is capability building. It is slow to show results, so do not sell it as a quick win.

### Kaizen
Masaaki Imai brought the term to Western management (*Kaizen*, 1986). Two forms: daily small improvements by everyone, and focused kaizen events. Run an event only with a pre-agreed scope, data gathered beforehand, the process owner in the room, and a 30-day follow-up list.

### Workplace and equipment basics
- **5S** (sort, set in order, shine, standardise, sustain): use it to make abnormality visible, not as a tidiness campaign. If it has no link to a flow or quality problem, it will decay.
- **TPM** (Total Productive Maintenance): autonomous maintenance by operators, planned maintenance, and focused improvement on the six big losses. Pair it with OEE.
- **SMED** (Shingo, single-minute exchange of die): separate internal from external set-up work, then convert internal to external. Shorter changeovers allow smaller batches and less inventory.
- **Mistake-proofing (poka-yoke)**: design the step so the error cannot happen or is caught at once. Prefer this to inspection and retraining.

### Lean in services and knowledge work
Translate before you apply. Inventory becomes queues of tickets, cases or unread requests; motion becomes system-switching and searching; over-processing becomes duplicate approvals and gold-plated reports. Demand is less stable, so separate **value demand** from **failure demand** (John Seddon's term for demand caused by failing to do something right for the customer). Cutting failure demand is often the biggest lever in a service.

### Production yield and OEE
- **OEE** (from Nakajima's Total Productive Maintenance) = **Availability × Performance × Quality**. Example: 90% × 85% × 97% ≈ 74%. Report the three factors, not just the product.
- **Six big losses**: breakdowns, set-up and adjustment (availability); minor stops, reduced speed (performance); start-up rejects, production rejects (quality).
- **First-pass yield (FPY)** = units right first time ÷ units started, for one step. **Rolled throughput yield (RTY)** = product of FPYs across steps. Five steps at 95% give RTY ≈ 77%: rework hides in the "hidden factory".
- Build a **yield-loss waterfall** from theoretical output down to good output, and attack the largest bar first. Use SPC to separate common-cause from special-cause variation before reacting.
- OEE benchmarks are only comparable when the loss definitions match. Do not compare sites until they do.

### Standard work and daily management
- **Standard work**: takt time, work sequence and standard WIP, written by the people doing the work. It is the baseline that makes improvement visible, not a rulebook.
- **Tiered huddles**: short stand-ups at team (tier 1), supervisor (tier 2) and manager (tier 3) levels, with problems escalated upward and help flowing down the same day.
- **Visual management**: plan versus actual by hour or day at the workplace, so abnormality is obvious.
- **Board measures**: a common layout is safety, quality, delivery, cost and people (SQDCP), each with a target, today's actual and the top problem. Keep each tier to a handful of measures the team can influence.
- **Leader standard work** (David Mann, *Creating a Lean Culture*): leaders' own routines for gemba walks, huddle attendance and follow-up.

### Choosing where to start
Score candidate improvements 1–5 on **customer impact**, **size of gap**, **team control** (can the people involved change it?) and **effort** (reversed), then multiply. Start with one or two high scorers that sit on, or feed, the bottleneck. Publish the list and the parked items, so people see why their idea waits.

### Sustaining gains
Every improvement needs: an updated standard, a named process owner, a control measure with a reaction rule ("if X exceeds Y, do Z"), a layered audit, and a check at 30, 60 and 90 days. If one is missing, plan for decay.

### Excellence models
- **Shingo Model** (Shingo Institute, Utah State University): ten guiding principles (for example respect every individual, lead with humility, improve flow and pull, assure quality at the source) linking culture, systems and tools to results. Use it to test whether behaviour, not just tools, has changed.
- **EFQM Model 2025** (launched by EFQM in 2024): keeps the **Direction–Execution–Results** structure and **RADAR** assessment logic (Results, Approach, Deployment, Assessment and Refinement), with more emphasis on purpose, sustainability, ecosystems and data. Check the official brochure for the current criteria names and scoring matrices; secondary summaries disagree on details.
- Use these models for self-assessment and direction. Award applications are a choice, not the goal.

### Adapting a "best practice" from elsewhere
Treat any practice as a hypothesis. Know the benchmarking types: internal, competitive, functional and generic (Robert Camp's Xerox work, 1989). Before adopting, check:

| Fit test | Question |
|---|---|
| Context | What conditions made it work there (volume, regulation, skills, culture)? Do we have them? |
| Mechanism | Why does it work? Can we name the causal mechanism, not just the practice? |
| Scale | Does it hold at our size and variety? |
| Evidence | Is the evidence more than a case study or a vendor story? |
| Localise | What must we change, and what must we keep for it to still work? |

Pilot it with a measure and a stop rule. Internal transfer is "sticky" (Szulanski, 1996): it fails mostly on absorptive capacity and relationships, not ignorance of the practice.

## Idea-generation moves

- **"Walk the eight wastes."** Take one named process and list one example of each waste.
- **"Lead time versus touch time."** Where does work wait, and why?
- **"What would takt demand?"** If the process had to hit takt with no overtime, what would have to change?
- **"Make the abnormal visible."** What one board or signal would show a problem within the hour?
- **"Next target condition, not the end state."** What can be true in two weeks?
- **"Stop one thing."** Which report, approval or inspection adds no value the customer would pay for?
- **"Copy the mechanism, not the practice."** For a borrowed idea, state why it works, then design our version.

## Challenge and pitfalls

- **Challenge the premise:** "Is efficiency the goal?" In some services, slack and resilience matter more than utilisation. Lean done badly removes the buffers that absorb shocks.
- **Tools without leadership.** 5S boards and VSM posters with no leader routines decay within months.
- **Improvement as headcount cuts.** If kaizen leads to redundancies, ideas stop. Agree a no-layoffs-from-improvement stance or expect resistance.
- **Optimising away from the constraint.** Gains at a non-bottleneck step add inventory, not output (→ `workflow-optimisation.md`).
- **Belt counts and project counts as success measures.** Measure outcomes on the customer and the P&L.
- **Reacting to noise.** Without SPC, teams chase common-cause variation.
- **Cargo-cult benchmarking.** Copying Toyota's visible practices without its management system.
- **Red-team question:** "Six months after the consultants leave, what will the front-line team do differently every day, and who checks?"

## Output shapes

- **A3**: background, current condition, target, root cause, countermeasures, plan, follow-up.
- **Current and future value stream map** (Mermaid flowchart) with lead time and process cycle efficiency.
- **DMAIC charter**: problem, CTQ, baseline, target, scope, team, timeline.
- **OEE and yield-loss waterfall**, with the six big losses quantified.
- **Tiered huddle design**: tiers, attendees, board metrics, escalation rules.
- **Sustain checklist**: standard, owner, control measure, reaction rule, audit cadence.
- **Practice-transfer fit table** for any borrowed best practice.

## Related references

`workflow-optimisation.md` · `quality-assurance.md` · `root-cause-analysis.md` · `business-operations.md` · `knowledge-management.md`
