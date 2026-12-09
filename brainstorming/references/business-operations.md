# Business Operations

> **Load when:** someone wants to think through how a business, function or service actually runs. That includes designing or redesigning an operating model, fixing a struggling function, planning operations for a new initiative, or deciding where to start when "operations" is the problem but the cause is unclear. This is the operations hub: frame the problem here, then route to a specialist file.
> **Not for:** product features and roadmaps (→ `product.md`); system architecture (→ `software-architecture.md`, `technical.md`); go-to-market and customer-facing strategy (→ `commercial-strategy.md`); long-range direction and goals (→ `strategic-planning.md`); reporting lines and role design in depth (→ `organisational-design.md`); headcount forecasting (→ `workforce-planning.md`).

## Opening questions

Conversation rules: ask **one question at a time**, offer **multiple-choice answers** where you can, and **lead with a recommendation**. Propose 2–3 approaches, say which you would pick and why, keep designs as simple as the problem allows, and present the answer in sections, checking practical fit after each one.

1. **What is the symptom, and who feels it?** Late delivery, high cost, errors, burnt-out staff, unhappy customers, failed audit. The symptom picks the route (see the routing table).
2. **Is this a design question or a performance question?** (a) We are setting up something new. (b) It exists but underperforms. (c) It works but will not scale. (d) Not sure. Design goes to the canvas; performance goes to measurement first.
3. **What does the value stream look like end to end?** Ask for the trigger, the output and the customer. If no one can name the customer of the process, start there.
4. **What is the constraint you cannot move?** Budget, headcount, regulation, a legacy system, a union or works-council agreement, a contract.
5. **How is performance measured today, and who looks at it?** No measure, or a measure no one acts on, is itself a finding.
6. **What has already been tried?** Previous reorganisations, tools or consultants, and why they did not stick.

## Frameworks and tools

### Operating model canvas (Campbell, Gutierrez and Lancelott, *Operating Model Canvas*, 2017)
Use when designing or redesigning how a unit delivers its value proposition. Fill it in twice: current state, then target state.

| Element | Question to ask | Typical finding |
|---|---|---|
| **Value delivery chains** (centre) | What are the 3–5 end-to-end chains that deliver value to each customer type? | Chains cut across departments no one owns |
| **Organisation** | Who does the work, and how are they grouped and governed? | Handoffs at every functional boundary |
| **Locations** | Where is work done, and where are assets and people? | Duplicate sites, time-zone gaps |
| **Information** | What data and systems does each chain need? | Re-keying between systems; no single customer record |
| **Suppliers** | What is bought in, and how critical is it? | Single-source dependency (→ `vendor-management.md`) |
| **Management system** | Planning, budgeting, performance reviews, risk, incentives | Targets that reward local optimisation |

How to run it: draw the chains first, then work outward. For each element, mark "keep / change / unknown". The "unknown" cells are your next questions.

### Five-lens diagnostic (quick version)
When the canvas is too heavy, score the problem area 1–5 on each lens and discuss the two lowest:
- **Process**: is the work defined, measured and stable? (→ `workflow-optimisation.md`, `operational-excellence.md`)
- **People**: are roles, skills, capacity and accountability clear? Build a RACI with one "A" per decision. (→ `organisational-design.md`)
- **Technology**: do systems support the process, or does the process work around them?
- **Data**: can you see performance without a manual spreadsheet build each week?
- **Governance**: who decides, how often, on what evidence? Is there a cadence of operational reviews?

### Routing table

| Symptom or question | Go to |
|---|---|
| Waste, variation, no improvement culture, gains that do not stick | `operational-excellence.md` |
| Slow or tangled process, handoffs, queues, "should we automate this?" | `workflow-optimisation.md` |
| Inventory, suppliers, logistics, demand planning | `supply-chain-optimisation.md` |
| Defects, complaints, inspection, ISO 9001-style quality systems | `quality-assurance.md` |
| Supplier selection, contracts, SLAs, outsourcing | `vendor-management.md` |
| A recurring failure whose cause is unknown | `root-cause-analysis.md` |
| Too many projects, competing priorities, capacity to change | `portfolio-management.md` |
| Revenue from fixed, perishable capacity (seats, rooms, slots) | `yield-optimisation.md` |

Load at most two specialists at once. If the user names three symptoms, ask which one hurts most this quarter.

## Idea-generation moves

- **"Follow one unit of work."** Trace a single order, claim or ticket from trigger to done, and count the handoffs, waits and systems touched.
- **"Delete before you automate."** For each step, ask whether anyone would notice if it stopped.
- **"Who is the customer of this report or meeting?"** Kill or merge outputs with no named customer.
- **"Double the volume."** What breaks first if demand doubled next month? That is your scaling constraint.
- **"Move the decision closer to the work."** Which approvals could front-line staff make within a limit?
- **"Buy, build, share or stop."** For each capability, test whether a supplier, a shared service or simply not doing it beats the current set-up.
- **"Run it as a service."** Write a one-line service promise (what, for whom, how fast, how well) for an internal function and see if it can be measured.

## Challenge and pitfalls

- **Challenge the premise:** "Is this really an operations problem?" Late delivery can come from over-promising in sales, and high cost can come from product complexity. Check upstream before redesigning operations.
- **Restructuring as the default fix.** Changing reporting lines rarely fixes a broken value chain; map the chain first.
- **Tool-first thinking.** A new ERP, workflow tool or AI agent will automate the current mess unless the process is fixed first.
- **Averages hide the problem.** Ask for the distribution (90th percentile lead time, worst week), not the mean.
- **Local optimisation.** Improving one department's metric can starve the bottleneck elsewhere.
- **Ignoring the management system.** Incentives and budgets often explain behaviour better than process maps do.
- **Change load.** Count the change programmes already landing on the same teams (→ `portfolio-management.md`).
- **Red-team question:** "If we did nothing for six months, what would actually get worse, and how would we know?"

## Output shapes

- **Operating model canvas**, current versus target, with keep/change/unknown marks.
- **Five-lens scorecard**: lens × score × evidence × next question.
- **RACI** for the 5–10 decisions that matter most.
- **Value chain map** as a Mermaid flowchart with one swimlane per team.
- **Options table**: 2–3 approaches × cost, time, risk, change load, recommendation.
- **90-day operations plan**: quick wins, structural changes, measures, owners and review cadence.

## Related references

`operational-excellence.md` · `workflow-optimisation.md` · `organisational-design.md` · `supply-chain-optimisation.md` · `portfolio-management.md`
