# Data Architecture

> **Load when:** designing or rethinking how an organisation stores, models, moves, governs and serves data for analytics, operations or ML: warehouse vs lake vs lakehouse, data mesh and data products, data contracts, modelling approach, streaming vs batch, quality, lineage and privacy by design.
> **Not for:** application and service design (→ `software-architecture.md`), model training and serving pipelines (→ `machine-learning-operations.md`), throughput and capacity limits (→ `scalability-planning.md`), moving platforms to cloud (→ `cloud-migration.md`), lawful basis and data-subject rights (→ `gdpr-compliance-frameworks.md`), EU data-sharing law (→ `data-governance-act.md`), organisational knowledge practices (→ `knowledge-management.md`).
> **Boundary:** privacy and data-sharing conclusions need the DPO or legal counsel. Vendor and format features move quickly: name versions and tell the user to check current release notes.

## Opening questions

Ask one at a time; skip any already answered.

1. **Which decisions or products must the data support?** Name the top three (a monthly regulatory return, real-time fraud scoring, self-service BI, ML features). Architecture follows use, not the other way round.
2. **How fresh must it be, and how correct?** Seconds, hours or days; "approximately right now" or "exactly right at month-end". This drives streaming vs batch.
3. **How many domains, teams and source systems?** Three teams and ten sources suggests a central platform; thirty domains with their own engineers may justify mesh-style ownership.
4. **Who owns data quality today, and what happens when a source changes a column?** The honest answer reveals governance maturity.
5. **What regulatory, residency or retention constraints apply?** Personal or special-category data, sector rules, legal hold, deletion obligations.
6. **What exists and what is the budget?** Current platform, skills and contracts. Most work is evolution, not greenfield.

## Frameworks and tools

### Storage and serving pattern chooser

| Pattern | Use when | Costs and risks |
|---|---|---|
| **Data warehouse** (columnar, SQL, schema-on-write) | Structured data, BI and reporting, strong consistency, modest data-science needs | Less suited to raw semi-structured data and ML at scale; compute cost on heavy use |
| **Data lake** (object storage, schema-on-read) | Large raw or semi-structured volumes, data science exploration, cheap retention | Becomes a "swamp" without catalogue, ownership and quality gates |
| **Lakehouse** (open table format on object storage plus warehouse-style engines; Armbrust et al., CIDR 2021) | One copy of data for BI and ML; want to avoid engine lock-in | Needs mature engineering; table maintenance (compaction, snapshots) is real work |
| **Operational data store / HTAP** | Near-real-time operational reporting off transactional systems | Mixing workloads can hurt the source system |

Layering convention: raw → cleaned/conformed → curated/business-ready (Databricks popularised "bronze/silver/gold"). Define what quality guarantee each layer gives, not just its name.

### Open table formats (status as of late 2026; check release notes)
- **Apache Iceberg:** spec v3 ratified in 2025 (deletion vectors, row lineage, VARIANT type); Iceberg 1.11 implements it; v3 support is GA or in preview across major engines in 2026. v4 metadata work has begun.
- **Delta Lake** (Linux Foundation): 4.x line since Sept 2025; **UniForm** lets Delta tables be read by Iceberg clients.
- **Apache Hudi:** strong for upsert-heavy, incremental ingestion.
Advise choosing by **catalogue and engine ecosystem** (which engines must read and write, which catalogue governs access), not by format feature lists. Formats are converging.

### Data mesh (Zhamak Dehghani, 2019 article; *Data Mesh*, O'Reilly 2022)
Four principles: **domain ownership**, **data as a product**, **self-serve data platform**, **federated computational governance**.
- **Run it as a test, not a slogan:** for each principle, score current state 0–3. Mesh only pays off when domains have engineering capacity and a platform team exists to make publishing cheap.
- **Critiques to raise:** it is an organisational change more than a technology; small organisations gain little; federated governance can mean nobody governs; duplicated pipelines and inconsistent definitions across domains; heavy platform investment needed before any benefit. Many teams adopt "data products with central platform" without full mesh, which is often the right answer.

### Data products and contracts
- A **data product** has a named owner, a documented purpose and consumers, a schema, quality and freshness SLOs, access policy and a discoverable catalogue entry.
- A **data contract** is the producer–consumer agreement for one product: schema, semantics, SLOs, change and deprecation policy, contact. Enforce it in CI (schema checks fail the producer's build, not the consumer's dashboard). The Open Data Contract Standard (ODCS, Bitol project under LF AI & Data; v3.1 at late 2026) is one template.
- Start with the two or three most-broken interfaces, not the whole estate.

### Modelling approaches

| Approach | Strength | Use when |
|---|---|---|
| **Kimball dimensional modelling** (facts and conformed dimensions, star schemas) | Understandable, fast for BI | Business-process reporting; most analytics teams |
| **Inmon** (normalised enterprise warehouse feeding data marts) | Single integrated enterprise model | Strong central team, stable domain |
| **Data Vault 2.0** (Dan Linstedt; hubs, links, satellites) | Auditability, history, absorbing source change | Many volatile sources, regulated audit trails; still needs a dimensional presentation layer |
| **One Big Table / wide denormalised** | Simplicity for specific dashboards or ML features | Narrow use; avoid as the enterprise model |

### Streaming vs batch
Ask "what decision changes if the data arrives in 5 seconds instead of 5 hours?" If none, batch (or micro-batch) is cheaper and simpler. Streaming suits event-driven products (fraud, logistics tracking, personalisation). Change data capture (CDC) from operational databases is often the pragmatic middle path. For streams, decide upfront on ordering, exactly-once or idempotent processing, late-arriving data and replay.

### Governance, lineage and quality
- **DAMA-DMBOK 2 (2nd edition and its revised edition):** the reference body of knowledge; use its knowledge areas (governance, architecture, modelling, quality, metadata, master and reference data, security, integration, warehousing, document management, storage and operations) as a gap checklist. DMBOK 3.0 is in development, targeted for 2027.
- **Quality dimensions** (DAMA UK's six, 2013): completeness, uniqueness, timeliness, validity, accuracy, consistency. For each critical data element, pick the dimensions that matter, define a measurable rule and threshold, and an owner who acts on breach.
- **Lineage:** column-level where regulation or ML explainability needs it (e.g. BCBS 239 for banks' risk data); OpenLineage is an open standard for capturing it from pipelines.
- **Master and reference data:** decide the system of record for customer, product and organisation before building marts.

### Privacy by design (GDPR Art. 25)
Minimise at ingestion, classify on arrival, separate identifiers from attributes (pseudonymisation), enforce purpose-based access, design for deletion and retention (including in backups and derived tables), log access. Do this in the platform so every data product inherits it. DPIA triggers → `gdpr-compliance-frameworks.md`.

## Idea-generation moves

- **"Start from the decision, walk back to the source."** For one key decision, trace every field to its origin; gaps and duplicates appear quickly.
- **"Who gets paged when this table is wrong?"** No answer means no owner, which means no product.
- **"Delete a layer."** Ask which copy of the data could disappear without anyone noticing.
- **"Freshness auction."** Ask each consumer what they would pay (in cost or complexity) for data an hour fresher; most bids are low.
- **"Contract the worst interface."** Pick the source that breaks most often and draft its contract first.
- **"Mesh-lite."** Explore domain-owned data products on a central platform before full mesh.

## Challenge and pitfalls

- **Technology-first choices.** Picking a platform before naming the decisions it serves.
- **Lake without governance** becomes a swamp: no catalogue, no owners, duplicated logic.
- **Mesh without a platform or without domain engineers** spreads cost and inconsistency.
- **Modelling neglected** because storage is cheap: unmodelled data shifts the work to every analyst.
- **Ignoring cost drivers:** query compute, egress, streaming always-on clusters, duplicated copies per layer.
- **Quality monitored but not owned:** alerts that nobody is accountable for fixing.
- **Privacy bolted on:** personal data replicated into dozens of derived tables before anyone classifies it.
- **Challenge the premise:** "Do you need a new platform, or do you need three well-owned tables and a definition of 'active customer' everyone agrees on?"
- **Red-team question:** "If a source system renamed a column tonight, which reports, models and regulatory returns would silently be wrong tomorrow?"

## Output shapes

- **Mermaid flow:** sources → ingestion (batch/CDC/stream) → storage layers → serving (BI, APIs, features) → consumers, with owners.
- **Decision record (ADR) list:** pattern choice, table format and catalogue, modelling approach, streaming vs batch, each with context, options, decision and consequences.
- **Data product canvas:** name, owner, purpose, consumers, schema link, SLOs (freshness, completeness), access policy, contract version, lineage.
- **Critical data element register:** element, definition, system of record, quality dimensions and thresholds, owner.
- **Mesh readiness scorecard:** four principles × current score × gap × action.

## Related references

`machine-learning-operations.md` · `scalability-planning.md` · `cloud-migration.md` · `gdpr-compliance-frameworks.md` · `data-governance-act.md` · `software-architecture.md`
