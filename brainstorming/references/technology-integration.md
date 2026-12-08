# Technology Integration

> **Load when:** connecting systems, applications, partners or SaaS products: choosing an integration style or platform (iPaaS, ESB, event streaming, API-led), untangling point-to-point spaghetti, keeping data in sync, integrating legacy systems, or setting up integration governance.
> **Not for:** designing an individual API contract (→ `api-design.md`), overall service decomposition (→ `software-architecture.md`), analytical data platforms and data modelling (→ `data-architecture.md`), moving workloads to cloud (→ `cloud-migration.md`), choosing vendors (→ `vendor-management.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What has to happen, between which systems, and how fast?** A business event (order placed, patient admitted) and the latency it tolerates: seconds, minutes, overnight.
2. **Who owns each end?** Your teams, a SaaS vendor, a partner, a legacy package nobody can change. Ownership limits the styles available.
3. **What happens if a message is lost, duplicated or late?** Money, safety, compliance or mild annoyance. This sets delivery guarantees and reconciliation effort.
4. **What does the landscape look like today?** Number of systems and interfaces, existing middleware, undocumented file drops, known spaghetti.
5. **Which system is the source of truth for each key entity?** Customer, product, supplier, employee. Unclear answers mean a master data problem, not an integration problem.
6. **Which standards apply?** Sector formats (below), data protection, residency.

## Frameworks and tools

### The four integration styles (Hohpe and Woolf, *Enterprise Integration Patterns*, 2003)

| Style | Use when | Watch for |
|---|---|---|
| File transfer | Batch is acceptable; partner or legacy can only do files | Latency, partial files, no error feedback, schema drift |
| Shared database | Two components truly share one owner and lifecycle | Hidden coupling; one schema change breaks everyone. Avoid across team boundaries |
| Remote procedure invocation (REST, gRPC, GraphQL, SOAP) | Caller needs an answer now | Temporal coupling, cascading failure; needs timeouts, retries, circuit breakers |
| Messaging (queues, topics, event streams) | Decoupling in time, fan-out, load levelling | Ordering, duplicates, eventual consistency, harder debugging |

Then use the catalogue of patterns for detail: content-based router, message translator, aggregator, splitter, publish-subscribe, dead letter channel, guaranteed delivery, idempotent receiver, claim check, canonical data model.

### Choosing a platform

| Option | Fits | Caution |
|---|---|---|
| Point-to-point code | Few systems, one team | Grows as n(n−1)/2 interfaces |
| ESB (hub with routing and transformation) | Large on-premises estates already invested | Central bottleneck team, business logic leaking into the bus; rarely the choice for new work |
| iPaaS (cloud integration platform with connectors) | Many SaaS apps, small integration team, standard flows | Connector depth, per-flow pricing, vendor lock-in, citizen integrators without governance |
| Event streaming (for example Apache Kafka and managed equivalents) | High volume, many consumers, replay, real-time analytics | Operating skills, schema governance, ordering only per partition |
| API management / gateway | Exposing capabilities to many consumers and partners | A gateway is not an integration strategy on its own |

Run it: list the top ten integration flows, tag each with latency, volume, ownership and criticality, and see which option covers most of them. Mixed estates are normal; the question is which one is the default.

### API-led connectivity
- Three layers: **system APIs** (unlock systems of record), **process APIs** (orchestrate business logic), **experience APIs** (shaped for a channel). Popularised by MuleSoft.
- Useful for reuse when many channels consume the same capabilities. Overkill for a handful of integrations; three hops add latency and ownership overhead.
- Pair with event-driven integration: APIs for commands and queries, events for "something happened".

### Change data capture (CDC) and legacy integration
- **CDC** reads the database transaction log (for example Debezium) to publish changes as events without touching legacy code. Use the **outbox pattern** when the application can change, to avoid publishing internal table structure.
- **Strangler fig** (Martin Fowler): route traffic through a façade and replace functions one at a time.
- **Anti-corruption layer** (Eric Evans, *Domain-Driven Design*): translate the legacy model at the boundary so it does not leak into new services.

### Reliability: idempotency, ordering and consistency
- Assume **at-least-once delivery**. Make every consumer idempotent (idempotency keys, deduplication store, upserts).
- Decide where **ordering** matters (per account, per order) and partition by that key; do not demand global order.
- For multi-step business transactions use **sagas** with compensating actions, not distributed two-phase commit.
- Build **reconciliation** jobs for money and stock: integrations drift, and something must notice.
- Contracts: OpenAPI (3.1 widely supported; 3.2 released September 2025) for request-response, AsyncAPI 3.0 for events, a schema registry with compatibility rules for streams.

### Master data
- Name a system of record per entity and attribute; decide hub style (registry, consolidation, coexistence, centralised).
- Match and merge rules and stewardship roles come before tooling. Hand data ownership questions to `data-architecture.md`.

### Sector standards to prompt for
- **Healthcare:** HL7 FHIR (R4 most deployed; R5 published 2023), HL7 v2 still common inside hospitals.
- **Payments:** ISO 20022; Swift's MT/MX coexistence for cross-border payments ended 22 November 2025, with further deadlines (for example structured addresses) in November 2026. Check current Swift guidance.
- **Open banking/finance:** UK Open Banking standard, EU PSD2 (PSD3/PSR in progress; check status).
- **Industry/IoT:** OPC UA, MQTT. **Supply chain/retail:** EDI (X12, EDIFACT), GS1.

### Integration governance
- An **interface catalogue**: every integration with owner, style, contract, SLA, data classification, consumers.
- Light design review for new interfaces against a few rules (preferred styles, security, idempotency, observability), not a central team that builds everything.
- Observability: correlation IDs across hops, dead letter queue alerts, end-to-end business monitoring ("orders placed vs orders in ERP").

## Idea-generation moves

- **"Events or questions?"** For each flow, is the receiver asking for data or being told something happened? That choice drives the style.
- **"Kill an interface."** Which integrations exist only because two systems hold the same data? Remove the duplicate instead.
- **"Draw the spaghetti."** Plot every system and interface; count hubs and the single points of failure.
- **"What if the other side is down for a day?"** Design the buffering, replay and catch-up explicitly.
- **"Buy the connector, own the mapping."** Use platform connectors for plumbing but keep business mapping in version-controlled, testable artefacts.

## Challenge and pitfalls

- **Canonical data model over-reach:** an enterprise-wide model that takes years and fits nobody. Prefer bounded, per-domain contracts.
- **Smart pipes, dumb endpoints:** business rules buried in middleware where no product team owns them.
- **Ignoring duplicates and retries:** the cause of double charges and phantom stock.
- **Integrating around a master data problem:** syncing conflicting customer records faster does not fix them.
- **Shadow integrations:** spreadsheets, RPA bots and iPaaS flows built outside governance that become critical.
- **Challenge the premise:** "Does this need integrating, or should one of these systems be retired or replaced by a module of the other?"
- **Red-team question:** "Which single integration, if it silently stopped for a week, would hurt most, and who would notice first?"

## Output shapes

- **Integration landscape diagram** (Mermaid flowchart): systems, interfaces, styles on edges, systems of record highlighted.
- **Interface catalogue table:** ID, source, target, style, trigger, volume, latency, contract, owner, data class, error handling.
- **Style and platform decision record:** options, criteria, choice, consequences.
- **Reliability checklist per flow:** delivery guarantee, idempotency key, ordering key, retry and dead-letter policy, reconciliation.
- **Legacy modernisation sequence:** strangler steps with façade, CDC feeds and cut-over criteria.

## Related references

`api-design.md` · `software-architecture.md` · `data-architecture.md` · `cloud-migration.md` · `vendor-management.md`
