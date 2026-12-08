# Cloud Migration

> **Load when:** deciding whether, what and how to move workloads to (or between, or out of) public cloud: portfolio assessment, choosing a migration strategy per workload, wave planning, landing zones, cloud cost and FinOps, exit planning, concentration risk, data residency and repatriation.
> **Not for:** application design patterns and service decomposition (→ `software-architecture.md`), load and capacity modelling (→ `scalability-planning.md`), data platform design (→ `data-architecture.md`), delivery pipelines and team practices (→ `devops-culture.md`), cloud security testing (→ `cloud-penetration-testing.md`), EU financial-sector ICT third-party rules in depth (→ `dora-resilience.md`), Data Act legal analysis (→ `data-governance-act.md`), FedRAMP, GovRAMP and government cloud assurance (→ `fedramp-authorisation.md`).
> **Boundary:** contract, data-transfer and regulatory conclusions need the organisation's legal, procurement and (if regulated) compliance functions. Cloud pricing and provider features change monthly: treat any figure as a prompt to check, not a fact.

## Opening questions

Ask one at a time; skip any already answered. Keep answers in plain language and reflect them back before recommending.

1. **What is forcing the move, and by when?** Data-centre lease or hardware end of life, a licence renewal, scaling pain, an acquisition, a board "cloud-first" mandate, or cost. A deadline driver pushes towards rehost; a capability driver justifies refactoring.
2. **What is in the estate?** Rough counts of applications, servers, databases and data volume; how much is COTS versus in-house; how many are already virtualised or containerised. If nobody knows, discovery is the first deliverable.
3. **What must not break?** The few workloads with hard availability, latency or batch-window requirements, and their upstream and downstream dependencies.
4. **What constrains location and provider?** Data residency, sector regulation (DORA, UK critical third parties regime, health, public sector), sovereignty concerns, existing enterprise agreements, skills on the team.
5. **How will you know it worked?** Cost per unit of business output, release frequency, resilience, exiting the data centre on date. "Being in the cloud" is not an outcome.
6. **What is the exit position?** Could you leave this provider, or the cloud, within a defined period? Regulators and boards increasingly ask.

## Frameworks and tools

### The 7 Rs (AWS Prescriptive Guidance, building on Gartner's earlier "Rs")
Classify every workload. Default to the cheapest R that meets the driver; justify each step up.

| R | Meaning | Choose when | Watch for |
|---|---|---|---|
| **Retire** | Switch it off | Low usage, duplicate function, nobody owns it | Hidden consumers; archive and legal-hold needs |
| **Retain** | Leave where it is (for now) | Recent hardware, mainframe coupling, regulatory block, no business case | "Retain" becoming permanent by default; set a review date |
| **Relocate** | Move the hypervisor estate as-is (e.g. VMware-based offerings) | Hard deadline, large VMware footprint | Carries licensing and operating model across; check vendor licensing changes |
| **Rehost** | Lift and shift to IaaS | Deadline-driven, low change appetite | Over-provisioned VMs copied 1:1; costs often rise before they fall |
| **Replatform** | Lift, tinker and shift (managed DB, containers) | Clear operational win with modest change | Scope creep into refactor |
| **Repurchase** | Replace with SaaS ("drop and shop") | Commodity capability (CRM, HR, ITSM) | Data migration, integration rewrites, contract lock-in |
| **Refactor / re-architect** | Rebuild cloud-native | The app is strategic and the current design blocks the business | Most expensive and slowest; AWS advises against it inside large deadline-driven migrations: migrate first, modernise after |

**How to run it:** build the inventory table (see Output shapes), then score each workload on business value (1–5), technical fit (1–5) and change appetite. High value + poor fit → candidate for refactor later; low value → retire or repurchase; tight deadline → rehost or relocate now with a modernisation backlog.

### Adoption frameworks (pick the one matching the target provider; they overlap heavily)
- **AWS Cloud Adoption Framework** plus the Migration Acceleration Program's Assess → Mobilize → Migrate and Modernize phases.
- **Microsoft Cloud Adoption Framework for Azure:** Strategy, Plan, Ready, Adopt (sequential), then Govern, Secure, Manage (continuous). Older material lists Migrate and Innovate separately; the current structure folds them into Adopt.
- **Google Cloud Adoption Framework:** four themes (Learn, Lead, Scale, Secure) assessed across three maturity phases (tactical, strategic, transformational). Do not confuse it with Google's separate AI Adoption Framework.

Use a framework as a gap checklist ("which of these have we not discussed?"), not as a project plan.

### Discovery and dependency mapping
1. Pull the CMDB, virtualisation inventory and licence records; assume each is wrong.
2. Run agent-based or network-flow discovery for at least one full business cycle (month-end, payroll, batch peaks).
3. Interview application owners for what tools miss: file drops, hard-coded IPs, shared databases, overnight jobs, licence dongles.
4. Group workloads into **move groups**: things that must move together because latency or shared state ties them.

### Wave planning
- **Wave 0 (pilot):** two or three low-risk, representative workloads to prove the landing zone, runbooks and cutover.
- Order later waves by dependency, then by business calendar (avoid year-end, peak trading), then by value.
- Each wave has a cutover plan, rollback criteria, a hypercare period and a named business sign-off.
- Plan the **data centre exit date backwards**: lease end, minus contingency, minus waves.

### Landing zone
The governed foundation before any workload lands: account/subscription/project hierarchy, identity and SSO, network topology and connectivity to on-premises, guardrails (policy-as-code), logging and security tooling, tagging and cost allocation, backup. Use the provider's reference (AWS Control Tower/landing zone guidance, Azure landing zones, Google Cloud enterprise foundations) and codify it with infrastructure as code. Walk the **shared responsibility model** for each service type: who patches, who encrypts, who backs up.

### TCO and FinOps
- **TCO honestly:** include migration labour, dual running, retraining, licence changes (bring-your-own-licence rules), egress, support plans, and the on-premises costs that *do not* disappear (stranded hardware, lease). Compare against a realistic on-premises refresh, not the sunk-cost status quo.
- **FinOps Framework (FinOps Foundation):** iterative phases Inform → Optimize → Operate, applied to capabilities within domains and, since 2025, to defined **Scopes** (public cloud, SaaS, data centre, AI). The 2026 edition added an Executive Strategy Alignment capability; check finops.org for the current capability list.
- Set **unit economics** early (cost per transaction, per customer, per model inference). Tag for allocation from day one; normalise billing data with the FOCUS specification where multiple providers are involved.
- Commitment discounts (savings plans, reserved instances, committed use) only after usage stabilises post-migration.

### Exit strategy and concentration risk
- **Exit plan per critical workload:** trigger events, target (other provider, on-premises, SaaS), data export format, portability of IaC and images, people and time needed, and when it was last tested.
- **DORA (EU financial entities):** documented exit strategies for ICT services supporting critical or important functions and concentration-risk assessment are legal requirements (→ `dora-resilience.md`). The UK has a separate critical third parties regime for providers designated by HM Treasury; check current designations.
- **EU Data Act cloud switching** (Regulation (EU) 2023/2854, Chapter VI): applied from 12 Sept 2025. Providers must support switching with defined notice and transition periods; until 12 Jan 2027 switching charges are capped at direct costs, and from 12 Jan 2027 switching charges, including switching-related egress, are prohibited. Early-termination penalties disclosed pre-contract are treated separately. Free egress does not make migration technically easy. Legal detail → `data-governance-act.md`.

### Data residency and sovereignty
Separate three questions: **where data is stored and processed** (region choice), **who can be compelled to hand it over** (provider's legal jurisdiction, e.g. US CLOUD Act exposure), and **who operates the service** (provider staff, local partner, sovereign-cloud offering). Map personal data transfers under GDPR/UK GDPR (→ `gdpr-compliance-frameworks.md`). Encryption with customer-held keys narrows but does not remove exposure.

### Repatriation is a valid option
Steady, predictable, high-utilisation workloads (storage-heavy, bandwidth-heavy, GPU at constant load) can be cheaper on owned or colocated hardware; 37signals publicly moved most workloads off AWS in 2022–23. Treat "back to on-premises or colocation" as one of the options for every large, stable workload, costed with the same TCO model.

## Idea-generation moves

- **"Retire first."** Before debating R's, ask what could simply be switched off. Typical portfolios carry unused applications.
- **"Migrate the boring thing first."** Pick the pilot for learning value, not visibility.
- **"Cost the second year."** Year one is dominated by dual running; year two shows whether the model works.
- **"Design the exit on day one."** For each critical workload, write the three-line exit plan before the entry plan is approved.
- **"Which workload would we never put in the cloud, and why?"** The answer exposes the real constraints (latency, sovereignty, licensing, cost).
- **"Hybrid by design or by accident?"** Decide which workloads stay on-premises deliberately, rather than discovering it at wave 9.

## Challenge and pitfalls

- **Cloud as cost-cutting by default.** Rehosted, always-on, over-provisioned VMs often cost more. Ask for the unit-cost target and who owns it.
- **Refactoring everything during migration.** Doubles risk and blows the deadline. Separate "move" from "improve" unless the driver demands both.
- **Skipping discovery.** Undiscovered dependencies cause most failed cutovers.
- **Landing zone as an afterthought.** Retrofitting identity, network and tagging after 200 workloads is painful.
- **Ignoring the operating model.** Who approves spend, who is on call, how do teams get an account? Skills and roles change more than technology.
- **Multi-cloud for its own sake.** Running everything on two providers multiplies cost and skills for resilience that a tested exit plan might deliver more cheaply. Ask what specific risk multi-cloud addresses.
- **Licensing surprises** from vendor licensing on shared or hyperscaler infrastructure; check before choosing Relocate or Rehost.
- **Challenge the premise:** "If the data-centre lease were extended five years at today's price, would we still migrate this workload?" If not, the driver is the lease, not the cloud.
- **Red-team question:** "If our primary provider's region was unavailable for three days, or the contract ended next year, what would we actually do, and has anyone tested it?"

## Output shapes

- **Workload inventory and disposition table:** workload, owner, business criticality, dependencies/move group, data classification and residency, chosen R, rationale, target service, wave, risk, exit route.
- **Wave plan:** waves × workloads × dates, with cutover windows, rollback criteria and business blackout periods.
- **TCO comparison:** current state, rehost, optimised cloud, repatriation/colocation; years 1–5; one-off and run costs; unit cost.
- **Landing-zone checklist:** identity, network, guardrails, logging, tagging, backup, cost allocation, each with owner and status.
- **Exit plan register** (aligned to DORA if applicable): service, critical function, trigger, target, data export, test date.
- **Mermaid diagram:** current versus target state, or a dependency graph of move groups.

## Related references

`scalability-planning.md` · `data-architecture.md` · `dora-resilience.md` · `data-governance-act.md` · `vendor-management.md` · `software-architecture.md`
