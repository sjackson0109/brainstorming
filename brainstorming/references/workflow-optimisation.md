# Workflow Optimisation

> **Load when:** mapping, measuring and redesigning a specific workflow or process: finding where work waits, removing bottlenecks, setting WIP limits, choosing what to automate (and how), or using process mining on system event logs.
> **Not for:** building a Lean or Six Sigma programme, daily management and sustaining gains (→ `operational-excellence.md`); diagnosing why one failure keeps happening (→ `root-cause-analysis.md`); the whole operating model (→ `business-operations.md`); supply-chain flows between firms (→ `supply-chain-optimisation.md`); integrating systems technically (→ `technology-integration.md`); writing up the final SOP or diagram syntax (→ `mermaid-diagrams.md`).
> **Boundary:** process mining and task mining process personal data about staff. Monitoring and automated decisions about people raise data protection and employment-law issues (see Challenge and pitfalls).

## Opening questions

Ask one at a time.

1. **Where does the process start and end?** Name the trigger and the "done" state from the customer's view. Vague boundaries produce useless maps.
2. **How much flows through it, and how variable is it?** Items per week, mix of types, peaks.
3. **What is the lead time versus the touch time?** If no one knows, measure 20 items by hand before anything else.
4. **Where does work wait or come back?** Queues, approvals, missing information, rework loops.
5. **What is the goal: speed, cost, quality, capacity or compliance?** They trade off; pick one primary measure.
6. **What systems hold the data?** Event logs in ERP, CRM or ticketing tools make process mining possible; paper and email make it hard.

## Frameworks and tools

### SIPOC (scope first)
One table: **Suppliers → Inputs → Process (5–7 high-level steps) → Outputs → Customers**. Use it in the first 15 minutes to agree boundaries and name the customer. If the team cannot agree on the customer, stop and resolve that.

### Swimlane maps and BPMN 2.0
- **Swimlane map**: one lane per role or team, steps in boxes, handoffs crossing lanes. Every lane crossing is a candidate for delay or error. Good for workshops.
- **BPMN 2.0** (OMG standard, also ISO/IEC 19510:2013): use when the model will be executed by a workflow engine or must be precise for audit. Core elements: events (start, end, intermediate), activities, gateways (exclusive, parallel, inclusive, event-based), sequence and message flows, pools and lanes. Keep workshop maps simple and convert to BPMN later.
- Map **as-is** from observation and data, not from the procedure manual. Mark each step: value-adding, necessary non-value-adding (regulatory), or waste.
- In a chat session, draw the map as a Mermaid flowchart with one subgraph per lane.

### Flow metrics
| Measure | Definition | Use |
|---|---|---|
| **Lead time** | Request to delivery, as the customer sees it | Customer promise |
| **Cycle time** | Start of work to finish | Team performance |
| **Touch time** | Time actually worked on the item | Process cycle efficiency = touch ÷ lead |
| **WIP** | Items started but not finished | Main lever on lead time |
| **Throughput** | Items finished per period | Capacity |
| **Work item age** | How long an unfinished item has been in progress | Early warning for stuck work |

**Little's Law** (Little, 1961): average WIP = throughput × average lead time, for a stable system. Rearranged: lead time = WIP ÷ throughput. Example: 120 open cases and 30 closed per week means about 4 weeks' lead time. Halving WIP with the same throughput halves lead time, with no one working faster. Report percentiles (for example 85th) rather than averages when making promises.

### Theory of Constraints (Goldratt, *The Goal*, 1984)
Throughput is set by one constraint. Five focusing steps:
1. **Identify** the constraint: the step with the longest queue in front of it, or highest utilisation.
2. **Exploit** it: no idle time, no defective inputs, no non-essential work on it.
3. **Subordinate** everything else: release work at the constraint's pace (drum-buffer-rope).
4. **Elevate** it: add capacity only after steps 2–3.
5. **Repeat**, and do not let inertia become the constraint.
Utilisation trap: queues grow sharply as utilisation nears 100%, so running every step "fully loaded" maximises waiting.

### Redesign heuristics
- **ECRS:** for each step, can we **Eliminate**, **Combine**, **Rearrange** or **Simplify** it?
- Move checks to the source (fix inputs, not outputs). Replace serial approvals with parallel or threshold-based ones. Cut handoffs by giving one person or team end-to-end ownership.
- Triage at entry: separate simple from complex work into different lanes.

### Kanban for knowledge work
Kanban for software and service work was developed by David J. Anderson (*Kanban*, 2010); *The Kanban Guide* (Vacanti and Coleman) sets out a minimal version. Practices:
- Visualise the workflow with explicit columns and policies ("definition of done" per column).
- **Limit WIP** per column or per person; start with current WIP minus a little, and lower it until queues become visible.
- Pull, do not push: start new work only when capacity frees.
- Manage flow with the measures above; review blocked and aged items daily.

### Automation candidates
Score each step 1–5 on **volume**, **rule-based** (versus judgement), **input stability** (structured digital data, stable screens), **error cost** and **change frequency** (reverse). Automate only after the process has been simplified.

| Option | Fits | Risks |
|---|---|---|
| **API or native integration** | Stable systems with APIs; high volume | Build cost; needs IT ownership |
| **Workflow / low-code platform** | Approvals, forms, routing between people | Shadow IT, sprawl of unmanaged flows |
| **RPA** (software bots driving user interfaces) | Legacy systems without APIs; stable screens | Brittle when screens change; maintenance cost; often a bridge to proper integration |
| **Agentic AI automation** (LLM agents that plan and call tools) | Unstructured inputs, variable cases, drafting and triage | Non-deterministic errors, prompt injection, unclear audit trail, cost per run |

For agentic automation: start with human-in-the-loop on low-risk steps, log every action, restrict tools and permissions, measure error rates against the human baseline, and keep a manual fallback. Where the output is a decision about a person (credit, hiring, benefits), stop and check law: GDPR Art. 22 limits solely automated decisions with legal or similarly significant effects (in the UK, the Data (Use and Access) Act 2025 replaced Art. 22 with Arts 22A–22D, in force from early 2026: more permissive, but with mandatory safeguards such as the right to human review; check current ICO guidance), and the EU AI Act treats many employment and credit uses as high-risk.

### Process mining
Process mining reconstructs the real process from event logs (case ID, activity, timestamp). Wil van der Aalst is the field's founder (*Process Mining: Data Science in Action*, 2nd ed., 2016). Three uses: **discovery** (what actually happens, including the variants), **conformance** (where it deviates from the intended model) and **enhancement** (bottlenecks and rework on the map). Tools include Celonis, SAP Signavio, UiPath Process Mining and Microsoft's process mining in Power Automate, plus open-source options such as PM4Py; check current offerings. Newer object-centric methods handle processes where one order touches many items.
How to run it: pick one process with clean logs, extract 3–12 months, check timestamps and case IDs, then look at the top variants, rework loops and waiting time between steps before trusting any automated insight.

## Idea-generation moves

- **"Staple yourself to an order."** Follow one item from trigger to done and log every wait.
- **"Where is the queue?"** The longest queue usually sits in front of the constraint.
- **"Halve WIP for two weeks."** Predict the lead-time change with Little's Law, then test it.
- **"Count the lane crossings."** Each handoff is a candidate to remove.
- **"What if this approval disappeared?"** Replace it with a threshold, a sample audit or an after-the-fact check.
- **"Separate the 80% simple cases."** Give them a fast lane.
- **"Fix the input, not the output."** Which upstream form or requirement causes most rework?

## Challenge and pitfalls

- **Challenge the premise:** "Should this process exist at all?" Sometimes the answer is to stop the work, change the policy that creates it, or let the customer self-serve.
- **Automating a broken process** makes the mess faster and harder to change.
- **Optimising a non-constraint** adds inventory, not throughput.
- **Mapping the "should", not the "is".** Workshop maps describe intent; logs and observation show reality.
- **Averages** hide the long tail customers complain about.
- **Process mining as surveillance.** Event and task-mining data identify staff. Do a DPIA, have a lawful basis and a clear purpose, minimise and pseudonymise, tell staff, and do not use it to rank individuals. In Germany and other countries with works councils, technical monitoring usually needs co-determination (Germany: BetrVG §87(1) no. 6). Covert monitoring is rarely lawful; follow ICO employment-practices guidance in the UK.
- **RPA bot sprawl** with no owner, no change control and credentials stored in scripts.
- **Red-team question:** "If volume doubled tomorrow, which step breaks first, and would our new design have caught it?"

## Output shapes

- **SIPOC** for scope.
- **As-is and to-be swimlane map** (Mermaid), with waits and rework loops marked.
- **Flow dashboard**: WIP, throughput, lead-time percentiles, work item age.
- **Constraint analysis**: step × capacity × demand × utilisation × queue.
- **Automation scorecard**: step × five criteria × option (API, workflow, RPA, agent) × risk × owner.
- **Kanban board design**: columns, policies, WIP limits, review cadence.

## Related references

`operational-excellence.md` · `business-operations.md` · `root-cause-analysis.md` · `technology-integration.md` · `mermaid-diagrams.md`
