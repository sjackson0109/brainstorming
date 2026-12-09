# Technical and Engineering Problems

> **Load when:** a technical or engineering brainstorm that is broad, early or spans several areas ("help me think through how to build X", "what should our tech approach be?"), or when you need to frame an engineering problem before choosing a specialist reference. This is the engineering hub: frame the problem here, then route.
> **Not for:** product features and user value (→ `product.md`), business and commercial direction (→ `commercial-strategy.md`, `strategic-planning.md`), team processes outside engineering (→ `business-operations.md`). Once the question is clearly about one area, load the specialist file from the routing table below.

## Opening questions

Conversation rules:
1. **One question at a time.** Each answer should narrow the design space.
2. **Multiple choice where possible.** Offer 2–4 concrete options ("Is this more like A, B or C?") rather than open prompts.
3. **Lead with a recommendation.** Once you understand the problem, propose 2–3 approaches, recommend one and give the reason.
4. **Simplicity first.** Prefer the simplest solution that meets the stated requirements; make the user argue for complexity.
5. **Validate incrementally.** Present the design in sections and check alignment after each, rather than one long answer.

Ask, skipping anything already answered:
1. **What problem, for whom, and what happens if we do nothing?** Separate the goal from the solution the user arrived with ("we need Kafka" usually means "we need X to happen reliably").
2. **What exists today?** Greenfield, extending a live system, or replacing one. Current stack, data volumes, known pain.
3. **What must be true when it works?** The 2–3 quality attributes that dominate (latency, availability, cost, time to market, security, changeability), with a number for each.
4. **What is fixed?** Budget, deadline, regulation and data residency, mandated platforms, team size and skills, things that cannot change.
5. **Who will run it at 3 a.m.?** Operating model and skills often rule options out faster than features do.

## Frameworks and tools

### Engineering problem-framing method
Work through these six steps in order. Do not jump to step 4 before steps 1–3 have written answers.

| Step | Output | Check |
|---|---|---|
| 1. Requirements | Functional scope as 3–7 user or system outcomes; explicit non-goals | Can someone say what is out of scope? |
| 2. Constraints | Fixed budget, dates, regulation, platforms, skills, existing contracts | Is each constraint real, or an assumption to test? |
| 3. Quality attributes | Ranked list with measurable targets (scenario form: stimulus → response → measure) | Does each have a number and an owner? |
| 4. Options | 2–4 genuinely different approaches, including "do less" or "buy" | Is there a boring option and a non-software option? |
| 5. Trade-offs | Option × quality attribute table: better/worse/same, plus cost to build and to run, and reversibility | Which attribute does each option sacrifice? |
| 6. Decision record | ADR: context, decision, consequences, options considered, review trigger | Would a new joiner understand why in a year? |

**Reversibility rule:** for decisions that are cheap to undo ("two-way doors"), decide quickly and move on. For costly ones (data model, primary platform, public API contract, vendor lock-in), slow down, prototype and write an ADR.

**Spike before you argue.** When the team is split on a factual question (will it meet the latency? does the library handle our case?), timebox a spike of a day or two instead of debating.

### Option comparison template
Keep it empty until the user's own requirements fill it; do not pre-fill a stack.

| Criterion (weight) | Option A | Option B | Option C |
|---|---|---|---|
| Top quality attribute 1 | | | |
| Top quality attribute 2 | | | |
| Build cost / time | | | |
| Run cost and operating load | | | |
| Team fit (skills, cognitive load) | | | |
| Reversibility / lock-in | | | |
| Key risk | | | |

Use weights only if stakeholders agree them before scoring; otherwise compare qualitatively and name the deciding trade-off.

### Routing table: load the specialist
Route to one or two files; do not load all of them.

| If the conversation is about… | Load |
|---|---|
| System structure, styles, monolith vs microservices, DDD boundaries, ADRs, C4, fitness functions | `software-architecture.md` |
| API contracts, REST/GraphQL/gRPC/events, versioning, OpenAPI, API governance | `api-design.md` |
| Moving workloads to cloud, the 7 Rs, landing zones, migration waves | `cloud-migration.md` |
| Data models, warehouses, lakehouses, data mesh, pipelines, data governance | `data-architecture.md` |
| CI/CD, DORA metrics, platform engineering, SRE practices, team culture of delivery | `devops-culture.md` |
| Deploying, monitoring and governing ML models in production | `machine-learning-operations.md` |
| Growth in load, capacity planning, performance, horizontal vs vertical scaling | `scalability-planning.md` |
| Network design, connectivity, segmentation, SD-WAN, zero trust networking | `technical-networking.md` |
| Connecting existing or third-party systems, iPaaS, ESB, legacy integration | `technology-integration.md` |
| Technology choices over time, tech radar, sequencing platform investment | `technology-roadmapping.md` |
| Something is broken or slow now: diagnosis, incidents, debugging | `troubleshooting-and-problem-solving.md` |
| Secure coding, OWASP Top 10, threat modelling in the SDLC | `secure-web-development.md` |
| Drawing the design: flowcharts, sequence, C4, ER diagrams | `mermaid-diagrams.md` |

For security testing of APIs, load `api-security-testing.md`; for wider security strategy, `cybersecurity.md`.

### Lightweight checklists to borrow
- **Well-Architected pillars** (AWS: six including sustainability; Azure: five) as a gap check; details in `software-architecture.md`.
- **DORA metrics** (deployment frequency, change lead time, change failure rate, failed deployment recovery time) for delivery health; details in `devops-culture.md`.
- **SLOs and error budgets** (Google SRE books) to turn "reliable" into a target and a policy.
- **STRIDE** for a five-minute threat pass on any new data flow; details in `secure-web-development.md`.

## Idea-generation moves

- **"What is the boring solution?"** A cron job, a database table, a managed service, a spreadsheet. Start there and make each extra component justify itself.
- **"Buy, build, or don't."** For each component: is this our differentiator? If not, buy or use managed; if nobody needs it, drop it.
- **"Halve the scope, double the quality."** What would a version with half the features and twice the reliability look like?
- **"Design the rollback first."** How would you undo this change at 3 a.m.? Options with no rollback get a risk flag.
- **"Constraint flip."** Remove one constraint (budget, deadline, legacy system) and see which option appears; then ask whether that constraint is really fixed.
- **"Who else has solved this?"** Look for the pattern name (queue-based load levelling, strangler fig, outbox) before inventing.

## Challenge and pitfalls

- **Solution-first framing.** The user names a technology before a problem. Ask what outcome it is meant to produce and test alternatives.
- **Unmeasured "-ilities".** "Scalable" and "secure" with no numbers cannot be traded off or tested.
- **Anchoring on a stack.** Do not suggest specific products until requirements and constraints are written down; then name current, maintained options and say why.
- **Over-engineering for imagined scale.** Ask for actual load and growth evidence before designing for millions of users.
- **Ignoring run cost and people.** The cheapest build can be the most expensive to operate; skills and on-call capacity are constraints.
- **Licence and lock-in surprises.** Check licence terms of key components (for example Terraform moved to the Business Source Licence in 2023; OpenTofu is the open-source fork) and the exit cost of managed services.
- **Red-team question:** "If this project fails in 18 months, what is the most likely technical reason, and what would we see in month three?"

## Output shapes

- **Problem frame:** requirements, non-goals, constraints, ranked quality attributes with targets.
- **Options and trade-offs table** (template above) with a recommendation and the deciding trade-off stated in one sentence.
- **ADR** (Nygard format: title, status, context, decision, consequences) for each hard-to-reverse choice.
- **C4 context and container diagram** in Mermaid (→ `mermaid-diagrams.md`).
- **Next steps:** spikes to run, risks to retire first, which specialist reference to open next.

## Related references

`software-architecture.md` · `api-design.md` · `scalability-planning.md` · `devops-culture.md` · `troubleshooting-and-problem-solving.md`
