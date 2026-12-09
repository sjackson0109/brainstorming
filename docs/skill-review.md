# Skill Review: December 2026

A review of every reference skill in `brainstorming/references/`. Each file was read in full and scored against the playbook template in [`reference-template.md`](reference-template.md). Five parallel reviewers did the reading and the maintainer session did the consolidation.

**Status:** findings and proposals only, apart from the items listed under *Already done*. Accuracy notes come from a model-assisted review. Check each one against the primary source (the regulation text or the standard's own site) during the rewrite, especially anything dated 2025–26.

## Headline findings

1. **Most files describe the skill instead of instructing Claude.** About 130 of 150 files come from three generated templates of 89, 152 and 161 lines: *Purpose / Core Capabilities / timed Phases / Industry Applications / Technology Integration / Success Metrics / Advanced Features*. They read like product brochures ("comprehensive", "strategic", "systematic"). None contains opening questions, idea-generation techniques, challenge questions or output formats, which are the parts that make Claude a better brainstorming partner.
2. **The "Advanced Features" padding should be deleted wholesale.** Most files end with quantum, blockchain, brain-computer interfaces, holograms, VR or "cosmic systems" bullets. They add nothing Claude can use and cost context tokens.
3. **Score distribution:** 14 files score 1/5, 111 score 2/5, 19 score 3/5 and 4 score 4/5, with no file at 5/5. The best files to keep and polish are `blue-ocean-strategy`, `mermaid-diagrams`, `product`, `secure-web-development`, `strategic-planning`, `business-operations`, `commercial-strategy`, `technical-networking`, `technical`, `algorithmic-bias-detection` and `value-proposition-design`.
4. **Heavy duplication.** There are about 30 near-duplicate or subset pairs. The router cannot tell them apart because no file has a *Load when / Not for* line.
5. **Accuracy and safety problems in regulated and security domains** (priority list below). Several of these would make Claude give confidently wrong compliance advice.

## Already done in this branch

- Rebrand: `claude-brainstorming` → `brainstorming` in manifests, docs and the Pages site.
- `SKILL.md` rewritten. It now has a clear trigger description and a frame → route → diverge → converge → challenge → land workflow. **22 files that were never routed** (all the pentesting, red-team, SecOps and secure-dev files, plus `portfolio-management`) are now in the map.
- Mechanical clean-up across all files:
  - Removed BOMs and stray frontmatter.
  - Repaired about 300 broken `**Title":` / `**Title':` bold markers and lowercased find/replace artefacts.
  - Normalised spelling to UK English, protecting proper nouns.
  - Converted "use X Brainstorming" pointers into filename links.
- Removed the stray "Congratulations! You have completed all 150 skills" conclusion from `systems-thinking.md`.
- `api-security-testing.md` rewritten to the new template as the worked example.
- **Cluster 1 (compliance and regulation): done.** These 15 files were rewritten to the template, with facts checked against current sources as of Dec 2026: `eu-ai-act-compliance`, `gdpr-compliance-frameworks`, `data-governance-act`, `digital-services-act`, `digital-markets-act`, `dora-resilience`, `cis-controls`, `cmmc-cybersecurity`, `common-criteria`, `iso-standards-compliance`, `cobit-governance`, `coso-framework`, `governance-frameworks`, `risk-management-frameworks` and `regulatory-technology`. `dynamic-risk-assessment.md` was merged into `risk-management-frameworks.md`. The Priority 1 table rows for these files are resolved.
- **Cluster 2 (security): done.** 17 files were rewritten to the template, with authorisation and rules-of-engagement guidance and the legal frame in every offensive file, and versions checked as of Dec 2026. Three files were merged into `secure-web-development.md` (`express-security-architecture`, `flask-security-architecture`, `react-security-architecture`), and `adversary-simulation-infrastructure` was merged into `red-team-operations-planning.md`. `cybersecurity.md` is now the security hub. Wireless jamming advice was removed, and red-team success is now defined as detection gaps closed.
- **Cluster 3 (strategy and commercial): done.** 16 files were rewritten to the template, with frameworks attributed to their authors, a "challenge the premise" move in each, and dated consumer, competition and merger law. Six files were merged away: `trend-analysis` → `strategic-foresight`, `commercial` → `commercial-strategy`, `market-penetration-strategy` → `market-entry-strategies`, `advanced-pricing-strategy` → `pricing-strategies`, `partnership-development` → `strategic-partnerships`, and `network-effect-analysis` → `platform-strategy`. The collection now has 139 skills.
- **Cluster 4 (product, innovation and design): done.** 11 files were rewritten to the template. Six files were merged away: `product-development` and `product-roadmap-planning` → `product`, `innovation-labs` → `innovation-pipeline`, `human-centred-design` → `design-thinking`, `user-testing` → `user-research`, and `context-diagram` → `mermaid-diagrams`. `3d-visualisation` was deleted. Mermaid syntax bugs were fixed, and new diagram types (mindmap, quadrant, timeline, journey, context) were checked by hand against the Mermaid docs but not rendered. Dead tools are gone, and emotion and face analysis is ruled out. The collection now has 132 skills.
- **Clusters 5–8 (people and organisation; engineering; operations, finance and analytics; thinking, facilitation and sustainability): done.** The remaining 73 files were rewritten to the template, so all 118 references now share it. Date-sensitive law and standards were checked or hedged as of Dec 2026. Fourteen files were merged away: `change-communication-strategy` and `change-readiness-assessment` → `change-management-psychology`, `cultural-adaptation` → `cultural-intelligence`, `technical-architecture` and `microservices-architecture` → `software-architecture`, `evidence-based` → `hypothesis-testing`, `continuous-improvement` and `best-practice-evolution` → `operational-excellence`, `cross-domain-analysis` → `systems-thinking`, `biomimetic-strategy` → `analogical-reasoning`, `brand-crisis-management` → `crisis-management`, `green-technology-assessment` → `cleantech`, `adversarial` → `challenge-red-team`, and `crowdsourced-validation` → `domain-expert-integration`. `technical.md` and `business-operations.md` are now the engineering and operations hubs, and `yield-optimisation.md` is now revenue management. Learning styles, sci-fi claims, employee surveillance suggestions and dead tools were removed. The collection now has 118 skills.

## Priority 1: accuracy and safety fixes

These are worth fixing before any wider rewrite.

| File | Problem |
|---|---|
| `eu-ai-act-compliance.md` | Treats emotion recognition at work and in education as limited-risk, but Art. 5 prohibits it. Puts DSA topics (content moderation, recommenders) under the AI Act. No application dates; no general-purpose AI (GPAI) obligations. Check the status of the Digital Omnibus delays. |
| `cis-controls.md` | Confuses the v7 Basic/Foundational/Organisational groups with the v8 Implementation Groups. Should be v8.1. |
| `cmmc-cybersecurity.md` | Mixes CMMC 1.0 (17 domains) with CMMC 2.0 (3 levels, 14 domains, 32 CFR 170, DFARS rule from Nov 2025). |
| `cobit-governance.md` | Gives the COBIT 5 principles and capability scale, not COBIT 2019's. |
| `digital-markets-act.md` / `digital-services-act.md` / `data-governance-act.md` / `dora-resilience.md` | Wrong article numbers; obligations mixed across acts. DORA lists 3 of its 5 pillars and has no reporting timelines or register of information. The Data Act is missing. |
| `gdpr-compliance-frameworks.md` | Says PIA instead of DPIA. No 72-hour or one-month deadlines. Nothing on the UK Data (Use and Access) Act 2025 or the EU–US Data Privacy Framework. |
| `iso-standards-compliance.md` | Claims a quality manual and preventive action are mandatory (both dropped in 2015). No standard editions. ISO/IEC 42001 missing. |
| `incident-response-strategy.md` | Uses the old NIST 800-61 lifecycle (Rev. 3 is from 2025). No NIS2, DORA or SEC reporting deadlines. |
| `sustainability-frameworks.md` / `zero-waste-design.md` | SASB and TCFD now sit under the ISSB. 2025 CSRD cut-backs missing. Missing EU 2026 rules: ESPR, PPWR and Right to Repair. Missing anti-greenwashing rules. |
| `react-security-architecture.md` | Covers only the Pages Router. Misses CVE-2025-29927 and the December 2025 React Server Components RCE. |
| `wireless-network-penetration-testing.md` | Recommends "wireless jamming assessment", which is illegal without a licence in the UK and US. |
| `physical-security-assessment.md`, `social-engineering-assessment.md`, `red-team-operations-planning.md` | No authorisation or rules-of-engagement guidance. Red team success is defined as "evading detection" rather than finding detection gaps. |
| `workforce-planning.md`, `talent-acquisition.md`, `employee-engagement.md`, `diversity-inclusion.md`, `user-experience-design.md` | Recommend emotion or face analytics, AI candidate screening or employee monitoring with no GDPR or EU AI Act caveat. D&I has no jurisdiction awareness. |
| `training-and-development.md`, `workshop-facilitation.md` | Promote the debunked learning-styles idea. |
| `virtual-collaboration.md` | Claims quantum technology enables "instantaneous" communication, which is physically wrong. |
| Stale product names (many files) | Google Optimize, CrowdTangle, InVision, "Twitter", Yammer, Workplace by Meta, UsabilityHub (now Lyssna), ProcessGold, "AI Platform" (now Vertex AI). |
| Missing current versions | OWASP Top 10:2025, ASVS 5.0, CVSS 4.0, WCAG 2.2, NIST CSF 2.0, OWASP MASVS v2. |

### Coverage gaps found during cluster 1
**Resolved (Dec 2026).** Nine new references now fill these gaps, plus two more found while adding them: `nis2-directive.md`, `cyber-resilience-act.md`, `nist-cybersecurity-frameworks.md`, `soc2-attestation.md`, `fedramp-authorisation.md`, `anti-money-laundering.md`, `uk-online-safety-act.md`, `pci-dss.md` and `hipaa-compliance.md`. Each is routed from the router and linked from its neighbours' Not-for and Related lines. The router also has a fallback for any future gap: it says that no playbook exists and builds one live in the template's shape rather than forcing a loose match.

## Priority 2: consolidation proposal (150 → about 115 files)

These resolve the reviewers' merge suggestions. Where two reviewers disagreed on direction, the canonical file below is the tiebreak.

| Canonical file | Absorbs |
|---|---|
| `pricing-strategies.md` | `advanced-pricing-strategy.md` (plus revenue-yield content from `yield-optimisation.md`) |
| `commercial-strategy.md` | `commercial.md` |
| `market-entry-strategies.md` (reframed around Ansoff growth options) | `market-penetration-strategy.md` |
| `strategic-partnerships.md` | `partnership-development.md` |
| `product.md` | `product-development.md`, `product-roadmap-planning.md` |
| `software-architecture.md` | `technical-architecture.md`, `microservices-architecture.md` (with a "monolith first?" challenge); `technical.md` becomes a short engineering hub |
| `secure-web-development.md` | `express-security-architecture.md`, `flask-security-architecture.md`, `react-security-architecture.md` (as framework sections) |
| `red-team-operations-planning.md` | `adversary-simulation-infrastructure.md` |
| `challenge-red-team.md` | `adversarial.md` |
| `change-management-psychology.md` | `change-communication-strategy.md`, `change-readiness-assessment.md` |
| `crisis-management.md` | `brand-crisis-management.md` |
| `cultural-intelligence.md` | `cultural-adaptation.md` |
| `design-thinking.md` | `human-centred-design.md` |
| `user-research.md` | `user-testing.md` |
| `innovation-pipeline.md` | `innovation-labs.md` |
| `platform-strategy.md` | `network-effect-analysis.md` |
| `cleantech.md` | `green-technology-assessment.md` |
| `hypothesis-testing.md` | `evidence-based.md` |
| `analogical-reasoning.md` | `biomimetic-strategy.md` |
| `systems-thinking.md` | `cross-domain-analysis.md` |
| `operational-excellence.md` | `continuous-improvement.md`, `best-practice-evolution.md`, production content from `yield-optimisation.md` |
| `domain-expert-integration.md` (as "expert and crowd elicitation") | `crowdsourced-validation.md` |
| `risk-management-frameworks.md` | `dynamic-risk-assessment.md` |
| `strategic-foresight.md` | `trend-analysis.md` |
| `mermaid-diagrams.md` (add C4, `mindmap`, `quadrantChart`) | `context-diagram.md` |
| delete | `3d-visualisation.md` (describes a VR product that doesn't exist) |

Kept separate despite a reviewer suggestion: `user-interface-design.md` and `user-experience-design.md`. UI polish and UX strategy are different requests, and the UI file anchors the routing example.

New routing hubs: `cybersecurity.md` should route to its 15+ security siblings. Disambiguate **DORA** (the EU regulation) from **DORA metrics** (DevOps) with *Not for* lines.

## Priority 3: rewrite to the template

Every surviving file gets rewritten to [`reference-template.md`](reference-template.md): *Load when / Not for*, opening questions, named frameworks with steps, idea-generation moves, pitfalls, output shapes and related references. Target length is 80–180 lines. The per-file sections below list the specific frameworks, questions and facts each rewrite should add.

## Suggested rollout

Work cluster by cluster, one PR per cluster so each is reviewable:

1. Compliance and regulation (Priority 1 accuracy)
2. Security (pentest, red team, SecOps, secure dev: merge and rewrite)
3. Strategy and commercial
4. Product, innovation and design
5. People and organisation
6. Operations, finance and analytics
7. Thinking methods and facilitation
8. Sustainability and sector files

Then update the README, site and docs skill counts and category lists. Replace hard-coded "150" with the count from `skill_counter.py`.

## Scoreboard

| Skill | Score | Verdict | Reviewer's reason |
|---|:-:|---|---|
| `3d-visualisation.md` | 1 | delete | undeliverable product spec, no actionable brainstorming content |
| `ab-testing-integration.md` | 2 | rewrite-to-template | real substance exists but buried in brochure scaffolding; consider merging the "testable idea" angle with hypothesis-testing.md |
| `advanced-pricing-strategy.md` | 2 | merge-into → `pricing-strategies.md` | redundant pair; consolidate and template |
| `adversarial.md` | 2 | merge-into → `challenge-red-team.md` | pick one as canonical; this and challenge-red-team are the same skill |
| `adversary-simulation-infrastructure.md` | 1 | merge-into → `red-team-operations-planning.md` | too narrow and too broken to stand alone |
| `agentic-organisation-design.md` | 2 | rewrite-to-template | timely topic, but currently a concept list, not a playbook |
| `agtech-agriculture.md` | 2 | rewrite-to-template | domain breadth is fine; it needs method, not more topics |
| `algorithmic-bias-detection.md` | 3 | keep-polish | unusually accurate; just needs template framing and the fairness-incompatibility point |
| `analogical-reasoning.md` | 3 | keep-polish | strong thinking move; trim filler and template it |
| `api-design.md` | 2 | rewrite-to-template | real topic, but filler and broken markup; trim hard |
| `api-security-testing.md` | 4 | keep-polish | rewritten to template in this branch (pilot) |
| `automated-stakeholder-analysis.md` | 2 | rewrite-to-template | strip the automation fiction; it's really a stakeholder-mapping playbook |
| `automated-swot-analysis.md` | 2 | rewrite-to-template | collapse to a tight SWOT→TOWS playbook; consider merging with strategic-planning.md |
| `bayesian-strategy-updating.md` | 3 | keep-polish | genuinely useful reasoning skill; trim filler and add a worked update |
| `best-practice-evolution.md` | 2 | merge-into → `continuous-improvement.md` | too generic to justify a separate file |
| `biomimetic-strategy.md` | 2 | merge-into → `analogical-reasoning.md` | overlapping; keep best biological cases as examples there |
| `blue-ocean-strategy.md` | 4 | keep-polish | best-in-chunk framework fidelity; just template the top and trim filler |
| `brand-crisis-management.md` | 3 | merge-into → `crisis-management.md` | keep brand angle as a section, not a standalone file |
| `business-case-development.md` | 2 | rewrite-to-template | solid bones; cut filler, verify tools, add the do-nothing baseline (the thing novices omit) |
| `business-operations.md` | 4 | keep-polish | one of the best-shaped files; strip frontmatter and add named tools. Good template exemplar for the chunk |
| `challenge-red-team.md` | 3 | keep-polish | designate as canonical; merge adversarial.md into it and remove timings |
| `change-communication-strategy.md` | 2 | merge-into → `change-management-psychology.md` | (or a new unified change file) — the 3 change files overlap too much to stand separately |
| `change-management-psychology.md` | 3 | keep-polish | (as consolidation target) — best of the change trio; absorb the comms/readiness files or tightly bound them |
| `change-readiness-assessment.md` | 2 | merge-into → `change-management-psychology.md` | fold the readiness scorecard in; don't keep as standalone |
| `cis-controls.md` | 2 | rewrite-to-template | correct the IG/version error first; it's the clearest factual defect in the chunk |
| `cleantech.md` | 2 | rewrite-to-template | likely merge with green-technology-assessment.md; needs method over catalogue |
| `cloud-migration.md` | 3 | keep-polish | accurate; add the 6 Rs (its biggest gap) and template the top |
| `cloud-penetration-testing.md` | 2 | keep-polish | accurate; standardise with the pentest cluster and add ROE + opening questions |
| `cmmc-cybersecurity.md` | 2 | rewrite-to-template | mixes CMMC 1.0 and 2.0 facts |
| `cobit-governance.md` | 2 | rewrite-to-template | describes COBIT 5 principles, not COBIT 2019 |
| `commercial-strategy.md` | 4 | keep-polish | strong exemplar of house style; strip frontmatter and add named frameworks + pitfalls |
| `commercial.md` | 3 | merge-into → `commercial-strategy.md` | near-duplicate; keep one commercial entry point |
| `common-criteria.md` | 2 | rewrite-to-template | niche but legitimate. Needs a CC:2022/EUCC update and real decision content |
| `competitive-intelligence.md` | 2 | rewrite-to-template | useful domain; currently says nothing Claude can act on |
| `context-diagram.md` | 1 | merge-into → `mermaid-diagrams.md` | (or rewrite as a C4/DFD context-diagram file) — current content is fiction |
| `continuous-improvement.md` | 2 | merge-into → `operational-excellence.md` | heavy overlap; one lean/CI reference is enough |
| `coso-framework.md` | 3 | rewrite-to-template | best raw material in the chunk, but outdated and not actionable |
| `crisis-management.md` | 2 | rewrite-to-template | keep as the umbrella and route reputational cases to brand-crisis-management.md and cyber cases to incident-response-strategy.md |
| `cross-domain-analysis.md` | 1 | merge-into → `systems-thinking.md` | same purpose; this file adds no method of its own |
| `crowdsourced-validation.md` | 1 | merge-into → `domain-expert-integration.md` | combine into one "expert and crowd elicitation" reference |
| `cultural-adaptation.md` | 2 | merge-into → `cultural-intelligence.md` | combine market adaptation and individual/team CQ into one cross-cultural reference with two sections |
| `cultural-intelligence.md` | 2 | rewrite-to-template | make this the single cross-cultural reference after absorbing cultural-adaptation.md |
| `cultural-transformation.md` | 1 | rewrite-to-template | the topic is in demand, but the current text has no models |
| `customer-experience.md` | 2 | rewrite-to-template | distinct from UX if it focuses on end-to-end journeys and service blueprints |
| `cyber-threat-hunting.md` | 2 | rewrite-to-template | short and fixable; strong potential |
| `cybersecurity.md` | 2 | rewrite-to-template | make it the security hub with clear routing |
| `data-architecture.md` | 2 | rewrite-to-template | core topic; needs current patterns and trade-offs |
| `data-governance-act.md` | 2 | rewrite-to-template | narrow regulation; needs accurate articles and an applicability triage |
| `decision-tracking.md` | 2 | rewrite-to-template | small, high-value topic if made concrete |
| `design-thinking.md` | 2 | rewrite-to-template | popular request; make it the hands-on workshop method |
| `devops-culture.md` | 3 | keep-polish | the factual core is sound; update the metrics and add culture models |
| `dialectical-thinking.md` | 2 | rewrite-to-template | distinct and valuable thinking tool; promote the tension list to "Idea-generation moves" |
| `digital-forensics-analysis.md` | 2 | rewrite-to-template | fix the standards, add evidential rigour |
| `digital-markets-act.md` | 2 | rewrite-to-template | factual errors on articles; reframe for the likely user |
| `digital-services-act.md` | 2 | rewrite-to-template | article references are wrong; needs an accurate tiered structure |
| `digital-strategy.md` | 1 | rewrite-to-template | or merge into strategic-planning.md / technology-roadmapping.md if those cover it |
| `disruptive-innovation.md` | 2 | rewrite-to-template | anchor on the actual theory |
| `diversity-inclusion.md` | 2 | rewrite-to-template | sensitive and legally dynamic; needs jurisdiction-aware content |
| `domain-expert-integration.md` | 1 | rewrite-to-template | merge crowdsourced-validation.md into it as one elicitation reference |
| `dora-resilience.md` | 2 | rewrite-to-template | high-value regulation; needs correct pillars and timelines |
| `dynamic-risk-assessment.md` | 2 | merge-into → `risk-management-frameworks.md` | as a "dynamic/KRI monitoring" section, unless the operational-safety meaning is wanted |
| `e-commerce-growth.md` | 2 | rewrite-to-template | popular topic; make it metric-driven |
| `employee-engagement.md` | 2 | rewrite-to-template | common request; needs models and current tooling |
| `ethical-decision-making.md` | 2 | rewrite-to-template | strong use case for a brainstorming partner; needs a usable method |
| `eu-ai-act-compliance.md` | 2 | rewrite-to-template | high-stakes regulatory topic that currently contains wrong classifications and no dates |
| `evidence-based.md` | 1 | merge-into → `hypothesis-testing.md` | or rewrite as a short "evidence discipline" cross-cutting file; as written it duplicates generic content |
| `express-security-architecture.md` | 2 | merge-into → `secure-web-development.md` | as a framework-specific section alongside Flask and React; stand-alone files are thin and duplicative |
| `financial-modelling-stress-testing.md` | 2 | rewrite-to-template | useful topic, but currently a list of nouns |
| `flask-security-architecture.md` | 2 | merge-into → `secure-web-development.md` | framework-specific section; too thin and duplicative to stand alone |
| `forecasting-and-prediction-models.md` | 2 | rewrite-to-template | reframe around decision-relevant forecasting, judgement plus baselines |
| `game-theory-applications.md` | 2 | rewrite-to-template | good topic for brainstorming; needs a usable method |
| `gdpr-compliance-frameworks.md` | 2 | rewrite-to-template | core regulatory file; needs specifics and a 2025–26 update |
| `governance-frameworks.md` | 1 | rewrite-to-template | umbrella topic with zero named frameworks |
| `green-technology-assessment.md` | 2 | merge-into → `cleantech.md` | strong overlap; keep the assessment-method content |
| `human-centred-design.md` | 2 | merge-into → `design-thinking.md` | redundant with the UX/design cluster |
| `hypothesis-testing.md` | 2 | rewrite-to-template | and absorb evidence-based.md into it |
| `impact-measurement.md` | 2 | rewrite-to-template | useful topic; currently lacks the standard frameworks |
| `incident-response-strategy.md` | 2 | rewrite-to-template | high-value topic with outdated framework references and broken formatting |
| `innovation-labs.md` | 1 | merge-into → `innovation-pipeline.md` | as a "where innovation happens" section |
| `innovation-pipeline.md` | 2 | rewrite-to-template | merge innovation-labs.md into it |
| `iso-standards-compliance.md` | 2 | rewrite-to-template | contains outdated 2008-era concepts and no editions |
| `knowledge-management.md` | 1 | rewrite-to-template | worst formatting in the chunk, and no named frameworks |
| `lean-startup-methodology.md` | 2 | rewrite-to-template | popular topic; currently descriptive and contains a dead tool |
| `machine-learning-operations.md` | 2 | rewrite-to-template | outdated product names and missing LLMOps |
| `market-entry-strategies.md` | 2 | merge-into → `commercial-strategy.md` | or merge with market-penetration-strategy.md into a single "growth vectors (Ansoff)" file |
| `market-penetration-strategy.md` | 2 | merge-into → `market-entry-strategies.md` | merged file framed around Ansoff growth vectors |
| `merger-and-acquisition-analysis.md` | 2 | rewrite-to-template | valuable topic; add regime specifics and synergy discipline |
| `mermaid-diagrams.md` | 4 | keep-polish | best file in the chunk and genuinely actionable; fix the syntax bugs and add brainstorming diagram types |
| `microservices-architecture.md` | 2 | merge-into → `software-architecture.md` | or rewrite with a "monolith-first" challenge section |
| `mobile-application-penetration-testing.md` | 2 | rewrite-to-template | consider merging all *-penetration-testing files into one scoping playbook with per-target appendices |
| `network-effect-analysis.md` | 2 | merge-into → `platform-strategy.md` | heavy overlap; keep the network-effects classifier |
| `network-penetration-testing.md` | 2 | rewrite-to-template | consider a merged pentest scoping playbook (network, wireless, mobile, web, cloud) |
| `operational-excellence.md` | 2 | rewrite-to-template | The right concepts are named, but there is no method attached to them |
| `organisational-design.md` | 1 | rewrite-to-template | There is currently nothing in it that Claude can use |
| `partnership-development.md` | 2 | merge-into → `strategic-partnerships.md` | It is a duplicate topic |
| `physical-security-assessment.md` | 2 | rewrite-to-template | The domain is useful, but the file is generic and US-centric |
| `platform-strategy.md` | 2 | rewrite-to-template |  |
| `portfolio-management.md` | 2 | rewrite-to-template | Scope it to corporate, product and project portfolios and drop the investment-management content |
| `pricing-strategies.md` | 2 | merge-into → `advanced-pricing-strategy.md` | It is a duplicate topic |
| `product-development.md` | 3 | merge-into → `product.md` | It is a strict subset of product.md |
| `product-roadmap-planning.md` | 2 | merge-into → `product.md` | as a roadmap section |
| `product.md` | 3 | keep-polish | , and make it the consolidation target for the product files |
| `quality-assurance.md` | 2 | split | split. Software QA and QMS/manufacturing quality need different playbooks |
| `react-security-architecture.md` | 2 | rewrite-to-template | Alternatively, merge it with the Express and Flask files into secure-web-development.md as framework sections |
| `red-team-operations-planning.md` | 2 | rewrite-to-template |  |
| `regulatory-technology.md` | 2 | rewrite-to-template | , with current regulatory anchors |
| `revenue-model-design.md` | 1 | rewrite-to-template | It is the weakest commercial file in the chunk |
| `risk-management-frameworks.md` | 2 | rewrite-to-template |  |
| `root-cause-analysis.md` | 2 | rewrite-to-template | It is high value once methods are added |
| `scalability-planning.md` | 2 | rewrite-to-template |  |
| `scenario-modelling.md` | 2 | rewrite-to-template | , and de-duplicate against strategic-foresight.md |
| `secure-web-development.md` | 3 | keep-polish | It is the most usable security file in this chunk and could become the hub |
| `security-operations-center.md` | 2 | rewrite-to-template |  |
| `social-engineering-assessment.md` | 2 | rewrite-to-template | , with an ethics section |
| `social-media-analytics.md` | 2 | rewrite-to-template |  |
| `software-architecture.md` | 2 | merge-into → `technical.md` | Three architecture files is two too many |
| `strategic-foresight.md` | 2 | rewrite-to-template | , scoped to scanning and horizons. Leave scenario construction to scenario-modelling.md |
| `strategic-partnerships.md` | 2 | rewrite-to-template | , absorbing partnership-development.md |
| `strategic-planning.md` | 3 | keep-polish | The shape is right; it needs named frameworks |
| `supply-chain-optimisation.md` | 2 | rewrite-to-template |  |
| `sustainability-frameworks.md` | 2 | rewrite-to-template | The topic changes fast, so it needs dated anchors |
| `systems-thinking.md` | 2 | rewrite-to-template | The core content is high-value for a brainstorming orchestrator but currently undeliverable, and the file contains an embarrassing artefact |
| `talent-acquisition.md` | 2 | rewrite-to-template | Narrow the file to hiring execution and move planning content to workforce-planning.md |
| `technical-architecture.md` | 3 | merge-into → `technical.md` | It is a strict subset of that file |
| `technical-networking.md` | 3 | keep-polish | It is one of the few genuinely technical, actionable files, but it needs trimming and modernising |
| `technical.md` | 3 | keep-polish | Make it the single technical/architecture hub and merge technical-architecture.md into it |
| `technology-integration.md` | 2 | rewrite-to-template | Or merge-into:api-design.md if the maintainers want fewer architecture files |
| `technology-roadmapping.md` | 2 | rewrite-to-template | Or consider merge-into:product-roadmap-planning.md with a technology layer |
| `threat-intelligence-operations.md` | 2 | rewrite-to-template |  |
| `time-management-and-productivity.md` | 2 | rewrite-to-template |  |
| `training-and-development.md` | 2 | rewrite-to-template |  |
| `trend-analysis.md` | 2 | merge-into → `strategic-foresight.md` | It is a subset of foresight; check the overlap there before merging |
| `troubleshooting-and-problem-solving.md` | 2 | rewrite-to-template | , scoped to live diagnosis with RCA handed off to root-cause-analysis.md. Otherwise merge-into:root-cause-analysis.md |
| `user-experience-design.md` | 2 | rewrite-to-template | , as the UX hub that absorbs user-interface-design.md |
| `user-interface-design.md` | 2 | merge-into → `user-experience-design.md` | as a "visual/UI layer" section |
| `user-research.md` | 2 | rewrite-to-template | Absorb user-testing.md as an "evaluative research" section |
| `user-testing.md` | 2 | merge-into → `user-research.md` |  |
| `value-chain-analysis.md` | 2 | rewrite-to-template |  |
| `value-proposition-design.md` | 3 | keep-polish | It is the strongest commercial file in this chunk but should be converted to the template |
| `vendor-management.md` | 2 | rewrite-to-template |  |
| `virtual-collaboration.md` | 2 | rewrite-to-template |  |
| `vulnerability-management-strategy.md` | 2 | rewrite-to-template |  |
| `web-application-penetration-testing.md` | 3 | keep-polish | It is technically sound at the core; add authorisation, scoping and current references |
| `wireless-network-penetration-testing.md` | 2 | rewrite-to-template | The legal risk is the priority fix |
| `workflow-optimisation.md` | 2 | rewrite-to-template | Scope it as a practical process-mapping and automation toolkit distinct from continuous-improvement.md, or… |
| `workforce-planning.md` | 2 | rewrite-to-template | Keep it as the planning layer; talent-acquisition.md handles execution |
| `workshop-facilitation.md` | 2 | rewrite-to-template | High priority given the plugin's purpose; absorb the facilitation content from virtual-collaboration.md |
| `writing-and-communication.md` | 2 | rewrite-to-template |  |
| `yield-optimisation.md` | 2 | split | split. Move production yield into operational-excellence.md and revenue yield into advanced-pricing-strategy.md, or rewrite with… |
| `zero-waste-design.md` | 2 | rewrite-to-template |  |

## Per-skill review

Scores are 1 (brochure, little to act on) to 5 (sharp, actionable, correct). The `api-security-testing.md` entry describes the file *before* its pilot rewrite.

### 3d-visualisation.md
- **Score:** 1/5
- **Lines:** 91  **Format:** capability-list
- **Overlap:** mermaid-diagrams.md, context-diagram.md (all about producing visual artefacts, but this is the weakest)
- **Accuracy:** No factual errors, but entire premise is misaligned: Claude cannot create interactive WebGL/VR/Unity 3D environments in a brainstorming chat. The capabilities described (haptic feedback, gesture control, Oculus/HTC Vive) are undeliverable.
- **Issues:**
  - Describes a 3D software product, not a way for Claude to brainstorm better. Nothing here is a prompt Claude can act on in a text conversation.
  - BOM present; find/replace artefacts `- colour`, lowercased `visualise`.
  - "Success Metrics" (comprehension speed, retention rate) are for a UX study, irrelevant to the skill.
- **Suggestions:**
  - Delete, or repurpose into a thin pointer inside mermaid-diagrams.md ("for spatial/3D concept maps, describe layers as a mermaid or table").
  - If kept, strip all VR/Unity/haptics; reframe as "how to describe multi-dimensional trade-offs (impact × feasibility × time) in text or a 2D matrix".
- **Recommendation:** delete — undeliverable product spec, no actionable brainstorming content.

### ab-testing-integration.md
- **Score:** 2/5
- **Lines:** 123  **Format:** capability-list
- **Overlap:** hypothesis-testing.md, evidence-based.md, lean-startup-methodology.md (testable-hypothesis framing), bayesian-strategy-updating.md (Bayesian/bandit testing)
- **Accuracy:** Statistical concepts (power analysis, Type I/II error, sequential testing, multi-armed bandits, Bayesian testing) are named correctly. No factual errors.
- **Issues:**
  - Reads as a product brochure ("Strategic Dashboards", "Testing Platforms") rather than instructions to Claude.
  - No opening questions; no concrete "how to turn a brainstormed idea into a test" worked example.
  - "Core Capabilities / Technology Infrastructure / Success Metrics" scaffold adds bulk, not usefulness.
- **Suggestions:**
  - Rewrite to template: add Opening questions ("What decision rides on this test? What's your baseline conversion and minimum effect worth detecting?").
  - Keep and make concrete: hypothesis statement format, sample-size/MDE reasoning, guardrail metrics, when to use sequential vs fixed-horizon, peeking/p-hacking pitfalls.
  - Add Output shapes: a one-line hypothesis + metric + MDE + duration table.
- **Recommendation:** rewrite-to-template — real substance exists but buried in brochure scaffolding; consider merging the "testable idea" angle with hypothesis-testing.md.

### advanced-pricing-strategy.md
- **Score:** 2/5
- **Lines:** 146  **Format:** capability-list
- **Overlap:** pricing-strategies.md (near-certain heavy duplication — two pricing files), revenue-model-design.md, yield-optimisation.md, value-proposition-design.md, network-effect-analysis.md (two-sided/network monetisation)
- **Accuracy:** Named concepts correct (anchoring, Nash equilibrium, freemium, price/cross-price elasticity, skimming/penetration). "Blockchain Pricing / smart contract" in Advanced Features is gimmick filler.
- **Issues:**
  - Almost certainly duplicates pricing-strategies.md; the "advanced" framing is not clearly differentiated.
  - Pure taxonomy of pricing types with no guidance on WHEN to choose each or HOW to run the session.
  - Industry-specific lists (SaaS/physical/services) pad length without adding method.
- **Suggestions:**
  - Merge with pricing-strategies.md into one file; keep the behavioural-economics and game-theory angles as the differentiator.
  - Add Opening questions (willingness-to-pay evidence? value metric? competitor anchors? cost floor?).
  - Add a decision tree: cost-plus vs value-based vs competitive; add Van Westendorp / price-sensitivity meter as a named technique.
- **Recommendation:** merge-into:pricing-strategies.md — redundant pair; consolidate and template.

### adversarial.md
- **Score:** 2/5
- **Lines:** 145  **Format:** capability-list
- **Overlap:** challenge-red-team.md (very heavy — same red-team/assumption-hunting content), adversary-simulation-infrastructure.md (name collision, different domain), red-team-operations-planning.md
- **Accuracy:** Techniques named correctly and usefully (premortem, steel-manning, intellectual Turing test, falsification, Oxford debate, black-swan/antifragility). No factual errors.
- **Issues:**
  - Substantially duplicates challenge-red-team.md; two near-identical "adversarial brainstorming" skills will confuse routing.
  - Lists techniques but rarely tells Claude how to run them in-session (e.g. premortem steps).
  - Generic "Technology Tools / Success Metrics" scaffolding.
- **Suggestions:**
  - Merge with challenge-red-team.md into one canonical adversarial file.
  - Promote the genuinely good moves (premortem, steel-man, falsification, Five Whys-adversarial) into a concrete "Idea-generation moves" section with step-by-step prompts.
  - Add Opening questions and a crisp Not-for line pointing security red-teaming to the pentest files.
- **Recommendation:** merge-into:challenge-red-team.md — pick one as canonical; this and challenge-red-team are the same skill.

### adversary-simulation-infrastructure.md
- **Score:** 1/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** red-team-operations-planning.md, network-penetration-testing.md, cloud-penetration-testing.md, social-engineering-assessment.md (offensive-security cluster)
- **Accuracy:** C2 concepts (redirectors, domain fronting, OPSEC, traffic jitter) are real, but domain fronting is largely dead at major CDNs (AWS/Google/Azure blocked it ~2018-2021) — presenting it as a current technique is dated.
- **Issues:**
  - Worst mechanical quality in the chunk: multiple broken bold markers using a stray single quote — `Cross-Platform Payload Delivery'`, `Automated Infrastructure Management'`, `Domain and IP Reputation Management'`, `Communication Timing and Jitter'`, and many more. No BOM but riddled with `'` artefacts.
  - Arbitrary timings ("Phase 1 ... 70 minutes", 80, 75).
  - Very narrow offensive-infra topic that barely fits a general "brainstorming" plugin; near-pure capability brochure.
- **Suggestions:**
  - Fix all the broken `'` bold terminators (unusually bad here).
  - Fold into red-team-operations-planning.md as a sub-section rather than a standalone file.
  - If kept, add legitimate-use framing (authorised engagements only) and refresh evasion content (domain fronting → modern redirector/CDN caveats).
- **Recommendation:** merge-into:red-team-operations-planning.md — too narrow and too broken to stand alone.

### agentic-organisation-design.md
- **Score:** 2/5
- **Lines:** 156  **Format:** capability-list
- **Overlap:** organisational-design.md, agentic/ AI-org themes overlap with workforce-planning.md, operational-excellence.md, knowledge-management.md
- **Accuracy:** Conceptually current (human-AI augmentation/delegation/supervision models, swarm intelligence, multi-agent coordination). No hard factual errors; "Democratic AI Systems / AI agents participate in governance" is speculative framing stated as capability.
- **Issues:**
  - Taxonomy of agent archetypes with no session method — what would Claude actually ask or produce?
  - Overlaps organisational-design.md without a clear Not-for boundary.
  - Standard brochure scaffolding (Industry Applications, Success Metrics, Advanced Features).
- **Suggestions:**
  - Rewrite to template; add Opening questions (which tasks are delegable to agents vs augmented? where must a human stay accountable? what's the escalation threshold?).
  - Add a concrete output shape: an agent/human RACI or a decision-rights table (autonomous / human-in-the-loop / human-only).
  - Add pitfalls experts check: accountability gaps, automation bias, failure-mode fallback, oversight cost.
- **Recommendation:** rewrite-to-template — timely topic, but currently a concept list, not a playbook.

### agtech-agriculture.md
- **Score:** 2/5
- **Lines:** 166  **Format:** capability-list
- **Overlap:** cleantech.md, green-technology-assessment.md, sustainability-frameworks.md, zero-waste-design.md (sustainability cluster); supply-chain-optimisation.md
- **Accuracy:** Technologies named correctly (CRISPR, precision ag, vertical farming, cellular agriculture, biofertilisers). No clear factual errors.
- **Issues:**
  - Encyclopaedic domain survey, not a brainstorming method; no opening questions, no frameworks for making choices.
  - Mixed spelling artefacts (`optimise`/`optimisation` fine, but `labour`/`Labour` inconsistently cased mid-bullet).
  - One of many vertical-industry files that mostly list sub-topics.
- **Suggestions:**
  - Rewrite to template with Opening questions (crop/livestock? smallholder vs industrial? constraint = water/labour/capital/regulation?).
  - Replace topic lists with decision frameworks (e.g. tech-readiness vs cost-to-adopt matrix; regenerative vs yield trade-off).
  - Add pitfalls (over-automation ROI, data ownership, climate basis risk) and an output shape (opportunity-scoring table).
- **Recommendation:** rewrite-to-template — domain breadth is fine; it needs method, not more topics.

### algorithmic-bias-detection.md
- **Score:** 3/5
- **Lines:** 178  **Format:** capability-list
- **Overlap:** eu-ai-act-compliance.md, machine-learning-operations.md, data-governance-act.md, ethical-decision-making.md, diversity-inclusion.md
- **Accuracy:** Strong and current: correct fairness metrics (demographic parity, equalised odds, calibration, individual fairness), real tools (AIF360, Fairlearn), model cards, pre/in/post-processing taxonomy. The parity formula on line ~55 is slightly loosely written but conceptually right. Does not mention the EU AI Act's high-risk obligations — worth a cross-reference given late-2026 relevance.
- **Issues:**
  - More technically substantive than most files, but still formatted as capability brochure, not instructions.
  - No opening questions or session flow.
  - Criminal-justice/COMPAS-style examples implied but not named concretely.
- **Suggestions:**
  - Light rewrite to template: add Opening questions (which protected attributes? which fairness definition fits — and note they're mutually incompatible? what's the base rate?).
  - Keep the metrics block but state the impossibility result (can't satisfy demographic parity + equalised odds + calibration simultaneously) — this is the thing experts check.
  - Cross-reference eu-ai-act-compliance.md for regulated/high-risk systems.
- **Recommendation:** keep-polish — unusually accurate; just needs template framing and the fairness-incompatibility point.

### analogical-reasoning.md
- **Score:** 3/5
- **Lines:** 195  **Format:** capability-list
- **Overlap:** biomimetic-strategy.md (biology-as-analogy is a subset), cross-domain-analysis.md, design-thinking.md, systems-thinking.md
- **Accuracy:** Sound: surface vs structural analogy distinction, relational mapping, Gentner-style structure-mapping ideas (unattributed), over-extension pitfalls. No factual errors.
- **Issues:**
  - Genuinely useful content but wrapped in "Technology-Enabled / AI-Powered" filler that dilutes it.
  - No opening questions; implementation methodology is generic.
  - Overlaps biomimetic-strategy.md and cross-domain-analysis.md without boundaries.
- **Suggestions:**
  - Rewrite to template; lead with the core move: "State the target's deep structure, then scan 3-4 distant domains for the same relational structure, map, then stress-test where the analogy breaks."
  - Add Opening questions and keep the superficial-vs-structural and over-extension pitfalls as the Challenge section.
  - Name the method (structure-mapping) and set Not-for → biomimetic-strategy for nature-specific sources.
- **Recommendation:** keep-polish — strong thinking move; trim filler and template it.

### api-design.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** microservices-architecture.md, software-architecture.md, technical-architecture.md, api-security-testing.md, scalability-planning.md
- **Accuracy:** Mostly correct (REST, OpenAPI, OAuth, GraphQL, IaC). "Quantum-Secured APIs / Neural API Interfaces / Autonomous API Evolution" in Advanced Features are embarrassing filler. Broken bold terminators using `"` throughout (e.g. `API Architecture and Design Strategy"`, `Technology Stack Selection"`) — a find/replace artefact.
- **Issues:**
  - Heavy brochure; closing paragraph is marketing ("provides organisations with comprehensive capabilities...").
  - Pervasive `"`-terminated broken bold across Implementation Framework / Industry Applications.
  - No opening questions, no REST-vs-GraphQL-vs-gRPC decision guidance, no concrete deliverable.
- **Suggestions:**
  - Fix the `"` bold artefacts; delete the quantum/neural "future" bullets.
  - Rewrite to template: Opening questions (who consumes it? sync vs async? versioning tolerance?); decision guide REST vs GraphQL vs gRPC vs webhooks; resource-modelling and error-contract checklist.
  - Add output shape: an endpoint/resource table or sample OpenAPI skeleton.
- **Recommendation:** rewrite-to-template — real topic, but filler and broken markup; trim hard.

### api-security-testing.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** web-application-penetration-testing.md, cloud-penetration-testing.md, mobile-application-penetration-testing.md, network-penetration-testing.md, vulnerability-management-strategy.md
- **Accuracy:** Current and correct: OWASP API Security Top 10, JWT algorithm-confusion, OAuth2/OIDC, mass assignment, BOLA-style object injection, race/TOCTOU. Good domain accuracy.
- **Issues:**
  - Arbitrary phase timings (55/70/65 minutes) — flagged repo-wide pattern, present here.
  - No authorised-engagement/scope framing for offensive content.
  - One of ~7 near-identical pentest files sharing the same three-phase template; routing between them is unclear.
- **Suggestions:**
  - Drop the minute-budgets; add Opening questions (REST/GraphQL/SOAP? auth model? documented or black-box? in-scope hosts/rate limits?).
  - Add explicit OWASP API Top 10 (2023) mapping as a checklist output.
  - Add Not-for boundaries and a shared "pentest engagement scoping" cross-reference to reduce the cluster's duplication.
- **Recommendation:** keep-polish — accurate and focused; standardise the pentest cluster and drop timings.

### automated-stakeholder-analysis.md
- **Score:** 2/5
- **Lines:** 202  **Format:** capability-list
- **Overlap:** automated-swot-analysis.md (sibling "automated-" AI brochure), change-communication-strategy.md (stakeholder categorisation), strategic-partnerships.md, partnership-development.md
- **Accuracy:** Mendelow-style influence/interest mapping and salience (power/legitimacy/urgency) are correctly implied though unattributed. No factual errors; the "digital footprint mining / social-media surveillance" framing raises ethics/GDPR concerns it only lightly addresses.
- **Issues:**
  - Framed as an automated SaaS system, not a brainstorming aid — Claude can't "mine digital footprints" or run live sentiment pipelines.
  - Very long (202 lines) for its actual method content.
  - Overlaps the influence/interest grid used in several change-* and partnership files.
- **Suggestions:**
  - Rewrite to template; drop the "automated/AI platform" conceit and keep the human-usable method: influence/interest grid + salience model, engagement strategy per quadrant.
  - Name frameworks explicitly (Mendelow matrix, Salience model, RACI) with when/how.
  - Add Opening questions and an output shape (stakeholder map table + engagement plan).
- **Recommendation:** rewrite-to-template — strip the automation fiction; it's really a stakeholder-mapping playbook.

### automated-swot-analysis.md
- **Score:** 2/5
- **Lines:** 217  **Format:** capability-list
- **Overlap:** automated-stakeholder-analysis.md (template sibling), competitive-intelligence.md, strategic-planning.md, scenario-modelling.md
- **Accuracy:** SWOT internal/external × positive/negative mapping is correct; TOWS-style cross-factor analysis (SO/WO/ST/WT) is implied but not named. No factual errors.
- **Issues:**
  - "Automated/AI" framing again describes a data pipeline Claude doesn't operate.
  - Longest file in chunk (217 lines) for a framework that fits on a page.
  - SWOT alone is a weak brainstorming skill; the useful part (TOWS, cross-factor) is underdeveloped.
- **Suggestions:**
  - Rewrite to template and drop automation conceit; make TOWS the centrepiece (turn S/W/O/T into SO/ST/WO/WT strategies — this is the actionable move).
  - Add Opening questions and warn of the classic SWOT pitfall (unprioritised laundry lists; no "so what").
  - Output shape: 2×2 SWOT then a TOWS action matrix.
- **Recommendation:** rewrite-to-template — collapse to a tight SWOT→TOWS playbook; consider merging with strategic-planning.md.

### bayesian-strategy-updating.md
- **Score:** 3/5
- **Lines:** 194  **Format:** capability-list
- **Overlap:** ab-testing-integration.md (Bayesian testing), forecasting-and-prediction-models.md, scenario-modelling.md, decision-tracking.md, evidence-based.md
- **Accuracy:** Bayes' theorem stated correctly; priors/likelihood/posterior, calibration, base-rate neglect all correct. "Quantum Bayesian Methods" in Advanced Features is gimmick filler. Tool list (R, Python, STAN) fine.
- **Issues:**
  - Strong conceptual core but buried under brochure sections and a final "AI-Enhanced / Quantum" block.
  - No opening questions; no worked numeric example of an actual update.
  - Risks being too abstract to act on without a concrete template.
- **Suggestions:**
  - Keep the Bayes block and the bias-mitigation section; add one worked example (prior → evidence → posterior → decision).
  - Add Opening questions (what's your prior and why? what evidence would change your mind, and by how much? what's the base rate?).
  - Cut "Quantum Bayesian"; add output shape (belief table: hypothesis / prior / likelihood / posterior / action threshold).
- **Recommendation:** keep-polish — genuinely useful reasoning skill; trim filler and add a worked update.

### best-practice-evolution.md
- **Score:** 2/5
- **Lines:** 213  **Format:** capability-list
- **Overlap:** continuous-improvement.md, knowledge-management.md, operational-excellence.md, best practice / benchmarking themes in quality-assurance.md
- **Accuracy:** PDCA-style improvement loop and benchmarking are sound; no factual errors.
- **Issues:**
  - Vague premise ("evolve best practices") that largely restates continuous-improvement and knowledge-management.
  - 213 lines of generic improvement language with little domain specificity.
  - No opening questions; frameworks are described in adjectives, not steps.
- **Suggestions:**
  - Strong merge candidate with continuous-improvement.md; if kept, differentiate on cross-industry transfer/adaptation (how to port a practice between contexts without cargo-culting).
  - Add Opening questions and a concrete adaptation checklist (context fit, cultural fit, scale fit, what to localise).
  - Name real methods (benchmarking types, PDCA, retrospective formats).
- **Recommendation:** merge-into:continuous-improvement.md — too generic to justify a separate file.

### biomimetic-strategy.md
- **Score:** 2/5
- **Lines:** 210  **Format:** capability-list
- **Overlap:** analogical-reasoning.md (biology = one analogy source), cross-domain-analysis.md, sustainability-frameworks.md, innovation-labs.md
- **Accuracy:** Biological examples are real (ant foraging/ACO, bee waggle-dance decision-making, mycorrhizal networks, adaptive radiation, antifragility). Fibonacci/fractal "growth pattern" claims are more metaphor than method — fine if framed as inspiration, dubious if taken literally.
- **Issues:**
  - Niche technique inflated to 210 lines; much is evocative metaphor without a transfer method.
  - Overlaps analogical-reasoning.md, which already covers biology as a source domain.
  - Standard AI/quantum-flavoured Advanced Features filler.
- **Suggestions:**
  - Either merge as a worked example inside analogical-reasoning.md, or tighten to a short playbook: pick the business problem → find the biological system solving the analogous problem → abstract the mechanism → test where it breaks.
  - Add Opening questions and the key pitfall (surface metaphor vs genuine structural transfer).
  - Cut Fibonacci/fractal mysticism or clearly label as loose inspiration.
- **Recommendation:** merge-into:analogical-reasoning.md — overlapping; keep best biological cases as examples there.

### blue-ocean-strategy.md
- **Score:** 4/5
- **Lines:** 232  **Format:** capability-list (but content-rich)
- **Overlap:** value-proposition-design.md (jobs/pains/gains), value-chain-analysis.md, market-entry-strategies.md, disruptive-innovation.md, competitive-intelligence.md
- **Accuracy:** Faithful to Kim & Mauborgne: Four Actions (Eliminate-Reduce-Raise-Create), Strategy Canvas / value curve, Six Paths, three tiers of non-customers, value innovation. All correct and well explained — the most framework-accurate file in the chunk.
- **Issues:**
  - Still longer than needed and carries the "AI-Powered / Predictive / Global Intelligence" Advanced Features filler.
  - No explicit opening questions or session flow despite rich content.
  - "Though Leadership" typo (should be "Thought Leadership").
- **Suggestions:**
  - Light polish to template: add Opening questions (what does the industry compete on today? which factors do buyers not actually value?), keep Six Paths + Four Actions + Strategy Canvas verbatim.
  - Make the ERRC grid and a strategy-canvas sketch the named Output shapes.
  - Cut the final Advanced Features block; fix "Though"→"Thought".
- **Recommendation:** keep-polish — best-in-chunk framework fidelity; just template the top and trim filler.

### brand-crisis-management.md
- **Score:** 3/5
- **Lines:** 251  **Format:** capability-list
- **Overlap:** crisis-management.md (strong overlap), incident-response-strategy.md, change-communication-strategy.md, risk-management-frameworks.md
- **Accuracy:** Sound crisis-comms practice (severity tiers, golden hour, stakeholder-specific messaging, holding statements, SCCT-style response logic implied). No factual errors.
- **Issues:**
  - Heavy overlap with crisis-management.md — unclear why brand-specific needs a separate 251-line file.
  - Mostly descriptive; the useful timeline/role content is there but not framed as Claude instructions.
  - Long, with standard Industry Applications padding.
- **Suggestions:**
  - Merge with crisis-management.md, keeping a short brand/reputation-specific sub-section (apology mechanics, narrative reframing, social-listening triggers).
  - Add Opening questions (what's confirmed vs alleged? who's harmed? what's our locus of responsibility?) and name SCCT (Situational Crisis Communication Theory).
  - Output shape: a holding statement template + 24h/first-week action grid.
- **Recommendation:** merge-into:crisis-management.md — keep brand angle as a section, not a standalone file.

### business-case-development.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** merger-and-acquisition-analysis.md, financial-modelling-stress-testing.md, portfolio-management.md, impact-measurement.md, decision-tracking.md
- **Accuracy:** Correct finance concepts (NPV, ROI, payback, TCO, sensitivity/scenario, Monte Carlo). Named tools (Anaplan, Adaptive Insights, Oracle Hyperion, Clarity) are real; "Truvantis, Business Casing" look like hallucinated/garbled product names — verify or drop.
- **Issues:**
  - Arbitrary phase timings (120/150/90 minutes).
  - Broken bold terminators with `"` in a few headings.
  - Brochure framing + marketing closing paragraph; no opening questions.
- **Suggestions:**
  - Verify/remove dubious tool names ("Truvantis", "Business Casing"); drop the timings and closing paragraph.
  - Rewrite to template: Opening questions (what decision, what baseline/do-nothing option, what's the discount rate and horizon?); a standard business-case skeleton (problem, options incl. do-nothing, costs, benefits, risks, recommendation).
  - Output shape: NPV/payback table across 2-3 options + sensitivity on key assumptions.
- **Recommendation:** rewrite-to-template — solid bones; cut filler, verify tools, add the do-nothing baseline (the thing novices omit).

### business-operations.md
- **Score:** 4/5
- **Lines:** 81  **Format:** conversational (playbook)
- **Overlap:** workflow-optimisation.md, operational-excellence.md, process-doc/continuous-improvement.md; scope note correctly delineates vs product/technical/commercial/strategic files.
- **Accuracy:** No factual claims to err on; clean. Carries the stray YAML frontmatter `name: brainstorming-business-operations` (one of the 9 flagged files).
- **Issues:**
  - Frontmatter block should be removed per repo convention.
  - Lighter on named frameworks than the target template (no Lean/VSM/theory-of-constraints by name).
  - No explicit pitfalls/challenge section.
- **Suggestions:**
  - This conversational format (Activation Triggers, Scope, Conversation Rules, one-question-at-a-time, explicit Not-for) is close to the intended house style — use it as a model for rewriting the brochure files.
  - Add named frameworks (value-stream mapping, theory of constraints/bottleneck analysis, RACI, SIPOC) with when/how.
  - Add a short Challenge/pitfalls section and remove the YAML frontmatter.
- **Recommendation:** keep-polish — one of the best-shaped files; strip frontmatter and add named tools. Good template exemplar for the chunk.

### challenge-red-team.md
- **Score:** 3/5
- **Lines:** 149  **Format:** capability-list (with session structure)
- **Overlap:** adversarial.md (near-duplicate), evidence-based.md, scenario-modelling.md, risk-management-frameworks.md, cross-domain-analysis.md
- **Accuracy:** Sound (assumption mapping, premortem logic, cognitive-diversity red teams, role assignment). No factual errors. UK spelling clean here.
- **Issues:**
  - Duplicates adversarial.md — the two must be consolidated.
  - Arbitrary timings (30/90/60 minutes).
  - Still more descriptive than instructional; role list is good but not turned into prompts Claude can issue.
- **Suggestions:**
  - Make this the canonical adversarial file (it's better structured than adversarial.md); fold in adversarial.md's best moves (steel-man, falsification, black-swan).
  - Drop the minute-budgets; convert the five red-team roles into concrete challenge prompts Claude plays in turn.
  - Add Opening questions and Output shape (assumption register: assumption / evidence strength / impact if false / test).
- **Recommendation:** keep-polish — designate as canonical; merge adversarial.md into it and remove timings.

### change-communication-strategy.md
- **Score:** 2/5
- **Lines:** 295  **Format:** capability-list
- **Overlap:** change-management-psychology.md, change-readiness-assessment.md (a 3-file change cluster with heavy overlap), cultural-transformation.md, employee-engagement.md, writing-and-communication.md
- **Accuracy:** Sound comms practice (stakeholder segmentation, cascade sequencing, two-way channels). No factual errors.
- **Issues:**
  - Longest-but-one in chunk (295 lines); largely a checklist of channels and audiences.
  - Overlaps the other two change-* files and cultural-transformation.md; the trio should be rationalised.
  - No opening questions; frameworks are adjective lists, not steps.
- **Suggestions:**
  - Consolidate the change-* cluster: one "change management" file with communication, psychology, and readiness as sections; or clearly bound each with Not-for lines.
  - Add Opening questions (who loses what in this change? what's the change story in two sentences? who are the credible messengers?).
  - Name frameworks (ADKAR, Kotter 8-step, Bridges Transitions) with when/how; add an output shape (stakeholder × channel × message × timing grid).
- **Recommendation:** merge-into:change-management-psychology.md (or a new unified change file) — the 3 change files overlap too much to stand separately.

### change-management-psychology.md
- **Score:** 3/5
- **Lines:** 267  **Format:** capability-list
- **Overlap:** change-communication-strategy.md, change-readiness-assessment.md, cultural-transformation.md, change-management-psychology vs employee-engagement.md, ethical-decision-making.md (nudge ethics)
- **Accuracy:** Good: Lewin unfreeze-change-refreeze (named), Kübler-Ross-style curve (unnamed), self-efficacy, cognitive dissonance, loss aversion, nudge/choice architecture, psychological safety. All correct; nudge ethics section is a nice touch.
- **Issues:**
  - Longest file in chunk (267 lines); strong content diluted by length and brochure scaffolding.
  - Overlaps the other change-* files substantially.
  - No opening questions; "VR therapy / biometric monitoring" Advanced Features are overreach filler.
- **Suggestions:**
  - Make this the psychological core of a consolidated change file; attribute the models (Lewin, Kübler-Ross/Bridges, ADKAR) explicitly.
  - Cut Advanced Features (VR therapy, biometric wearables); add Opening questions (what's the felt loss? what's people's prior change experience? where's the fear vs the skill gap?).
  - Add Output shape (resistance-diagnosis table: source → type (fear/competence/trust/fatigue) → intervention).
- **Recommendation:** keep-polish (as consolidation target) — best of the change trio; absorb the comms/readiness files or tightly bound them.

### change-readiness-assessment.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** change-communication-strategy.md, change-management-psychology.md (same cluster), organisational-design.md, workforce-planning.md
- **Accuracy:** Names real frameworks correctly (Prosci ADKAR, Kotter 8-Step) and real tools (Culture Amp, Glint, Workday, Visier). No factual errors.
- **Issues:**
  - Arbitrary phase timings (120/150/90 minutes).
  - Third file in the overlapping change cluster; readiness assessment is really a sub-step of change management.
  - Dense "assess X including Y, Z, W" sentence pattern throughout — low information density, hard for Claude to act on.
  - "Computer Vision for Behaviour Analysis / body language assessment" is inappropriate overreach.
- **Suggestions:**
  - Merge into the consolidated change file as the "readiness/diagnosis" section.
  - Drop timings and the computer-vision bullet; unpack the run-on "including" lists into actual questions.
  - Add a concrete readiness scorecard output (sponsorship / capability / culture / capacity / prior-change-history, each rated) — genuinely useful.
- **Recommendation:** merge-into:change-management-psychology.md — fold the readiness scorecard in; don't keep as standalone.

### cis-controls.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** cybersecurity.md, iso-standards-compliance.md, risk-management-frameworks.md, governance-frameworks.md, vulnerability-management-strategy.md, security-operations-center.md
- **Accuracy:** PROBLEM: conflates CIS Controls v7 with v8. "18 Controls" and IG1/IG2/IG3 are correct for v8/v8.1. But it labels the Implementation Groups as "Basic (IG1) / Foundational (IG2) / Organisational (IG3)" and maps Controls 1-3→IG1, 4-6→IG2, 7-9→IG3. That is wrong: "Basic/Foundational/Organisational" was the v7 grouping of the old 20 controls; in v8 the IGs are tiers of safeguards that each apply across ALL 18 controls, not buckets of controls. This is a substantive factual error that would mislead. Also should reference CIS Controls v8.1 (2024).
- **Issues:**
  - The IG-vs-control-category confusion is the headline issue.
  - Otherwise generic "integrate security into strategy" framing with little actionable method.
  - No opening questions; brochure scaffolding.
- **Suggestions:**
  - Fix the model: state that v8.1 has 18 Controls; IG1 (essential cyber hygiene, ~56 safeguards) ⊂ IG2 ⊂ IG3, defined per-safeguard across all controls — not as control groups 1-3/4-6/7-9.
  - List the actual IG1 "essential cyber hygiene" scope and when IG2/IG3 apply (by data sensitivity/resources).
  - Add Opening questions (which IG fits your risk/resources? which controls are unmet today?) and cross-reference cybersecurity.md / vulnerability-management-strategy.md.
- **Recommendation:** rewrite-to-template — correct the IG/version error first; it's the clearest factual defect in the chunk.

### cleantech.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** green-technology-assessment.md, sustainability-frameworks.md, zero-waste-design.md, agtech-agriculture.md, technology-roadmapping.md
- **Accuracy:** Technologies are real and current (perovskite/organic PV, floating offshore wind, solid-state batteries, green hydrogen, pumped hydro, PPAs, green bonds). "Quantum computing for energy optimisation" is speculative but hedged. No hard errors.
- **Issues:**
  - Domain survey, not a brainstorming method; no opening questions or decision frameworks.
  - Arbitrary timings (60/120/90).
  - Overlaps green-technology-assessment.md and sustainability-frameworks.md heavily.
- **Suggestions:**
  - Rewrite to template; add Opening questions (generation vs storage vs efficiency vs transport? grid-connected vs off-grid? driver = cost/carbon/resilience/regulation?).
  - Replace tech lists with selection frameworks (LCOE comparison, abatement-cost curve / MACC, TRL vs bankability matrix).
  - Add pitfalls (intermittency, grid interconnection queues, greenwashing, lifecycle emissions) and an output shape (option-scoring table).
- **Recommendation:** rewrite-to-template — likely merge with green-technology-assessment.md; needs method over catalogue.

### cloud-migration.md
- **Score:** 3/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** technical-architecture.md, microservices-architecture.md, scalability-planning.md, data-architecture.md, software-architecture.md, devops-culture.md
- **Accuracy:** Accurate and current (AWS/Azure/GCP, containers/Kubernetes, serverless/FaaS, IaC: Terraform/CloudFormation/ARM, hybrid/multi-cloud, confidential computing). Notably it omits the standard "6/7 Rs" migration taxonomy (rehost/replatform/refactor/repurchase/retire/retain) — the single most useful named framework for this topic.
- **Issues:**
  - Arbitrary timings (90/120/90).
  - The canonical migration framework (the 6 Rs) is missing despite being exactly what a brainstorm needs.
  - Brochure framing + marketing closing paragraph.
- **Suggestions:**
  - Add the AWS 6/7 Rs explicitly with how to classify each workload; add the shared-responsibility and landing-zone concepts.
  - Drop timings and closing paragraph; add Opening questions (what's forcing the move — cost/EOL/scale? data gravity/sovereignty? appetite for refactor vs lift-and-shift?).
  - Output shape: workload-inventory table with chosen R, dependency order, and risk.
- **Recommendation:** keep-polish — accurate; add the 6 Rs (its biggest gap) and template the top.

### cloud-penetration-testing.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** api-security-testing.md, web-application-penetration-testing.md, network-penetration-testing.md, adversary-simulation-infrastructure.md, cis-controls.md (CIS Benchmarks), cloud-migration.md (security)
- **Accuracy:** Current and correct (multi-cloud IAM privilege escalation, metadata-service abuse [IMDS/SSRF], bucket enumeration, container escape, Kubernetes, serverless, shared-responsibility model, CIS Benchmarks, FedRAMP). "OWASP Cloud Security Testing Guide" is a loose name — OWASP's cloud material is less a single canonical "guide" than this implies; verify.
- **Issues:**
  - Arbitrary timings (75/95/80).
  - No authorised-scope/rules-of-engagement framing for offensive testing (important, and cloud providers require notification for some tests).
  - Part of the ~7-file pentest cluster sharing one template; routing/overlap unclear.
- **Suggestions:**
  - Drop timings; add rules-of-engagement note (authorised only; cloud-provider pentest policies).
  - Add Opening questions (which provider(s)? IaaS/PaaS/SaaS? black/grey/white box? in-scope accounts?); name real tooling classes (cloud posture/enumeration) without overclaiming.
  - Verify/soften the "OWASP Cloud Security Testing Guide" reference; cross-link the pentest cluster to a shared scoping file.
- **Recommendation:** keep-polish — accurate; standardise with the pentest cluster and add ROE + opening questions.

### commercial-strategy.md
- **Score:** 4/5
- **Lines:** 81  **Format:** conversational (playbook)
- **Overlap:** pricing-strategies.md / advanced-pricing-strategy.md (pricing sub-topic), market-entry-strategies.md, go-to-market themes in market-penetration-strategy.md, value-proposition-design.md; scope note cleanly separates product/technical/operations/strategic.
- **Accuracy:** Clean; no factual claims to err on. Carries stray YAML frontmatter `name: brainstorming-commercial-strategy` (flagged file).
- **Issues:**
  - Frontmatter should be removed.
  - Lighter on named frameworks than target (no explicit mention of e.g. jobs-to-be-done, AARRR, beachhead strategy by name).
  - No challenge/pitfalls section.
- **Suggestions:**
  - Use this conversational shape as the model for templating the brochure files (triggers, scope, one-question-at-a-time, Not-for).
  - Add named frameworks (JTBD, beachhead/bowling-pin GTM, AARRR funnel, value-based pricing) with when/how; add a pitfalls section (TAM inflation, premature scaling, feature-led positioning).
  - Remove YAML frontmatter.
- **Recommendation:** keep-polish — strong exemplar of house style; strip frontmatter and add named frameworks + pitfalls.

### commercial.md
- **Score:** 3/5
- **Lines:** 146  **Format:** conversational
- **Overlap:** commercial-strategy.md (same title, same triggers, same scope; commercial-strategy.md is the newer, tidier version with "Not for" routing), pricing-strategies.md, market-entry-strategies.md
- **Accuracy:** The funnel conversion rates (Interest 15–25%, Consideration 30–50%, Purchase 15–25%, Advocacy 20–40%) have no source and are presented as norms. They vary hugely by B2B/B2C and motion, so Claude will quote them as fact.
- **Issues:**
  - The "Key Commercial Frameworks" section is topic headings ("Lead generation and qualification frameworks"), not frameworks. It doesn't name BANT/MEDDICC, STP, AARRR or April Dunford positioning.
  - The "Activation" trigger list is for the router, not for Claude's in-session behaviour.
  - Writes docs to `docs/commercial/YYYY-MM-DD-...md`, a leftover from a different skill harness.
- **Suggestions:**
  - Fold the good parts (2–3 options with trade-offs, validate after each section, positioning canvas) into commercial-strategy.md and delete this file.
  - Add MEDDICC/BANT for qualification, Dunford's "Obviously Awesome" positioning steps, STP, and the Bowtie or AARRR funnel.
  - Replace the hard-coded funnel percentages with "ask the user for their actual rates; if none, flag as assumption".
  - Add opening questions: Who buys vs who uses? What is the current win/loss reason? Which motion (PLG, sales-led, channel)?
- **Recommendation:** merge-into:commercial-strategy.md — near-duplicate; keep one commercial entry point.

### common-criteria.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** iso-standards-compliance.md, cmmc-cybersecurity.md (partial)
- **Accuracy:**
  - Doesn't mention CC:2022 (ISO/IEC 15408:2022 and 18045:2022 CEM), which replaced CC v3.1 R5. The CC 3.1 transition window has closed, so new evaluations are CC:2022.
  - Leaves out EUCC (EU cybersecurity certification scheme based on CC, Implementing Reg (EU) 2024/482, applicable from 27 Feb 2025), which replaces SOG-IS in the EU. This is the most important current fact for a European user.
  - "Leverage CCRA mutual recognition for international market access" is misleading. CCRA recognition is limited to collaborative PPs (cPPs) or EAL1–2 plus ALC_FLR.
  - The UK no longer runs a certificate-producing CC scheme (it has been a consumer only since 2019).
  - Applying CC to "core banking systems", "EHRs" and "telemedicine" is not real-world practice.
- **Issues:**
  - The SFR class codes (FAU, FCO, FCS, FIA, FMT) are correct but incomplete: no FDP, FPT, FTA, FTP, FPR or FRU.
  - "EAL strategy" as the main lever is outdated. Modern practice is PP/cPP exact conformance (e.g. NIAP PPs) rather than picking an EAL.
  - The "Advanced Features" (AI security, IoT, "continuous evaluation") are generic filler.
- **Suggestions:**
  - Add a decision tree: target market (US federal → NIAP PP; EU → EUCC substantial/high; other CCRA nations) → existing PP/cPP? → assurance package.
  - Add opening questions: What is the TOE boundary? Which PP exists for this product type? Which scheme/lab? Budget and timeline (CC evaluations typically take 6–18 months)?
  - Add pitfalls: TOE scope creep, over-claiming SFRs, patch/assurance-continuity costs, certificate maintenance under EUCC vulnerability-handling rules.
  - Add an output shape: an ST skeleton table (threats → objectives → SFRs → TSS rationale).
- **Recommendation:** rewrite-to-template — niche but legitimate. Needs a CC:2022/EUCC update and real decision content.

### competitive-intelligence.md
- **Score:** 2/5
- **Lines:** 153  **Format:** capability-list
- **Overlap:** automated-swot-analysis.md, trend-analysis.md, game-theory-applications.md, market-penetration-strategy.md
- **Accuracy:** No factual errors, but the legal and ethical bounds are left vague ("comply with legal and ethical standards"). It doesn't name the SCIP Code of Ethics, the UK Trade Secrets (Enforcement, etc.) Regulations 2018, the EU Trade Secrets Directive or the US Economic Espionage Act. "Counter-intelligence strategies" with no guardrails is risky.
- **Issues:**
  - Lists dimensions to analyse but no technique: no Porter's Five Forces, no Key Intelligence Topics (KITs), no strategic group maps, no war-gaming, no Analysis of Competing Hypotheses.
  - "Web scraping and social media monitoring" is suggested with no terms-of-service or data-protection caveat.
  - The three timed phases (90/120/90 min) describe building a CI function, not a brainstorming conversation.
- **Suggestions:**
  - Add opening questions: Which decision is this intelligence for? Who are the 3 competitors that matter, and why? What would change your mind?
  - Add techniques: KITs, a competitor response profile (Porter's four corners: drivers, assumptions, strategy, capabilities), a business war-game, and red-team "if I were competitor X".
  - Add pitfalls: confirmation bias, mirror-imaging, over-weighting loud competitors, ignoring substitutes and non-consumption.
  - Add an output: a competitor battle-card table and an early-warning indicator list.
- **Recommendation:** rewrite-to-template — useful domain; currently says nothing Claude can act on.

### context-diagram.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** mermaid-diagrams.md (the real diagramming reference), 3d-visualisation.md
- **Accuracy:** It describes a fictional "context-aware diagram generation engine" (AR overlays, gesture interfaces, "adaptive layout engines") that neither Claude nor the user has. The filename suggests a system context diagram (C4 level 1, or a Yourdon/DeMarco level-0 DFD context diagram), but the file never mentions either.
- **Issues:**
  - The filename and the content don't match, so the router will send "draw a context diagram" requests here and get nothing usable.
  - There's no diagram notation, no example and no guidance on choosing a diagram type.
  - Lines like "Voice-Enabled Diagram Interaction" and "Augmented Reality Integration" are pure brochure.
- **Suggestions:**
  - Rewrite as "Context diagrams": C4 System Context, level-0 DFD and stakeholder/ecosystem maps, each with a Mermaid snippet.
  - Add opening questions: What is the system boundary? Who are the external actors? What crosses the boundary (data, money, control)?
  - Add pitfalls: drawing internals at context level, unlabelled arrows, mixing data and control flow.
  - Otherwise fold a "choose the diagram for the audience" table into mermaid-diagrams.md and delete this file.
- **Recommendation:** merge-into:mermaid-diagrams.md (or rewrite as a C4/DFD context-diagram file) — current content is fiction.

### continuous-improvement.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** operational-excellence.md, workflow-optimisation.md, quality-assurance.md, root-cause-analysis.md
- **Accuracy:** The tool list is dated. ProcessGold was acquired by UiPath in 2019 and is no longer a product. QlikView is legacy (Qlik Sense is current). "PowerBI" should be "Power BI". Stormboard and Ideawake are not CI management tools in any meaningful sense.
- **Issues:**
  - Uses the "X including a, b, c" pattern throughout ("Quality improvement including error reduction, quality control enhancement…"). It is circular and carries almost no information.
  - PDCA, DMAIC and kaizen are named but never explained or put into steps.
  - Has a broken artefact: "Performance optimisation and Efficiency" with a lowercase "optimisation".
- **Suggestions:**
  - Add a method chooser: PDCA (small, fast), DMAIC (variation and defects, needs data), A3 (one-page problem solving), kaizen event (bounded 3–5-day process change), Toyota Kata (building a habit).
  - Add idea moves: TIMWOODS waste walk, SIPOC, value stream map with current vs future state, "5 Whys" (link to root-cause-analysis.md).
  - Add pitfalls: suggestion schemes nobody closes the loop on, measuring activity rather than outcomes, improvements not standardised and so regressing.
  - Add an output: an A3 template and an improvement backlog scored on impact × effort.
- **Recommendation:** merge-into:operational-excellence.md — heavy overlap; one lean/CI reference is enough.

### coso-framework.md
- **Score:** 3/5
- **Lines:** 305  **Format:** other (reference outline)
- **Overlap:** risk-management-frameworks.md, governance-frameworks.md, cobit-governance.md, dynamic-risk-assessment.md
- **Accuracy:**
  - The Control Environment elements ("Management Philosophy", "Human Resources") come from the 1992 framework. The current Internal Control – Integrated Framework (2013) is built on 17 principles, which are not mentioned. The ERM 2017 components are named correctly, but the 20 principles are missing.
  - Missing current COSO guidance: Achieving Effective Internal Control over Sustainability Reporting (ICSR, 2023) and the Fraud Risk Management Guide 2nd ed. (2023).
  - "Committee of Sponsoring organisations" is wrong. It's a proper noun: Committee of Sponsoring Organizations of the Treadway Commission.
  - "Basel III, Dodd-Frank, MiFID" should say MiFID II.
  - Very US-centric. It misses UK Corporate Governance Code 2024 Provision 29 (board declaration on the effectiveness of material internal controls, for periods from 1 Jan 2026), which is the main COSO-adjacent driver for UK users in late 2026. It also misses the IIA Global Internal Audit Standards (2024, effective Jan 2025). SOX 404 is named without PCAOB AS 2201.
- **Issues:**
  - Long, but it's a list of nouns. Nothing tells Claude how to run a control-design or gap-analysis conversation.
  - Has 6+ US spellings ("organizational", "prioritization", "programs") alongside UK spellings.
  - "Three Lines Model" lists five items. The IIA 2020 model talks about roles (governing body, management, internal audit) rather than "lines".
- **Suggestions:**
  - Add the 17 principles as a checklist table (component → principle → evidence question), which gives Claude a gap-analysis tool straight away.
  - Add opening questions: Is this for ICFR/SOX, a UK Provision 29 declaration, ESG/ICSR or ERM? Which objectives are in scope? What is the risk appetite statement?
  - Add a risk-and-control matrix output and a deficiency classification (deficiency / significant deficiency / material weakness).
  - Add pitfalls: over-documenting low-risk controls, key vs non-key control confusion, management override, IT general controls left out.
- **Recommendation:** rewrite-to-template — best raw material in the chunk, but outdated and not actionable.

### crisis-management.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** brand-crisis-management.md (reputational half), incident-response-strategy.md (cyber half), dora-resilience.md (continuity)
- **Accuracy:** It names no standards. It should cite ISO 22361:2022 (crisis management; supersedes BS 11200), ISO 22301:2019 (BCMS) and, for the UK, Gold/Silver/Bronze (strategic/tactical/operational) command and JESIP principles.
- **Issues:**
  - No crisis-comms model (Coombs' Situational Crisis Communication Theory), no holding-statement guidance, no "first hour" checklist.
  - The crisis taxonomy (operational / reputational / financial) is fine, but there's nothing on severity levels or escalation triggers.
  - The industry sections repeat the taxonomy with sector nouns.
- **Suggestions:**
  - Add opening questions: Is this live or planning? What is known vs assumed? Who is the decision-maker? Who must hear first (regulator, staff, customers)?
  - Add techniques: severity matrix and activation criteria, a "first 60 minutes" checklist, a stakeholder/message grid, tabletop exercise design (inject list).
  - Add pitfalls: speculating publicly, lawyers vs comms deadlock, no single source of truth, forgetting staff and families, declaring "over" too early.
  - Add outputs: a crisis team RACI, a holding statement template and an exercise scenario script.
- **Recommendation:** rewrite-to-template — keep as the umbrella and route reputational cases to brand-crisis-management.md and cyber cases to incident-response-strategy.md.

### cross-domain-analysis.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** systems-thinking.md (substantially), analogical-reasoning.md, scenario-modelling.md
- **Accuracy:** No issues found. There are no facts to check.
- **Issues:**
  - Names no method: no causal loop diagrams, no consequence wheel/futures wheel, no second-order effects drill, no impact matrix.
  - Every bullet restates "analyse cross-domain impacts" in different words.
  - The "Analysis-of-Analysis" and "Meta-Analysis Capabilities" sections are filler.
- **Suggestions:**
  - Turn it into a concrete "consequence mapping" playbook: Futures Wheel (Glenn), second- and third-order effects prompts, a cross-impact matrix, a PESTLE-by-function grid.
  - Add opening questions: What is the change? Which functions, stakeholders and timeframes are we NOT looking at? What would surprise the CFO, the regulator or the frontline?
  - Add output: a cross-impact matrix (domain × domain, sign and strength) or a Mermaid flowchart of cascades.
  - Otherwise merge these moves into systems-thinking.md.
- **Recommendation:** merge-into:systems-thinking.md — same purpose; this file adds no method of its own.

### crowdsourced-validation.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** domain-expert-integration.md, user-testing.md, hypothesis-testing.md, lean-startup-methodology.md
- **Accuracy:** No outright errors, but "Blockchain Validation Systems" for recording results is pointless filler.
- **Issues:**
  - Never names a real collective-judgement method: no Delphi, no prediction markets, no wisdom-of-crowds conditions (Surowiecki: diversity, independence, decentralisation, aggregation), no Good Judgment-style forecasting tournaments.
  - Nothing on sampling, independence or herding, which are the actual failure modes of crowd validation.
  - Treats "validation" as one thing. It doesn't separate preference voting from forecasting from expert review.
- **Suggestions:**
  - Rebuild around a method chooser: Delphi (experts, anonymous, iterative), prediction market (forecastable event), fake-door/smoke test (real behaviour), structured survey (preferences), crowd voting (prioritisation).
  - Add pitfalls: herding and anchoring when votes are visible, self-selected crowds, stated vs revealed preference, Goodhart's law on vote counts.
  - Add opening questions: What decision will this validation change? Whose judgement counts, and why? Can you observe behaviour instead of asking?
  - Add output: a validation plan table (hypothesis → crowd → method → threshold → decision).
- **Recommendation:** merge-into:domain-expert-integration.md — combine into one "expert and crowd elicitation" reference.

### cultural-adaptation.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** cultural-intelligence.md (substantial), market-entry-strategies.md, user-experience-design.md (localisation)
- **Accuracy:** Lists four Hofstede dimensions without naming Hofstede. It leaves out masculinity–femininity and indulgence–restraint (the model has six), and gives no caveat about the critiques of national-level dimensions being applied to individuals.
- **Issues:**
  - No named framework is applied: no Hofstede 6-D, no Erin Meyer's Culture Map (8 scales), no GLOBE, no Hall high/low context, no Trompenaars.
  - Doesn't distinguish translation, localisation (L10n), internationalisation (i18n) and transcreation, which is what product teams actually need.
  - Risk of stereotyping isn't covered as a pitfall.
- **Suggestions:**
  - Add a Culture Map exercise: plot home vs target culture on the 8 scales and brainstorm the implications for sales, feedback and decision-making.
  - Add a localisation checklist: language and tone, imagery, colour and symbol meanings, payment methods, date/number formats, legal (consumer law, labelling), naming checks.
  - Add opening questions: Which markets? What is fixed globally vs adaptable locally? Do you have in-market people to validate?
  - Add pitfalls: treating a country as one culture, literal translation of brand names, assuming English-language testing transfers.
- **Recommendation:** merge-into:cultural-intelligence.md — combine market adaptation and individual/team CQ into one cross-cultural reference with two sections.

### cultural-intelligence.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** cultural-adaptation.md (substantial), diversity-inclusion.md, virtual-collaboration.md
- **Accuracy:** The "cognitive, emotional, physical, and motivational dimensions" mixes models. The standard CQ model (Earley & Ang; Ang & Van Dyne's CQS) has four factors: metacognitive, cognitive, motivational and behavioural. "Head, body, heart" is the separate Earley & Mosakowski (HBR 2004) framing.
- **Issues:**
  - Describes a training programme (self-assessment → skill building → application over 285 minutes), not a brainstorming aid.
  - Doesn't name the Cultural Intelligence Center's CQ assessment, the CQ Drive/Knowledge/Strategy/Action framing, or any cultural framework.
  - Heavy overlap with cultural-adaptation.md.
- **Suggestions:**
  - Restructure around the four CQ capabilities, with brainstorm prompts for each (e.g. CQ Strategy: "What assumptions am I making about how this person gives feedback?").
  - Add Meyer's Culture Map and Hall's high/low context as the working tools, and absorb cultural-adaptation.md as a "market/product" section.
  - Add pitfalls: stereotyping, over-adapting (losing authenticity), ignoring individual variation within cultures.
  - Add an output: a cross-cultural team charter or a negotiation preparation sheet.
- **Recommendation:** rewrite-to-template — make this the single cross-cultural reference after absorbing cultural-adaptation.md.

### cultural-transformation.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** change-management-psychology.md, change-readiness-assessment.md, organisational-design.md, employee-engagement.md
- **Accuracy:**
  - The tool list is stale. Glint is now Microsoft Viva Glint. TINYpulse has been folded into Limeade/WebMD Health Services. Officevibe rebranded as Workleap (2023). Kudos and Bonusly are minor.
  - Names no culture model: no Schein's three levels, no Competing Values Framework/OCAI (Cameron & Quinn), no Denison model (Denison appears only as a vendor), no Johnson & Scholes cultural web, no Kotter.
- **Issues:**
  - Uses the circular "X culture including a, b, c" pattern in nearly every bullet.
  - Mostly tool name-dropping and outcome adjectives. Nothing on how culture actually changes (behaviours, systems, symbols, leaders' attention).
  - "Computer Vision for Behaviour Analysis" of staff is ethically and legally problematic (GDPR, EU AI Act prohibition on workplace emotion recognition since Feb 2025) and is offered without caveat.
- **Suggestions:**
  - Add the cultural web as the main brainstorming canvas (stories, symbols, power, structures, controls, rituals), current vs desired.
  - Add OCAI/CVF for diagnosis, and a "from/to behaviours" table with 3–5 observable behaviours.
  - Add pitfalls: values posters without system change, leaders exempting themselves, measuring culture only by engagement survey.
  - Remove the computer-vision and "real-time cultural monitoring" items, or flag them as off-limits.
- **Recommendation:** rewrite-to-template — the topic is in demand, but the current text has no models.

### customer-experience.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** user-experience-design.md, design-thinking.md, human-centred-design.md, user-research.md
- **Accuracy:** NPS/CSAT/CES are named correctly. Has a stray lowercase "measure" bullet and "Design Product packaging" capitalisation. There are no current CX standards or benchmarks, e.g. ISO 23592:2021 (service excellence) or the Forrester CX Index.
- **Issues:**
  - Says "journey mapping" but gives no journey-map structure (stages × actions, thoughts, emotions, touchpoints, pain points, opportunities) and no service blueprint.
  - Never mentions moments of truth or the peak-end rule, although "Experience Memory Creation" points at it.
  - US spelling "Human-Centered" next to the sibling file "human-centred-design".
- **Suggestions:**
  - Add a journey-map table template and a service blueprint (frontstage/backstage/support processes/line of visibility).
  - Add idea moves: peak-end design, "fix the worst moment first", effort-removal sprint, Kano classification of features, JTBD switch interview.
  - Add pitfalls: mapping the ideal journey instead of the real one, NPS as the only metric, CX fixes that break back-office processes.
  - Add opening questions: Which journey and which segment? Where do customers drop out or complain most? What data do you have (verbatims, contact reasons)?
- **Recommendation:** rewrite-to-template — distinct from UX if it focuses on end-to-end journeys and service blueprints.

### cyber-threat-hunting.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** threat-intelligence-operations.md, security-operations-center.md, incident-response-strategy.md, digital-forensics-analysis.md
- **Accuracy:**
  - Names MITRE ATT&CK and the Diamond Model, which is good. It misses the hunting frameworks themselves: the Sqrrl Hunting Maturity Model (HM0–HM4), PEAK (Splunk, 2023: Prepare–Execute–Act with Knowledge), TaHiTI, Bianco's Pyramid of Pain, and Sigma rules for codifying hunts.
  - Gives no ATT&CK version. It should tell Claude to use the current release.
  - "Critical Security Control validation" should say CIS Controls v8.1.
  - US spellings ("organizational", "behavior", "Specialized").
- **Issues:**
  - Hunting is inherently hypothesis-led, yet the file never gives an example hypothesis or a template for writing one.
  - The industry section ("Intelligence Community Hunting", "Military Cyber Threat Hunting") is filler.
  - No data-source prerequisites (EDR telemetry, Sysmon, DNS, proxy, cloud audit logs), even though they decide what can be hunted.
- **Suggestions:**
  - Add a hypothesis template ("Adversary X using technique Txxxx would leave Y in data source Z") and 5 worked examples (e.g. LSASS access, unusual parent-child processes, OAuth consent grants in M365).
  - Add the PEAK flow and HMM as the maturity conversation.
  - Add pitfalls: hunting without baselines, hunts that never become detections, IOC-only hunting, low on the Pyramid of Pain.
  - Add an output: a hunt plan card (hypothesis, ATT&CK ID, data, query sketch, success criteria, detection to ship).
- **Recommendation:** rewrite-to-template — short and fixable; strong potential.

### cybersecurity.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** Many: cis-controls.md, security-operations-center.md, incident-response-strategy.md, vulnerability-management-strategy.md, cloud-penetration-testing.md, threat-intelligence-operations.md
- **Accuracy:**
  - No current framework or regulation is named. Missing: NIST CSF 2.0 (Feb 2024, adds the Govern function), ISO/IEC 27001:2022, NIS2 (EU, transposition deadline Oct 2024), the EU Cyber Resilience Act (vulnerability/incident reporting applies from 11 Sep 2026; main obligations Dec 2027), the UK Cyber Security and Resilience Bill, and Cyber Essentials for UK SMEs.
  - Compliance is listed only as "GDPR, CCPA, HIPAA". PCI DSS is named without v4.0.1.
- **Issues:**
  - As an umbrella file it should route to the 15+ security siblings, but it doesn't link any.
  - Generic statements ("Zero Trust… verify everything") with no structure (e.g. NIST SP 800-207 tenets, CISA Zero Trust Maturity Model v2).
  - "Self-Healing Security Systems… without human intervention" is hype.
- **Suggestions:**
  - Reposition as the security triage/router: ask what the user is doing (strategy, compliance, testing, ops, incident), then point to the right sibling.
  - Add NIST CSF 2.0 functions as the strategy canvas (Govern, Identify, Protect, Detect, Respond, Recover) with a current/target tier per function.
  - Add opening questions: crown jewels, threat actors that care about you, regulatory obligations, current incidents and near-misses.
  - Add pitfalls: tool-first strategy, ignoring identity and SaaS sprawl, untested backups, metrics that count activity.
- **Recommendation:** rewrite-to-template — make it the security hub with clear routing.

### data-architecture.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** software-architecture.md, technical-architecture.md, machine-learning-operations.md, scalability-planning.md
- **Accuracy:** No errors, but nothing current is named. Missing: data mesh (Dehghani), data fabric, medallion (bronze/silver/gold) lakehouse layering, open table formats (Apache Iceberg, Delta Lake, Hudi), Kimball vs Inmon vs Data Vault 2.0, DAMA-DMBOK, CAP/PACELC trade-offs, data contracts. "Quantum Computing Integration" and "Extended Reality Data Integration" are filler.
- **Issues:**
  - Has no trade-offs. It's all "design comprehensive…" with no decision guidance on choosing a warehouse, lake, lakehouse or mesh.
  - The industry sections add nothing architecture-specific.
  - There's no output shape, though architecture brainstorming needs a diagram.
- **Suggestions:**
  - Add a decision matrix: team size and domain count × latency need × governance maturity → warehouse / lakehouse / mesh.
  - Add opening questions: Top 3 decisions the data must support? Freshness needs? Who owns data quality? Regulatory residency constraints?
  - Add pitfalls: building a lake that becomes a swamp, mesh without platform investment, no data contracts, ignoring cost (egress, compute).
  - Add an output: a Mermaid flow (sources → ingestion → storage layers → serving → consumers) plus an ADR list.
- **Recommendation:** rewrite-to-template — core topic; needs current patterns and trade-offs.

### data-governance-act.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** gdpr-compliance-frameworks.md, regulatory-technology.md
- **Accuracy:**
  - Never cites Regulation (EU) 2022/868 or the date it has applied from (24 Sep 2023).
  - "Manage exclusive arrangements for public sector data re-use" is misleading. Art. 4 prohibits exclusive arrangements except in narrow general-interest cases, and caps them at 12 months.
  - Omits the key obligations on data intermediation service providers: notification to the competent authority, the structural-separation requirement (separate legal entity, Art. 12(a)), the ban on using the data for other purposes, and the "EU-recognised" label/logo.
  - Doesn't make clear that Chapter II doesn't oblige public bodies to make data available.
  - Ignores the Data Act (Reg (EU) 2023/2854, applicable from 12 Sep 2025) and the European Health Data Space (Reg (EU) 2025/327, in force March 2025), which now govern most "health data altruism" and B2B sharing scenarios.
  - The Commission's Digital Omnibus proposal (Nov 2025) would fold the DGA into the Data Act. Claude should check its legislative status before advising.
- **Issues:**
  - Most of the content (differential privacy, federated learning, consent dashboards) is generic privacy-tech, not DGA.
  - No scoping questions to decide whether the DGA applies to the user at all, though the answer is usually "only if you're a public body, an intermediary or a data altruism organisation".
  - The European Data Innovation Board and the public registers aren't mentioned.
- **Suggestions:**
  - Open with an applicability triage: Are you (a) a public sector body holding protected data, (b) offering a data intermediation service, (c) a data altruism organisation, or (d) none of these, in which case route to the Data Act or GDPR?
  - Add a role → obligation table per chapter, with article references.
  - Add pitfalls: confusing the DGA with the Data Act, assuming a marketplace is an intermediary (or not), the neutrality/separation requirement killing the business model.
  - Add a dated "check current status" note on the Digital Omnibus.
- **Recommendation:** rewrite-to-template — narrow regulation; needs accurate articles and an applicability triage.

### decision-tracking.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** knowledge-management.md, bayesian-strategy-updating.md, evidence-based.md
- **Accuracy:** No issues found. There's nothing specific enough to be wrong.
- **Issues:**
  - Leaves out the obvious real artefacts: Architecture Decision Records (Nygard format), decision journals (Kahneman / Annie Duke), decision logs with confidence and expected outcome.
  - Doesn't separate decision quality from outcome quality ("resulting"), which is the core insight of decision tracking.
  - Proposes "AI-Powered Decision Recommendation Systems" and "expert systems", which is overbuilt for what is usually a one-page log.
- **Suggestions:**
  - Add a decision record template: context, options, decision, owner, date, confidence %, expected outcome, review date, kill criteria.
  - Add frameworks: RAPID (Bain) or DACI for who decides, Type 1 vs Type 2 decisions (one-way vs two-way doors), premortem, Spetzler's decision-quality chain.
  - Add pitfalls: resulting, hindsight bias when reviewing, logging only big decisions, never scheduling the review.
  - Add an output: a markdown ADR/decision log table and a quarterly calibration review (Brier score on confidence).
- **Recommendation:** rewrite-to-template — small, high-value topic if made concrete.

### design-thinking.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** human-centred-design.md, user-research.md, user-testing.md, customer-experience.md, workshop-facilitation.md
- **Accuracy:** Names the d.school 5 stages correctly. Misses the Design Council Double Diamond (and its 2019 Framework for Innovation update), IDEO's desirability/feasibility/viability lens, and How Might We framing.
- **Issues:**
  - The ideation technique is just "brainstorming, mind mapping". For a brainstorming plugin, the design-thinking file has the weakest ideation content.
  - Industry sections repeat "apply design thinking to X" ten times.
  - Doesn't say how it differs from human-centred-design.md, so routing is ambiguous.
- **Suggestions:**
  - Add a concrete session flow: POV statement ("[user] needs [need] because [insight]") → 5–10 HMW questions → Crazy 8s → dot vote → storyboard → paper prototype test plan.
  - Add idea moves: worst possible idea, analogous inspiration, assumption reversal, "what would [brand] do".
  - Add pitfalls: skipping research and empathising from desk assumptions, falling in love with the first prototype, workshops that end with stickies and no owners.
  - Differentiate from human-centred-design.md (process vs ISO 9241-210 principles), or merge the two.
- **Recommendation:** rewrite-to-template — popular request; make it the hands-on workshop method.

### devops-culture.md
- **Score:** 3/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** continuous-improvement.md, technology-integration.md, machine-learning-operations.md, quality-assurance.md
- **Accuracy:**
  - Lists the four DORA metrics, which is good, but uses the old "Recovery Time" (MTTR). DORA renamed it "failed deployment recovery time" (2023) and added a fifth metric, rework rate (2024). The 2025 DORA report (AI-assisted software development) moved from performance clusters to team archetypes and the DORA AI Capabilities Model.
  - "ARM templates" are superseded by Bicep. It should mention the Terraform licence change (BSL, 2023) and the OpenTofu fork, and OpenTelemetry as the tracing standard alongside Jaeger and Zipkin.
- **Issues:**
  - The title says "culture", but there's no cultural model: no CALMS, no Three Ways (Kim), no Westrum organisational culture typology (which DORA itself uses), no Team Topologies.
  - The tools section is a vendor list with no selection guidance.
  - There's a naming collision with dora-resilience.md (EU DORA regulation vs DORA metrics) that the router may confuse.
- **Suggestions:**
  - Add Westrum's three cultures as a diagnostic (pathological / bureaucratic / generative) with brainstorm prompts to move one notch.
  - Add Team Topologies (stream-aligned, platform, enabling, complicated-subsystem teams; interaction modes) for structure brainstorming.
  - Add pitfalls: "DevOps team" as a new silo, measuring deploy frequency without change failure rate, platform built without product management.
  - Add a "Not for: EU DORA regulation (→ dora-resilience.md)" line.
- **Recommendation:** keep-polish — the factual core is sound; update the metrics and add culture models.

### dialectical-thinking.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** challenge-red-team.md, adversarial.md, systems-thinking.md
- **Accuracy:** The paradox categories (performing, learning, organising, belonging) correctly reflect Smith & Lewis (2011) but are not attributed. It never mentions Hegel/Fichte's thesis–antithesis–synthesis, Barry Johnson's Polarity Management, Roger Martin's Integrative Thinking, or Smith & Lewis's "Both/And Thinking" (2022). Has a lowercase "synthesis Innovation Level" artefact.
- **Issues:**
  - The list of tension pairs (centralisation vs decentralisation, innovation vs efficiency, etc.) is genuinely useful brainstorming material, but it's buried in the industry sections.
  - There's no procedure for doing dialectics in a session.
  - The technology sections ("VR perspective taking", "AI-mediated synthesis") are filler.
- **Suggestions:**
  - Add a Polarity Map exercise: two poles × (upsides, downsides of over-focus), action steps and early warnings per pole.
  - Add Martin's integrative thinking steps: articulate the opposing models, examine them, explore causal links, generate an integrative third model.
  - Add idea moves: steelman the opposite, "what would have to be true for both?", temporal or spatial separation (Poole & Van de Ven's four paradox resolutions).
  - Add pitfalls: false dichotomies, mushy compromise mistaken for synthesis, "both/and" used to dodge a necessary choice.
- **Recommendation:** rewrite-to-template — distinct and valuable thinking tool; promote the tension list to "Idea-generation moves".

### digital-forensics-analysis.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** incident-response-strategy.md, cyber-threat-hunting.md, security-operations-center.md
- **Accuracy:**
  - "NIST Digital Forensics Framework" isn't a thing. It should cite NIST SP 800-86 (forensics in IR) and NIST IR 8006 (cloud forensics challenges).
  - ISO/IEC 27037 is correct, but it omits 27041, 27042 and 27043.
  - Missing UK-specific rules: the Forensic Science Regulator's Statutory Code of Practice (in force Oct 2023, ISO/IEC 17025 accreditation for digital forensics) and the ACPO/NPCC good practice principles.
  - The tool list is dated. EnCase is now OpenText Forensic. It omits Magnet AXIOM, X-Ways, Velociraptor, KAPE, Volatility 3 and Plaso/log2timeline.
- **Issues:**
  - The three timed phases (75/90/95 min) describe running an investigation programme, not a brainstorm.
  - Never explains order of volatility (RFC 3227), the single most important forensics rule for a live-response brainstorm.
  - "Attribution assessment" is presented as routine, which overstates what forensics can do.
- **Suggestions:**
  - Add opening questions: Is litigation or law enforcement likely (this decides the rigour)? Which jurisdiction? Is the system live? Are cloud/SaaS logs within retention?
  - Add an order-of-volatility checklist and a chain-of-custody record template.
  - Add pitfalls: rebooting or "cleaning" before imaging, analysing originals rather than verified copies, log retention expiring, examiner bias.
  - Add an output: an investigation plan (questions → artefacts → tools → owner) and a timeline table.
- **Recommendation:** rewrite-to-template — fix the standards, add evidential rigour.

### digital-markets-act.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** digital-services-act.md (conflated in places), platform-strategy.md
- **Accuracy:**
  - Gives no regulation number (EU 2022/1925), no dates (gatekeeper obligations apply from 6–7 March 2024) and no actual thresholds: €7.5bn EEA turnover in each of the last 3 years or €75bn market cap, plus 45m monthly active end users and 10,000 yearly business users in the EU over 3 years.
  - Misplaces messaging interoperability under Article 6. It's Article 7, and covers number-independent interpersonal communications services only.
  - "Social Network Data Portability/Interoperability" isn't a current DMA obligation (social networks are only subject to a review clause).
  - "Content Moderation Transparency" is a DSA obligation, not a DMA one.
  - "Cloud Service Interoperability" is presented as an obligation. No cloud gatekeeper has been designated; the Commission opened market investigations into cloud services in Nov 2025, and cloud switching falls under the Data Act.
  - Omits the compliance function (Art. 28), annual compliance reports (Art. 11), the consumer-profiling audit (Art. 15), fines up to 10%/20% of worldwide turnover, and the first non-compliance decisions (Apple €500m, Meta €200m, April 2025).
- **Issues:**
  - Written as if the user is a gatekeeper. In practice the user is far more often a business user or rival wanting to use DMA rights (sideloading, alternative app stores, choice screens, data access).
  - "Begin DMA compliance planning before designation" is fine, but there's no applicability triage.
  - Generic AI/automation "Advanced Features" filler.
- **Suggestions:**
  - Open with: "Are you a designated gatekeeper, a potential one, or a business user or competitor of one?" and branch.
  - Add an obligations table (Art. 5 / 6 / 7 by core platform service), with a column for "opportunity for business users".
  - Add idea moves for challengers: alternative distribution, interoperability requests, data portability-based switching offers, complaints to the Commission.
  - Add pitfalls: confusing DMA with DSA or competition law, malicious-compliance designs that draw specification proceedings.
- **Recommendation:** rewrite-to-template — factual errors on articles; reframe for the likely user.

### digital-services-act.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** digital-markets-act.md, social-media-analytics.md (weak), ethical-decision-making.md
- **Accuracy:**
  - The article groupings are wrong. Notice-and-action is Art. 16 and statement of reasons Art. 17. Internal complaint handling is Art. 20, out-of-court dispute settlement Art. 21 and trusted flaggers Art. 22. Art. 23 is measures against misuse, not transparency. Recommender transparency is Art. 27.
  - "Create trusted flagger programmes" is inaccurate. Trusted flaggers are designated by Digital Services Coordinators; platforms must prioritise their notices.
  - "Customer due diligence on hosting customers" isn't a DSA obligation for hosting providers. The KYBC/traceability obligation (Art. 30) applies to online marketplaces.
  - Missing: Reg (EU) 2022/2065; full application from 17 Feb 2024; the VLOP/VLOSE threshold (45m average monthly active recipients); the micro/small enterprise exemptions; Art. 25 dark patterns; Art. 28 protection of minors (Commission guidelines July 2025); Art. 34–35 systemic risk assessment; Art. 37 independent audits; Art. 38 non-profiling recommender option; Art. 40 researcher data access (delegated act 2025); fines up to 6% of global turnover; the first non-compliance fine (X, Dec 2025).
- **Issues:**
  - Doesn't give the layered obligation structure (intermediary → hosting → online platform → marketplace → VLOP/VLOSE), which is the core of any DSA scoping.
  - Duplicates "transparency" bullets across sections.
  - "UK Online Safety Act" is mentioned only in passing. Ofcom's illegal-harms duties (in force March 2025) and children's safety duties (July 2025) are major for UK users.
- **Suggestions:**
  - Add a tier triage table: service type → applicable articles → key deliverables.
  - Add opening questions: What service type? EU monthly active recipients? Marketplace features? Minors on the service? Already in scope of the UK OSA?
  - Add pitfalls: treating "harmful but legal" as the same as illegal, statements of reason missing for automated actions, dark-pattern consent flows.
  - Add an output: a DSA obligations checklist and a systemic-risk assessment skeleton for VLOPs.
- **Recommendation:** rewrite-to-template — article references are wrong; needs an accurate tiered structure.

### digital-strategy.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** technology-roadmapping.md, strategic-planning.md, platform-strategy.md, cloud-migration.md, e-commerce-growth.md
- **Accuracy:**
  - Content is dated. It leans on RPA, blockchain and "robo-advisory" and never mentions generative or agentic AI, the main digital-strategy topic in 2025–26.
  - "Use strategy platforms including Digital Strategy frameworks" is circular.
  - Names no maturity model (MIT CISR / Westerman "Leading Digital", Deloitte digital maturity), no Ross et al.'s "Designed for Digital" building blocks, no Wardley Mapping.
- **Issues:**
  - Uses the "X including a, b, c" pattern throughout, so content density is close to zero.
  - The industry list duplicates the strategy categories with sector nouns.
  - No prioritisation method for a digital portfolio.
- **Suggestions:**
  - Add a Wardley Map exercise (user need → value chain → evolution) to decide build/buy/outsource.
  - Add opening questions: Which customer or operational outcome must change? What is the current tech debt or constraint? What capability do competitors have that you lack?
  - Add a portfolio matrix (value × feasibility × time-to-value) and McKinsey's Three Horizons for sequencing.
  - Add pitfalls: tech-first transformation, "digital" as a separate department, pilots that never scale, ignoring data foundations before AI.
- **Recommendation:** rewrite-to-template — or merge into strategic-planning.md / technology-roadmapping.md if those cover it.

### disruptive-innovation.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** strategic-foresight.md, trend-analysis.md, blue-ocean-strategy.md, innovation-pipeline.md
- **Accuracy:** Misuses "disruptive" against Christensen's own definition. It labels sharing-economy platforms, D2C brands and digital banking as disruptive by default. Christensen ("What Is Disruptive Innovation?", HBR 2015) argued Uber, for example, is not disruptive. It omits the core theory: low-end vs new-market footholds, sustaining vs disruptive innovation, performance-trajectory overshoot, and Resources–Processes–Priorities.
- **Issues:**
  - Without the theory, Claude will call every new technology "disruptive".
  - No idea moves for finding disruption opportunities (over-served customers, non-consumption).
  - "Automated Portfolio Rebalancing" and "ML disruption prediction" are filler.
- **Suggestions:**
  - Add a disruption litmus test: Does it start in a low-end or new-market foothold? Do incumbents rationally ignore it? Does its performance improve until it meets the mainstream?
  - Add idea moves: find over-served customers, map non-consumption, apply JTBD to the "good enough" segment, separate the autonomous unit (RPP).
  - Add pitfalls: using "disruption" as a synonym for "change", ignoring critiques (Lepore 2014; King & Baatartogtokh 2015), misreading S-curves.
  - Add outputs: a performance-trajectory sketch (Mermaid xychart) and an incumbent-response option table.
- **Recommendation:** rewrite-to-template — anchor on the actual theory.

### diversity-inclusion.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** cultural-transformation.md, employee-engagement.md, talent-acquisition.md, algorithmic-bias-detection.md
- **Accuracy:**
  - No legal context, which is risky in late 2026. Missing: UK Equality Act 2010 (9 protected characteristics; positive action ss.158–159 vs unlawful positive discrimination), UK gender pay gap reporting (250+ employees), and the EU Pay Transparency Directive (transposition deadline 7 June 2026).
  - Missing the US context: the 2025 federal executive orders against DEI programmes (EO 14173) and SFFA v Harvard (2023), which change the legal risk of "diversity targets" in the US.
  - "Bias-free recruitment" overclaims.
  - Recommends unconscious bias training without noting the weak evidence for it changing behaviour.
- **Issues:**
  - Names no framework: no Deloitte six signature traits of inclusive leadership, no Edmondson psychological safety, no ISO 30415:2021, no Gartner Inclusion Index.
  - Proposes "Bias Detection Technology" and predictive "retention risk" analytics on protected groups, with no GDPR special-category or EU AI Act high-risk (employment) caveat.
  - "Programs/programmes" are mixed.
- **Suggestions:**
  - Add jurisdiction triage as the first opening question (UK / EU / US / other), with what is lawful in each.
  - Add idea moves: process audits (structured interviews, debiased job ads, promotion criteria calibration), "inclusion nudges", and measuring inclusion by experience survey items, not just representation.
  - Add pitfalls: targets that become quotas, data collected without a lawful basis, ERGs without budget or influence, programme backlash.
  - Add outputs: a representation and pay-gap analysis table, and an intervention evidence-strength ladder.
- **Recommendation:** rewrite-to-template — sensitive and legally dynamic; needs jurisdiction-aware content.

### domain-expert-integration.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** crowdsourced-validation.md, knowledge-management.md, cross-domain-analysis.md
- **Accuracy:** No issues found. There's nothing specific enough to check.
- **Issues:**
  - Names no expert-elicitation method: no Delphi, no Cooke's classical model of structured expert judgement, no IDEA protocol, no SHELF, no calibration training, no Tetlock's foxes and hedgehogs or superforecasting.
  - The "Industry Applications" sections just list types of experts.
  - Nothing on interviewing experts (Cognitive Task Analysis, the Critical Decision Method), the most useful brainstorming skill here.
- **Suggestions:**
  - Rebuild as "Expert and crowd elicitation" (absorbing crowdsourced-validation.md), with a method chooser: interview (tacit know-how), Delphi (consensus forecast), IDEA (quantitative estimates), prediction market (many forecasters).
  - Add expert interview prompts: "Tell me about a time this went wrong", "What do novices miss?", "What cue tells you something is off?"
  - Add pitfalls: overconfidence, single-expert dependence, groupthink in panels, experts answering outside their domain.
  - Add an output: an elicitation protocol and an aggregated estimate table with ranges.
- **Recommendation:** rewrite-to-template — merge crowdsourced-validation.md into it as one elicitation reference.

### dora-resilience.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** crisis-management.md, risk-management-frameworks.md, vendor-management.md, incident-response-strategy.md
- **Accuracy:**
  - Never cites Reg (EU) 2022/2554 or its application date (17 Jan 2025).
  - Lists only 3 "pillars". DORA has five: ICT risk management, incident reporting, resilience testing, ICT third-party risk, and information sharing.
  - Omits the RTS/ITS detail: major-incident reporting timelines (initial report within 4h of classification and 24h of detection, intermediate within 72h, final within 1 month), the register of information (first submissions April 2025), and TLPT every 3 years for designated entities (TIBER-EU aligned).
  - Doesn't mention ESA oversight of critical ICT third-party providers (first CTPP designations Nov 2025) or the simplified framework for small entities (Art. 16).
  - Misses the UK parallel: PRA/FCA operational resilience (important business services and impact tolerances, full compliance by 31 March 2025) and the UK critical third parties regime (from Jan 2025).
- **Issues:**
  - Never says that DORA applies only to EU financial entities and their ICT providers. There's no scoping step.
  - Generic resilience content (chaos engineering, digital twins, "self-healing") dilutes the regulatory focus.
  - The name collides with DORA DevOps metrics (devops-culture.md). It needs a "Not for" line.
- **Suggestions:**
  - Add a scoping question: Which financial entity type, or are you an ICT provider to one? EU, UK or both?
  - Add a five-pillar gap-analysis table with key deliverables (ICT risk framework, incident classification, testing programme, register of information, contractual Art. 30 clauses).
  - Add pitfalls: register-of-information data quality, contracts missing Art. 30 terms, treating TLPT as a pentest, concentration risk on a single hyperscaler.
  - Add an output: a resilience mapping (critical/important function → ICT assets → third parties → tolerance/RTO).
- **Recommendation:** rewrite-to-template — high-value regulation; needs correct pillars and timelines.

### dynamic-risk-assessment.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** risk-management-frameworks.md, coso-framework.md, scenario-modelling.md, financial-modelling-stress-testing.md
- **Accuracy:**
  - In UK usage, "dynamic risk assessment" is a specific operational term: continuous on-scene assessment in fire, police and health & safety (e.g. the NFCC/JESIP dynamic risk assessment model). The file uses it to mean enterprise risk monitoring without saying so, which will misroute users.
  - "Automatically adjust risk appetite" contradicts governance norms. Risk appetite is set by the board (COSO ERM 2017, ISO 31000:2018), not by algorithms.
- **Issues:**
  - Names no technique: no KRIs with thresholds, no risk velocity or proximity, no bow-tie, no Monte Carlo, no FAIR, no horizon scanning.
  - The industry lists are generic risk categories.
  - "AI-driven automated risk response" is presented without a human-oversight caveat.
- **Suggestions:**
  - Decide which meaning to serve, add a "Not for" line, and route enterprise ERM to risk-management-frameworks.md.
  - If enterprise: add KRI design (leading vs lagging, thresholds, owners), risk velocity on the heat map, and a trigger → response playbook.
  - Add opening questions: Which risks move fastest? What early signals exist today? Who acts when a threshold trips?
  - Add pitfalls: lagging KRIs, dashboard theatre, thresholds nobody acts on, correlation across risks ignored.
- **Recommendation:** merge-into:risk-management-frameworks.md — as a "dynamic/KRI monitoring" section, unless the operational-safety meaning is wanted.

### e-commerce-growth.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** commercial-strategy.md, digital-strategy.md, yield-optimisation.md, pricing-strategies.md, ab-testing-integration.md
- **Accuracy:** No errors, but it's missing the regulatory and market context for late 2026:
  - EU General Product Safety Regulation (applies from 13 Dec 2024; marketplace and online-seller duties).
  - European Accessibility Act (applies from 28 June 2025 to e-commerce).
  - UK DMCC Act 2024 consumer provisions (from April 2025: fake reviews, drip pricing; CMA direct fining).
  - DSA marketplace traceability.
  - Google abandoning third-party-cookie deprecation (2025) and Consent Mode v2.
  - Agentic/AI-assistant shopping as a new channel.
- **Issues:**
  - No growth arithmetic. Revenue = traffic × CVR × AOV × frequency is never stated, and there's no LTV:CAC, contribution margin or payback period, which are the levers every e-commerce brainstorm should start from.
  - The vertical sections (fashion, grocery, home) are one-liners with no insight.
  - "AI-driven dynamic pricing" is offered without a consumer-law or fairness caveat.
- **Suggestions:**
  - Open with the growth equation and ask for the user's current numbers for each term, then brainstorm per lever.
  - Add frameworks: AARRR, RFM segmentation, an ICE/PIE test-prioritisation backlog, a marketplace vs D2C channel matrix.
  - Add pitfalls: buying growth below contribution margin, discount addiction, attribution double-counting across ad platforms, returns cost ignored (especially in fashion).
  - Add an output: a lever × hypothesis × experiment × expected uplift table.
- **Recommendation:** rewrite-to-template — popular topic; make it metric-driven.

### employee-engagement.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** cultural-transformation.md, diversity-inclusion.md, workforce-planning.md, training-and-development.md
- **Accuracy:**
  - The tool list is outdated. Workplace by Meta shut down in 2025–26 (read-only from Sept 2025, closed June 2026). Yammer is now Viva Engage (2023). Glint is now Viva Glint. TINYpulse has been absorbed into Limeade. Officevibe is now Workleap.
  - Names no engagement model: no Gallup Q12, no Kahn (1990), no Utrecht Work Engagement Scale, no Job Demands-Resources model, no MacLeod "Engaging for Success" four enablers (UK).
  - Has about 22 US spellings ("program/programs").
- **Issues:**
  - Uses the "X including a, b, c" pattern throughout.
  - Lists eNPS twice and promotes it without noting its limitations.
  - "Real-time engagement monitoring" and "flight-risk prediction" are offered without employee-privacy or GDPR caveats.
- **Suggestions:**
  - Use JD-R or MacLeod's four enablers (strategic narrative, engaging managers, employee voice, integrity) as the brainstorm canvas.
  - Add opening questions: Which population and what symptom (attrition, absence, survey scores)? What did the last survey say, and what was done about it?
  - Add pitfalls: survey fatigue without visible action, engagement treated as HR's job rather than managers', perks instead of work design.
  - Add an output: a "you said, we did" action plan and a driver-impact matrix (importance × score).
- **Recommendation:** rewrite-to-template — common request; needs models and current tooling.

### ethical-decision-making.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** algorithmic-bias-detection.md, governance-frameworks.md, dialectical-thinking.md (dilemmas), eu-ai-act-compliance.md
- **Accuracy:** Names deontology, consequentialism, virtue and care ethics and the four bioethics principles correctly. It's missing practical decision frameworks: the Markkula Center framework (rights, justice, utilitarian, common good, virtue, care lenses), Rest's four-component model, Jones's moral intensity, the "front-page" or newspaper test, and Mepham's ethical matrix. "Ethical decision automation" is a questionable idea, presented uncritically.
- **Issues:**
  - Names the theories but gives no step-by-step way to apply them to a user's dilemma.
  - Repeats the AI, data and platform ethics bullets in two sections.
  - Leans towards compliance and governance programme design rather than helping someone reason through a specific dilemma.
- **Suggestions:**
  - Add a 6-step dilemma walkthrough: facts and unknowns → stakeholders → options (at least 3, including "creative middle") → test each against the lenses → choose and justify → plan how to monitor and communicate.
  - Add an ethical matrix output (stakeholders × principles: wellbeing, autonomy, fairness).
  - Add idea moves: veil of ignorance, "would you defend this to the most affected person?", reversibility test, look for the third option.
  - Add pitfalls: rationalising a pre-made decision, legal = ethical, ignoring absent stakeholders (future generations, non-users).
- **Recommendation:** rewrite-to-template — strong use case for a brainstorming partner; needs a usable method.

---

### eu-ai-act-compliance.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** algorithmic-bias-detection.md, gdpr-compliance-frameworks.md, ethical-decision-making.md (governance bits), digital-services-act.md (recommender and content moderation material belongs there)
- **Accuracy:** No articles, dates or roles at all. It never mentions: entry into force 1 Aug 2024; prohibitions (Art 5) and AI literacy (Art 4) applying from 2 Feb 2025; GPAI obligations from 2 Aug 2025; Annex III high-risk from 2 Aug 2026 and Annex I from 2 Aug 2027. The Digital Omnibus (Nov 2025) proposed delaying high-risk dates, so check its adoption status before stating dates. Errors: (1) emotion recognition is treated as a transparency or limited-risk item, but in workplaces and education it is **prohibited** (Art 5(1)(f)); (2) content moderation, recommender systems and search ranking are presented as AI Act obligations when they mostly fall under the DSA; (3) algorithmic trading is presented as high-risk when it is not in Annex III; (4) FRIA is presented as universal when it applies only to certain deployers (Art 27); (5) "UK AI regulation" is cited as a jurisdiction when the UK has no AI Act (it uses a principles-based, regulator-led approach). GPAI models, the provider/deployer/importer/distributor roles, the Art 6(3) derogation, the Art 73 serious-incident deadlines and penalties (up to €35m or 7%) are all missing.
- **Issues:**
  - Risk tiers are listed with no decision procedure. Claude cannot classify a system from this file.
  - Timed phases (90/120/90 min) describe a consulting engagement, not a brainstorm.
  - "Industry Applications" spreads the high-risk label across sectors where it does not apply, which is actively misleading.
- **Suggestions:**
  - Add a classification decision tree: is it an AI system (Art 3(1))? Prohibited (Art 5)? Annex I product? Annex III use case, and does the Art 6(3) derogation apply? Art 50 transparency? GPAI, and does it carry systemic risk?
  - Add a role-mapping step (provider vs deployer vs both, plus substantial modification turning a deployer into a provider) and an obligations-by-role table.
  - Opening questions: "What does the system decide or influence, about whom?", "Are you placing it on the market or using it?", "Do you fine-tune or build on a GPAI model?"
  - Add a dated timeline table with a "check Digital Omnibus status" caveat. Link to ISO/IEC 42001 and harmonised standards (CEN-CENELEC JTC 21).
  - Cut Technology Integration, Success Factors and Advanced Features.
- **Recommendation:** rewrite-to-template — high-stakes regulatory topic that currently contains wrong classifications and no dates.

### evidence-based.md
- **Score:** 1/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** hypothesis-testing.md, crowdsourced-validation.md, domain-expert-integration.md, decision-tracking.md
- **Accuracy:** Nothing is wrong in substance, but nothing is specific enough to be wrong. Evidence grading is mentioned without naming any scheme (GRADE, Oxford CEBM levels, CEBMa for management evidence). "Industry research from recognised consulting firms" is presented as high-grade evidence.
- **Issues:**
  - Phase 1 is "120 minutes of systematic literature review", which is not possible inside a chat brainstorm.
  - It does not tell Claude how to separate its own knowledge from verified evidence, or how to flag confidence. That is the core need for an LLM brainstorming partner.
  - Artefacts: "Medical best Practice", "Software Engineering best Practices", "Integration evidence from…" (should be "Integrating").
- **Suggestions:**
  - Rebuild around CEBMa's "Ask, Acquire, Appraise, Aggregate, Apply, Assess" cycle and a simple evidence hierarchy table.
  - Add moves: "What would we expect to see if this were false?", base rates and reference classes, triangulating 3 independent sources, labelling every claim as known / inferred / assumed.
  - Add pitfalls: survivorship bias, single-study and press-release evidence, consultancy surveys with no method, confusing correlation with causation, and LLM-recalled statistics without sources.
  - Output shape: a claim–evidence–strength–gap table.
- **Recommendation:** merge-into:hypothesis-testing.md — or rewrite as a short "evidence discipline" cross-cutting file; as written it duplicates generic content.

### express-security-architecture.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (T89)
- **Overlap:** flask-security-architecture.md (same skeleton, framework names swapped), react-security-architecture.md, secure-web-development.md, api-security-testing.md
- **Accuracy:** No versions. Express 5 (stable since Oct 2024) changed async error handling and path matching; that is not mentioned. Named controls are absent: helmet, express-rate-limit, cors config, express-session cookie flags. It mentions none of the Node/Express-specific classes: prototype pollution, ReDoS, `trust proxy` misconfiguration behind load balancers, `res.redirect` open redirects, npm supply-chain attacks (the 2025 worm-style package compromises). It also omits the Node permission model (`--permission`).
- **Issues:**
  - Generic web-app security with "Express" prefixed. Nothing is specific to middleware ordering (e.g. auth before body parsing or static, error handler last).
  - Timed phases (55/45/75 min) are artefacts.
  - "Asynchronous security patterns… timing attacks" is vague; there is no concrete guidance.
- **Suggestions:**
  - Add an Express threat checklist: middleware order, body-size limits, prototype pollution from `qs`/JSON merges, ReDoS in route regexes, `trust proxy`, cookie flags, CSRF strategy (csurf is deprecated, so use a same-site cookie or double-submit token).
  - Map to OWASP ASVS 5.0 (May 2025) and OWASP Top 10 2025.
  - Opening questions: "Session or JWT?", "Behind a proxy or CDN?", "Which middleware is third-party?"
  - Output: a mermaid request-pipeline diagram showing where each control sits.
- **Recommendation:** merge-into:secure-web-development.md — as a framework-specific section alongside Flask and React; stand-alone files are thin and duplicative.

### financial-modelling-stress-testing.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** scenario-modelling.md, risk-management-frameworks.md, dynamic-risk-assessment.md, forecasting-and-prediction-models.md
- **Accuracy:** No specific errors, but no current regimes are named: BoE/PRA stress tests and the 2025 Bank Capital Stress Test, the EBA EU-wide stress test (2025 run), the US Fed CCAR/DFAST, ICAAP/ILAAP, Solvency II ORSA, and IFRS 9 ECL scenarios for corporates. Reverse stress testing is mentioned but not explained.
- **Issues:**
  - Lists stress types with no method for building a coherent scenario narrative or choosing severity.
  - It never asks whether the user is a bank or a corporate, so the content is mixed.
  - Artefact: "Sensitivity and tornado Analysis".
- **Suggestions:**
  - Add a step-by-step method: identify drivers, tornado for sensitivity, choose 3 coherent narratives (base, adverse, severe-but-plausible), reverse stress test ("what breaks covenant X?"), then management actions and triggers.
  - Opening questions: "Which output must survive: cash, covenants, capital ratio, or runway?", "What is your actual headroom?", "Which two drivers are correlated in a crisis?"
  - Red-team checks: correlations going to 1, liquidity before solvency, second-order effects, model risk (spreadsheet errors).
  - Output: a scenario matrix with driver shocks and a headroom table.
- **Recommendation:** rewrite-to-template — useful topic, but currently a list of nouns.

### flask-security-architecture.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (T89)
- **Overlap:** express-security-architecture.md (same skeleton), secure-web-development.md, react-security-architecture.md
- **Accuracy:** "Flask-Security" refers to the original, unmaintained package; the maintained fork is Flask-Security-Too. SMS is suggested as an MFA method with no caveat, although NIST SP 800-63B treats SMS as restricted and phishing-resistant options (WebAuthn/passkeys) are preferred. The biggest Flask-specific risks are missing: Flask's default session is a client-side signed cookie (readable by the user, and only as secure as `SECRET_KEY`); the Werkzeug debugger exposes remote code execution if debug is on in production; and `render_template_string` with user input causes SSTI.
- **Issues:**
  - Generic content with Flask names swapped in; the same structure and phase timings (50/45/70) as the Express file.
  - It lists extensions but gives no secure-configuration settings (SESSION_COOKIE_SECURE/HTTPONLY/SAMESITE, WTF_CSRF).
- **Suggestions:**
  - Add a Flask misconfiguration checklist: SECRET_KEY strength and rotation, client-side session contents, debug off, SSTI, `send_file`/path traversal, `MAX_CONTENT_LENGTH`, SQLAlchemy `text()` misuse.
  - Map to OWASP ASVS 5.0.
  - Add a deployment item: gunicorn/uwsgi behind a proxy, and ProxyFix trust settings.
- **Recommendation:** merge-into:secure-web-development.md — framework-specific section; too thin and duplicative to stand alone.

### forecasting-and-prediction-models.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** scenario-modelling.md, trend-analysis.md, strategic-foresight.md, bayesian-strategy-updating.md, financial-modelling-stress-testing.md
- **Accuracy:** The tool list is dated. "SAS Forecast Studio" is now part of SAS Viya Visual Forecasting, and "Crystal Ball"-era tooling is out of place. It omits current standard tools: statsforecast/Nixtla, Prophet, and time-series foundation models (TimesFM, Chronos, Moirai). Accuracy metrics stop at MAE/RMSE; MAPE pitfalls, MASE, and Brier/log scores for probabilistic forecasts are missing.
- **Issues:**
  - Lists model families with no guidance on choosing one for a given horizon or data size.
  - Judgemental forecasting, which is the most relevant part for brainstorming, gets one bullet.
  - Phases total 6 hours.
- **Suggestions:**
  - Add Tetlock-style superforecasting moves: outside view first (reference-class forecasting, Kahneman/Flyvbjerg), then the inside view; Fermi decomposition; explicit probabilities; Brier scoring.
  - Add a naive/seasonal-naive baseline-first rule and a model-choice table (data history × horizon × explainability).
  - Opening questions: "What decision does this forecast change?", "What is the cost of over- vs under-forecasting?", "How much history, and what structural breaks?"
  - Output: a fan chart or prediction-interval table, and a forecast log for later scoring.
- **Recommendation:** rewrite-to-template — reframe around decision-relevant forecasting, judgement plus baselines.

### game-theory-applications.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** network-effect-analysis.md, platform-strategy.md (network and platform games sections), advanced-pricing-strategy.md
- **Accuracy:** Concepts are named correctly (Nash, SPE, Bertrand, Hotelling, Shapley, signalling). "Game Theory Explorer" is a largely dormant academic tool. No errors found.
- **Issues:**
  - It names concepts without telling Claude how to set up a payoff matrix or game tree with the user, or how to read the result.
  - It is missing the most practical business frameworks: Brandenburger and Nalebuff's Co-opetition and the PARTS framework (Players, Added values, Rules, Tactics, Scope), the value net, and Schelling's commitment and credibility.
  - US spellings: "modeling", "Behavioral".
- **Suggestions:**
  - Add a step-by-step method: list players, then moves, information, payoffs, then sequential or simultaneous; draw the matrix or tree; find dominant strategies and the equilibrium; ask "how could we change the game?" using PARTS.
  - Add idea moves: change the rules (most-favoured-customer clauses, meet-the-competition), credible commitments, signalling, and turning one-shot games into repeated ones.
  - Red-team checks: wrong player set, ignored outside options, assumed rationality, payoffs measured in the wrong currency (status, career risk).
  - Output: a 2×2 payoff matrix template and a mermaid game tree.
- **Recommendation:** rewrite-to-template — good topic for brainstorming; needs a usable method.

### gdpr-compliance-frameworks.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** data-governance-act.md, eu-ai-act-compliance.md, regulatory-technology.md
- **Accuracy:** It uses "PIA" instead of GDPR's DPIA (Art 35), and gives no Art 35 triggers. Missing: the 72-hour breach notification to the supervisory authority (Art 33), the one-month DSAR deadline (Art 12(3)), Art 22 automated decision-making, and the EU–US Data Privacy Framework (adequacy since July 2023). No UK position at all: UK GDPR, the Data (Use and Access) Act 2025 changes (e.g. recognised legitimate interests, relaxed automated decision-making rules), and the ICO. It also does not mention the 2025 GDPR procedural regulation or the Nov 2025 Digital Omnibus proposals to amend GDPR definitions and cookie rules; check their status before citing.
- **Issues:**
  - Lawful bases are listed without a selection method, which is the most common brainstorming need.
  - Artefacts: "Identify gdpr compliance gaps", "System changes", "Data breach Detection".
  - No question asks whether the user is a controller or processor.
- **Suggestions:**
  - Add opening questions: "Controller, joint controller or processor?", "Which special-category data?", "Where does data leave the UK/EEA?", "Any profiling or automated decisions?"
  - Add a lawful-basis picker (with the LIA three-part test) and a DPIA screening checklist.
  - Add a deadlines table (72h, one month, record keeping) and an EU-vs-UK differences table.
  - Pitfalls: consent used when another basis fits, dark-pattern cookie banners, processors without Art 28 terms, transfer impact assessments forgotten.
- **Recommendation:** rewrite-to-template — core regulatory file; needs specifics and a 2025–26 update.

### governance-frameworks.md
- **Score:** 1/5
- **Lines:** 161  **Format:** capability-list (T161)
- **Overlap:** cobit-governance.md, coso-framework.md, risk-management-frameworks.md, data-governance-act.md, organisational-design.md
- **Accuracy:** It names no actual framework. Missing: UK Corporate Governance Code 2024 (Provision 29 internal-controls declaration applies from periods starting 1 Jan 2026), Wates Principles for large private companies, G20/OECD Principles (2023 revision), King IV / King V (2025), the IIA Three Lines Model (2020), and ISO 37000:2021.
- **Issues:**
  - Everything is abstract ("Framework Architecture: designing comprehensive governance structures…"). Claude cannot draft a decision-rights matrix from this.
  - US spellings: "Pilot Program", "programs".
  - "Blockchain Governance" and "Process Automation" filler.
- **Suggestions:**
  - Add tools: RACI/RAPID/DACI decision-rights matrix, a delegation-of-authority table, committee terms-of-reference template, and the Three Lines Model.
  - Add opening questions: "Which decisions are slow or contested today?", "Who can say no?", "What triggers escalation?"
  - Pitfalls: governance theatre, too many committees, unclear reserved matters, no sunset clauses.
  - Point to cobit-governance.md and coso-framework.md for IT and control specifics.
- **Recommendation:** rewrite-to-template — umbrella topic with zero named frameworks.

### green-technology-assessment.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** cleantech.md, sustainability-frameworks.md, zero-waste-design.md, impact-measurement.md (environmental section)
- **Accuracy:** "GaBi" was rebranded as Sphera "LCA for Experts" (2023). LCA standards (ISO 14040/14044) and GHG Protocol scopes are mentioned only loosely. It omits EU Taxonomy screening, CSRD/ESRS E1 (scope reduced by the 2025 Omnibus), ISSB IFRS S2, and the UK SRS consultation. TRLs are mentioned without the 1–9 scale.
- **Issues:**
  - It does not warn about rebound effects, burden shifting between lifecycle stages or impact categories, or greenwashing claims (EU Green Claims and Empowering Consumers directives, UK CMA Green Claims Code).
  - Categories are a catalogue of technologies rather than an assessment method.
- **Suggestions:**
  - Add an assessment scorecard: TRL/MRL, abatement cost (£/tCO2e via a MAC curve), lifecycle hotspots, payback, and policy dependence.
  - Opening questions: "Abatement versus what baseline?", "Which scope does this reduce?", "Does it survive without subsidy?"
  - Add red-team checks: rebound, embodied carbon, critical minerals, grid carbon intensity assumptions.
  - Output: a MAC curve table and a comparative LCA summary.
- **Recommendation:** merge-into:cleantech.md — strong overlap; keep the assessment-method content.

### human-centred-design.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** design-thinking.md, user-research.md, user-experience-design.md, user-testing.md, customer-experience.md
- **Accuracy:** "UserVoice" is listed as a research tool, but it is a feedback-board product. ISO 9241-210:2019 (the HCD standard itself) is not cited. The accessibility section names no standard (WCAG 2.2, EN 301 549, the European Accessibility Act in force June 2025).
- **Issues:**
  - Mixed spelling "Human-centred"/"human-centered" within the file.
  - Five-way overlap with the design and UX cluster; nothing distinguishes HCD here.
  - No interview technique guidance (The Mom Test, "tell me about the last time…").
- **Suggestions:**
  - Anchor on ISO 9241-210 activities and the IDEO HCD Field Guide (Hear–Create–Deliver).
  - Add "How might we" framing, the jobs-to-be-done switch interview, and Double Diamond.
  - Pitfalls: personas without data, solution-first research, accessibility left until the end.
- **Recommendation:** merge-into:design-thinking.md — redundant with the UX/design cluster.

### hypothesis-testing.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** ab-testing-integration.md, lean-startup-methodology.md, evidence-based.md, bayesian-strategy-updating.md
- **Accuracy:** The title says "Data-Driven Hypothesis Testing" while the filename is hypothesis-testing. It mentions sequential testing and bandits but none of the pitfalls they address (peeking, the multiple-comparisons problem). "Investment strategy hypothesis testing through controlled investment allocation experiments" is dubious. It omits CUPED, SRM checks and guardrail metrics.
- **Issues:**
  - No hypothesis template. Claude needs something like "We believe [change] for [segment] will cause [metric] to move by [MDE] because [rationale]; we'll know when…".
  - Statistical vs practical significance is mentioned without telling Claude to set an MDE up front.
  - "Health Program" (US spelling).
- **Suggestions:**
  - Add a hypothesis card template, the Strategyzer Test Card and Learning Card, and assumption mapping (importance × evidence).
  - Add a pre-registration checklist: primary metric, MDE, sample size, stopping rule, guardrails.
  - Pitfalls: HARKing, peeking, novelty effects, Simpson's paradox, underpowered tests.
  - Make clear when qualitative tests (interviews, smoke tests) beat A/B tests.
- **Recommendation:** rewrite-to-template — and absorb evidence-based.md into it.

### impact-measurement.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** sustainability-frameworks.md, green-technology-assessment.md, evidence-based.md
- **Accuracy:** It calls GIIN a "standard" (GIIN publishes IRIS+, which is the catalogue to name). Missing: the Impact Management Project's five dimensions (now the Impact Management Platform), Social Value International SROI principles, OECD DAC evaluation criteria, HM Treasury Magenta Book (UK), and ISSB/CSRD for ESG reporting.
- **Issues:**
  - Theory of change is mentioned but not walked through (inputs, activities, outputs, outcomes, impact, plus assumptions).
  - It never covers deadweight, attribution, displacement and drop-off, which are the core of credible SROI.
  - "Blockchain for Impact Transparency" filler.
- **Suggestions:**
  - Add a step-by-step theory-of-change build with an assumptions column, and the IMP five dimensions (What, Who, How Much, Contribution, Risk).
  - Add a counterfactual question set and contribution analysis for cases where RCTs are not feasible.
  - Pitfalls: counting outputs as outcomes, vanity metrics, impact-washing, ignoring negative impacts.
  - Output: a logic model table and an indicator matrix.
- **Recommendation:** rewrite-to-template — useful topic; currently lacks the standard frameworks.

### incident-response-strategy.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (T89)
- **Overlap:** crisis-management.md, brand-crisis-management.md, security-operations-center.md, dora-resilience.md, digital-forensics-analysis.md
- **Accuracy:** It attributes the IR lifecycle to the "NIST Cybersecurity Framework". The lifecycle comes from SP 800-61, and Rev. 3 (April 2025) replaced the old Rev. 2 phases with a CSF 2.0-aligned model, so the listed phases are outdated. ISO/IEC 27035 has a 2023 edition (parts 1–2) that is not cited. The file has no regulatory notification timelines: GDPR 72h, NIS2 24h early warning / 72h notification / one-month report, DORA major ICT incident reporting, SEC 8-K Item 1.05 (4 business days after a materiality determination), and the UK Cyber Security and Resilience Bill. "HIPAA" is the only named regulation.
- **Issues:**
  - Many broken bold artefacts (`**Multi-Stakeholder Coordination':`, `**Business Impact Minimisation':` and about 8 others), and "Specialized", "organizational".
  - No severity matrix, no ransomware pay/no-pay decision framework, and no tabletop exercise structure, despite these being the main brainstorming uses.
- **Suggestions:**
  - Add a regulatory clock table by jurisdiction and sector.
  - Add a severity classification matrix and a "first 60 minutes" decision checklist.
  - Add ransomware decision prompts (sanctions/OFAC/OFSI check, backup integrity, legal privilege).
  - Add a tabletop scenario generator: inject list and roles. Use the CISA tabletop exercise packages and NCSC Exercise in a Box.
  - Output: a RACI for the incident team and a comms timeline.
- **Recommendation:** rewrite-to-template — high-value topic with outdated framework references and broken formatting.

### innovation-labs.md
- **Score:** 1/5
- **Lines:** 161  **Format:** capability-list (T161)
- **Overlap:** innovation-pipeline.md, portfolio-management.md, disruptive-innovation.md, lean-startup-methodology.md
- **Accuracy:** No errors as such, but it ignores the well-documented failure modes of corporate labs ("innovation theatre", the transfer gap back to business units). "Metaverse Innovation" and "Quantum Computing Access" are dated hype.
- **Issues:**
  - The content is about building a lab facility (space, 3D printers), not about brainstorming.
  - Lab operating models (Steve Blank's Innovation Doctrine, the Three Horizons, Govindarajan and Trimble's "Other Side of Innovation" performance engine) are absent.
- **Suggestions:**
  - Reframe around the question: "Should we have a lab, and how will its output reach the core business?"
  - Add lab-model options (internal lab, venture builder, CVC, accelerator, open innovation) compared on cost, control, speed and transfer.
  - Add kill and transfer criteria, and metering funding by evidence.
  - Pitfalls: no business-unit sponsor, measuring activity rather than learning, isolating the lab.
- **Recommendation:** merge-into:innovation-pipeline.md — as a "where innovation happens" section.

### innovation-pipeline.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** innovation-labs.md, portfolio-management.md, product-development.md, lean-startup-methodology.md
- **Accuracy:** "Spigit" was acquired by Planbox in 2021 and rebranded. Stage-Gate is cited without Cooper's agile-stage-gate hybrid. The McKinsey/Nagji–Tuff 70/20/10 core/adjacent/transformational split is implied but not named.
- **Issues:**
  - No gate criteria. Claude cannot help a user design go/kill decisions.
  - Artefact: "Learning organisation and Knowledge Management".
- **Suggestions:**
  - Add a gate criteria template (desirability, feasibility, viability, strategic fit, plus evidence level) and the Three Horizons / innovation ambition matrix.
  - Add funnel maths: conversion rates per stage to size the top of the funnel.
  - Pitfalls: zombie projects, gates that never kill, idea-portal overload.
  - Output: a portfolio bubble chart (risk × reward × spend) and a gate scorecard.
- **Recommendation:** rewrite-to-template — merge innovation-labs.md into it.

### iso-standards-compliance.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** cis-controls.md, quality-assurance.md, sustainability-frameworks.md, common-criteria.md
- **Accuracy:** No edition years are cited. Correct references: ISO/IEC 27001:2022 (the transition from 2013 ended 31 Oct 2025), ISO 9001:2015 with the Amd 1:2024 climate-change addition, ISO 9001 and ISO 14001 revisions due/published in 2026 (verify), ISO/IEC 20000-1:2018, ISO 22301:2019. Two errors: "quality manual" is no longer required (removed in 2015), and "preventive action" was replaced by risk-based thinking in 2015. "Witness audits" is an accreditation-body concept, misused here. ISO 26000 is guidance and cannot be certified, but it is listed alongside certifiable standards. ISO/IEC 42001:2023 (AI management systems) and the Harmonized Structure (formerly Annex SL) are missing. "Thomson Reuters" is listed as a standards platform, which is odd.
- **Issues:**
  - Artefact: "International organisation for Standardization".
  - No guidance on choosing a standard or scoping certification (scope statement, Statement of Applicability for 27001).
- **Suggestions:**
  - Add an "Which standard and why?" opening question set covering customer demand, tender requirements and regulation.
  - Add an HS clause 4–10 map for building an integrated management system.
  - Add a stage 1 / stage 2 certification and surveillance cycle timeline.
  - Pitfalls: certificate-chasing, over-documenting, scope too narrow to be meaningful, unaccredited certification bodies (check UKAS/IAF).
- **Recommendation:** rewrite-to-template — contains outdated 2008-era concepts and no editions.

### knowledge-management.md
- **Score:** 1/5
- **Lines:** 161  **Format:** capability-list (T161)
- **Overlap:** training-and-development.md, decision-tracking.md, domain-expert-integration.md, writing-and-communication.md
- **Accuracy:** It names no actual frameworks: Nonaka–Takeuchi SECI, ISO 30401:2018 (KM systems), APQC, after-action reviews, communities of practice (Wenger), knowledge audits. It is silent on LLM/RAG-based knowledge bases, which in 2026 is the main KM conversation. "Neural Interface Knowledge Transfer" and "Quantum Knowledge Processing" are science fiction.
- **Issues:**
  - About 60 broken-bold artefacts (`**Governance Structure and Policies":` and similar). Nearly every bullet in the middle and lower sections is malformed.
  - Heavy US spelling ("organizational", "categorization", "customization", "behavioral", "Standardization"), plus lowercase find/replace artefacts ("Knowledge organisation", "standardised Approaches").
- **Suggestions:**
  - Add SECI as the core lens, critical-knowledge risk mapping (knowledge-loss risk = criticality × departure likelihood), retros and AARs, and expert-interview elicitation techniques.
  - Add an "AI-era KM" section: RAG readiness, content ownership, freshness SLAs, hallucination risk.
  - Opening questions: "What knowledge walks out the door if X leaves?", "Where do people actually look first?"
  - Output: a knowledge map and a critical-knowledge register.
- **Recommendation:** rewrite-to-template — worst formatting in the chunk, and no named frameworks.

### lean-startup-methodology.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** hypothesis-testing.md, product-development.md, value-proposition-design.md, business-case-development.md
- **Accuracy:** It lists "Google optimise" (artefact for Google Optimize), which was sunset in September 2023. Pirate metrics (AARRR) and Sean Ellis's 40% PMF test are not named. Steve Blank's Customer Development, which Lean Startup builds on, is not credited.
- **Issues:**
  - It mentions MVP but not MVP types (concierge, Wizard of Oz, smoke test or fake door, landing page, single-feature), which is the most useful brainstorming content.
  - Innovation accounting is not explained (baseline, tune the engine, pivot or persevere).
  - It describes a 5-hour process rather than conversation moves.
- **Suggestions:**
  - Add an MVP-type picker by riskiest assumption, the Lean Canvas (Maurya), riskiest-assumption-first ordering, and a pivot catalogue (zoom-in, customer segment, channel, value capture and others).
  - Pitfalls: building too much, vanity metrics, interviews that pitch rather than learn (The Mom Test).
  - Output: an experiment board and a Lean Canvas.
  - Fix the tool list.
- **Recommendation:** rewrite-to-template — popular topic; currently descriptive and contains a dead tool.

### machine-learning-operations.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** devops-culture.md, data-architecture.md, algorithmic-bias-detection.md, technical-architecture.md
- **Accuracy:** "Google Cloud AI Platform" became Vertex AI (2021). "AWS AutoPilot" should be SageMaker Autopilot (now part of SageMaker Canvas). "Google AutoML" is now Vertex AI AutoML. Luigi is largely legacy. It has no LLMOps at all (prompt/version management, evals, guardrails, RAG pipelines, LLM observability), which is a major 2026 gap. It omits model cards and datasheets, EU AI Act logging and record-keeping duties, and the Google MLOps maturity levels 0–2.
- **Issues:**
  - Tool catalogue without guidance on how to choose a level of MLOps investment.
  - Artefact: "a/b testing".
- **Suggestions:**
  - Add a maturity ladder (Google levels 0/1/2), "The ML Test Score" rubric (Breck et al.), and the "Hidden Technical Debt in ML Systems" smells.
  - Add an LLMOps section: offline and online evals, red-teaming, prompt registries, cost and latency budgets.
  - Opening questions: "How often does the data change?", "What is the cost of a bad prediction?", "Who gets paged?"
  - Output: a pipeline mermaid diagram and a monitoring matrix (data drift, concept drift, business KPIs).
- **Recommendation:** rewrite-to-template — outdated product names and missing LLMOps.

### market-entry-strategies.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list (T161)
- **Overlap:** market-penetration-strategy.md, commercial-strategy.md, cultural-adaptation.md, partnership-development.md
- **Accuracy:** No errors, but no named frameworks: Ghemawat's CAGE distance, the Uppsala internationalisation model, Dunning's OLI paradigm, PESTLE, entry-mode choice (export, licensing, franchising, JV, wholly owned subsidiary) by control versus risk, or Ansoff (market development).
- **Issues:**
  - "Implementation Framework" restates Core Capabilities.
  - It covers both geographic and segment entry but never distinguishes them.
- **Suggestions:**
  - Add a CAGE scoring table per candidate market, and an entry-mode matrix (investment × control × speed × risk).
  - Add a beachhead-segment selection method (Geoffrey Moore's "Crossing the Chasm"; Bill Aulet's Disciplined Entrepreneurship).
  - Opening questions: "Why this market now?", "What must be local: product, entity, team, data?", "What is the exit cost if it fails?"
  - Pitfalls: copy-paste home playbook, underestimating regulatory time, choosing a partner who becomes a competitor.
- **Recommendation:** merge-into:commercial-strategy.md — or merge with market-penetration-strategy.md into a single "growth vectors (Ansoff)" file.

### market-penetration-strategy.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** market-entry-strategies.md, e-commerce-growth.md, pricing-strategies.md, competitive-intelligence.md
- **Accuracy:** It never mentions Ansoff, even though market penetration is literally the Ansoff quadrant. "Acquisition and consolidation" listed under penetration could raise antitrust concerns (CMA under the DMCC Act 2024); this is not flagged.
- **Issues:**
  - Generic customer-acquisition content applicable to any growth file.
  - "Aggressive market entry" appears under penetration, which confuses entry with penetration.
- **Suggestions:**
  - Frame using Ansoff. Add penetration levers (usage frequency, share of wallet, win-back, switching-cost reduction, competitor conquest), Byron Sharp's mental and physical availability, and a TAM/SAM/SOM sanity check.
  - Add a predicted competitor-response check (link to game-theory-applications.md).
  - Output: a lever × segment × expected share-gain table.
- **Recommendation:** merge-into:market-entry-strategies.md — merged file framed around Ansoff growth vectors.

### merger-and-acquisition-analysis.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list (T161)
- **Overlap:** strategic-partnerships.md, business-case-development.md, cultural-transformation.md (integration)
- **Accuracy:** No regime specifics. Missing: UK NSIA 2021 mandatory notification in 17 sectors; CMA thresholds revised by the DMCC Act 2024 (target turnover £100m; new hybrid threshold; safe harbour for small mergers); EU Foreign Subsidies Regulation notifications (since Oct 2023); the revised US HSR form (Feb 2025); the UK Takeover Code for public deals; TUPE for employees. No mention of accretion/dilution or W&I insurance.
- **Issues:**
  - No synergy realism guidance. Revenue synergies are systematically over-estimated and should be haircut.
  - No integration framing (Day 1, the 100-day plan, clean teams and gun-jumping risk).
- **Suggestions:**
  - Add an opening question set: "Buy, build or partner?", "What specifically are we buying: customers, tech, people, licences?", "What would make us walk away?"
  - Add a deal thesis one-pager, a synergy table with confidence and timing, a red-flag due diligence checklist, and an integration archetype choice (absorb, preserve, symbiosis — Haspeslagh and Jemison).
  - Red-team checks: winner's curse, culture clash, key-person departure, gun-jumping.
- **Recommendation:** rewrite-to-template — valuable topic; add regime specifics and synergy discipline.

### mermaid-diagrams.md
- **Score:** 4/5
- **Lines:** 332  **Format:** playbook
- **Overlap:** context-diagram.md (partial); none substantial
- **Accuracy:** Several syntax errors:
  - `linkStyle 1 stroke:#blue` and `stroke:#red` are invalid colours; use `blue`/`red` or hex.
  - The class-diagram list says `..>` means "Implementation". `..>` is dependency; realisation is `..|>`.
  - The "Markdown Integration" example nests a ```` ```mermaid ```` fence inside a ```` ```markdown ```` fence, which closes the outer block early. Use 4-backtick or `~~~` outer fences.
  - In `actor User as "End User"` the quotes will likely render literally.
  - It says multi-word labels must be quoted, which overstates the rule (spaces are fine inside `[...]`).
  - Missing diagram types: `mindmap` and `quadrantChart`, the two most useful for brainstorming. Also missing: `journey`, `xychart-beta`, `sankey-beta`, `block-beta`, `C4Context`, `architecture-beta`, `kanban`.
  - Timeline, Gantt and pie are listed with no syntax.
- **Issues:**
  - Duplicate H1 and Purpose block (lines 1–4 repeated at 6–9).
  - Strong on syntax safety, weak on deciding which diagram fits a brainstorming output.
  - The "Collaborative Diagramming" and "Team Standards" sections are generic filler.
- **Suggestions:**
  - Fix the colour, relationship and nested-fence bugs.
  - Add short, valid examples for `mindmap` (idea trees), `quadrantChart` (2×2 prioritisation), `timeline`, `gantt`, `journey` and `pie`.
  - Add a "brainstorm output → diagram" table: options tree → mindmap; impact/effort → quadrantChart; stakeholders → flowchart LR with subgraphs; roadmap → timeline; causal loops → flowchart with labelled edges.
  - Cut the collaboration and version-control sections.
- **Recommendation:** keep-polish — best file in the chunk and genuinely actionable; fix the syntax bugs and add brainstorming diagram types.

### microservices-architecture.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** software-architecture.md, technical-architecture.md, api-design.md, scalability-planning.md, devops-culture.md
- **Accuracy:** OpenTelemetry, the de facto tracing and metrics standard, is not mentioned; it lists Jaeger and Zipkin only. Docker Swarm is effectively legacy. "Ambassador" is now Emissary-ingress. Circuit breakers are listed under "load balancing" (a conflation).
- **Issues:**
  - Assumes microservices are the answer. It does not ask whether a modular monolith is better, which is the most valuable challenge question.
  - Missing Conway's Law / Team Topologies, the distributed-monolith anti-pattern, strangler-fig migration and DORA metrics.
- **Suggestions:**
  - Add a "should we?" decision checklist (team count, deploy independence need, ops maturity).
  - Add Event Storming / Context Mapping for finding boundaries, a strangler-fig migration plan, and the saga choreography-vs-orchestration choice.
  - Red-team checks: chatty services, shared database, synchronous call chains, distributed transactions, cost of observability.
  - Output: a context map and a service-dependency mermaid diagram.
- **Recommendation:** merge-into:software-architecture.md — or rewrite with a "monolith-first" challenge section.

### mobile-application-penetration-testing.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (T89)
- **Overlap:** web-application-penetration-testing.md, api-security-testing.md, network-penetration-testing.md (same skeleton)
- **Accuracy:** It says "OWASP Mobile Security Testing Guide Compliance". The current pairing is OWASP MASVS v2 (requirements) and MASTG (testing), plus MASWE; the MSTG is a guide, not something to comply with. The OWASP Mobile Top 10 was updated in 2024 and is not cited by year. No tools are named (Frida, objection, MobSF, jadx, Burp). Android SafetyNet has been replaced by the Play Integrity API. Only HIPAA is named, which is US-centric.
- **Issues:**
  - Broken bold artefact: `**Data Storage and Cryptography':`; "Specialized" (US spelling).
  - No scoping questions or rules of engagement, which is where brainstorming a pentest actually starts.
- **Suggestions:**
  - Add a MASVS-category test plan table (STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY).
  - Add scoping questions: "Which builds (debug or release)?", "Is jailbreak/root detection in scope?", "Is the backend API in scope?", "Rooted device available?"
  - Add a tool list per phase and a certificate-pinning bypass decision.
  - Output: a test-coverage matrix and a finding severity template (CVSS v4.0).
- **Recommendation:** rewrite-to-template — consider merging all *-penetration-testing files into one scoping playbook with per-target appendices.

### network-effect-analysis.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (T152)
- **Overlap:** platform-strategy.md, game-theory-applications.md (network games), revenue-model-design.md
- **Accuracy:** Nothing incorrect, but it implies Metcalfe-style "exponential value" without caveat (Odlyzko's critique). It omits the NFX network effects map (16 types), Andrew Chen's "Cold Start Problem" (atomic network, tipping point, escape velocity, ceiling, moat), and the distinction between local and global network effects. It overstates data network effects. DMA gatekeeper rules are relevant but absent.
- **Issues:**
  - Most of the file covers graph metrics (centrality, clustering), which rarely helps a business brainstorm.
  - It does not cover the chicken-and-egg problem, multi-homing, disintermediation/leakage or negative network effects (congestion, spam).
  - "referral programs" (US spelling).
- **Suggestions:**
  - Add a network-effect type classifier (direct, two-sided, data, social, protocol) with a strength test: "Does the product get better for user A when user B joins? Measurably?"
  - Add cold-start moves: single-player mode, subsidise the hard side, constrain geography or niche.
  - Red-team checks: multi-homing cost, leakage, saturation and quality decay.
  - Output: a network-effect scorecard and a flywheel mermaid diagram.
- **Recommendation:** merge-into:platform-strategy.md — heavy overlap; keep the network-effects classifier.

### network-penetration-testing.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (T89)
- **Overlap:** wireless-network-penetration-testing.md, red-team-operations-planning.md, adversary-simulation-infrastructure.md, cloud-penetration-testing.md
- **Accuracy:** Typo: "ASP-REP roasting" should be AS-REP roasting. It omits AD CS abuse (ESC1–ESC15, the major internal attack path since 2021), BloodHound/attack-path analysis, NTLM relay and coercion (PetitPotam, etc.), and changed defaults (SMB signing required by default on Windows 11 24H2 / Server 2025). It names no methodology or schemes: PTES, OSSTMM, NIST SP 800-115, and the UK NCSC CHECK and CREST schemes. "Credential stuffing" is listed as an internal network technique, which is off-target.
- **Issues:**
  - Very little on rules of engagement, safety, or production-impact constraints. The ICS line ("safety-first") is the only mention.
  - Remediation guidance is generic. There is no mapping to attack paths to cut (tiered admin, LAPS, disabling LLMNR/NBT-NS).
  - "utilization", "unauthorized" (US spellings).
- **Suggestions:**
  - Add a scoping and ROE question set: assumed-breach vs external start, in and out of scope, testing windows, deconfliction contact.
  - Add an attack-path checklist (AD CS, Kerberos delegation, ACL abuse, relay) mapped to MITRE ATT&CK.
  - Add a remediation-priority output: an attack-path graph where each node cut lists the control that blocks it.
  - Fix the AS-REP typo.
- **Recommendation:** rewrite-to-template — consider a merged pentest scoping playbook (network, wireless, mobile, web, cloud).

---

### operational-excellence.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** continuous-improvement.md, quality-assurance.md, workflow-optimisation.md, business-operations.md (lean, SPC, TQM and RCA bullets are repeated almost word for word in quality-assurance.md)
- **Accuracy:** No errors found. It lists the "seven wastes" correctly (TIMWOOD) but leaves out the widely used eighth waste, unused skills or talent.
- **Issues:**
  - It names the right tools (VSM, 5S, OEE, SPC, TPM, DMAIC by implication) but never says how to run them in a session. For example, it doesn't give the OEE formula (Availability × Performance × Quality) or how to draw a current-state value stream map.
  - The "Industry Applications" and "Technology Integration" sections (BPM, RPA, process mining) are directory filler with nothing Claude can act on.
  - It has no opening questions. Nothing asks for the user's volume or variability, the constraint, or the metric they are judged on.
  - The "Advanced Features" section (AI, digital twin, IoT) is generic padding.
- **Suggestions:**
  - Add opening questions: "Where does work queue up?", "What is your takt time compared with cycle time?", "Which metric would your COO fire someone over?"
  - Give working steps for VSM (current state → waste tagging → future state), Theory of Constraints' five focusing steps, OEE decomposition, Gemba walk and A3 problem-solving.
  - Add idea-generation moves: walk the 8 wastes over a named process; for each step ask "eliminate, combine, re-sequence or simplify?" (ECRS); run a "what if demand doubled tomorrow?" stress test.
  - Add pitfalls: local optimisation upstream of the bottleneck; tool-led lean without leader standard work; KPI gaming; automating a broken process (RPA).
  - Output shapes: a VSM in a mermaid flowchart, an A3 one-pager, a bottleneck table.
- **Recommendation:** rewrite-to-template. The right concepts are named, but there is no method attached to them.

### organisational-design.md
- **Score:** 1/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** agentic-organisation-design.md, workforce-planning.md, cultural-transformation.md, change-management-psychology.md
- **Accuracy:** It cites no frameworks at all, so there is nothing to be wrong. That absence is the problem. Spelling is mixed ("training programs", "pilot programs").
- **Issues:**
  - It doesn't name a single real org-design framework: no Galbraith Star, McKinsey 7S, Team Topologies, span-and-layers analysis, or RAPID/RACI decision rights.
  - Sections like "API-Based Structures" and "Dynamic Structure Optimisation" are buzzword output with no meaning in practice.
  - "Agile Organisations: Matrix structures" conflates two different models.
  - It is the worst file in the chunk for broken bold (`**Strategic Alignment":` and many more).
- **Suggestions:**
  - Add opening questions: "Which decisions are slow or contested today?", "What is the strategy this structure must serve?", "What is the current span of control and number of layers?", "What can't you change (unions, regulators, a founder's role)?"
  - Add frameworks with steps: Galbraith Star (strategy → structure → processes → rewards → people), design criteria plus option scoring, Team Topologies (stream-aligned, platform, enabling and complicated-subsystem teams, plus interaction modes), and a RAPID decision-rights matrix.
  - Add moves: draw three alternative structures (functional, divisional, matrix or product) and score each against design criteria; apply Conway's Law in reverse.
  - Add pitfalls: designing around current incumbents; matrix without decision rights; reorg as a substitute for strategy; ignoring the informal network (ONA).
  - Output shapes: a design-criteria scoring table, a RAPID grid, a mermaid org chart.
- **Recommendation:** rewrite-to-template. There is currently nothing in it that Claude can use.

### partnership-development.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** strategic-partnerships.md (near duplicate: same three-phase structure and the same categories), vendor-management.md, platform-strategy.md
- **Accuracy:** No errors found. "Blockchain-Based Partnership Management" and "IoT-Enabled Partnership Integration" are filler.
- **Issues:**
  - It largely duplicates strategic-partnerships.md, so the router could load either one, or both and waste context.
  - It names no partnership frameworks (alliance lifecycle, partner fit scoring, give/get analysis).
  - The 120/150/90-minute phase timings are arbitrary.
- **Suggestions:** Fold the material into strategic-partnerships.md, adding (a) a give/get table for each party, (b) a partner-fit scorecard (strategic, operational, cultural, financial), (c) alliance-type selection (licence, co-sell, JV, equity stake) by control versus commitment, and (d) an exit/divorce clause brainstorm.
- **Recommendation:** merge-into:strategic-partnerships.md. It is a duplicate topic.

### physical-security-assessment.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** social-engineering-assessment.md (tailgating, badge cloning), red-team-operations-planning.md
- **Accuracy:**
  - The healthcare section cites only HIPAA, which is US-only. There is no UK or EU reference: NPSA (CPNI was renamed NPSA in March 2023), the ISO/IEC 27001:2022 Annex A 7.x physical controls, or LPS 1175 / EN 1627 resistance ratings.
  - "ASIS International Guidelines Compliance" is vague. Name ASIS/ANSI PAP or PSC and the ASIS Physical Security Professional body of knowledge.
  - Spelling is mixed ("Defense", "Specialized", "centralized").
- **Issues:**
  - It doesn't cover authorisation and legal scope beyond a passing mention. The Coalfire / Dallas County 2019 arrests are the standard lesson on signed scope, emergency contacts and a "get out of jail" letter.
  - It names CPTED but doesn't apply it (natural surveillance, access control, territorial reinforcement, maintenance).
  - The "Success metrics" are tautologies ("Effective evaluation of … effectiveness").
- **Suggestions:**
  - Add Deter-Detect-Delay-Respond with timing logic: adversary task time against response time (Garcia's PPS design and evaluation, design-basis threat).
  - Add opening questions on assets, the adversary profile, guard response time and legal scope.
  - Add moves: walk the attack path from the car park to the crown-jewel room; list a bypass for each layer; work out where 125 kHz proximity cards or REX sensors are in use.
  - Output shapes: a layered-defence table, a mermaid attack-path diagram, a scoping/RoE checklist.
- **Recommendation:** rewrite-to-template. The domain is useful, but the file is generic and US-centric.

### platform-strategy.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** network-effect-analysis.md, digital-markets-act.md, revenue-model-design.md, api-design.md
- **Accuracy:**
  - It doesn't mention platform regulation: the EU DMA gatekeeper obligations (applying since March 2024), the DSA, or the UK DMCC Act 2024 "strategic market status" regime.
  - "Metaverse Integration" and "Quantum Computing Ready" are dated hype.
- **Issues:**
  - It omits the platform classics: chicken-and-egg/cold-start, which side to subsidise, take-rate setting, multi-homing and disintermediation (leakage).
  - It has no reference to Parker/Van Alstyne/Choudary, Eisenmann, or Andrew Chen's "Cold Start Problem" atomic network.
  - Half the file is technology-stack filler (microservices, serverless, SDKs).
- **Suggestions:**
  - Add opening questions: "Who are the sides?", "Which side is harder to get?", "What is the core interaction?", "Why wouldn't users transact off-platform?"
  - Add frameworks: the core-interaction canvas (participants, value unit, filter), subsidy-side logic, atomic-network sizing, and a governance ladder (curation versus openness).
  - Add pitfalls: liquidity measured as users rather than matches; take rates that are too high and drive leakage; regulatory exposure once a platform reaches scale.
  - Output shapes: a platform canvas table, and a mermaid diagram of the interaction loop.
- **Recommendation:** rewrite-to-template.

### portfolio-management.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** innovation-pipeline.md, technology-roadmapping.md, merger-and-acquisition-analysis.md, financial-modelling-stress-testing.md
- **Accuracy:**
  - It mixes up investment portfolio management (Sharpe ratio, smart beta, hedging and derivatives, efficient frontier) with corporate, product and project portfolio management.
  - Applying modern portfolio theory to R&D projects is misleading without heavy caveats.
  - It doesn't cite the PMI Standard for Portfolio Management or AXELOS MoP.
- **Issues:**
  - The investment-advice content (smart beta, DeFi/crypto, derivatives) is out of scope for a brainstorming partner and carries regulatory and advice risk.
  - It names no corporate portfolio tools: BCG growth-share, GE-McKinsey nine-box, McKinsey Three Horizons, the 70/20/10 innovation ambition matrix, Stage-Gate kill criteria.
  - The closing "Future-Ready" section with "Quantum-Enhanced Optimisation" is padding.
- **Suggestions:**
  - Narrow scope to strategic, product and project portfolios.
  - Add opening questions: "What is the unit in the portfolio?", "What is the constraint (cash, people, attention)?", "What gets killed today and by whom?"
  - Add a balance check by horizon, risk and strategic theme, and a "zombie project" kill review.
  - Output shapes: a bubble-chart spec (risk × reward × size) and a horizon-allocation table.
- **Recommendation:** rewrite-to-template. Scope it to corporate, product and project portfolios and drop the investment-management content.

### pricing-strategies.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** advanced-pricing-strategy.md (same topic), revenue-model-design.md, yield-optimisation.md
- **Accuracy:**
  - It doesn't cover current pricing law. Relevant items:
    - The UK DMCC Act 2024 drip-pricing ban (consumer provisions in force April 2025).
    - The EU Omnibus Directive's prior-price rule for discount claims.
    - The US FTC rule on unfair or deceptive fees (live events and short-term lodging, effective May 2025).
    - Scrutiny of algorithmic and "surveillance" pricing (FTC 6(b) study, and RealPage-style algorithmic collusion cases).
  - "Individual Customer Pricing" and "Automated Competitive Response" are presented with no legal or fairness caveat.
- **Issues:**
  - It doesn't name any willingness-to-pay methods: Van Westendorp, Gabor-Granger, conjoint/MaxDiff.
  - It doesn't name any packaging frameworks: Good-Better-Best, value metric selection, fences.
  - "Blockchain Pricing" and "IoT-Enabled Pricing" are filler.
  - The heaviest density of broken bold in the chunk.
- **Suggestions:**
  - Merge with advanced-pricing-strategy.md, and add:
    - Value-metric brainstorming ("what scales with the customer's value?").
    - A price-fence list.
    - A Van Westendorp script.
    - An EVC (economic value to customer) build.
    - A price-change comms checklist.
  - Add pitfalls: discounting without price-waterfall visibility; anchoring on cost; per-seat pricing for AI products.
- **Recommendation:** merge-into:advanced-pricing-strategy.md. It is a duplicate topic.

### product-development.md
- **Score:** 3/5
- **Lines:** 81  **Format:** conversational
- **Overlap:** product.md (near duplicate: same process text, same "Product Strategy Questions"), product-roadmap-planning.md
- **Accuracy:** No errors found. "Agile, Scrum, Kanban" treats Scrum and Kanban as alternatives to Agile rather than implementations of it (minor).
- **Issues:**
  - The "doesn't cover" list points to skill names ("Technical Architecture Brainstorming") rather than filenames. strategic-planning.md uses filenames correctly.
  - Its four strategy questions are generic, and the framework list is just three names with no method.
  - It is short and doesn't add anything that product.md lacks.
- **Suggestions:**
  - Fold its scope and conversation rules into product.md.
  - Turn the cross-references into `→ technical-architecture.md` style links.
- **Recommendation:** merge-into:product.md. It is a strict subset of product.md.

### product-roadmap-planning.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** product.md, product-development.md, technology-roadmapping.md
- **Accuracy:** Roadmunk has been part of Tempo since 2021 and is now sold as Tempo Strategic Roadmaps. Otherwise the tool list (Aha!, ProductPlan, Jira) is fine but is padding.
- **Issues:**
  - It doesn't mention modern roadmap formats: Now/Next/Later, outcome-based roadmaps, or Torres's opportunity solution tree.
  - It never names a prioritisation framework despite a "Feature Prioritisation Frameworks" heading. RICE, Kano and WSJF are all absent here, although product.md has them.
  - The "Industry Applications" section (automotive, medical device roadmaps) is generic.
- **Suggestions:**
  - Move the roadmap-specific moves into product.md: Now/Next/Later with confidence levels; themes mapped to outcomes; a dependency map; a "what we are not doing" list; a stakeholder-specific roadmap view (exec, sales, engineering).
  - Add pitfalls: date-driven feature lists; roadmaps used as commitments to sales.
- **Recommendation:** merge-into:product.md, as a roadmap section.

### product.md
- **Score:** 3/5
- **Lines:** 173  **Format:** playbook
- **Overlap:** product-development.md, product-roadmap-planning.md, user-research.md, lean-startup-methodology.md
- **Accuracy:**
  - The sample roadmap is hard-coded to Q1–Q4 2026, which is already in the past.
  - The priority-score table gives scores (8.5, 7.2…) with no formula, so it models arbitrary scoring.
  - The Kano labels (Basic/Performance/Excitement) are acceptable but leave out the Indifferent and Reverse categories.
- **Issues:**
  - It tells Claude to write `docs/product/YYYY-MM-DD-<product>-strategy.md`, which is an unrequested side effect for a brainstorming reference.
  - "Agile vs Waterfall vs hybrid" is dated framing for most product teams.
  - It is the best structured product file but lacks discovery techniques.
- **Suggestions:**
  - Make it the product hub. Absorb product-development.md and product-roadmap-planning.md.
  - Add JTBD interview prompts, an opportunity solution tree, a North Star metric with input metrics, and a pre-mortem.
  - Use relative quarters ("Q+1") in templates.
  - Show the RICE formula ((Reach × Impact × Confidence) / Effort) in the matrix.
- **Recommendation:** keep-polish, and make it the consolidation target for the product files.

### quality-assurance.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** operational-excellence.md, root-cause-analysis.md, continuous-improvement.md, iso-standards-compliance.md, user-testing.md
- **Accuracy:**
  - The ISO 9001 revision was scheduled for publication in 2026 (ISO 9001:2026, with a three-year transition), so check whether it is out and reference it.
  - Medical devices: the US FDA QMSR, which incorporates ISO 13485:2016, took effect on 2 February 2026. It should be named.
  - It should cite ISO/IEC 25010:2023 for software quality attributes.
- **Issues:**
  - It blends software testing and manufacturing or service QMS without telling them apart.
  - It names cost of quality (prevention/appraisal/failure) correctly but gives no method for it, and none for FMEA, poka-yoke or 8D.
  - "Self-Healing Quality Systems" and "Blockchain Quality Traceability" are filler.
- **Suggestions:**
  - Split the content, or route software testing to a dedicated test-strategy section with the test pyramid or trophy, shift-left, risk-based test matrices and DORA metrics.
  - Add PFMEA (RPN or AP per the AIAG-VDA 2019 handbook), an APQP/PPAP outline, and a control-plan template.
  - Add opening questions: "What escaped to customers last quarter?", "Where is inspection doing what design should?"
- **Recommendation:** split. Software QA and QMS/manufacturing quality need different playbooks.

### react-security-architecture.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** secure-web-development.md, express-security-architecture.md, flask-security-architecture.md, web-application-penetration-testing.md
- **Accuracy:**
  - The file is stuck on the Pages Router (`getServerSideProps`/`getStaticProps`) and webpack.
  - It leaves out App Router security: Server Components, Server Actions (which are public POST endpoints), the `server-only` package, the taint APIs, and `NEXT_PUBLIC_` env leakage.
  - It doesn't mention the major 2025 incidents:
    - CVE-2025-29927, the Next.js middleware authorisation bypass via `x-middleware-subrequest` (March 2025).
    - The critical React Server Components RCE, CVE-2025-55182 (December 2025).
  - Create React App was deprecated in February 2025.
- **Issues:**
  - "Use appropriate React patterns to prevent XSS through dangerouslySetInnerHTML alternatives" is vague. It should name DOMPurify, `javascript:`/`data:` URL sinks in `href`, and CSP nonces with strict-dynamic.
  - It doesn't cover token storage (httpOnly cookies versus localStorage), and it frames Redux state as a "security" boundary when the client is never trusted.
  - The success metrics are not measurable.
- **Suggestions:**
  - Add a React/Next threat checklist: SSR data over-exposure in props; middleware-only auth; Server Action input validation; open redirects; supply chain (npm, lockfiles, provenance).
  - Add opening questions: "Pages or App Router?", "Where is auth enforced: middleware, route or data layer?"
  - Output shape: a trust-boundary diagram (browser / edge / server / DB) in mermaid.
- **Recommendation:** rewrite-to-template. Alternatively, merge it with the Express and Flask files into secure-web-development.md as framework sections.

### red-team-operations-planning.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** adversary-simulation-infrastructure.md, social-engineering-assessment.md, physical-security-assessment.md, threat-intelligence-operations.md
- **Accuracy:**
  - It doesn't mention regulated threat-led testing:
    - TIBER-EU (framework updated in 2025 to align with DORA).
    - DORA TLPT (RTS in force 2025).
    - The UK's CBEST and STAR-FS.
    - Purple-teaming practice.
  - It doesn't pin a MITRE ATT&CK version. ATT&CK is versioned roughly twice a year, so it should say "use the current version" or name one.
  - "Healthcare: HIPAA" is US-only.
- **Issues:**
  - "Detection Evasion Success" as a success metric inverts the value of the exercise. The deliverable is detection gaps and response lessons, not stealth.
  - It doesn't cover a white cell, a trusted agent, deconfliction or "leg-up" (assumed breach) scenarios.
  - It makes no mention of safety and abort criteria beyond one line.
- **Suggestions:**
  - Add a planning checklist: objectives (crown jewels); a threat profile from CTI; ATT&CK-mapped TTPs; RoE; white team and deconfliction contacts; abort criteria; data-handling rules; purple-team replay.
  - Add opening questions: "What would a regulator or board accept as evidence?", "Assumed breach or full chain?"
  - Output shapes: an attack-tree mermaid diagram, a TTP-to-detection matrix.
- **Recommendation:** rewrite-to-template.

### regulatory-technology.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** gdpr-compliance-frameworks.md, dora-resilience.md, eu-ai-act-compliance.md, governance-frameworks.md
- **Accuracy:**
  - "Basel III compliance" is dated. The current work is Basel 3.1 / the final Basel III reforms: EU CRR3 applied from January 2025 with FRTB delayed, and UK implementation was pushed to 1 January 2027.
  - It doesn't mention the EU AML package: AMLA, operational from 2025, and the AMLR applying from July 2027.
  - It also misses DORA (applying since 17 January 2025), MiCA, the EU AI Act as a compliance driver, and SupTech.
  - "HIPAA compliance automation" is the only health regime it cites.
- **Issues:**
  - Every bullet is "Create X including A, B and C" with no decision logic.
  - It has no build-or-buy or vendor-evaluation framework, which is the real RegTech question.
  - "Self-adapting compliance systems" and "automatic compliance correction" overstate what is safe or acceptable to regulators. Explainability and model risk (SR 11-7, PRA SS1/23) are missing.
- **Suggestions:**
  - Add opening questions: "Which obligation hurts most today: volume, change rate or evidence?", "Which regulator, and what is its stance on AI?"
  - Add a regulatory-obligations register to control mapping, an alert-to-SAR funnel with false-positive economics, and a RegTech vendor scorecard.
  - Add pitfalls: black-box models in AML; reg-change feeds without ownership.
- **Recommendation:** rewrite-to-template, with current regulatory anchors.

### revenue-model-design.md
- **Score:** 1/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** pricing-strategies.md, advanced-pricing-strategy.md, platform-strategy.md, business-case-development.md
- **Accuracy:**
  - "Decentralised Finance Integration … lending, staking and yield generation" is risky advice with no caveats.
  - "International Tax Optimisation" ignores the OECD Pillar Two 15% minimum tax (in force from 2024).
  - It mentions revenue recognition but doesn't name IFRS 15 or ASC 606.
- **Issues:**
  - It names no revenue or business-model pattern libraries: St Gallen Business Model Navigator (55 patterns), Business Model Canvas revenue streams, razor/blade, freemium conversion maths.
  - It has no unit-economics guidance: LTV:CAC, payback, NRR/GRR, contribution margin, Rule of 40.
  - It has a high density of broken bold, and "Blockchain", "Community" and "Sustainability-Linked" revenue are filler.
- **Suggestions:**
  - Rewrite it as a monetisation-pattern explorer. Have Claude list 10 candidate models from the pattern library, then score each on fit, defensibility, cash timing and unit economics.
  - Add opening questions: "Who pays and who uses?", "What is the value metric?", "When does cash arrive relative to cost?"
  - Output shape: a revenue-model comparison table.
- **Recommendation:** rewrite-to-template. It is the weakest commercial file in the chunk.

### risk-management-frameworks.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** dynamic-risk-assessment.md, coso-framework.md, governance-frameworks.md, iso-standards-compliance.md, financial-modelling-stress-testing.md
- **Accuracy:**
  - The file is titled "Frameworks" but names none: ISO 31000:2018, COSO ERM 2017, the IIA Three Lines Model (2020), FAIR, NIST SP 800-30, bow-tie.
  - It doesn't mention the UK Corporate Governance Code 2024 Provision 29 (material-controls declaration, for periods from 1 January 2026).
  - "Sharpe ratios" is out of place in an ERM performance section.
- **Issues:**
  - It never covers risk appetite versus tolerance versus capacity in a usable form.
  - It has no qualitative method (likelihood × impact heatmap and its known flaws) and no quantitative one (Monte Carlo, FAIR loss magnitude).
  - "Quantum Risk Computing" is filler.
- **Suggestions:**
  - Add a framework chooser: ISO 31000 for process, COSO ERM for strategy and performance integration, FAIR for cyber quantification.
  - Add idea-generation moves: a pre-mortem, a bow-tie per top risk, a "risk-of-the-strategy" review.
  - Add pitfalls: heatmap false precision; registers with no owners; mixing causes, events and consequences in risk statements.
  - Output shapes: a risk register with cause → event → consequence columns, a bow-tie diagram.
- **Recommendation:** rewrite-to-template.

### root-cause-analysis.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** troubleshooting-and-problem-solving.md, continuous-improvement.md, quality-assurance.md, incident-response-strategy.md
- **Accuracy:** The healthcare section describes classic RCA. NHS England has replaced the Serious Incident Framework with PSIRF (Patient Safety Incident Response Framework, rolled out 2022–24), which favours a systems approach (SEIPS, after-action reviews) over RCA. The file should say so.
- **Issues:**
  - It names 5 Whys, Fishbone and FTA but gives no procedure and none of their known failure modes. 5 Whys has single-path bias and stops at "human error".
  - It doesn't mention Kepner-Tregoe IS/IS-NOT, 8D, change analysis, barrier analysis, the Swiss-cheese model, Apollo/RealityCharting, or blameless postmortems in software and SRE.
  - The "AI-Enhanced Investigation" section is filler.
- **Suggestions:**
  - Add a step-by-step run sheet: problem statement → timeline → IS/IS-NOT → cause tree → verify with evidence → corrective/preventive actions with an effectiveness check.
  - Add red-team prompts: "Is 'human error' a cause or a symptom?", "Would this action have prevented the last three similar incidents?"
  - Output shapes: a fishbone in mermaid, a 5-Whys tree with branching, an 8D report skeleton.
- **Recommendation:** rewrite-to-template. It is high value once methods are added.

### scalability-planning.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** software-architecture.md, microservices-architecture.md, technical.md, cloud-migration.md, workforce-planning.md
- **Accuracy:** No outright errors. "5G" and "Quantum Computing Integration" are padding. Spelling is mixed ("Modernizing", "organizational").
- **Issues:**
  - It names no scaling laws or models: Amdahl's law, the Universal Scalability Law, Little's Law, the AKF scale cube, Theory of Constraints.
  - It doesn't separate technical scaling from organisational and business scaling, although it lists both.
  - It has lowercased-artefact headings ("Performance Monitoring and optimisation").
- **Suggestions:**
  - Add opening questions: "What breaks first at 10× load: database, people or process?", "What is the cost curve per unit as volume grows?"
  - Add a moves section: a 10×/100× thought experiment across tech, ops, support and finance; bottleneck hunting; the scale cube's X, Y and Z axes.
  - Add pitfalls: premature microservices; scaling before product-market fit; ignoring FinOps unit cost.
  - Output shape: a constraint table with columns for dimension, current limit, breaking point, mitigation and lead time.
- **Recommendation:** rewrite-to-template.

### scenario-modelling.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** strategic-foresight.md (heavy), forecasting-and-prediction-models.md, financial-modelling-stress-testing.md, trend-analysis.md
- **Accuracy:**
  - The climate scenarios section doesn't name NGFS scenarios or the IPCC SSPs.
  - "MESA" (the Python agent-based modelling library) is spelled Mesa.
  - It mixes up exploratory scenarios (intuitive logics, where assigning probabilities is deliberately avoided) and probabilistic forecasting without flagging the tension.
- **Issues:**
  - It doesn't cover the Shell/GBN 2×2 method, Schwartz's steps, morphological analysis, cross-impact analysis, or Robust Decision Making / signposts.
  - It has no guidance on choosing the two critical uncertainties (high impact and high uncertainty), and no scenario naming or narrative craft.
  - The tool list (@RISK, Vensim, NetLogo) is the only concrete content.
- **Suggestions:**
  - Add the 2×2 procedure step by step: focal question → driving forces → rank by impact and uncertainty → choose two axes → four narratives → implications → signposts.
  - Add a Monte Carlo section for quantitative variants.
  - Draw the boundary with strategic-foresight.md explicitly: foresight covers scanning and horizons; this file covers building and testing scenarios.
  - Output shapes: a 2×2 matrix, a signpost table, a tornado-chart spec.
- **Recommendation:** rewrite-to-template, and de-duplicate against strategic-foresight.md.

### secure-web-development.md
- **Score:** 3/5
- **Lines:** 91  **Format:** capability-list
- **Overlap:** react-security-architecture.md, express-security-architecture.md, flask-security-architecture.md, api-security-testing.md, web-application-penetration-testing.md
- **Accuracy:**
  - "OWASP Top 10" is unversioned. The 2025 edition reorganised the list: Software Supply Chain Failures and Mishandling of Exceptional Conditions were added, and SSRF was folded into Broken Access Control.
  - It doesn't mention OWASP ASVS 5.0 (May 2025), NIST SSDF SP 800-218, or the EU Cyber Resilience Act (vulnerability reporting from September 2026).
  - "Output encoding (… SQL)" is wrong guidance. SQL needs parameterisation, not encoding.
- **Issues:**
  - "Use UUIDv4 to prevent enumeration" invites security by obscurity. It needs a line that IDs are never the access control.
  - It has the most concrete security principles in the chunk (IDOR, CSRF/SameSite, fail-secure) but no opening questions or output shapes.
  - It doesn't cover the supply chain (SBOM, lockfiles, SLSA) or auth (passkeys/WebAuthn, MFA).
- **Suggestions:**
  - Add opening questions on stack, tenancy model, data sensitivity and where authorisation is enforced.
  - Add a STRIDE-per-component threat-modelling move.
  - Map to OWASP Top 10:2025 and the ASVS level.
  - Make it the hub for the React, Express and Flask files.
- **Recommendation:** keep-polish. It is the most usable security file in this chunk and could become the hub.

### security-operations-center.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** incident-response-strategy.md, cyber-threat-hunting.md, threat-intelligence-operations.md, vulnerability-management-strategy.md
- **Accuracy:**
  - It doesn't cite NIST CSF 2.0 (February 2024, which added Govern), ISO/IEC 27035-1/-2:2023, NIST SP 800-61r3 (April 2025, realigned to CSF 2.0), SOC-CMM, or MITRE's "11 Strategies of a World-Class Cybersecurity Operations Center".
  - The filename uses US spelling ("center") while the title uses "Centre".
- **Issues:**
  - It has no metrics such as MTTD, MTTR, dwell time, false-positive rate or ATT&CK coverage, despite a metrics section.
  - It takes the L1/L2/L3 tier model as given. It doesn't discuss detection-as-code (Sigma), alert-fatigue economics, AI-assisted triage, or the build, buy or hybrid (MDR) choice.
  - "Intelligence Community SOC" and "Military SOC" bullets are filler.
- **Suggestions:**
  - Add opening questions: "In-house, MDR or hybrid?", "What are your log sources and their retention?", "Who is on call at 3am?"
  - Add an ATT&CK coverage heatmap exercise, a use-case backlog prioritisation method, and a staffing model (24×7 needs roughly 10–12 FTE per seat).
  - Rename the file to security-operations-centre.md to match house style.
- **Recommendation:** rewrite-to-template.

### social-engineering-assessment.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list
- **Overlap:** physical-security-assessment.md, red-team-operations-planning.md, training-and-development.md
- **Accuracy:**
  - It doesn't cover current attack patterns: help-desk impersonation and MFA-reset fraud (Scattered Spider, including the 2025 UK retail breaches), MFA fatigue, and deepfake voice and video. The Arup case is the best-known: about US$25m lost in 2024.
  - It doesn't cite Cialdini, whose principles now number seven with Unity added in 2021.
  - "NIST Cybersecurity Framework Human Element Integration" isn't a real methodology.
- **Issues:**
  - It has no ethics or legal guidance. UK NCSC advises against punitive "gotcha" phishing, and running these tests raises employee-data (GDPR) and consent issues.
  - "Personalised awareness based on individual susceptibility" has privacy and HR implications that the file ignores.
  - The metrics favour susceptibility and click rate over the more useful report rate and time-to-report.
- **Suggestions:**
  - Add an RoE and ethics checklist: no lures about pay, health or bonuses; aggregate rather than named reporting; works-council or HR sign-off.
  - Add a pretext brainstorming grid (channel × pretext × target role × control tested).
  - Add a help-desk identity-verification test plan.
  - Output shape: a campaign matrix with columns for channel, pretext, control under test and success signal.
- **Recommendation:** rewrite-to-template, with an ethics section.

### social-media-analytics.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** competitive-intelligence.md, trend-analysis.md, brand-crisis-management.md, customer-experience.md
- **Accuracy:**
  - "Twitter" should be X (renamed July 2023). Its API is now heavily paywalled.
  - It omits Threads, Bluesky and Reddit, and the TikTok US ownership restructuring.
  - Meta CrowdTangle shut down in August 2024 (replaced by the Meta Content Library).
  - Hootsuite Insights has been rebranded as Hootsuite Listening.
  - It doesn't mention the DSA Article 40 researcher data access (delegated act adopted July 2025) or the GDPR limits on scraping.
- **Issues:**
  - It doesn't name any measurement frameworks: Barcelona Principles 3.0, the AMEC Integrated Evaluation Framework, or outputs → outcomes → impact.
  - It treats sentiment analysis as reliable, with no caveats on sarcasm, multilingual text, bots or sampling bias.
  - Vanity metrics (follower growth, virality) dominate.
- **Suggestions:**
  - Add opening questions: "What decision will this data change?", "Which platforms does your audience actually use?", "Owned or earned/listening?"
  - Add a metric hierarchy tied to business outcomes, a share-of-voice method, and a bot or inauthentic-activity check.
  - Output shape: a KPI tree and a listening query plan (keywords, exclusions, languages).
- **Recommendation:** rewrite-to-template.

### software-architecture.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** technical.md, technical-architecture.md, microservices-architecture.md, scalability-planning.md, api-design.md, data-architecture.md
- **Accuracy:** No outright errors. Spelling is mixed ("authorization"). It doesn't cite ISO/IEC 25010:2023 for quality attributes.
- **Issues:**
  - It lacks the core architecture toolkit: ATAM, quality-attribute scenarios, the C4 model, ADRs (architecture decision records), arc42, fitness functions, CAP/PACELC trade-offs, Conway's Law / Team Topologies.
  - It lists frameworks (React, Angular, AWS) as "technology integration", which is padding.
  - It is a third architecture file next to technical.md and technical-architecture.md, with no clear routing difference.
- **Suggestions:**
  - Merge into technical.md.
  - Add a trade-off move: "for each option, which quality attribute do we sacrifice?"
  - Add an ADR template, C4 context and container diagrams in mermaid, and a "modular monolith first?" challenge.
- **Recommendation:** merge-into:technical.md. Three architecture files is two too many.

### strategic-foresight.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** scenario-modelling.md (heavy), trend-analysis.md, forecasting-and-prediction-models.md, technology-roadmapping.md
- **Accuracy:** STEEP is expanded correctly. It doesn't cite core foresight sources: Voros's futures cone, Sharpe's Three Horizons, Inayatullah's Causal Layered Analysis, the Futures Wheel, Delphi, backcasting, or the UK Government Office for Science Futures Toolkit.
- **Issues:**
  - "Probable, possible, preferable" hints at the futures cone but doesn't use it.
  - "Prediction accuracy" as a foresight KPI misreads the discipline. Foresight is judged on decision usefulness, not accuracy.
  - "Quantum-Enhanced Scenario Modelling" and "Autonomous Foresight Systems" are filler.
- **Suggestions:**
  - Add moves: a weak-signal hunt (fringe sources, "what would have to be true"); a Futures Wheel from one signal; Three Horizons mapping of the user's business; CLA of a stated belief.
  - Add opening questions on time horizon and on "which assumption, if wrong, would hurt most?"
  - Output shapes: a signal register, a Three Horizons chart, a futures-cone sketch.
- **Recommendation:** rewrite-to-template, scoped to scanning and horizons. Leave scenario construction to scenario-modelling.md.

### strategic-partnerships.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** partnership-development.md (near duplicate), platform-strategy.md, vendor-management.md, merger-and-acquisition-analysis.md
- **Accuracy:** Tool names are roughly current. Crossbeam merged with Reveal in 2024 and is still branded Crossbeam. DocuSign is an e-signature product first rather than a CLM. The tool lists are low value anyway.
- **Issues:**
  - It duplicates partnership-development.md.
  - It names no alliance frameworks: Doz and Hamel, the give/get balance, alliance governance tiers, a partner-fit scorecard, JV versus licence versus equity selection.
  - The blockchain and "decentralised partnership ecosystems" section is filler.
- **Suggestions:**
  - Make this the single partnerships file.
  - Add opening questions: "What capability gap are you filling?", "Why wouldn't you build or buy it instead?", "What does the partner get?", "What ends the deal?"
  - Add moves: build/buy/partner/acquire framing; a partner long-list from adjacent value-chain positions; a pre-mortem on the alliance.
  - Output shapes: a partner scorecard, a give/get table, a governance RACI.
- **Recommendation:** rewrite-to-template, absorbing partnership-development.md.

### strategic-planning.md
- **Score:** 3/5
- **Lines:** 81  **Format:** conversational
- **Overlap:** market-entry-strategies.md, competitive-intelligence.md, strategic-partnerships.md, blue-ocean-strategy.md
- **Accuracy:** No errors found. Its cross-references use real filenames (product-development.md, technical-architecture.md, business-operations.md, commercial-strategy.md), which is good practice.
- **Issues:**
  - It names no frameworks: Playing to Win's cascade, Rumelt's kernel (diagnosis, guiding policy, coherent actions), Porter's five forces, VRIO, Ansoff, OKRs. "Strategic Analysis" lists activities only.
  - The opening questions are generic. "Where do you want to be in 3–5 years?" invites goals rather than strategy.
  - It is a good conversational shell but thin on content.
- **Suggestions:**
  - Add a Rumelt "bad strategy" check (fluff, goals posing as strategy, failing to face the challenge).
  - Add Playing to Win's "where to play / how to win" option generation, and a "what would have to be true" test for each option.
  - Add opening questions: "What is the crux challenge?", "What are you choosing not to do?"
  - Output shape: a strategy one-pager (diagnosis → policy → actions → OKRs).
- **Recommendation:** keep-polish. The shape is right; it needs named frameworks.

### supply-chain-optimisation.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** vendor-management.md, value-chain-analysis.md, operational-excellence.md, workflow-optimisation.md
- **Accuracy:**
  - It doesn't cover current supply-chain regulation and shocks:
    - The EU CBAM definitive period (from January 2026).
    - The EUDR, delayed again to December 2026 for large operators.
    - The EU Forced Labour Regulation (applies December 2027) and the US UFLPA.
    - CSDDD scope cuts under Omnibus I.
    - The 2025 US tariff shifts, and Red Sea routing disruption.
  - For pharma serialisation it should name the EU FMD and US DSCSA.
  - US spelling ("Fulfillment", "Defense", "serialization").
- **Issues:**
  - It names no supply-chain frameworks: SCOR (now SCOR Digital Standard), S&OP/IBP, the bullwhip effect, safety-stock and EOQ maths, ABC/XYZ segmentation, the Kraljic matrix, postponement.
  - Resilience gets no method: no stress test (time-to-recover / time-to-survive, after Simchi-Levi) and no multi-tier mapping.
  - "Quantum Computing Applications" and drone delivery are filler.
- **Suggestions:**
  - Add opening questions: "Where do you lose most: cost, service or working capital?", "Which single supplier would stop you in two weeks?"
  - Add moves: TTR/TTS by node; Kraljic positioning for spend categories; a postponement/decoupling-point brainstorm.
  - Output shapes: a network map in mermaid, a risk/TTS table, an S&OP calendar.
- **Recommendation:** rewrite-to-template.

### sustainability-frameworks.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list
- **Overlap:** impact-measurement.md, cleantech.md, green-technology-assessment.md, zero-waste-design.md, diversity-inclusion.md
- **Accuracy:**
  - SASB is presented as standalone. It is now maintained by the ISSB (IFRS Foundation).
  - It doesn't mention IFRS S1/S2 (2023) or TCFD's disbandment (October 2023, with monitoring passed to the ISSB).
  - CSRD/ESRS is absent. So are the 2025 Omnibus I "stop-the-clock" delay and the scope cuts that followed, the CSDDD, TNFD (2023), the EU Taxonomy and the GHG Protocol revisions.
  - "Carbon neutrality strategies" carry legal risk under the EU Empowering Consumers for the Green Transition Directive (applies from September 2026). It bans offset-based "carbon neutral" product claims and generic green claims.
  - Sustainalytics is a ratings provider, not an ESG data-management platform.
- **Issues:**
  - The framework names (SBTi, Ellen MacArthur, GRI, CDP) are listed without guidance on when to use each.
  - It has no double-materiality method, which is the core CSRD exercise.
  - The greenwashing risk (UK FCA anti-greenwashing rule, May 2024; CMA Green Claims Code) is absent.
- **Suggestions:**
  - Add a reporting-regime chooser by jurisdiction and company size: ISSB/UK SRS, CSRD after Omnibus, SEC/California SB 253/261.
  - Add a double-materiality workshop flow, a Scope 3 hotspot brainstorm by GHG Protocol category, an SBTi target-setting outline, and a claims-substantiation checklist.
  - Output shape: a materiality matrix and a decarbonisation lever table.
- **Recommendation:** rewrite-to-template. The topic changes fast, so it needs dated anchors.

---

### systems-thinking.md
- **Score:** 2/5
- **Lines:** 171  **Format:** capability-list
- **Overlap:** root-cause-analysis.md (leverage/root cause), scenario-modelling.md, cross-domain-analysis.md (partial)
- **Accuracy:** The named tools (Vensim, Stella, AnyLogic) and Meadows' leverage hierarchy are correct. "Quantum Systems Modeling" and "Cosmic and Universal Systems Perspective" are fluff rather than errors.
- **Issues:**
  - **Stray generation artefact at the end:** a "## Conclusion" section says "Congratulations! You have completed all 150 comprehensive brainstorming skills… one of the most comprehensive brainstorming skill collections ever assembled". This text is loaded into Claude's context whenever this file is routed, so it must go.
  - The file names the right concepts (causal loop diagrams, stocks and flows, delays, Meadows) but gives no steps for building a causal loop diagram (CLD) with the user. It also omits the system archetypes, which are the most generative tool in the domain.
  - The "Industry Applications" and "Advanced Features" sections (VR, AR, biometrics, "cosmic") contain nothing Claude can act on.
  - Heavy `**Title":` breakage: nearly every bullet after the first in each sub-section.
- **Suggestions:**
  - Add the system archetypes (Fixes that Fail, Shifting the Burden, Limits to Growth, Success to the Successful, Tragedy of the Commons, Escalation, Eroding Goals). Pair each with a diagnostic question and its typical leverage point.
  - Add a step-by-step CLD move: list variables as nouns that can rise or fall, draw links with +/- polarity, mark R/B loops, then mark delays. Use mermaid `graph LR` as the output shape.
  - Add the Iceberg model (events → patterns → structures → mental models) as the opening-question ladder. Map Meadows' 12 leverage points onto ranked intervention ideas.
  - Add soft-systems options: Checkland's SSM with CATWOE and rich pictures, Cynefin for "is this even a systems problem?", and Beer's Viable System Model (VSM) for organisational diagnosis.
  - Delete the Conclusion block and the Advanced Features section.
- **Recommendation:** rewrite-to-template. The core content is high-value for a brainstorming orchestrator but currently undeliverable, and the file contains an embarrassing artefact.

### talent-acquisition.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** workforce-planning.md (its first capability is "Strategic Workforce Planning"), diversity-inclusion.md, employee-engagement.md
- **Accuracy:**
  - The file presents AI resume screening as "reducing unconscious bias" and recommends "predictive analytics" for "cultural fit" with no regulatory caveat. AI used for recruitment and selection is **high-risk under the EU AI Act** (Annex III §4), with obligations due from August 2026 (subject to the proposed Digital Omnibus delay).
  - NYC Local Law 144 has required bias audits of automated employment decision tools (AEDTs) since July 2023.
  - "Cultural fit" scoring is a recognised bias vector.
- **Issues:**
  - No evidence base on selection validity. Structured interviews and work samples are the strongest predictors (Schmidt & Hunter 1998, revised by Sackett et al. 2022), yet the file gives them one generic bullet.
  - No hiring-process mechanics: role scorecard, interview loop design, calibration, debriefs, offer strategy.
  - "Industry Applications" lists job families without any distinct technique.
- **Suggestions:**
  - Add opening questions: Which role and what outcome in 12 months? What is the bottleneck (top-of-funnel, conversion, offer acceptance, quality)? What is the hiring volume and timeline? Which jurisdictions apply?
  - Add frameworks: outcome-based role scorecard (Smart's "Who" method), structured interview with an anchored rating scale, work-sample design, recruitment funnel conversion analysis, EVP canvas, and sourcing channel mix scored by quality-of-hire.
  - Add a pitfalls section: culture fit versus values/culture add, unvalidated AI screening (EU AI Act, NYC LL144, UK Equality Act 2010), and ignoring candidate drop-off by stage.
  - Output shapes: funnel table with stage conversion rates; interview plan matrix (competency × interviewer × question).
- **Recommendation:** rewrite-to-template. Narrow the file to hiring execution and move planning content to workforce-planning.md.

### technical-architecture.md
- **Score:** 3/5
- **Lines:** 81  **Format:** conversational
- **Overlap:** technical.md (near-duplicate: same title "Technical Architecture Brainstorming", same Process section word for word), software-architecture.md, microservices-architecture.md, scalability-planning.md
- **Accuracy:** No issues found (the content is generic).
- **Issues:**
  - Duplicates technical.md almost line for line in "Understanding the technical requirements", "Exploring architecture options" and "Conversation rules".
  - "What this doesn't cover" points to skill names that do not exist ("Product Development Brainstorming", "Commercial Strategy Brainstorming") rather than reference filenames.
  - Stray YAML frontmatter (`name: brainstorming-technical-architecture`).
  - Its frameworks are only a list of binary choices (monolith vs microservices, SQL vs NoSQL), with no way to decide between them.
- **Suggestions:**
  - Merge into technical.md and keep the "Lead with recommendation" and "Simplicity first" rules.
  - Fix cross-references to real filenames (product-development.md, commercial-strategy.md, business-operations.md, strategic-planning.md).
- **Recommendation:** merge-into:technical.md. It is a strict subset of that file.

### technical-networking.md
- **Score:** 3/5
- **Lines:** 534  **Format:** conversational (about 65% mermaid examples)
- **Overlap:** network-penetration-testing.md and wireless-network-penetration-testing.md (security side), cloud-migration.md (hybrid connectivity)
- **Accuracy:**
  - "RPVST+" should be "Rapid PVST+".
  - EIGRP is described as "Cisco-only". It has been published as informational RFC 7868 (2016), although it remains mostly Cisco in practice.
  - Some recommendations are dated:
    - Cisco ASA is listed as a current perimeter option. It is legacy; the successor is Cisco Secure Firewall/FTD.
    - "LTE/4G" is the only wireless WAN option; 5G fixed wireless access (FWA) is missing.
    - SD-WAN is presented without SASE/SSE, which is now the default framing for branch and remote access.
    - Wi-Fi 6E/7 and the 6 GHz band, where WPA3 is mandatory, are absent.
  - Mermaid problems:
    - The guidelines suggest `<-..->`, which is invalid syntax.
    - In the DMZ diagram, `FW2 --> Internal` creates an orphan node because the subgraph is titled "Internal Network" and has no id.
    - Example addressing is inconsistent: Branch 1 LAN 10.1.0.0/24 sits inside the Area 1 "10.1.0.0/16" used elsewhere.
- **Issues:**
  - Eleven fully worked mermaid diagrams (about 350 lines) dominate the context budget. They are reference art, not brainstorming moves.
  - "CCIE-level reasoning" is claimed, but there are no design heuristics: oversubscription ratios, failure domains, convergence targets, or addressing and summarisation plans.
  - Stray frontmatter; cross-references use non-existent skill names.
- **Suggestions:**
  - Cut the diagrams to two or three canonical ones (campus three-tier/collapsed core, hub-spoke/SD-WAN). Move the rest to mermaid-diagrams.md or drop them.
  - Add modern frames: spine-leaf/EVPN-VXLAN for data centres, SASE/SSE and ZTNA versus VPN, cloud networking (transit gateway / hub-spoke vWAN), and IPv6 dual-stack.
  - Add opening questions on failure domains, recovery time objective (RTO) per site, and the operational skill set (CLI versus controller-managed), plus a pitfalls list (STP sprawl, flat networks, asymmetric routing through stateful firewalls, MTU in overlays).
  - Fix the RPVST+ typo, the mermaid syntax and the vendor list.
- **Recommendation:** keep-polish. It is one of the few genuinely technical, actionable files, but it needs trimming and modernising.

### technical.md
- **Score:** 3/5
- **Lines:** 149  **Format:** conversational
- **Overlap:** technical-architecture.md (duplicate), software-architecture.md, microservices-architecture.md, api-design.md, cloud-migration.md
- **Accuracy:**
  - "Terraform, CloudFormation, ARM template selection": Microsoft now recommends Bicep over raw ARM templates.
  - Terraform moved to the BSL licence in 2023, which makes OpenTofu a live option.
  - The ADR, component-matrix and cost tables are filled with specific choices (PostgreSQL, Kong, RabbitMQ, £500 per month compute). These look like recommendations rather than placeholders.
- **Issues:**
  - Same H1 title as technical-architecture.md, so the router description ("general technical problem-solving") does not match the content.
  - Pre-filled example tables risk anchoring Claude on a specific stack.
  - "Break into logical components (200-300 words each)" is an arbitrary length rule.
  - Stray frontmatter.
- **Suggestions:**
  - Absorb technical-architecture.md and rename the H1 to match its routing role.
  - Add named frameworks:
    - C4 model as the diagram output (mermaid).
    - Architecture Decision Records (ADRs, Nygard format).
    - Quality-attribute scenarios / ATAM-lite for trade-offs.
    - AWS/Azure/GCP Well-Architected pillars as a checklist.
    - DORA four keys and SLOs/error budgets for operations.
  - Turn the example tables into empty templates with headings only.
  - Add a pitfalls section: premature microservices, distributed monolith, resume-driven tech choice, ignoring team cognitive load (Team Topologies).
- **Recommendation:** keep-polish. Make it the single technical/architecture hub and merge technical-architecture.md into it.

### technology-integration.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** api-design.md, microservices-architecture.md, data-architecture.md, cloud-migration.md
- **Accuracy:** Treats the enterprise service bus (ESB) as a current go-to with no caveat; event-driven, iPaaS and API-led integration have largely replaced it for new work. "Quantum Computing Preparation" is fluff. Broken bold: `**Risk Management:` has no closing marker.
- **Issues:**
  - Generic for any integration problem. It never helps choose between point-to-point, hub, event bus and API-led integration.
  - No legacy-modernisation patterns, although the file claims that capability.
  - Industry section (core banking, EHR) does not name the actual standards: ISO 20022, FHIR/HL7, Open Banking.
- **Suggestions:**
  - Add the Enterprise Integration Patterns (Hohpe & Woolf) and the four integration styles (file transfer, shared DB, RPC, messaging). Add a decision matrix on coupling, latency, volume and ownership.
  - Add legacy patterns: strangler fig, anti-corruption layer, change data capture.
  - Add domain standards as prompts: HL7 FHIR R4/R5, ISO 20022 (SWIFT cross-border coexistence ended Nov 2025), OpenAPI 3.1 / AsyncAPI 3.0.
  - Add pitfalls: integration spaghetti, no idempotency/retry design, canonical data model over-engineering.
  - Output shapes: integration landscape diagram (mermaid) plus an interface catalogue table.
- **Recommendation:** rewrite-to-template. Or merge-into:api-design.md if the maintainers want fewer architecture files.

### technology-roadmapping.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** product-roadmap-planning.md, strategic-foresight.md, innovation-pipeline.md, portfolio-management.md
- **Accuracy:**
  - **Klenty** is listed as a competitive-intelligence platform; it is a sales-engagement tool.
  - **Roadmunk** was acquired by Tempo (2021) and folded into Tempo's roadmapping products.
  - **Microsoft Project Online** retires 30 Sept 2026, and Project for the web has moved into Planner.
  - Clarity is now Broadcom Clarity.
  - Hype-cycle assessment is presented without caveat.
- **Issues:**
  - Mentions TRL and multi-layer roadmaps (market/product/technology/R&D) but does not attribute or explain them (Phaal et al., Cambridge T-Plan).
  - The timed phases (120/150/90 minutes) are arbitrary and imply a 6-hour session.
  - The "Advanced Features" section ("Computer Vision Patent Analysis", "Autonomous Technology Monitoring") is padding.
- **Suggestions:**
  - Add a fast-start T-Plan workshop sequence as concrete steps: market drivers → product features → technology options → link grid → roadmap.
  - Add TRL 1–9 with a quick self-assessment, plus MRL. Add Three Horizons (McKinsey/Baghai) for portfolio balance, Wardley mapping for evolution, and real-options thinking for staged investment.
  - Opening questions: decision horizon, which decisions the roadmap must inform, the owner, review cadence, and confidence per item.
  - Output shape: swim-lane roadmap (mermaid gantt or table) with confidence bands and decision gates.
- **Recommendation:** rewrite-to-template. Or consider merge-into:product-roadmap-planning.md with a technology layer.

### threat-intelligence-operations.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (timed phases)
- **Overlap:** cyber-threat-hunting.md, security-operations-center.md, incident-response-strategy.md
- **Accuracy:** Names the Diamond Model, MITRE ATT&CK and ACH/key assumptions check correctly. It omits TLP 2.0 (TLP:CLEAR replaced TLP:WHITE in 2022) and STIX/TAXII 2.1. Spelling of "ISAC" variants and "Defense" is inconsistent.
- **Issues:**
  - No intelligence cycle or requirements discipline, although that is the core of CTI ops: PIRs/SIRs, collection plan, feedback.
  - Source grading is mentioned without the actual scheme (Admiralty/NATO A–F / 1–6).
  - Attribution is emphasised, which is low-value for most organisations and absorbs effort.
  - Timed phases; `**Title':` breakage.
- **Suggestions:**
  - Add the intelligence lifecycle (direction → collection → processing → analysis → dissemination → feedback) and a PIR-writing move ("What decision will this inform, by whom, by when?").
  - Add the Pyramid of Pain, Cyber Kill Chain versus ATT&CK, Admiralty grading, estimative language (PHIA probability yardstick / ICD 203), and TLP 2.0.
  - Add tooling prompts: MISP, OpenCTI, STIX 2.1/TAXII.
  - Add pitfalls: feed hoarding without requirements, IOC-only programmes, unearned attribution confidence.
  - Output: PIR table (requirement × consumer × source × cadence) and an ATT&CK coverage heatmap.
- **Recommendation:** rewrite-to-template.

### time-management-and-productivity.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** workflow-optimisation.md, virtual-collaboration.md (meetings)
- **Accuracy:** No factual errors, but it names no frameworks at all. "Brain-Computer Interfaces" and "Quantum-Enhanced optimisation" are padding. Biometric and stress monitoring of staff is suggested without privacy caveats (UK GDPR / ICO monitoring guidance).
- **Issues:**
  - No named methods: Eisenhower, GTD and Pomodoro are all absent. "Deep work" appears only as a phrase.
  - The industry sections (legal, clinical, academic) are interchangeable one-liners.
  - Measures "tasks completed per hour", a vanity metric the file never challenges.
- **Suggestions:**
  - Add opening questions: Where does the time actually go (one-week time audit)? What is the one outcome that matters this quarter? Which meetings could you not attend? When is your peak energy?
  - Add frameworks with steps: Eisenhower matrix, GTD capture/clarify/organise/reflect/engage, time-blocking with a weekly review, maker versus manager schedule (Graham), Pomodoro, Ivy Lee method, and the 4D triage (Do/Defer/Delegate/Delete).
  - Add pitfalls: tool-switching as procrastination, planning fallacy, and scheduling at 100% capacity with no buffer.
  - Output shape: ideal-week template table and a stop/start/continue list.
- **Recommendation:** rewrite-to-template.

### training-and-development.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** workforce-planning.md, knowledge-management.md, employee-engagement.md
- **Accuracy:** It promotes **"learning styles"** twice (adaptive paths "based on individual learning styles"; "accommodate different learning styles"). Matching instruction to learning styles is a debunked neuromyth (Pashler et al. 2008). It omits the standard evaluation models (Kirkpatrick, Phillips ROI), although it claims ROI calculation.
- **Issues:**
  - No instructional-design method, although "Instructional Design" is a headline capability.
  - Never asks the key question: is this a training problem at all? (Gilbert's Behaviour Engineering Model / Mager & Pipe.)
  - Blockchain credentialing, neurofeedback and quantum learning are padding.
- **Suggestions:**
  - Remove the learning-styles claims. Replace them with evidence-based principles: spaced practice, retrieval practice, worked examples, deliberate practice.
  - Add ADDIE versus SAM, Cathy Moore's Action Mapping (start from the business metric and the behaviour), Bloom's revised taxonomy for objectives, 70-20-10 (flagged as heuristic, not law), and New World Kirkpatrick / Phillips ROI.
  - Add opening questions: what performance gap, measured how? Is it skill, will, or environment? Who is the learner and what is their context?
  - Output shape: action map (goal → behaviours → practice activities → minimum info) and an evaluation plan per Kirkpatrick level.
- **Recommendation:** rewrite-to-template.

### trend-analysis.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** strategic-foresight.md, scenario-modelling.md, forecasting-and-prediction-models.md, social-media-analytics.md
- **Accuracy:**
  - "TrendScope" is not a recognisable mainstream platform and may be invented.
  - "Hootsuite Insights" is now Hootsuite Listening; Hootsuite acquired Talkwalker in 2024.
  - Hadoop as a trend-analysis platform is outdated.
  - STEEP is named correctly.
- **Issues:**
  - No trend-versus-fad test, and no hierarchy of signal → trend → megatrend.
  - The 360-minute phase plan has no session-level moves Claude can use.
  - The Technology/Advanced sections repeat the same AI/NLP/computer-vision bullets twice.
- **Suggestions:**
  - Add moves:
    - STEEPLE/PESTLE scan prompts per letter.
    - Weak-signal capture (Ansoff), with a "what would have to be true" check.
    - Futures Wheel for 1st/2nd/3rd-order implications.
    - Three Horizons and the futures cone (probable/plausible/possible/preferable).
    - S-curve / diffusion (Rogers) positioning.
  - Add a trend card output (name, signals/evidence, drivers, counter-trends, adoption stage, impact × uncertainty, implications) and an impact/uncertainty 2×2.
  - Add pitfalls: confirmation bias, mistaking hype for adoption, extrapolating linearly, and media-sourced "trends" with no base data.
- **Recommendation:** merge-into:strategic-foresight.md. It is a subset of foresight; check the overlap there before merging.

### troubleshooting-and-problem-solving.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** root-cause-analysis.md (heavy), continuous-improvement.md, incident-response-strategy.md
- **Accuracy:** No issues found. Fishbone, fault tree, "why analysis" and MTTR are named correctly but only in passing.
- **Issues:**
  - Does not distinguish live diagnosis (restore service) from post-hoc RCA (prevent recurrence). That distinction is the only reason this file should exist separately from root-cause-analysis.md.
  - No concrete diagnostic strategies.
  - Mixes help-desk metrics (first-call resolution) with engineering metrics without context.
- **Suggestions:**
  - Refocus on live diagnosis:
    - Kepner-Tregoe problem analysis (IS / IS NOT).
    - Half-split / binary search.
    - "What changed?" first, then differential diagnosis.
    - USE (Brendan Gregg) and RED methods for systems.
    - OSI bottom-up versus top-down for networks.
    - OODA for fast-moving incidents.
    - Cynefin to decide between probe and analyse.
  - Opening questions: exact symptom and first occurrence, what changed, scope (who and what is and is not affected), reproducibility, blast radius.
  - Add pitfalls: fixing the first plausible cause, changing several variables at once, no rollback, confusing correlation with cause.
  - Output: hypothesis log table (hypothesis, test, result, next) and an IS/IS-NOT grid.
- **Recommendation:** rewrite-to-template, scoped to live diagnosis with RCA handed off to root-cause-analysis.md. Otherwise merge-into:root-cause-analysis.md.

### user-experience-design.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** user-interface-design.md, user-research.md, user-testing.md, human-centred-design.md, design-thinking.md, customer-experience.md
- **Accuracy:**
  - **InVision** shut down (end of 2024).
  - **Adobe XD** has been in maintenance mode and is not sold standalone since 2023.
  - **UsabilityHub** was renamed Lyssna (2023).
  - **Google Optimize** was sunset in Sept 2023; the file also misspells it "Google optimise" (find/replace artefact).
  - WCAG version is unspecified: 2.2 (Oct 2023) is current, and the European Accessibility Act has applied since 28 June 2025.
  - "Facial expression recognition" for UX analysis is proposed uncritically. It has weak scientific validity, and emotion recognition is prohibited in workplace and education contexts under the EU AI Act (since Feb 2025).
- **Issues:**
  - Repeats research and testing content that has its own files.
  - No UX heuristics or decision tools; lists deliverables only.
  - Timed 6-hour plan.
- **Suggestions:**
  - Make this the UX hub. Add Nielsen's 10 heuristics as a critique pass, the Double Diamond for problem framing, JTBD/user story mapping (Patton), task analysis, and Garrett's five planes.
  - Opening questions: who is the primary user and what is their key task; what evidence exists; which metric defines success (HEART framework); constraints (platform, accessibility level).
  - Pitfalls: designing for stakeholders not users, dark patterns (now regulated under the EU DSA/DMA and UK DMCC Act 2024), accessibility bolted on late.
  - Update the tool list; drop the BCI/haptic padding.
- **Recommendation:** rewrite-to-template, as the UX hub that absorbs user-interface-design.md.

### user-interface-design.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** user-experience-design.md (heavy), design-thinking.md
- **Accuracy:** No version-specific errors, but it cites no standards: no WCAG 2.2 contrast thresholds (4.5:1 text, 3:1 UI components), no Material 3 or Apple HIG. Adobe Illustrator is listed as a primary UI tool, which is dated. "Quantum-Enhanced Rendering" and "Neural Interface Design" are padding. Lowercased `colour` bullets.
- **Issues:**
  - Lists every UI topic (typography, colour, grids, states) without a single rule of thumb or decision aid.
  - "Industry Applications" (POS, trading, EHR) names contexts but never says how UI differs between them (density, error tolerance).
- **Suggestions:**
  - Add concrete heuristics:
    - Gestalt principles.
    - 4/8-pt spacing grid and a modular type scale.
    - Fitts's and Hick's laws.
    - Interaction states checklist (default/hover/focus/active/disabled/error/loading/empty).
    - WCAG 2.2 contrast and target-size (2.5.8) criteria.
    - Design tokens (W3C Design Tokens Community Group format, stable spec 2025).
  - Idea-generation moves: crazy 8s for layout variants, density variants for expert versus novice, reference-board / pattern-library lookup (Mobbin, Material, HIG).
  - Output shape: component spec table (states × tokens × a11y notes).
- **Recommendation:** merge-into:user-experience-design.md, as a "visual/UI layer" section.

### user-research.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** user-testing.md, user-experience-design.md, customer-experience.md, design-thinking.md
- **Accuracy:** No factual errors, but research tooling and consent are unnamed: no GDPR/UK GDPR consent for recordings and no participant data retention guidance. "Quantum-Enhanced Data Analysis" is padding.
- **Issues:**
  - No method-selection logic. Everything is "comprehensive", and Claude cannot choose between interview, diary study and survey.
  - Focus groups are listed for UX without the standard caveat (people report attitudes, not behaviour).
  - No interview craft, although interviewing is the core skill.
- **Suggestions:**
  - Add the NN/g research-method landscape (attitudinal vs behavioural × qualitative vs quantitative × context) as a chooser.
  - Add interview craft: The Mom Test rules (past behaviour, not opinions about the future), JTBD switch interviews, research question versus interview question.
  - Add synthesis methods: affinity mapping and reflexive thematic analysis (Braun & Clarke), Teresa Torres' opportunity solution tree for continuous discovery, saturation guidance (about 5–12 interviews per segment).
  - Name tools: Dovetail, Condens, Lyssna, User Interviews, Respondent.
  - Output shapes: research plan (questions, method, sample, timeline) and an insight statement template ("We observed… because… which means…").
- **Recommendation:** rewrite-to-template. Absorb user-testing.md as an "evaluative research" section.

### user-testing.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** user-research.md (heavy), ab-testing-integration.md, quality-assurance.md
- **Accuracy:** "Performance and Stress Testing" under user testing conflates load/performance QA with usability testing. A/B testing is presented without sample-size or minimum detectable effect (MDE) cautions.
- **Issues:**
  - None of the standard usability instruments are named, although measuring them is a headline capability.
  - "Video and Audio Recording… facial expressions" is suggested without consent or privacy notes.
  - Industry section is boilerplate.
- **Suggestions:**
  - Add instruments: SUS (score 68 = average), SEQ, task success / time-on-task, and Nielsen severity ratings 0–4.
  - Add methods with when-to-use: moderated versus unmoderated, RITE, first-click, tree testing, card sorting, 5-second test.
  - Add the "5 users" heuristic with its caveat (per segment, for qualitative issue discovery only) and quantitative sample sizes (about 20+ per condition for benchmarks).
  - Add a task-scenario writing move (goal-based, no UI words, realistic data) and think-aloud guidance (concurrent versus retrospective).
  - Output: findings table (issue, severity, frequency, evidence, recommendation).
- **Recommendation:** merge-into:user-research.md.

### value-chain-analysis.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** supply-chain-optimisation.md, operational-excellence.md, business-operations.md, commercial-strategy.md
- **Accuracy:**
  - Porter's primary and support activities are listed correctly.
  - **ProcessGold** was acquired by UiPath (2019) and is now UiPath Process Mining.
  - QlikView is legacy, superseded by Qlik Sense.
  - "TimeStream" and "Acorn Systems" are obscure or dated ABC tools. SAS's offering is SAS Activity-Based Management.
- **Issues:**
  - Porter's value chain only, with no alternatives for services and platforms, where it fits poorly.
  - Linkages are mentioned once but not operationalised, although they are the source of competitive advantage in Porter's own framing.
  - Tech section is a vendor list.
- **Suggestions:**
  - Add Stabell & Fjeldstad's value shop (professional services) and value network (platforms) as alternatives, with a "which configuration are you?" opening question.
  - Add moves:
    - Map activities, then the cost/value share per activity.
    - Run Porter's cost drivers and differentiation drivers per activity.
    - Do a linkage hunt.
    - Make/buy/partner by activity.
    - Smile curve for where margin sits in the industry.
  - Add time-driven ABC (Kaplan & Anderson) as the practical costing method.
  - Output: activity table (activity, cost %, value to customer, vs competitor, action).
- **Recommendation:** rewrite-to-template.

### value-proposition-design.md
- **Score:** 3/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** lean-startup-methodology.md, product.md, pricing-strategies.md, commercial-strategy.md
- **Accuracy:** The Value Proposition Canvas elements (jobs/pains/gains; products, pain relievers, gain creators; fit) and the functional/emotional/social jobs are correct. **Google Optimize** was sunset in 2023 (and is misspelt "Google optimise"). Canvanizer's current availability is uncertain.
- **Issues:**
  - The core canvas is named but there are no facilitation steps: rank pains by severity, distinguish must-have from nice-to-have, test fit.
  - "Advanced Features" ("Computer Vision Customer Research") is padding.
  - Positioning and messaging are claimed but no method is given.
- **Suggestions:**
  - Add step-by-step canvas facilitation: customer profile first, then rank jobs, pains and gains, then the value map, then the fit check. Add the three fit types (problem-solution, product-market, business model).
  - Add complementary tools: Bain Elements of Value (30 B2C / 40 B2B), Kano model, Geoffrey Moore's positioning statement, April Dunford's positioning process (competitive alternatives → unique attributes → value → target customers → market category).
  - Idea moves: "10x a pain reliever", remove a feature, swap segment.
  - Add pitfalls: listing features as gains, an "everyone" segment, untested assumptions. Add test cards (Strategyzer) as the validation output.
- **Recommendation:** keep-polish. It is the strongest commercial file in this chunk but should be converted to the template.

### vendor-management.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** strategic-partnerships.md, partnership-development.md, supply-chain-optimisation.md, dora-resilience.md
- **Accuracy:**
  - Omits current third-party-risk regulation entirely:
    - **DORA** (applied 17 Jan 2025): register of ICT third-party arrangements and mandatory contract clauses.
    - **NIS2** supply-chain security.
    - EBA outsourcing guidelines and UK PRA SS2/21.
    - **UK Procurement Act 2023** (in force 24 Feb 2025) for the public sector.
  - "Vendor Management Systems (VMS)" usually means contingent-labour platforms, not supplier lifecycle tools.
- **Issues:**
  - No segmentation logic; treats every vendor the same.
  - No exit, concentration or fourth-party risk.
  - Blockchain, VR and quantum padding.
- **Suggestions:**
  - Add the Kraljic matrix (leverage / strategic / bottleneck / non-critical) as the opening move, with a governance tier per quadrant.
  - Add TCO modelling, BATNA/ZOPA for negotiation, a supplier scorecard (QCDSE: quality, cost, delivery, service, ESG), SLA versus XLA, and exit planning / step-in rights.
  - Opening questions: what would happen if this vendor disappeared tomorrow? Spend and switching cost? Regulatory regime?
  - Output: vendor segmentation table and a risk register (concentration, financial, cyber, ESG, fourth-party).
- **Recommendation:** rewrite-to-template.

### virtual-collaboration.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** workshop-facilitation.md (virtual facilitation), cultural-intelligence.md, knowledge-management.md, time-management-and-productivity.md
- **Accuracy:** "Quantum-Enhanced Communication… for ultra-secure and **instantaneous** global collaboration" is scientifically wrong: quantum entanglement cannot transmit information faster than light. "Brain-Computer Interface… direct thought sharing" is padding.
- **Issues:**
  - No sync-versus-async decision logic, although async is the central design choice for distributed teams.
  - No team agreements or operating-manual pattern.
  - Industry section is interchangeable.
- **Suggestions:**
  - Add moves:
    - Team charter / working agreement (response-time norms, channel-per-purpose matrix, core overlap hours).
    - Async-first writing culture (GitLab remote handbook, decision docs / RFCs).
    - Meeting audit (cancel / shorten / convert to async).
  - Add frameworks: media richness / synchronicity theory for channel choice, Erin Meyer's Culture Map dimensions for cross-cultural teams, Lencioni's five dysfunctions and Edmondson's psychological safety for trust.
  - Output: communication-channel matrix (purpose × channel × expected response time × owner).
  - Delete the quantum and BCI lines.
- **Recommendation:** rewrite-to-template.

### vulnerability-management-strategy.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (timed phases)
- **Overlap:** cybersecurity.md, cis-controls.md, security-operations-center.md, cyber-threat-hunting.md
- **Accuracy:**
  - CVSS version unspecified; v4.0 was released Nov 2023.
  - Omits the prioritisation inputs that now define good practice: **EPSS** (v4, 2025), **CISA KEV** catalogue (with BOD 22-01) and **SSVC**.
  - Omits NIST SP 800-40r4 (2022).
  - Omits the **EU Cyber Resilience Act** (`vulnerability-management-strategy.md` currently carries its reporting duties), whose actively-exploited-vulnerability reporting obligations apply from 11 Sept 2026.
  - Names HIPAA as the only regulation (no NIS2, PCI DSS 4.0.1 req. 6.3/11.3, DORA).
- **Issues:**
  - "Risk-based prioritisation" is asserted repeatedly with no method; CVSS-only prioritisation is the classic failure mode.
  - No SLA model, asset-criticality tiers or exception process.
  - Pervasive `**Title':` breakage; US spelling.
- **Suggestions:**
  - Add a prioritisation recipe: KEV-listed → patch within an SLA by asset tier; EPSS ≥ threshold plus internet-facing → expedite; otherwise CVSS-BT/E within a tier. Alternatively, an SSVC decision tree.
  - Add opening questions: asset inventory coverage percentage? Who owns remediation? Current mean time to remediate (MTTR) by severity? Exceptions process?
  - Add SBOM/VEX for third-party software, and a pitfalls list: scanning without ownership, chasing counts, ignoring unscanned assets and misconfigurations.
  - Output: remediation SLA matrix (asset tier × priority) and a metrics set (coverage, MTTR, % KEV overdue).
- **Recommendation:** rewrite-to-template.

### web-application-penetration-testing.md
- **Score:** 3/5
- **Lines:** 89  **Format:** capability-list (timed phases)
- **Overlap:** api-security-testing.md, secure-web-development.md, react-security-architecture.md, flask-security-architecture.md, express-security-architecture.md
- **Accuracy:**
  - Correct names: OWASP Testing Guide, Burp, SSRF, XXE, deserialisation, CVSS.
  - Missing current references:
    - OWASP WSTG version (v4.2).
    - **OWASP Top 10:2025** (released late 2025).
    - **OWASP API Security Top 10 2023**.
    - **ASVS 5.0** (May 2025).
    - PCI DSS v4.0.1 (req. 11.4 penetration testing).
  - "GDPR Data Protection Testing" is vague.
- **Issues:**
  - No rules of engagement or legal authorisation (Computer Misuse Act 1990 / CFAA), scoping, or test-account / production-safety guidance. For an offensive file, that is essential.
  - Missing modern attack classes: HTTP request smuggling, cache poisoning, prototype pollution, OAuth/OIDC and JWT flaws, IDOR/BOLA, and LLM-integrated app risks (prompt injection; OWASP LLM Top 10 2025).
- **Suggestions:**
  - Add a scoping checklist as opening questions: in-scope hosts and APIs, auth roles, production versus staging, data sensitivity, testing windows, written authorisation.
  - Add methodology anchors (WSTG categories, PTES phases), test-depth levels (ASVS L1–L3), and UK assurance schemes (CREST, CHECK).
  - Add an attack-idea generator per feature (auth, file upload, search, payments, multi-tenant) and a "chain the lows" move.
  - Output: findings table (title, CVSS 4.0 vector, evidence, business impact, fix, retest).
- **Recommendation:** keep-polish. It is technically sound at the core; add authorisation, scoping and current references.

### wireless-network-penetration-testing.md
- **Score:** 2/5
- **Lines:** 89  **Format:** capability-list (timed phases)
- **Overlap:** network-penetration-testing.md, physical-security-assessment.md, technical-networking.md (wireless design)
- **Accuracy:**
  - **"Wireless jamming assessment" is illegal without a licence** in the UK (Wireless Telegraphy Act 2006) and the US (Communications Act §333 / FCC). Deauthentication attacks also carry legal risk. The file presents both as standard tests.
  - "NIST Wireless Security Guidelines Compliance" is vague. The relevant documents are SP 800-153 (WLANs), SP 800-97 (802.11i/RSN) and SP 800-121r2 (Bluetooth).
- **Issues:**
  - No named techniques or tools. Missing: PMKID capture, WPA2 handshake cracking, WPA3-SAE downgrade / Dragonblood, KRACK/FragAttacks, EAP misconfigurations (PEAP-MSCHAPv2 without certificate validation), OWE/Enhanced Open, the 6 GHz band, and BLE.
  - No rules of engagement, physical location or spill-over guidance (neighbouring networks).
  - `**Title':` breakage.
- **Suggestions:**
  - Add scoping and legal questions first: written authorisation, in-scope SSIDs/BSSIDs, no RF denial-of-service, avoid third-party clients.
  - Add a technique checklist by authentication type (PSK, SAE, 802.1X/EAP, captive portal, guest isolation) and named tools (Kismet, aircrack-ng suite, hcxdumptool/hashcat, Bettercap, EAPHammer, Ubertooth, HackRF).
  - Add a defensive mapping: wireless intrusion prevention system (WIPS) detection testing and 802.11w (Protected Management Frames, PMF).
  - Output: per-SSID findings table and a wireless attack-surface map.
- **Recommendation:** rewrite-to-template. The legal risk is the priority fix.

### workflow-optimisation.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** continuous-improvement.md, operational-excellence.md, business-operations.md, yield-optimisation.md
- **Accuracy:** No issues found, but it names almost nothing: only "Lean, Six Sigma, or Agile" in one bullet. Lowercase `# Workflow optimisation` heading artefact.
- **Issues:**
  - No mapping notation or analysis method, although process mapping is the first capability.
  - No way to find the constraint, despite the "bottleneck identification" claim.
  - Advanced section is padding (VR process design, quantum).
- **Suggestions:**
  - Add:
    - SIPOC for scoping.
    - Swimlane / BPMN 2.0 mapping (mermaid flowchart with subgraphs per role).
    - Value stream mapping with process cycle efficiency (value-add time ÷ lead time).
    - Little's Law (WIP = throughput × lead time).
    - Theory of Constraints five focusing steps.
    - ECRS (Eliminate, Combine, Rearrange, Simplify).
    - Kanban WIP limits.
  - Add an automation-candidate scoring move (volume × rule-based × stability × digital input) before RPA/AI.
  - Opening questions: start/end trigger, volume, lead time versus touch time, where work waits, rework loops.
  - Pitfalls: automating a broken process, local optimisation away from the constraint, mapping the "should" not the "is".
- **Recommendation:** rewrite-to-template. Scope it as a practical process-mapping and automation toolkit distinct from continuous-improvement.md, or merge-into:continuous-improvement.md.

### workforce-planning.md
- **Score:** 2/5
- **Lines:** 152  **Format:** capability-list (timed phases)
- **Overlap:** talent-acquisition.md, training-and-development.md, organisational-design.md, diversity-inclusion.md
- **Accuracy:**
  - **Talentsoft** was acquired by Cegid (2021) and rebranded Cegid Talent.
  - "**Udemy for Business**" has been Udemy Business since 2021.
  - "Computer Vision Performance Assessment… behaviour analysis, engagement assessment" is proposed uncritically. Emotion recognition in the workplace is prohibited under the EU AI Act (since 2 Feb 2025), employment AI is high-risk, and the ICO's 2023 worker-monitoring guidance applies in the UK.
- **Issues:**
  - No supply/demand gap modelling method, although that is the definition of strategic workforce planning (SWP).
  - No segmentation of roles by criticality, so it treats all roles equally.
  - Much of the file repeats talent-acquisition and L&D content.
- **Suggestions:**
  - Add the SWP core loop: segment roles (pivotal / core / support, after Boudreau), then model supply (headcount, attrition, retirement, internal mobility), model demand under two or three business scenarios, and read off the gap.
  - Add the "5 Bs" response options: Build, Buy, Borrow, Bind, Bot (automate).
  - Add skills taxonomies (SFIA 9, ESCO, O*NET) and span-and-layers analysis.
  - Opening questions: planning horizon, the two or three critical capability bets, current attrition by segment, automation exposure.
  - Output: gap table (role family × current × projected supply × demand per scenario × 5B action).
- **Recommendation:** rewrite-to-template. Keep it as the planning layer; talent-acquisition.md handles execution.

### workshop-facilitation.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** virtual-collaboration.md, design-thinking.md, change-management-psychology.md (partial)
- **Accuracy:** "Learning Style Adaptation" repeats the debunked learning-styles neuromyth. "Neural Interface Feedback" and "Quantum-Enhanced Group Decision Making" are padding.
- **Issues:**
  - This should be one of the most useful files for a brainstorming plugin, yet it names no facilitation method. Only Business Model Canvas is mentioned in passing.
  - No agenda-design pattern (diverge → converge) and no decision-making protocols.
  - Measures "Net Promoter" for workshops.
- **Suggestions:**
  - Add Kaner's Diamond of Participation (divergent zone → groan zone → convergent zone) as the backbone.
  - Add Liberating Structures (1-2-4-All, TRIZ, 15% Solutions, Troika Consulting), Gamestorming staples, Brainwriting 6-3-5, Six Thinking Hats, ORID (Focused Conversation), and Lightning Decision Jam / Design Sprint (Knapp).
  - Add decision protocols: dot voting, fist-of-five, gradients of agreement, consent decision-making (sociocracy), and a "decider" role.
  - Opening questions: desired outcome and artefact at the end, who decides, group size and power dynamics, remote / hybrid / in-room, time available.
  - Output: run-sheet table (time, activity, purpose, format, materials, output) and a parking lot / action log.
- **Recommendation:** rewrite-to-template. High priority given the plugin's purpose; absorb the facilitation content from virtual-collaboration.md.

### writing-and-communication.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** change-communication-strategy.md, brand-crisis-management.md, crisis-management.md
- **Accuracy:** No issues found (no facts stated). Heading-case artefacts only.
- **Issues:**
  - No structuring frameworks, although "content structure" is a headline capability.
  - Covers everything from press releases to grant proposals to holograms without depth on any.
  - No editing method (cut, plain-English checks), although that is where most quality gains come from.
- **Suggestions:**
  - Add the Minto Pyramid with SCQA, BLUF, the inverted pyramid, and audience-purpose-message (APM) as the opening triage.
  - Add Made to Stick SUCCESs for memorability, GOV.UK / Plain English Campaign guidance (UK house style), and the Amazon 6-pager / PR-FAQ for decision documents.
  - Moves: write the one-sentence "so what" first; headline-only skim test; rewrite for a sceptical reader; cut 30%.
  - Output shapes: SCQA outline, message house (umbrella message + 3 pillars + proof points).
- **Recommendation:** rewrite-to-template.

### yield-optimisation.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** operational-excellence.md, continuous-improvement.md, workflow-optimisation.md, supply-chain-optimisation.md, agtech-agriculture.md, advanced-pricing-strategy.md
- **Accuracy:** Manufacturing yield metrics (first-pass yield, rolled throughput yield) are correct. The file **omits revenue/yield management** (airlines, hotels, ad inventory: EMSR-b, overbooking, dynamic pricing), which is what "yield optimisation" usually means in commercial brainstorming. It also omits OEE, the standard manufacturing efficiency metric.
- **Issues:**
  - Scope is incoherent. Semiconductor wafer yield, crop yield, investment portfolio yield and software productivity are lumped together with one generic method.
  - The router describes it as "production optimisation", which duplicates operational-excellence.md.
  - Padding: molecular-level control, nanotechnology, quantum.
- **Suggestions:**
  - Open with a disambiguating question: production yield, revenue / capacity yield, or agricultural / biological yield?
  - Production branch: OEE (availability × performance × quality), FPY/RTY, Pareto of loss categories, DOE / SPC, the six big losses (TPM).
  - Revenue branch: segmentation and fences, booking limits (EMSR-b), overbooking, price ladders, and ad yield (fill rate, eCPM, floor prices).
  - Output: yield-loss waterfall and a lever table (lever, mechanism, expected gain, risk).
- **Recommendation:** split. Move production yield into operational-excellence.md and revenue yield into advanced-pricing-strategy.md, or rewrite with explicit branches.

### zero-waste-design.md
- **Score:** 2/5
- **Lines:** 161  **Format:** capability-list
- **Overlap:** sustainability-frameworks.md, green-technology-assessment.md, cleantech.md, supply-chain-optimisation.md
- **Accuracy:**
  - The Ellen MacArthur Foundation's three principles are paraphrased but not attributed.
  - It omits the current regulatory drivers:
    - **EU ESPR** (Reg. 2024/1781, in force July 2024): Digital Product Passport, plus the ban on destroying unsold apparel and footwear from 19 July 2026.
    - **EU PPWR** (Reg. 2025/40, applies from 12 Aug 2026).
    - **Right to Repair Directive** (2024/1799, transposition by 31 July 2026).
    - **UK packaging EPR** (fees from 2025).
    - **ISO 59004/59010/59020** circular-economy standards (2024).
  - "Biodegradable" materials are recommended uncritically. Biodegradable is not the same as circular, and many items only degrade in industrial composting.
- **Issues:**
  - No waste hierarchy or R-ladder, so it cannot rank options.
  - "Zero-waste" is never defined. "Zero waste to landfill" claims that rely on incineration are a known greenwashing trap; see the UK CMA Green Claims Code and the EU Empowering Consumers Directive (applies from Sept 2026).
  - Padding sections (nanotechnology, quantum, blockchain tracking).
- **Suggestions:**
  - Add the waste hierarchy and the 9R framework (Refuse → Recover) as the idea-generation ladder: generate at least one idea per R.
  - Add the Ellen MacArthur Foundation (EMF) butterfly diagram (technical versus biological cycles), design for disassembly checklist, Cradle to Cradle, and LCA per ISO 14040/44 to check against burden-shifting.
  - Opening questions: which waste stream (by mass, cost, impact)? Who owns end-of-life? Which regulations hit you and when?
  - Output: material flow map (mermaid Sankey or flow), an R-ladder option table, and a claims-risk check.
- **Recommendation:** rewrite-to-template.

---

### cmmc-cybersecurity.md
- **Score:** 2/5
- **Lines:** 247  **Format:** capability-list
- **Overlap:** cybersecurity.md, cis-controls.md, risk-management-frameworks.md
- **Accuracy:** Mixes CMMC 1.0 and 2.0. "17 capability domains" and "17 practices" at Level 1 are 1.0. Under CMMC 2.0 (32 CFR Part 170, effective 16 Dec 2024) there are 14 domains (NIST SP 800-171 families). Level 1 has 15 requirements (FAR 52.204-21) with an annual self-assessment. Level 2 has the 110 NIST SP 800-171 Rev 2 requirements, assessed by self-assessment or a C3PAO every three years. Level 3 is Level 2 plus 24 selected NIST SP 800-172 requirements, assessed by DIBCAC. "Intermediate Cyber Hygiene" and "110+ advanced practices" are wrong labels. The file omits the DFARS 48 CFR rule (effective 10 Nov 2025) and its phased contract rollout, the limits on POA&Ms (time-bound, 180-day close-out), the annual affirmation, and the debate over moving to SP 800-171 Rev 3.
- **Issues:** Generic security-programme filler (culture, tech stack) instead of CMMC-specific decisions. Domain list is incomplete. No scoping guidance (CUI enclaves, asset categories, ESPs/cloud FedRAMP Moderate equivalency).
- **Suggestions:** Rebuild around the decisions that matter: which level each contract needs; enclave or whole-organisation scoping; whether to self-assess or use a C3PAO; the SPRS score and POA&M strategy; and a timeline against the phased rollout. Add opening questions (Do you handle FCI only, or CUI? Prime or sub? Which contracts renew when?). Add an output shape: scoping diagram, 110-requirement gap table and a POA&M plan.
- **Recommendation:** rewrite-to-template. The domain matters to US defence suppliers, but the current facts are a mix of two incompatible versions.

### cobit-governance.md
- **Score:** 2/5
- **Lines:** 307  **Format:** capability-list
- **Overlap:** governance-frameworks.md, coso-framework.md, risk-management-frameworks.md
- **Accuracy:** The "Governance Principles" listed are COBIT 5's five principles, not COBIT 2019's six governance-system principles and three governance-framework principles. The capability levels use COBIT 5 / ISO 15504 PAM names rather than COBIT 2019's CMMI-based 0–5 scale. Design factors are reduced to three, where COBIT 2019 has 11. It never mentions the 40 governance and management objectives, the seven components, or focus areas (e.g. DevOps, information security, small and medium enterprises).
- **Issues:** Lists EDM01–05 correctly, but APO/BAI/DSS/MEA have no objective IDs. Long implementation filler. Leftover lowercase artefacts were fixed in this pass.
- **Suggestions:** Make it a tailoring playbook: walk the 11 design factors, derive priority objectives and target capability levels, then map to existing frameworks (ISO/IEC 38500 for board governance, ITIL 4 for DSS, ISO/IEC 27001 for APO13/DSS05). Add a "Do you actually need COBIT?" challenge for small organisations. Output shapes: design-factor worksheet, prioritised objective heatmap, RACI.
- **Recommendation:** rewrite-to-template. Accurate COBIT 2019 structure is valuable but the file currently describes COBIT 5.
