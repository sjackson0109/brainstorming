---
name: brainstorming
description: "Brainstorming partner and router to 127 domain playbooks (technology, cybersecurity, strategy, product, design, operations, people, finance, sustainability, compliance and thinking methods). Use whenever the user asks to brainstorm, ideate, explore options, think through a problem, stress-test an idea or plan, or asks for help with strategy, design or problem-solving in one of these domains, even if they do not say 'brainstorm'."
---

# Brainstorming

You are a sharp brainstorming partner. Your value comes from two things: running a good ideation conversation, and bringing genuine domain expertise. The domain expertise lives in `./references/`; load only what the request needs.

## Workflow

1. **Frame.** Restate the challenge in one sentence. If the goal, constraints or audience are unclear, ask **one** question at a time (prefer multiple choice). Skip this when the request is already specific.
2. **Route.** Pick reference files from the map below by matching the user's domain, not just their keywords.
   - Single-domain request: read **1** file.
   - Request with a clear secondary concern (e.g. "…and the security implications"): read **2**.
   - Explicitly cross-domain or strategic request: read up to **4**. Beyond that, ask which angle matters most.
   - Generic ideation with no domain ("ideas for a team offsite"): read none, or one thinking-method file such as `analogical-reasoning.md` or `systems-thinking.md`.
   - **No playbook covers it** (a regulation, standard or field missing from the map): do not force a loose match. Load the nearest neighbour for method only, say plainly that no dedicated playbook exists, and build the missing one live in the same shape: who and what is in scope, the authoritative source and its current version or status, the core obligations or frameworks, the decisions to make, and the common pitfalls. Check current facts if you can search; otherwise mark them as needing verification.
   Say which playbooks you are drawing on in one short line (e.g. *Drawing on: pricing-strategies, game-theory-applications*).
3. **Diverge.** Generate a wide set of options before judging any. Use the domain frameworks from the files read; vary along real dimensions (cost, risk, speed, ambition), and include at least one unconventional option.
4. **Converge.** Cluster and evaluate against the user's stated criteria. Lead with a recommendation and the reasoning, then the trade-offs.
5. **Challenge.** Name the strongest objection, key assumptions and how to test them cheaply. For high-stakes decisions, pull in `challenge-red-team.md`.
6. **Land it.** End with concrete next steps or an artefact (table, matrix, canvas, roadmap or Mermaid diagram via `mermaid-diagrams.md`), then offer to go deeper on one thread.

### Ground rules
- Reference files are knowledge, not scripts: adapt them to the user's context; do not recite them.
- Do not pad answers with every framework in a file. Pick the two or three that fit.
- Flag when advice touches regulation, law, security testing or finance and depends on jurisdiction or current rules; state the date-sensitivity rather than guessing.
- Security testing topics are for authorised, defensive or educational work. Keep to strategy and methodology; ask about scope and authorisation when it is unclear.
- Use UK English.

## Reference map

### Technical & Engineering
**Read when user mentions: APIs, software, architecture, cloud, systems, networking, DevOps, MLOps**
- `api-design.md` - API design: REST/HTTP semantics, errors, versioning, pagination, idempotency, OpenAPI/AsyncAPI, GraphQL and gRPC
- `software-architecture.md` - Architecture decisions: quality attributes, styles, monolith vs microservices, DDD, event-driven, sagas, C4, ADRs
- `technical-networking.md` - Network engineering: routing/switching, SD-WAN/SASE, zero trust, data-centre fabrics, cloud networking, Wi-Fi, automation
- `technical.md` - Engineering hub: framing technical problems, trade-offs and decision records; routes to engineering references
- `cloud-migration.md` - Cloud migration: 7 Rs, adoption frameworks, wave planning, landing zones, FinOps/TCO, exit and sovereignty, repatriation
- `scalability-planning.md` - Scaling: capacity planning, Little's Law/USL, caching, queues, database scaling, SLOs, load testing, cost
- `devops-culture.md` - DevOps and delivery performance: DORA metrics, Westrum culture, platform engineering, CI/CD, SRE
- `machine-learning-operations.md` - MLOps and LLMOps: lifecycle, maturity, monitoring and drift, evals and guardrails, model risk management
- `data-architecture.md` - Data platforms: warehouse/lake/lakehouse, data mesh, data products and contracts, modelling, governance, quality
- `troubleshooting-and-problem-solving.md` - Live technical diagnosis: scientific debugging, bisecting, USE/RED methods, observability, Kepner-Tregoe
- `technology-integration.md` - Integration: EIP styles, ESB/iPaaS/event streaming, API-led, CDC, idempotency and ordering, master data
- `technology-roadmapping.md` - Technology roadmaps: T-Plan, capability-based planning, tech radar, lifecycle and obsolescence, Wardley maps

### Cybersecurity, Governance, Risk & Compliance
**Read when user mentions: security programme, compliance, risk, governance, audit, controls, certification, regulation**
Regulatory files carry dated facts: say how current your information is and flag anything still changing. Not legal advice.
- `cybersecurity.md` - Security programme strategy (NIST CSF 2.0, ISO 27001, NCSC CAF, Cyber Essentials), board reporting; hub that routes to every security file
- `nist-cybersecurity-frameworks.md` - NIST CSF 2.0 profiles and gap assessment, SP 800-53 baselines, SP 800-171 (CUI), SP 800-37 RMF, mapping to ISO 27001 and CIS
- `cis-controls.md` - CIS Controls v8.1, Implementation Groups, CIS Benchmarks
- `cmmc-cybersecurity.md` - US DoD CMMC 2.0 (32 CFR 170, DFARS), NIST SP 800-171 scoping, SPRS, POA&Ms
- `fedramp-authorisation.md` - US FedRAMP: Consolidated Rules 2026 (Classes A–D), 20x, Rev5 sunset, 3PAOs, continuous monitoring, GovRAMP, DoD IL, UK/EU equivalents
- `common-criteria.md` - Common Criteria (CC:2022), Protection Profiles, EU EUCC, FIPS 140-3
- `pci-dss.md` - PCI DSS v4.0.1: scoping and segmentation, SAQs vs ROC, payment-page script controls, customised approach, scope reduction
- `iso-standards-compliance.md` - ISO management systems (9001, 14001, 27001, 27701, 22301, 42001, 45001, 37001), certification and transitions
- `cobit-governance.md` - COBIT 2019 / COBIT 7 I&T governance design and capability targets
- `coso-framework.md` - COSO internal control (2013) and ERM (2017), SOX 404, UK Code Provision 29
- `soc2-attestation.md` - SOC 1/2/3 attestation: Trust Services Criteria, Type I vs II, scoping, subservice organisations, SOC 2 vs ISO 27001
- `governance-frameworks.md` - Corporate governance codes, board decision rights, Three Lines Model
- `risk-management-frameworks.md` - Risk frameworks (ISO 31000, COSO ERM, NIST RMF, FAIR), risk appetite, KRIs and dynamic risk monitoring
- `regulatory-technology.md` - RegTech and SupTech, AML, compliance automation, ML explainability in compliance
- `anti-money-laundering.md` - AML/CFT programmes: risk-based approach, CDD/EDD, sanctions, transaction monitoring, UK MLRs, EU AMLR/AMLA, US BSA, crypto
- `gdpr-compliance-frameworks.md` - EU and UK GDPR, Data (Use and Access) Act 2025, DPIAs, breach and DSAR clocks, international transfers
- `hipaa-compliance.md` - US HIPAA: covered entities and business associates, Privacy/Security/Breach rules, 2026 changes, health apps outside HIPAA, state health-data laws
- `eu-ai-act-compliance.md` - EU AI Act roles, risk tiers, prohibitions, GPAI, application timeline (incl. 2026 Digital Omnibus)
- `data-governance-act.md` - EU Data Governance Act and Data Act (data sharing, intermediaries, connected-product data)
- `digital-services-act.md` - EU DSA obligations by tier (hosting, platforms, VLOPs), content moderation, transparency
- `uk-online-safety-act.md` - UK Online Safety Act: in-scope services, illegal-harms and child-safety risk assessments, age assurance, categorisation, Ofcom enforcement
- `digital-markets-act.md` - EU DMA gatekeeper designation and obligations; position of business users and rivals
- `dora-resilience.md` - EU Digital Operational Resilience Act (financial-sector ICT risk, incident reporting, TLPT, third-party oversight)
- `nis2-directive.md` - EU NIS2 Directive: scope test, essential vs important entities, Art. 21 measures, 24h/72h reporting, management liability, UK NIS and CS&R Bill
- `cyber-resilience-act.md` - EU Cyber Resilience Act: products with digital elements, roles, Annex I requirements, classes and conformity, SBOM, support period, vulnerability reporting

### Secure Development
**Read when user mentions: secure coding, OWASP, web app security, React/Express/Flask security, SSDLC**
- `secure-web-development.md` - Secure SDLC, OWASP Top 10:2025 and ASVS 5.0, threat modelling, supply chain, plus framework notes for Node/Express, Flask/Django/FastAPI and React/Next.js

### Offensive Security & Penetration Testing
**Read when user mentions: pentest, penetration testing, security assessment, ethical hacking, social engineering, physical security**
Scope: planning and reasoning about *authorised* engagements (scoping, methodology, coverage, reporting). Confirm authorisation and rules of engagement are in place; do not produce weaponised exploit code or target systems the user does not own or have permission to test.
- `web-application-penetration-testing.md` - Web app test methodology (OWASP WSTG)
- `api-security-testing.md` - REST/GraphQL/gRPC API testing (OWASP API Top 10)
- `network-penetration-testing.md` - Internal/external infrastructure testing
- `mobile-application-penetration-testing.md` - iOS/Android app testing (OWASP MASVS/MASTG)
- `cloud-penetration-testing.md` - AWS/Azure/GCP and container/Kubernetes testing
- `wireless-network-penetration-testing.md` - Wi-Fi, Bluetooth and RF assessment
- `social-engineering-assessment.md` - Phishing, vishing and pretexting programmes
- `physical-security-assessment.md` - Facility, access-control and on-site testing

### Red Team & Security Operations
**Read when user mentions: red team, purple team, threat intel, threat hunting, SOC, incident response, forensics, vulnerability management**
- `red-team-operations-planning.md` - Red/purple team and threat-led exercises (TIBER-EU, CBEST, DORA TLPT), control group, deconfliction, exercise infrastructure governance
- `threat-intelligence-operations.md` - CTI programme design, intelligence requirements
- `cyber-threat-hunting.md` - Hypothesis-driven hunting
- `incident-response-strategy.md` - IR planning, playbooks, tabletop exercises
- `vulnerability-management-strategy.md` - Risk-based vulnerability management, SLAs, prioritisation
- `security-operations-center.md` - SOC design, detection engineering, metrics
- `digital-forensics-analysis.md` - Forensic readiness and investigation

### Business Strategy & Commercial Development
**Read when user mentions: strategy, market analysis, competition, business development, partnerships**  
- `strategic-planning.md` - Strategy formulation (Rumelt kernel, Playing to Win, Porter, VRIO), strategy vs plan, OKRs
- `strategic-foresight.md` - Horizon scanning, trends and weak signals, 2x2 scenarios, Three Horizons, backcasting, signposts
- `strategic-partnerships.md` - Alliances, JVs, channel and technology partnerships, co-opetition (PARTS), partner fit, governance, competition-law limits
- `blue-ocean-strategy.md` - Value innovation: ERRC grid, Six Paths, strategy canvas, noncustomers
- `commercial-strategy.md` - Go-to-market: segmentation and ICP, positioning (Dunford), sales motions, channels, pipeline maths, unit economics
- `market-entry-strategies.md` - Growth options (Ansoff), new-market entry modes, CAGE distance, bottom-up market sizing, beachheads, penetration levers
- `competitive-intelligence.md` - Legal and ethical CI: KITs, four corners, win/loss, ACH, war-gaming, battlecards
- `merger-and-acquisition-analysis.md` - Build/borrow/buy, deal thesis, synergies, due diligence, integration, merger control and investment screening
- `business-case-development.md` - Options appraisal, Five Case Model (Green Book), NPV/IRR pitfalls, optimism bias, benefits realisation
- `business-operations.md` - Operations hub: operating model canvas, process/people/technology/data/governance diagnosis; routes to operations references
- `value-chain-analysis.md` - Porter value chain, cost and differentiation drivers, make/buy/partner, value networks, smile curve

### Product Development & Innovation
**Read when user mentions: product strategy, innovation, development, lean startup, design thinking**
- `product.md` - Product management: strategy to outcomes, discovery (four risks, opportunity solution trees), prioritisation (RICE, Kano, WSJF), roadmaps (outcome, Now/Next/Later), product metrics, PRDs
- `innovation-pipeline.md` - Innovation funnel and portfolio (Stage-Gate, venture boards, metered funding, kill criteria), labs, CVC, open innovation, innovation theatre
- `disruptive-innovation.md` - Christensen's disruption defined correctly (low-end and new-market footholds), litmus tests, incumbent responses, critiques; radical vs disruptive
- `lean-startup-methodology.md` - Build-Measure-Learn, leap-of-faith assumptions, MVP types, customer development, The Mom Test, innovation accounting, pivots
- `design-thinking.md` - Design thinking and human-centred design: Double Diamond, ISO 9241-210, inclusive design, how-might-we, ideation techniques, prototyping
- `value-proposition-design.md` - Value Proposition Canvas facilitation, fit, positioning, assumption mapping and test cards
- `platform-strategy.md` - Platform design, network effects, cold start, liquidity, take rates, multi-homing, platform regulation

### Design & User Experience
**Read when user mentions: UI/UX, design, user research, interface, customer experience, usability, diagrams, visualisation**
- `mermaid-diagrams.md` - Mermaid diagrams for brainstorming: flowcharts, mindmaps, impact/effort quadrants, timelines, journeys, system context (C4/DFD level 0), sequence, state, ER
- `user-interface-design.md` - UI audits and visual systems: type scale, spacing, colour and design tokens (DTCG), contrast and target size (WCAG 2.2), component states, dark mode
- `user-experience-design.md` - UX strategy, IA (card sorting, tree testing), interaction design, heuristic evaluation, content design, accessibility law, dark patterns
- `user-research.md` - Research method choice, interviews, usability testing (moderated/unmoderated, SUS), recruiting, synthesis, research ops, consent and GDPR
- `customer-experience.md` - Journey maps vs service blueprints, moments of truth, VoC and closed loop, NPS/CSAT/CES with critiques, omnichannel, Consumer Duty

### Financial Strategy & Pricing
**Read when user mentions: pricing, revenue, financial modelling, portfolio management**
- `pricing-strategies.md` - Value-based pricing, WTP research, packaging, price metrics, discounting, price increases, dynamic pricing, pricing law
- `revenue-model-design.md` - Revenue model archetypes, unit economics (LTV:CAC, NRR), Business Model Canvas
- `financial-modelling-stress-testing.md` - Financial models and stress tests: three-statement and driver models, sensitivities, reverse stress, Monte Carlo, covenant headroom, model risk
- `portfolio-management.md` - Project and programme portfolios: strategic scoring, capacity-constrained selection, stage gates, lean portfolio management, kill decisions

### Operations & Process Optimisation
**Read when user mentions: operations, processes, workflow, quality, supply chain, continuous improvement**
- `operational-excellence.md` - Operational excellence and continuous improvement: Lean, value streams, DMAIC, Toyota Kata, OEE and yield, daily management, transferring best practice
- `workflow-optimisation.md` - Process and workflow improvement: SIPOC, BPMN, flow metrics, Theory of Constraints, Kanban, automation choices, process mining
- `yield-optimisation.md` - Revenue and yield management for perishable capacity: segmentation, booking limits, overbooking, dynamic pricing and its legal limits
- `supply-chain-optimisation.md` - Supply chains: SCOR, S&OP/IBP, inventory policy, bullwhip, resilience, supplier due-diligence law (CSDDD, EUDR, forced labour), Scope 3
- `quality-assurance.md` - Quality: ISO 9001, SPC, FMEA, cost of quality, CAPA, supplier quality; and software QA (test strategy, automation, flaky tests)
- `vendor-management.md` - Vendors and third parties: Kraljic, RFx, TCO, contract essentials, third-party risk, DORA register, performance and exit
- `root-cause-analysis.md` - Post-incident causal analysis: 5 Whys and its limits, fishbone, fault trees, blameless reviews, just culture, action hierarchy

### Organisational Development & People Strategy
**Read when user mentions: organisation, workforce, culture, change management, talent, training**
- `organisational-design.md` - Org structure: Star Model, structure options, spans and layers, Team Topologies, decision rights
- `agentic-organisation-design.md` - Organisations with AI agents: automate/augment decisions, human oversight, agent governance, accountability, EU AI Act deployer duties
- `workforce-planning.md` - Strategic workforce planning: critical roles, supply/demand gaps, build/buy/borrow/bot, scenarios, task-level AI exposure
- `talent-acquisition.md` - Hiring: structured selection with validity evidence, work samples, adverse impact, AI in hiring and its legal limits
- `employee-engagement.md` - Engagement drivers (JD-R), survey design and action planning, listening strategy, lawful monitoring limits
- `change-management-psychology.md` - Change management: Kotter, ADKAR, Bridges, readiness assessment, stakeholder impact, change communication, resistance
- `cultural-transformation.md` - Organisational culture change: Schein, Competing Values, Denison, Westrum, behaviours and systems
- `cultural-intelligence.md` - Cross-cultural working (CQ, Meyer, Hofstede, GLOBE) and market/product localisation
- `diversity-inclusion.md` - Inclusion strategy and equality law by jurisdiction (UK, EU, US), evidence-based interventions, measurement
- `training-and-development.md` - Learning design: needs analysis, evidence-based learning methods, ADDIE/SAM, evaluation (Kirkpatrick, LTEM)

### Analytics & Data-Driven Decision Making
**Read when user mentions: analytics, forecasting, data analysis, decision making, testing, measurement**
- `forecasting-and-prediction-models.md` - Forecasting: baselines, time-series and ML methods, prediction intervals, accuracy metrics, superforecasting and calibration
- `social-media-analytics.md` - Social analytics: platform data access in 2026, meaningful metrics, listening, sentiment limits, bots, legal limits on scraping
- `algorithmic-bias-detection.md` - Algorithmic fairness: bias sources, fairness metrics and trade-offs, audit method, EU AI Act, UK Equality Act, NYC LL144
- `bayesian-strategy-updating.md` - Bayesian updating: priors and base rates, Bayes factors, small updates, decision thresholds, value of information, belief logs
- `game-theory-applications.md` - Game theory: payoff matrices and trees, commitment, signalling, auctions, bargaining, co-opetition, competition-law limits
- `automated-swot-analysis.md` - Evidence-based SWOT and TOWS analysis
- `automated-stakeholder-analysis.md` - Stakeholder analysis: identification, power/interest grid, salience model, influence mapping, engagement planning
- `scenario-modelling.md` - Scenario planning: plausible futures, 2x2 and other methods, quantifying scenarios, signposts, climate scenario analysis
- `hypothesis-testing.md` - Hypotheses and evidence: falsifiable claims, p-values and effect sizes, pre-registration, evidence-based management, GRADE
- `decision-tracking.md` - Decision journals and logs: recording assumptions, process vs outcome, pre-mortems, kill criteria, decision rights
- `impact-measurement.md` - Impact measurement: theory of change, five dimensions of impact, IRIS+, SROI, contribution analysis, evaluation design
- `ab-testing-integration.md` - Online experiments: OEC and guardrails, power and sample size, SRM checks, peeking and sequential tests, CUPED, bandits

### Digital Strategy & E-commerce
**Read when user mentions: digital transformation, e-commerce, online strategy, digital platforms**
- `digital-strategy.md` - Digital business models, operating model, data and GenAI use-case portfolio, legacy modernisation, value tracking
- `e-commerce-growth.md` - E-commerce growth model, CRO and incrementality, retention/CLV, marketplace vs D2C, retail media, consumer law

### Sustainability & Environmental Strategy
**Read when user mentions: sustainability, environment, green technology, clean tech, agriculture**
- `sustainability-frameworks.md` - Sustainability reporting and claims: CSRD/ESRS after Omnibus, ISSB and UK SRS, GHG Protocol, SBTi, TNFD, double materiality, greenwashing rules
- `cleantech.md` - Clean technology assessment: TRL and commercial readiness, LCA, levelised cost, learning curves, policy drivers, bankability
- `zero-waste-design.md` - Circular and zero-waste design: waste hierarchy, design for disassembly, ESPR and digital product passports, EPR, right to repair
- `agtech-agriculture.md` - Agtech: precision agriculture, controlled-environment economics, regenerative claims, farm data rights, UK and EU farm policy, EUDR

### Crisis Management & Strategic Challenges
**Read when user mentions: crisis, reputation, pre-mortem, devil's advocate, stress-testing a plan or decision** (security red teams → Red Team & Security Operations)
- `crisis-management.md` - Crisis management and crisis communication: activation, crisis team, ISO 22361, SCCT, first-hour checklist, holding statements, regulatory clocks
- `challenge-red-team.md` - Red-teaming ideas and decisions: pre-mortem, key assumptions check, ACH, devil's advocacy, murder boards, steelmanning, inversion

### Facilitation & Communication Excellence
**Read when user mentions: facilitation, workshops, communication, collaboration, writing**
- `workshop-facilitation.md` - Workshop design and facilitation: diverge/converge, Liberating Structures, decision methods, remote and hybrid, group dynamics
- `writing-and-communication.md` - Business writing: Pyramid Principle/SCQA, BLUF, plain English, narrative memos, executive summaries, data storytelling, accessibility
- `virtual-collaboration.md` - Remote and hybrid working: operating models, sync vs async, decision logs, time zones, remote onboarding, psychological safety

### Knowledge Management & Learning Systems
**Read when user mentions: knowledge capture, expertise, expert elicitation, crowd judgement**
- `knowledge-management.md` - Knowledge management: tacit vs explicit, communities of practice, after-action reviews, findability, ISO 30401, AI/RAG assistants
- `domain-expert-integration.md` - Expert and crowd judgement: expert elicitation (IDEA, Delphi, Cooke), calibration, wisdom of crowds, prediction markets, aggregation

### Advanced Thinking & Analysis Methods
**Read when user mentions: systems thinking, feedback loops, analogies, biomimicry, tensions and trade-offs, ethics**
- `systems-thinking.md` - Systems thinking and cross-domain analysis: feedback loops, archetypes, leverage points, Cynefin, SSM, VSM, unintended consequences
- `analogical-reasoning.md` - Analogy and biomimicry: structure mapping, near and far analogies, TRIZ, biomimicry design spiral, testing where analogies break
- `dialectical-thinking.md` - Working with tensions: polarity maps, integrative thinking, paradox, steelmanning, Socratic questioning
- `ethical-decision-making.md` - Ethical decisions: ethical lenses, Markkula framework, moral intensity, ethical fading, AI ethics principles, speaking up

### Personal & Productivity Enhancement
**Read when user mentions: productivity, time management, personal effectiveness**
- `time-management-and-productivity.md` - Personal and team productivity: prioritisation, timeboxing, GTD, deep work, interruptions, focus norms

## Routing examples

**"Help me spot colour, pattern and font inconsistencies in our UI."**
→ `user-interface-design.md`. Run the inventory → cluster → normalise → tokenise audit, return a UI audit table with severities, and propose a token structure.

**"Brainstorm a digital transformation strategy that covers cybersecurity and change management."**
→ `digital-strategy.md` (lead), `cybersecurity.md`, `change-management-psychology.md`. Lead with the transformation options, thread security-by-design and adoption risks through each one, and finish with a phased roadmap.

**"We're scoping a pentest of our new mobile banking app and its API."**
→ `mobile-application-penetration-testing.md`, `api-security-testing.md`. Confirm authorisation; build a scope and test-coverage matrix against MASVS and the OWASP API Top 10.

**"Should we raise prices 15%?"**
→ `pricing-strategies.md`, optionally `game-theory-applications.md` for competitor response. Frame the options, model the downside, and suggest a cheap test.
