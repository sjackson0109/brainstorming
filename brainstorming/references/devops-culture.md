# DevOps Culture and Delivery

> **Load when:** improving how software gets from idea to production and stays healthy there: DevOps adoption, DORA metrics, team structure for flow, platform engineering, CI/CD and trunk-based development, SRE practices, or the effect of AI coding tools on delivery.
> **Not for:** the EU Digital Operational Resilience Act for financial entities (→ `dora-resilience.md`), ML model pipelines (→ `machine-learning-operations.md`), test strategy (→ `quality-assurance.md`), live outage handling (→ `incident-response-strategy.md`), wider culture change (→ `cultural-transformation.md`).
> **Boundary:** "DORA" here means DevOps Research and Assessment (now part of Google Cloud). If the user means the EU regulation, switch files.

## Opening questions

Ask one at a time; skip any already answered.

1. **What hurts, and who feels it?** Slow releases, painful releases, frequent outages, burnt-out on-call, or developers waiting on other teams. The answer picks the framework.
2. **What do you measure today?** If nothing, start with the DORA five as a baseline. If plenty, ask what decisions the numbers have changed.
3. **How is work handed between teams?** Tickets to ops, a separate QA phase, a change advisory board (CAB), a central platform team. Every hand-off is a queue.
4. **How does code reach production?** Branching model, build time, test confidence, approval steps, deploy mechanism, rollback route.
5. **What happens after a failure?** Blame, a process added, or a blameless review whose actions get done. This is the fastest culture diagnostic.
6. **What constraints are real?** Regulated change control (SOX, PCI DSS, medical devices), on-premises estate, vendor packages you cannot deploy often.

## Frameworks and tools

### DORA software delivery metrics (current set)
Use as a team-level baseline and conversation starter, never as individual targets or a league table between teams.

| Group | Metric | Question it answers |
|---|---|---|
| Throughput | Change lead time | How long from commit to running in production? |
| Throughput | Deployment frequency | How often do we deploy? |
| Throughput | Failed deployment recovery time | When a deployment fails, how fast do we recover? |
| Instability | Change failure rate | What share of deployments need a hotfix or rollback? |
| Instability | Rework rate | What share of deployments are unplanned fixes for production issues? |

- History to get right: "time to restore service" (MTTR) was renamed and narrowed to **failed deployment recovery time** in the 2023 report; **rework rate** was added in 2024 and recovery time moved into the throughput group. Older vendor dashboards still show the four-metric version.
- Speed and stability move together in DORA's data; do not frame them as a trade-off.
- **2024 report:** found AI adoption and internal platforms both associated with gains in individual productivity but with some cost to delivery throughput or stability. Quote direction, not numbers, unless the user has the report.
- **2025 report (State of AI-assisted Software Development):** frames AI as an amplifier of existing strengths and weaknesses; replaces the low/medium/high/elite clusters with **seven team archetypes** that combine delivery, product outcomes and well-being; introduces the **DORA AI Capabilities Model** (seven capabilities, including a clear AI stance, healthy and AI-accessible internal data, strong version control, small batches, user-centric focus and quality internal platforms). Check dora.dev for the exact wording before quoting.
- Pair with **SPACE** (Forsgren et al., 2021) or **DevEx** (Noda, Storey, Forsgren, Greiler, 2023) when the question is developer productivity rather than delivery.

### Westrum organisational culture (Ron Westrum, 2004)
DORA uses this typology as its culture measure. Score each row for the team, then ask what would move it one column right.

| Behaviour | Pathological (power) | Bureaucratic (rules) | Generative (performance) |
|---|---|---|---|
| Co-operation | Low | Modest | High |
| Messengers | Shot | Neglected | Trained |
| Responsibilities | Shirked | Narrow | Shared risks |
| Bridging between teams | Discouraged | Tolerated | Encouraged |
| Failure leads to | Scapegoating | Justice | Inquiry |
| Novelty | Crushed | Problematic | Implemented |

### CALMS and the Three Ways
- **CALMS** (Culture, Automation, Lean, Measurement, Sharing): a quick audit; ask for one piece of evidence per letter. CAMS came from John Willis and Damon Edwards; Jez Humble added Lean.
- **The Three Ways** (Gene Kim, *The Phoenix Project* and *The DevOps Handbook*): flow (left to right), feedback (right to left), continual learning and experimentation. Use to sort proposed initiatives.
- **Value stream mapping:** map idea → production with process time and wait time per step; the waits, not the work, usually dominate.

### Team Topologies (Skelton and Pais; 2nd edition 2025)
- Four team types: **stream-aligned**, **platform**, **enabling**, **complicated-subsystem**. Three interaction modes: **collaboration**, **X-as-a-Service**, **facilitating**.
- Run it: list teams, type each, draw interactions, then flag any team whose cognitive load is too high or that waits on more than one other team for routine changes.
- Use Conway's Law deliberately (the "inverse Conway manoeuvre"): shape teams for the architecture you want.

### Platform engineering and internal developer platforms
- Treat the platform as a **product**: named users (developers), a roadmap, adoption measured, not mandated. Start with the "thinnest viable platform" (Team Topologies): sometimes a wiki page and a template.
- Distinguish the **platform** (self-service capabilities: environments, pipelines, observability, secrets) from the **portal** (a front end such as Backstage, a CNCF project).
- Golden paths: paved, supported routes that are optional but easiest. Ask "what can a new team ship on day one?"

### CI/CD and trunk-based development
- **Continuous integration** means everyone merges to trunk at least daily with a fast, trusted build, not "we run Jenkins".
- **Trunk-based development:** short-lived branches (hours to a day), feature flags to separate deploy from release, branch by abstraction for large changes.
- **Continuous delivery** (Humble and Farley, 2010): every change is releasable; deployment pipeline as the single route to production; progressive delivery (canary, blue-green) to limit blast radius.
- Infrastructure as code (Terraform, or OpenTofu after Terraform's 2023 BSL licence change; Pulumi; Bicep rather than raw ARM on Azure), with OpenTelemetry as the vendor-neutral standard for traces, metrics and logs.

### SRE practices (Google, *Site Reliability Engineering*, 2016)
- **SLIs and SLOs:** define user-visible reliability (for example 99.9% of checkout requests succeed in under 500 ms over 28 days).
- **Error budgets:** 100% minus SLO; when spent, shift effort from features to reliability by prior agreement, not by argument.
- **Toil:** manual, repetitive, automatable work; cap it and track it.
- **Blameless post-incident reviews:** focus on system conditions; hand the method to `root-cause-analysis.md`.

## Idea-generation moves

- **"Follow one change."** Trace a real one-line change to production and time every wait.
- **"Delete a gate."** For each approval step, ask what it caught in the last year. Replace low-yield gates with automated checks and audit trails (this also satisfies most regulators).
- **"Make the right thing the easy thing."** For every policy, design a golden path that makes compliance the default.
- **"Smaller batches."** What would it take to halve the size of the average change? AI-generated code makes this more urgent, not less.
- **"Who gets paged?"** If the people who build it do not run it, explore "you build it, you run it" with support.
- **"Spend the error budget on purpose."** Use spare budget for risky experiments and chaos testing.

## Challenge and pitfalls

- **Metrics as targets.** Goodhart's Law: deployment frequency rises when people split deploys. Measure team-level trends and pair throughput with instability.
- **The "DevOps team".** Renaming ops creates a new silo between dev and ops. Ask who owns production outcomes.
- **Tool-first transformation.** Buying a CI/CD suite without changing batch size, branching or approvals changes nothing.
- **Platform without product management.** Built for the platform team's interests, adoption stalls, then usage is mandated.
- **Ignoring well-being.** Burnout and unplanned work are DORA outcomes, not soft extras.
- **AI as a shortcut.** Faster code generation with weak tests and review raises instability; check rework rate after AI rollout.
- **Challenge the premise:** "Is delivery actually the constraint? If you deployed ten times a day tomorrow, would customers or the business notice?"
- **Red-team question:** "Which of your controls would stop a bad change, and which only record who approved it?"

## Output shapes

- **Baseline card:** five DORA metrics, current value, data source, confidence, one improvement hypothesis each.
- **Westrum grid** scored by the team, with one action per row to move one column.
- **Team Topologies map** (Mermaid flowchart): teams typed, interaction modes on edges, cognitive-load flags.
- **Value stream map:** steps, process time, wait time, percentage complete and accurate.
- **SLO sheet:** service, SLI, SLO, window, error budget policy, owner.
- **90-day improvement backlog:** capability, experiment, expected metric movement, review date.

## Related references

`dora-resilience.md` · `operational-excellence.md` · `incident-response-strategy.md` · `organisational-design.md` · `software-architecture.md`
