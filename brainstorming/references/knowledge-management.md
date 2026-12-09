# Knowledge Management

> **Load when:** designing how an organisation captures, finds, shares and reuses what it knows: tacit expertise, lessons learned, communities of practice, handovers when people leave, taxonomy and search, a KM system against ISO 30401, or a generative-AI (RAG) knowledge assistant.
> **Not for:** recording and revisiting individual decisions (→ `decision-tracking.md`), designing training programmes (→ `training-and-development.md`), eliciting expert judgement for a specific problem (→ `domain-expert-integration.md`), data platforms, master data and lineage (→ `data-architecture.md`), remote working norms (→ `virtual-collaboration.md`).
> **Boundary:** knowledge bases hold personal data, confidential and privileged material. Flag data protection (GDPR / UK GDPR, including erasure and subject-access requests that reach search indexes and vector stores), access control and records-retention duties. Do not recommend inferring staff expertise or sentiment from their email or chat without a lawful basis and transparency.

## Opening questions

Ask one at a time; skip any already answered.

1. **What symptom brought you here?** People cannot find things, teams repeat mistakes, a key person is leaving, onboarding is slow, an AI assistant gives wrong answers, or an auditor wants a KM system. Each points to a different starting move.
2. **Which knowledge is critical?** Name the decisions or capabilities where a gap would hurt safety, revenue, compliance or customers. Do not try to manage everything.
3. **What knowledge walks out of the door if a named person leaves next month?**
4. **Where do people actually look first?** Usually a colleague or chat, not the intranet. Design around observed behaviour.
5. **Who owns content, and when was it last reviewed?** Unowned content decays and poisons search and AI answers alike.
6. **Is the knowledge mostly codifiable (procedures, specs) or mostly in people's judgement?** This sets the strategy (see below).

## Frameworks and tools

### Tacit versus explicit, and the strategy choice
Michael Polanyi (*The Tacit Dimension*, 1966): "we can know more than we can tell." Explicit knowledge can be written down; tacit knowledge lives in skill, judgement and context. Hansen, Nohria and Tierney ("What's your strategy for managing knowledge?", HBR, 1999) distinguish a **codification** strategy (reusable documents, repositories) from a **personalisation** strategy (connecting people, mentoring). They suggest leaning roughly 80/20 one way rather than splitting evenly. Ask: is our value in repeatable answers or in expert judgement on novel problems?

### SECI model (Nonaka and Takeuchi, *The Knowledge-Creating Company*, 1995)
Four conversions, run as a spiral:

| Mode | From → to | Practical activities |
|---|---|---|
| **Socialisation** | Tacit → tacit | Shadowing, apprenticeship, pairing, site visits |
| **Externalisation** | Tacit → explicit | Metaphors, models, storytelling, expert interviews, writing playbooks |
| **Combination** | Explicit → explicit | Synthesising documents, building guides, dashboards |
| **Internalisation** | Explicit → tacit | Learning by doing with the guide, simulations, practice |

How to use it in a session: map current KM activities onto the four modes and look for the empty quadrant. Most organisations over-invest in combination (repositories) and under-invest in socialisation. Nonaka and Konno (1998) added *ba*, the shared space (physical, virtual or mental) where conversion happens; ask where that space exists for this team.
**Critique:** Gourlay (2006, *Journal of Management Studies*) argues the four modes lack empirical support and blur tacit knowledge with knowledge not yet articulated; Tsoukas (2003) argues truly tacit knowledge cannot be "converted" at all, only shown and practised. Use SECI as a diagnostic lens, not as proof that tacit knowledge can be fully written down.

### Communities of practice (Lave and Wenger, 1991; Wenger, 1998)
A group that shares a **domain** (what they care about), a **community** (relationships) and a **practice** (shared repertoire of methods and stories). Wenger, McDermott and Snyder (*Cultivating Communities of Practice*, 2002) give the design principles: design for evolution, mix public and private spaces, allow different levels of participation, build a rhythm. In practice: a named coordinator with time allocated, a sponsor who removes blockers, a regular cadence, and a visible output (shared patterns, FAQs, reviews). Communities cannot be mandated into existence; they can be supported or starved.

### Learning from experience
- **After-action review** (originated in the US Army): four questions straight after an event: What did we expect to happen? What actually happened? Why was there a difference? What will we sustain or change? Keep it short, blameless and led by participants.
- **Before, during and after:** BP's practice, described by Collison and Parcell (*Learning to Fly*, 2001), adds a **peer assist** before a project (borrow from those who did it) and a **retrospect** at the end.
- **Blameless post-incident reviews** for operational failures: focus on conditions and decisions, not culprits.
- Test: a lesson is "learned" only when a process, checklist, design standard or training changes. Track each lesson to that change.

### Knowledge capture at transitions
1. **Critical-knowledge register:** for each role or expert, score criticality of their knowledge (1–5: how hard to replace, how much depends on it) and likelihood of loss (1–5: retirement, resignation risk, single point of failure). Act first on high × high. DeLong (*Lost Knowledge*, 2004) covers the retention problem in depth.
2. **Elicit, do not just ask for documents:** structured interviews around real cases (the critical decision method, Klein, Calderwood and MacGregor, 1989), "walk me through the last time this went wrong", shadowing, and teach-back sessions with a successor.
3. **Leonard and Swap's "deep smarts"** (2005): experience-based judgement transfers mainly through guided experience (practice, observation, problem-solving with the expert), so start the handover months before the exit, not in the last week.
4. **Handover pack:** key contacts, recurring decisions and how they are made, known problems, where things live, and "what I wish I had known".

### Taxonomy and findability
- Start from tasks and search logs, not an org chart. Review top queries and **zero-result** searches monthly.
- Run **card sorting** to learn users' categories, then **tree testing** to check people find things in the proposed structure.
- Keep metadata minimal and mandatory: owner, content type, topic, audience, last reviewed, review-by date.
- For documentation, the Diátaxis framework (Daniele Procida) separates tutorials, how-to guides, reference and explanation; mixing them is a common cause of unusable docs.
- Set a **review cadence** per content type and archive what fails review. Fewer, current pages beat many stale ones.

### ISO 30401:2018 Knowledge management systems: Requirements
A certifiable management-system standard using the ISO harmonised structure (context, leadership, planning, support, operation, performance evaluation, improvement). It requires a KM policy, defined scope, knowledge development and conversion activities, culture and roles, and measured performance. Amended in 2024 (the climate-change wording added across ISO management-system standards). A second edition is in development; check its stage before quoting clause numbers. Use it when the organisation already runs ISO management systems or needs external assurance; otherwise borrow its structure without certifying.

### KM with generative AI and retrieval-augmented generation (RAG)
RAG assistants answer from the organisation's own content, so they amplify its quality and its access mistakes.
- **Readiness check before build:** Is there a source of truth per topic? Are owners and review dates set? How much duplicate or contradictory content exists? Retrieval cannot fix bad content.
- **Permissions:** the assistant must enforce the same access rights as the source systems, at query time. Over-broad sharing ("everyone in the company" links, old project sites) becomes instantly searchable. Audit permissions before indexing.
- **Accuracy:** require citations to source documents, test against a golden set of real questions with known answers, measure groundedness and refusal on unanswerable questions, and re-test after every content or model change.
- **Freshness:** index updates, deletion propagation (including vector stores and caches), and visible "last reviewed" dates in answers.
- **Governance:** a named owner for the assistant, a feedback route for wrong answers, logging that respects privacy, a DPIA where personal data is involved, and AI-literacy duties under EU AI Act Art. 4 (applies since 2 February 2025; see `eu-ai-act-compliance.md` for current obligations).
- **Cautionary example:** Microsoft retired Viva Topics (auto-generated topic pages) in February 2025 in favour of Copilot. Tools change fast; invest in owned, well-structured content that any tool can use.

## Idea-generation moves

- **"Find the empty SECI quadrant":** map what exists, then design one activity for the missing mode.
- **"Who do people ring?":** run a quick network survey to find the real experts, then support them rather than routing around them.
- **"Zero-result safari":** read last month's failed searches aloud; each one is a missing page or a vocabulary mismatch.
- **"Retire half":** archive every page not viewed or reviewed in 18 months; restore only what someone asks for.
- **"Lessons to changes":** for the last five lessons-learned reports, trace what changed. If nothing did, redesign the loop, not the template.
- **Challenge the premise:** "Is this a knowledge problem, or a process, decision-rights or staffing problem? Would simplifying the work remove the need to know this?"

## Challenge and pitfalls

- **Build it and they will come:** repositories without owners, incentives or workflow integration become graveyards.
- **Capturing everything:** effort goes to the easy, low-value explicit stuff; the critical tacit knowledge stays uncaptured.
- **Vanity metrics:** page views and document counts. Measure time to answer, reuse, repeated incidents avoided, zero-result rate and time to competence for new joiners.
- **Expecting tacit knowledge to be fully written down:** it transfers mainly through practice and relationships.
- **AI on unmanaged content:** confident wrong answers, leaked restricted documents, and personal data that cannot be erased from the index.
- **Expertise profiling by surveillance:** mining email and chat to infer who knows what is high-risk under data-protection law and damages trust; use opt-in profiles and observable contributions.
- **Red-team question:** "If our assistant gave a confident, cited, wrong answer to a safety or compliance question tomorrow, how would we find out and who would fix the source?"

## Output shapes

- **Critical-knowledge register:** knowledge area, holder(s), criticality, likelihood of loss, score, capture method, successor, deadline.
- **SECI activity map:** four quadrants with current activities, gaps and one new activity each.
- **Content governance table:** content type, owner, source of truth, review cadence, retention rule, access level, indexed by AI (yes/no).
- **RAG readiness checklist and evaluation plan:** source quality, permissions audit, golden question set, accuracy thresholds, feedback route.
- **Knowledge map** (Mermaid graph of people, communities and repositories for one capability, showing single points of failure).

## Related references

`decision-tracking.md` · `training-and-development.md` · `domain-expert-integration.md` · `eu-ai-act-compliance.md` · `gdpr-compliance-frameworks.md`
