# Organisational Design

> **Load when:** designing or reviewing an organisation's structure: choosing between functional, divisional, matrix or product models, setting spans and layers, clarifying decision rights, designing technology team structures, or planning a reorganisation.
> **Not for:** designing work around AI agents (→ `agentic-organisation-design.md`), headcount and skills forecasting (→ `workforce-planning.md`), leading people through the change (→ `change-management-psychology.md`), changing culture (→ `cultural-transformation.md`), software system boundaries (→ `software-architecture.md`), board and corporate governance (→ `governance-frameworks.md`).
> **Boundary:** reorganisations that change roles, terms or headcount can trigger information and consultation duties (UK collective consultation and TUPE, EU Collective Redundancies Directive 98/59/EC, works councils, US WARN Act) and equality-law risk in selection. Treat design options as proposals until consultation is done; involve HR and employment counsel per jurisdiction.

## Opening questions

Ask one at a time.

1. **What strategy must this structure serve, and what is failing today?** Slow decisions, duplicated work, customers passed between teams, no owner for outcomes. No problem statement, no reorg.
2. **Which decisions are slow, contested or made at the wrong level?** This usually points to decision rights, not boxes.
3. **What are the current spans of control and number of layers?** Get the numbers, not the chart.
4. **What must the design optimise for?** Customer focus, cost, speed of innovation, control and compliance, scale efficiency, local responsiveness. You cannot maximise all of them.
5. **What can't change?** Regulators, unions and works councils, a founder's role, legal entities, key talent, budget.
6. **Is this for a technology organisation?** If so, ask what software architecture exists, since team structure and system structure shape each other.

## Frameworks and tools

### Galbraith Star Model (Jay Galbraith)
Five design policies that must align: **strategy** (direction and criteria), **structure** (where power and authority sit), **processes and lateral capability** (how information and decisions flow across units), **rewards** (what motivates the right behaviour), **people** (skills, selection, development).
- **How:** start from strategy, derive design criteria, then check each point of the star against them. A new structure with old rewards and processes usually reverts. Kates & Galbraith's *Designing Your Organization* (2007) gives working tools for each point.

### Design criteria and option scoring
1. Turn strategy into four to seven **design criteria** ("one accountable owner per customer segment", "shared platform cost falls 15%").
2. Draw at least three genuinely different options.
3. Score each option 1–5 against each criterion; discuss the scores rather than the totals.
4. Stress-test the leader with Goold & Campbell's tests (*Designing Effective Organizations*, 2002): market advantage, parenting advantage, people, feasibility, specialist cultures, difficult links, redundant hierarchy, accountability, flexibility.

### Structure options

| Model | Groups by | Strong at | Weak at | Choose when |
|---|---|---|---|---|
| Functional | Expertise (sales, ops, finance) | Depth, scale efficiency, standards | Cross-functional speed, customer ownership | Single product, stable market |
| Divisional (product, geography, customer) | Outputs or markets | Accountability, market focus | Duplication, inconsistent standards | Distinct markets or products |
| Matrix | Two axes at once | Balancing global scale with local or product focus | Slow, conflict-prone without clear decision rights | Both dimensions are strategically critical |
| Product or value-stream teams | Customer outcome or product | Speed, end-to-end ownership | Functional depth, duplication | Digital products, fast change |
| Platform plus product teams | Shared capabilities offered as a service to product teams | Reuse with autonomy | Platform becomes a bottleneck if not run as a product | Many teams need the same capabilities |

Hybrids are normal. Name which axis wins a tie; that is the real structure.

### Spans and layers
- Count layers from chief executive to front line, and each manager's direct reports. Flag managers with one or two reports and chains where layers add no decisions.
- There is no universal ideal span. Narrower suits complex, novel or coaching-heavy work and inexperienced teams; wider suits standardised work with good tools and experienced people. Player-coach roles need narrower spans.
- Cutting layers removes career steps and moves decision load. Redesign decision rights and development paths at the same time.

### Team Topologies (Skelton & Pais, 2019; 2nd edition 2025)
For technology and product organisations designed around fast flow and team **cognitive load**.
- **Four team types:** stream-aligned (owns a flow of change for a product, service or user journey), platform (provides internal services that reduce stream-aligned load), enabling (helps teams adopt new capabilities, then steps away), complicated-subsystem (owns a component needing deep specialist knowledge).
- **Three interaction modes:** collaboration (time-boxed joint discovery), X-as-a-Service (consume with minimal coordination), facilitating (coaching).
- **Conway's Law:** systems mirror the communication structure of the organisation. The **inverse Conway manoeuvre** designs teams to match the architecture you want.
- **How:** list value streams; assign each a stream-aligned team; check whether each team's cognitive load is manageable (domains owned, on-call, dependencies); move undifferentiated load into platform teams; declare the interaction mode between each pair and when it should change.
- **Wrong tool when:** the organisation is not mainly building and running software or digital services.

### Decision rights
- **RACI** (Responsible, Accountable, Consulted, Informed): one A per activity; many Rs or Cs is a symptom of unclear design.
- **RAPID** (Bain; Rogers & Blenko, *HBR* 2006): Recommend, Agree (veto), Perform, Input, Decide. Better than RACI for contested strategic decisions; keep "Agree" rare.
- **How:** list the ten to fifteen decisions that matter most (pricing, hiring, budget reallocation, product launch). Fill the grid for current and proposed designs. Disagreement about who holds the D is the finding.

### Org design process
1. **Case for change:** problems, strategy, design criteria, constraints.
2. **Diagnose:** current structure, spans and layers, decision bottlenecks, informal networks (who actually goes to whom; organisational network analysis only with transparency, purpose limits and a data protection impact assessment where required).
3. **Macro design:** options, scoring, choose the top-level shape.
4. **Micro design:** teams, roles, decision rights, interfaces, processes, metrics, rewards.
5. **People and transition:** role mapping, selection, consultation, communication, sequencing.
6. **Review:** check against design criteria after six to twelve months; adjust.

### Transition risks
- **Productivity dip and attrition:** key people leave during uncertainty; identify critical roles and talk to them early.
- **Consultation and selection law:** in the UK, collective consultation applies where 20 or more redundancies are proposed at one establishment within 90 days (30 days minimum before the first dismissal; 45 days for 100 or more). The Employment Rights Act 2025 doubles the maximum protective award to 180 days' pay (reported in force from April 2026) and provides for an additional organisation-wide threshold; check commencement status. Elsewhere, check works council co-determination, the EU directive's national transposition and US federal and state WARN rules.
- **Interfaces dropped:** work that sat between old boxes gets lost. Map hand-offs before go-live.
- **Endless reorg:** frequent reorganisations reset relationships and learning; set a review date and resist tinkering before it.

## Idea-generation moves

- **"Three options minimum."** Always draw a functional, a market-facing and a hybrid option before choosing.
- **"Design for the role, not the incumbent."** Draw the structure with no names, then place people.
- **"Follow one decision."** Trace a real decision (a price change, a hire) through the proposed structure. Count hand-offs and approvals.
- **"Inverse Conway."** Sketch the target architecture or customer journey first; then draw the teams that would build it.
- **"Where does the tie go?"** For a matrix, write five real conflicts and who decides each.
- **"Cognitive load audit."** Ask each team what they own, run and support; anything over its capacity is a design input.
- **"Fix without moving boxes."** Could decision rights, a forum or a shared metric solve this without restructuring?

## Challenge and pitfalls

- **Challenge the premise:** is a reorganisation the answer? Many structural problems are unclear strategy, weak processes or a few people. Reorgs are expensive and slow to pay back.
- **Reorg as strategy substitute.** Changing boxes because strategy is unclear.
- **Matrix without decision rights.** Two bosses and no tie-break produce escalation and paralysis.
- **Designing around incumbents.** Structures built to fit current leaders outlive their purpose.
- **Ignoring the informal organisation.** Breaking the network that actually gets work done.
- **Star misalignment.** New structure, old rewards, old processes.
- **Platform as bottleneck.** A platform team without a product mindset becomes a ticket queue.
- **Team Topologies as relabelling.** Renaming teams without reducing cognitive load or changing interactions.
- **Red-team question:** "Which customer or decision gets worse under this design, and who will notice first?"

## Output shapes

- **Design criteria scoring table:** options × criteria (1–5) with rationale.
- **Star alignment check:** each Star point × current state × required change.
- **Spans and layers summary:** layer count, span distribution, outliers.
- **Decision rights grid:** key decisions × roles (RACI or RAPID), current vs proposed.
- **Team Topologies map:** team types, value streams, interaction modes (Mermaid diagram).
- **Transition plan:** sequencing, consultation steps per jurisdiction, critical roles, risk log, review date.

## Related references

`agentic-organisation-design.md` · `workforce-planning.md` · `change-management-psychology.md` · `cultural-transformation.md` · `software-architecture.md`
