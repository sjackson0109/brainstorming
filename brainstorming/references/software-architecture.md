# Software Architecture

> **Load when:** shaping or reviewing the structure of a software system: choosing an architecture style, drawing service or module boundaries, deciding monolith versus microservices, trading off quality attributes, recording architecture decisions or planning how an architecture should evolve.
> **Not for:** general engineering problem framing or "which file do I need?" (→ `technical.md`), interface contracts and API style (→ `api-design.md`), data platforms, models and governance (→ `data-architecture.md`), capacity and load growth (→ `scalability-planning.md`), moving workloads to cloud (→ `cloud-migration.md`), connecting existing or third-party systems (→ `technology-integration.md`), delivery pipelines and team practices (→ `devops-culture.md`), secure coding (→ `secure-web-development.md`).

## Opening questions

Conversation rules: ask **one question at a time**, offer **multiple-choice options** where you can, and once you understand the problem **lead with a recommendation**: propose 2–3 approaches, recommend one and say why. Prefer the **simplest design that meets the stated quality attributes**, and present the design in sections, checking alignment after each one.

1. **What forces the decision now?** A new system, a pain in the current one (slow delivery, outages, scaling cost), a reorganisation, an acquisition. The trigger defines what "better" means.
2. **Which two or three quality attributes matter most, and how would you measure them?** Push for numbers: "p99 checkout under 300 ms at 2,000 req/s", "a new payment provider live in two weeks", "RPO 5 minutes". If everything is top priority, nothing is.
3. **How many teams will build and run it, and how are they organised?** Conway's Law means the team structure will shape the architecture whatever the diagram says.
4. **What can you operate today?** CI/CD maturity, deployment frequency, monitoring, on-call, platform team. This decides whether distributed options are realistic.
5. **What is fixed?** Existing systems that stay, regulation and data residency, budget, deadline, mandated cloud or vendor, team skills.
6. **How long must it live, and how much will it change?** A two-year campaign tool and a fifteen-year core ledger justify very different investment in modularity.

## Frameworks and tools

### Quality attribute scenarios and ISO/IEC 25010:2023
Turn vague "-ilities" into testable statements, as in Bass, Clements and Kazman's *Software Architecture in Practice*. Use ISO/IEC 25010:2023 (functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility, safety) as a prompt list so nothing is forgotten.

| Source | Stimulus | Artefact | Environment | Response | Response measure |
|---|---|---|---|---|---|
| Customer | Places order | Checkout service | Black Friday peak | Order accepted and confirmed | p99 < 500 ms, 0 lost orders |
| Developer | Adds a payment method | Payments module | Normal development | Change confined to one module | ≤ 3 days, no other team involved |

Write 5–10 scenarios, rank them by business value and technical risk (high/medium/low each), and design for the high-high ones first.

### ATAM-style trade-off analysis
The Architecture Trade-off Analysis Method (SEI: Kazman, Klein, Clements) is a multi-day stakeholder workshop. In a brainstorm, run a light version:
1. Build a **utility tree**: quality attribute → refinement → scenario, ranked (H/M/L importance, H/M/L difficulty).
2. For each candidate design, walk the top scenarios and record the architectural decision that serves each one.
3. Label each decision as a **sensitivity point** (one attribute depends on it), a **trade-off point** (it helps one attribute and hurts another), a **risk** or a **non-risk**.
4. Group risks into **risk themes** and connect each to the business goal it threatens.

Ask of every option: *"Which quality attribute are we sacrificing, and who signed up for that?"*

Common trade-off points to look for:

| Decision | Usually helps | Usually hurts |
|---|---|---|
| Add a cache | Latency, throughput | Consistency, operational complexity |
| Split into separately deployed services | Team autonomy, independent scaling | Latency, consistency, debuggability, run cost |
| Asynchronous messaging | Availability, decoupling, load levelling | Immediate consistency, traceability |
| Shared library or platform | Consistency, reuse | Independent change (static coupling) |
| Multi-region active-active | Availability, latency for global users | Cost, data consistency, testing effort |

**Worked mini-example.** A 25-developer team in three squads wants microservices because releases are slow. Utility tree: top scenarios are "a squad ships its change without waiting for others" (H/M) and "checkout p99 < 400 ms" (H/L). Walking the options shows the release pain comes from a single shared test environment and a manual release, not from the deployable unit. Recommendation: modular monolith with enforced module boundaries, automated pipeline and feature flags now; extract the one module with very different scaling needs (search) later. Trade-off point recorded in an ADR: independent technology choice is given up for lower operating load.

### Architecture styles: when each fits

| Style | Fits when | Wrong when |
|---|---|---|
| Layered / modular monolith | One or a few teams, domain still being learned, need for fast refactoring | Parts need truly independent scaling, release or technology |
| Microservices | Many teams needing independent deployment; clear, stable bounded contexts; mature platform and ops | Few teams, unclear domain, no automation or observability |
| Event-driven | Many consumers react to the same facts; loose temporal coupling; audit trails | You need a simple request/response with immediate consistency |
| Serverless / functions | Spiky or low, event-triggered load; small glue logic | Long-running, latency-critical or chatty workloads; strict cost predictability |
| Space-based / in-memory grid | Extreme, bursty concurrent load on shared state | Ordinary CRUD scale |
| Pipeline / pipes and filters | Staged data transformation (ETL, media processing) | Interactive transactional workflows |
| Hexagonal (ports and adapters) / clean | Long-lived domain logic that must outlive frameworks and integrations | Throwaway or thin CRUD apps |

Richards and Ford's *Fundamentals of Software Architecture* rates styles against attributes; use it to justify a choice, not to make it for you.

### Monolith first, or a modular monolith?
Challenge every microservices proposal before accepting it:
- **Martin Fowler's "MonolithFirst"**: most successful microservice systems started as a monolith that was split once the boundaries were understood.
- **Fowler's "MicroservicePrerequisites"**: do not start without **rapid provisioning** of environments, **basic monitoring** that detects problems quickly, and **rapid application deployment** (automated pipelines, fast rollback). Add a DevOps culture in which developers share operational responsibility.
- **Decision checklist.** Score yes/no: more than ~3 teams blocked on each other's releases; parts with very different scaling or availability needs; stable, well-understood domain boundaries; automated deploys and rollback in minutes; distributed tracing in place; an on-call rota per service. Mostly "no" means a **modular monolith**: one deployable, enforced module boundaries (module per bounded context, no cross-module database access, checked by tests such as ArchUnit or dependency rules), which can be split later along proven seams.

### Distributed-systems costs (name them explicitly)
- **The fallacies of distributed computing** (L. Peter Deutsch and colleagues at Sun): the network is not reliable, latency is not zero, bandwidth is not infinite, topology changes, and so on. Each fallacy becomes a design task: timeouts, retries with backoff and jitter, circuit breakers, bulkheads.
- **CAP and PACELC** (Brewer; Abadi): during a partition, choose consistency or availability; otherwise choose latency or consistency. Make the choice per data set, not per system.
- **Operational load**: per-service pipelines, dashboards, alerts, on-call, versioned contracts, and distributed tracing (OpenTelemetry is the vendor-neutral standard).
- **Testing and debugging**: contract tests (e.g. Pact), environment sprawl, and failures that only appear under partial outage.

### Coupling, cohesion and boundaries
- Separate **static coupling** (shared code, schemas, libraries) from **dynamic coupling** (synchronous calls at runtime). Long synchronous call chains multiply latency and reduce availability: five services at 99.9% each in series give roughly 99.5%.
- Aim for **high cohesion inside a boundary and low coupling across it**: things that change together live together.
- **Architecture quantum** (*Building Evolutionary Architectures*, *Fundamentals*): an independently deployable unit with high functional cohesion. Services sharing a database are one quantum, whatever the diagram says.

### Domain-Driven Design: bounded contexts
From Eric Evans's *Domain-Driven Design* (2003):
1. Run **Event Storming** (Alberto Brandolini) or a whiteboard walk of domain events in time order with domain experts.
2. Cluster events, commands and policies; look for places where the **ubiquitous language** changes meaning ("customer" in billing versus support). Those are candidate **bounded context** borders.
3. Draw a **context map** with relationship patterns: customer–supplier, conformist, anticorruption layer, shared kernel, open host service / published language.
4. Classify subdomains as **core, supporting or generic**: build the core, buy or simplify the generic.
5. Check the map against teams (Team Topologies, Skelton and Pais): one context per team, not one team per many shared contexts.

### Event-driven patterns
Fowler distinguishes four things people call "event-driven". Agree which one you mean:
- **Event notification**: "something happened", consumers call back for detail. Low coupling, but hidden flow.
- **Event-carried state transfer**: events carry the data, consumers keep a local copy. Resilient, but eventually consistent and duplicates data.
- **Event sourcing**: state is the log of events. Strong audit and replay, but schema evolution and querying are hard.
- **CQRS**: separate write and read models. Use only where read and write needs really diverge.
Decide on delivery semantics (at-least-once is the norm, so **consumers must be idempotent**), ordering (per key or none), schema evolution (schema registry, compatibility rules) and dead-letter handling.

### Data consistency across services
- **Database per service** is the default for independence. A shared database turns services back into one quantum.
- **Sagas** (Garcia-Molina and Salem, 1987; popularised for microservices by Chris Richardson): a sequence of local transactions with **compensating actions**. **Choreography** (services react to events) suits 2–4 steps; **orchestration** (a coordinator owns the flow, e.g. a workflow engine such as Temporal or AWS Step Functions) suits longer or business-critical flows that need visibility.
- **Transactional outbox**: write the business change and the outgoing event in the same local transaction, then relay the event (polling or change data capture). This fixes the "dual write" bug where the database commits and the message is lost.
- Design for **semantic locks, idempotent handlers and reconciliation jobs**. Ask: "What does the customer see between step 2 and step 4?"

### C4 model for communication (Simon Brown)
Four zoom levels: **System context** (people and external systems), **Containers** (deployable or runnable units and data stores), **Components** (inside one container), **Code** (rarely worth drawing). Produce the first two for every proposal; label every arrow with intent and protocol. Mermaid has C4 diagram support (see `mermaid-diagrams.md`); Structurizr supports diagrams as code. Add a **deployment** view and a **dynamic** (sequence) view only for the flows that carry the top quality scenarios. For a full architecture document, the **arc42** template (Starke and Hruschka) gives a standard section structure into which C4 diagrams, quality scenarios and ADRs slot.

### Architecture Decision Records (Michael Nygard, 2011)
One short markdown file per significant decision, kept in the repository, never edited after acceptance (supersede instead):
**Title · Status (proposed/accepted/superseded) · Context (forces, constraints) · Decision · Consequences (good and bad).** Add "Options considered" when useful (MADR is a popular extended template). Record a decision when it is costly to reverse, affects several teams, or someone will later ask "why on earth did we…?".

### Fitness functions (*Building Evolutionary Architectures*, Ford, Parsons, Kua; 2nd edn adds Sadalage)
An automated or manual check that an architectural characteristic still holds. For each top quality scenario write one:

| Characteristic | Fitness function | Runs |
|---|---|---|
| Modularity | No module imports another's internals (ArchUnit / dependency-cruiser rule) | Every build |
| Performance | p95 latency of checkout under 300 ms in load test | Nightly |
| Resilience | Service degrades gracefully when payments is down (chaos experiment) | Monthly |

### Well-Architected frameworks as checklists
Use them to find gaps, not as the design method. **AWS Well-Architected** has six pillars: operational excellence, security, reliability, performance efficiency, cost optimisation, sustainability. **Azure Well-Architected** has five: reliability, security, cost optimisation, operational excellence, performance efficiency. Google Cloud publishes a comparable Architecture Framework. Walk each pillar and ask "what would fail a review here?". Pillar content and lenses are updated often, so tell the user to check the current version.

## Idea-generation moves

- **"Draw it as one deployable first."** Then ask what would force each split. If nothing forces it, do not split.
- **"Name the sacrifice."** For each option, state which quality attribute gets worse and by how much.
- **"Follow the change."** Take the last ten feature requests and trace which modules or services each touched. Boundaries that every change crosses are in the wrong place.
- **"Inverse Conway manoeuvre."** Design the team structure you want the architecture to mirror, then check whether the organisation will fund it (→ `organisational-design.md`).
- **"Make it asynchronous, then make it synchronous."** Ask which interactions really need an immediate answer.
- **"What if the vendor disappears?"** Put an adapter (port) around each external dependency you might replace.
- **"Strangle, don't rewrite."** For legacy systems, use the strangler fig pattern (Fowler): route slices of traffic to new components behind a façade until the old system can be switched off.

## Challenge and pitfalls

- **Distributed monolith.** Services that must be deployed together, share a database or call each other synchronously in long chains have the costs of both styles and the benefits of neither.
- **Résumé-driven design.** Ask "would we choose this if nobody could put it on their CV?" Kubernetes, Kafka and service meshes each carry an operating cost.
- **Entity services.** Splitting by noun (Customer service, Order service) instead of by business capability creates chatty CRUD services and cross-service transactions.
- **Premature generality.** Plugin frameworks and configurable everything for requirements nobody has. Apply YAGNI; design seams, not frameworks.
- **Diagram without decisions.** A box diagram with no ADRs or quality scenarios does not explain anything.
- **Ignoring cognitive load.** A team owning eight services and two shared libraries cannot run any of them well.
- **Forgetting data.** Migration, reporting, retention and analytics needs often break service boundaries later (→ `data-architecture.md`).
- **Red-team questions:** "Which single component, if it slowed down by 10x, would take the business offline?" and "What will this architecture make painful in three years?"

## Output shapes

- **Quality attribute utility tree** with ranked scenarios and response measures.
- **Options table:** option × top quality scenarios, with trade-off points, risks and rough cost to build and run. End with a recommendation.
- **C4 context and container diagrams** in Mermaid, each arrow labelled.
- **Context map** of bounded contexts with relationship patterns and owning teams.
- **ADR set** (Nygard format) for the 3–5 decisions that are hardest to reverse.
- **Fitness function list** linked to scenarios, with where and how often each runs.
- **Migration path** (for legacy or monolith-split work): strangler steps, each with a rollback point and the fitness function that proves it worked.

## Related references

`technical.md` · `api-design.md` · `data-architecture.md` · `scalability-planning.md` · `devops-culture.md` · `mermaid-diagrams.md` · `organisational-design.md`
