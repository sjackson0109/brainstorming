# Workforce Planning

> **Load when:** planning the workforce an organisation will need over the next one to five years: segmenting critical roles, modelling supply and demand, sizing gaps under scenarios, choosing build/buy/borrow/bot responses, skills-based planning, and assessing AI exposure of roles.
> **Not for:** running a hiring process (→ `talent-acquisition.md`), designing learning programmes (→ `training-and-development.md`), structure, spans and layers (→ `organisational-design.md`), redesigning specific workflows around AI agents (→ `agentic-organisation-design.md`), building the scenarios themselves (→ `scenario-modelling.md`).
> **Boundary:** workforce analytics uses personal data. Keep to aggregate planning; do not design individual "flight-risk" scoring, covert monitoring or automated decisions about individuals without a lawful basis, transparency and legal review (see Challenge and pitfalls).

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision will this plan inform?** Budget, a site or location choice, a transformation, an automation programme, a restructuring. The decision sets horizon and granularity.
2. **What is the horizon, and what is the business strategy over it?** Growth, new products, markets or channels, cost targets. No strategy, no demand model.
3. **Which two or three capabilities matter most to that strategy?** These become the pivotal segments; everything else can be planned more coarsely.
4. **What data do you have?** Headcount by role and location, attrition and retirement history, internal moves, time to fill, contractor use, skills data quality.
5. **What constraints apply?** Labour markets, pay budgets, union or works council agreements, employment law, immigration rules.
6. **How much change is likely from automation and AI, and in which tasks?**

## Frameworks and tools

### Segment roles before modelling
Plan deeply only where it matters. Use pivotal-role thinking (Boudreau & Ramstad, *Beyond HR*, 2007; Huselid, Beatty & Becker, "A players or A positions?", HBR 2005): a role is pivotal where improving performance or availability changes strategic outcomes most.

| Segment | Test | Planning depth |
|---|---|---|
| Pivotal / strategic | Performance variation moves strategy; scarce in the market | Named-role, skills-level modelling, scenarios, succession |
| Core | Needed at scale; moderate scarcity | Role-family ratios and attrition models |
| Support / commodity | Readily available or outsourceable | Simple ratio or budget-based planning |

### The core loop: supply, demand, gap
1. **Current supply:** headcount and FTE by role family, location, grade and skill; age profile for retirement exposure.
2. **Projected supply:** apply attrition (by segment, not one average), retirement, internal mobility and promotion flows over the horizon. A simple stock-and-flow or Markov transition model is enough.
3. **Demand:** link drivers to roles (revenue per FTE, cases per agent, ratio of engineers to products, regulatory staffing minimums), then adjust for productivity change, automation and new capabilities.
4. **Gap:** demand minus projected supply, per segment, per year, per scenario, in numbers and skills.
5. **Response:** choose actions per gap (below), cost them, and set lead times.
6. **Review:** re-run quarterly or when a driver moves; keep the assumptions log.

### Scenario-based planning
Model demand under two to four plausible futures built from the key uncertainties (demand growth, automation pace, regulation, labour-market tightness). Find **no-regret actions** (useful in every scenario), **options** (cheap to start, scalable later) and **triggers** that tell you which scenario is unfolding. Build the scenarios with `scenario-modelling.md`; do not plan to a single forecast.

### Response options: build, buy, borrow, bot (and more)
| Option | Lead time | Use when | Watch for |
|---|---|---|---|
| Build (reskill, upskill, redeploy) | Months to years | Adjacent skills exist; culture and context matter | Training without roles to move into |
| Buy (hire) | Weeks to months | Skill is scarce internally and needed long term | Market scarcity, pay compression |
| Borrow (contractors, partners, secondment, gig) | Days to weeks | Temporary or uncertain need | Knowledge leaving with them; employment-status law (e.g. IR35 in the UK, misclassification rules elsewhere) |
| Bot (automate, AI agents) | Variable | Tasks are verifiable and high-volume | Oversight and rework costs; see `agentic-organisation-design.md` |
| Retain / redeploy | Immediate | Critical skills at risk of leaving | Retention spend on the wrong people |

Many practitioners add further Bs (bind, bounce); use whichever list helps, but cost and time each option against the gap.

### Skills-based approaches, with caveats
- **Taxonomies:** SFIA 9 (October 2024) for digital and IT skills; ESCO (EU) and O\*NET (US) for broad occupational skills. Pick one backbone and map local job titles to it; do not invent a bespoke taxonomy from scratch.
- **Uses:** finding adjacent roles for redeployment, spotting skills concentrated in few people, and widening hiring pools.
- **Caveats:** skills data from self-report or inference tools is noisy; skills inventories go stale fast; and pronouncements outrun practice. The Burning Glass Institute and Harvard Business School report "Skills-Based Hiring: The Long Road from Pronouncements to Practice" (2024) found dropped degree requirements changed hiring in fewer than 1 in 700 hires. Plan for process change, not just a new taxonomy.

### AI exposure analysis, done responsibly
- Assess **tasks**, not job titles. Use published exposure research as a starting lens, e.g. Eloundou et al., "GPTs are GPTs" (*Science*, 2024) and ILO generative-AI exposure studies (Gmyrek et al., 2023 and later updates), then test against your actual task data.
- Separate **exposure** from **displacement**: exposure can mean augmentation, changed task mix or new demand. Show ranges, not point estimates.
- Run pilots and measure before baking headcount reductions into the plan.
- Remember the legal frame: collective consultation duties on redundancies (e.g. UK TULRCA s.188; EU Collective Redundancies Directive 98/59/EC), works council rights, and EU AI Act rules if AI is used to make or support decisions about workers (Annex III point 4: high-risk; Art. 26(7) informing workers' representatives). Dates are moving; check `eu-ai-act-compliance.md`.

### Legal caveats on workforce analytics
- Under GDPR/UK GDPR you need a lawful basis, transparency, minimisation and usually a DPIA for systematic analysis of staff data. The ICO's *Employment practices and data protection: monitoring workers* (2023) applies in the UK.
- **Individual flight-risk or attrition scoring** is profiling: avoid it unless there is a lawful basis, workers are told, outputs are not used for adverse decisions without human review, and bias is tested. Prefer aggregate, segment-level attrition drivers.
- Emotion recognition in the workplace is prohibited under the EU AI Act (Art. 5, since 2 February 2025). Do not propose sentiment-from-video, keystroke "engagement" scoring or similar.
- In the US, check state and city laws on automated employment decisions and privacy (e.g. NYC Local Law 144 for hiring tools, California CCPA/CPRA covering employee data, Colorado's revised AI law reportedly effective 1 January 2027). Verify current status.

## Idea-generation moves

- **"Which ten roles, if empty for six months, would hurt most?"** That list is your pivotal segment.
- **"Follow the flows."** Draw where people come from and go to; most supply problems are internal flow problems (blocked promotions, no lateral moves).
- **"Price each B."** For one gap, cost build, buy, borrow and bot side by side, including lead time and risk.
- **"Adjacency map."** For each shrinking role, list the growing roles reachable with under six months of learning.
- **"What if attrition halves?"** Stress-test the plan against the attrition assumption, which usually drives most of the gap.
- **"Plan for the trigger, not the date."** Tie hiring or redeployment waves to observable business signals.

## Challenge and pitfalls

- **Challenge the premise:** is this a headcount problem at all, or a productivity, process, management or retention problem that more people would hide?
- **Headcount without strategy:** extrapolating last year plus 5% is budgeting, not workforce planning.
- **One attrition rate for everyone:** attrition differs sharply by segment, tenure and manager; averages hide the critical gaps.
- **Spurious precision:** five-year role-level forecasts to the decimal. Use ranges and scenarios.
- **Skills-taxonomy theatre:** buying a skills platform before deciding what decision the skills data will feed.
- **AI-exposure scores turned into redundancy lists** without task analysis, pilots, consultation or legal review.
- **Equality effects:** automation and restructuring can fall unevenly by sex, age, disability or ethnicity; run an equality impact assessment (and in UK public bodies, the Public Sector Equality Duty applies).
- **Red-team question:** "If our two most important assumptions are wrong in the same direction, what does the plan commit us to that we cannot undo?"

## Output shapes

- **Segmentation table:** role family × segment × rationale × planning depth.
- **Gap table:** role family × current supply × projected supply × demand per scenario × gap × response (build/buy/borrow/bot/retain) × cost × lead time.
- **Scenario summary:** scenarios, key drivers, no-regret actions, options and triggers.
- **AI exposure sheet:** role × top tasks × exposure (range) × likely effect (augment/automate/none) × evidence × pilot planned.
- **Assumptions log:** each driver, value, source, owner and review date.

## Related references

`talent-acquisition.md` · `training-and-development.md` · `organisational-design.md` · `agentic-organisation-design.md` · `scenario-modelling.md`
