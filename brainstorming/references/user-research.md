# User Research

> **Load when:** planning, running or synthesising research with users: choosing a method, writing an interview guide or discussion guide, recruiting, running moderated or unmoderated usability tests, measuring usability (SUS, task success), synthesising findings, or setting up research operations, consent and data handling.
> **Not for:** design decisions once the evidence is in (→ `user-experience-design.md`, `user-interface-design.md`), controlled experiments on live traffic (→ `ab-testing-integration.md`), CX metrics programmes such as NPS and VoC (→ `customer-experience.md`), testing a business model with experiments (→ `lean-startup-methodology.md`), software QA and performance testing (→ `quality-assurance.md`).
> **Boundary:** research with children, patients, vulnerable adults or employees needs extra safeguards and may need ethics review. Do not recommend facial-expression or emotion-recognition analysis.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision will this research inform, and by when?** No decision means no research question; reframe until there is one.
2. **What do you already know?** Analytics, support tickets, past studies, sales notes. Start from secondary evidence.
3. **Are you exploring a problem or evaluating a solution?** Generative and evaluative research use different methods and samples.
4. **Who exactly are the participants, and how will you reach them?** Customers, churned users, non-users, internal staff; recruitment access often decides the method.
5. **Do you need to know *why*, or *how many*?** Qualitative for why and how; quantitative for how many and how much.
6. **What constraints apply?** Budget, incentives, recording, data location, accessibility needs of participants.

## Frameworks and tools

### Method chooser: attitudinal/behavioural × qualitative/quantitative
After Christian Rohrer's NN/g landscape. Pick the quadrant from the question, then the method.

| | Qualitative (why, how) | Quantitative (how many, how much) |
|---|---|---|
| **Behavioural** (what people do) | Moderated usability test, contextual inquiry, field observation, diary study | Analytics and funnels, unmoderated benchmark test, tree test, first-click test, A/B test |
| **Attitudinal** (what people say) | Interviews, concept tests, participatory design | Surveys, SUS, card-sort statistics, desirability studies |

Rules: what people say they will do predicts behaviour poorly, so prefer behavioural methods for behaviour questions. Focus groups surface group opinion and vocabulary, not individual behaviour or usability. Triangulate: one qualitative and one quantitative source before a big decision.

### Interviews
- Separate the **research question** ("why do teams abandon onboarding?") from **interview questions** ("Tell me about the last time you set up a new tool").
- **The Mom Test** (Rob Fitzpatrick): ask about their life and specific past behaviour, not your idea; avoid compliments, hypotheticals ("would you…?") and future promises; ask what they have already done or paid to solve it.
- **Switch interviews** (Bob Moesta and Chris Spiek, jobs-to-be-done): reconstruct the timeline of a recent purchase or switch: first thought, passive and active looking, deciding, first use; map the forces (push of the situation, pull of the new, anxiety, habit).
- **Guide structure:** intro and consent → warm-up → broad context → specific recent story ("walk me through the last time…") → probes ("what happened next?", "why was that?") → wrap-up ("what should I have asked?"). Keep it a guide, not a script.
- **Contextual inquiry** (Beyer and Holtzblatt): observe in the real setting with a master–apprentice stance.
- **Sample:** for a homogeneous segment, themes often stabilise around 6–12 interviews; plan per segment and stop at saturation rather than a fixed number.

### Usability testing (evaluative)
- **Moderated** (remote or in person): best for complex products, early prototypes and understanding why. Think-aloud: concurrent for discovery; retrospective when timing matters.
- **Unmoderated** (Lyssna, formerly UsabilityHub; Maze; UserTesting): fast, larger samples, good for simple tasks and benchmarks; poor for probing. Screen for professional testers and check recordings for low-effort sessions.
- **RITE** (Rapid Iterative Testing and Evaluation): fix issues between sessions when the team can change the prototype quickly.
- **Task design:** goal-based scenarios with realistic data ("You need to change the delivery address on yesterday's order"), no UI words from the interface ("click Settings"), one clear success criterion each, ordered so early tasks do not give away later ones. Pilot every test once.
- **Measures:** task success (binary or partial), time on task (for benchmarks), errors, **SEQ** (Single Ease Question, 7-point, per task), and **SUS** (System Usability Scale, John Brooke, 1986/1996): 10 items, alternating polarity, scored 0–100; about 68 is the average across Jeff Sauro's benchmark data. SUS is not a percentage and does not diagnose problems.
- **Severity:** rate each finding on Nielsen's 0–4 scale, combining frequency, impact and persistence.

### Sample size without the 5-user myth
- Nielsen and Landauer (1993): about five users per **distinct user group** find most of the problems that are **common** for that group, in an **iterative** test cycle. It does not mean five users find 85% of all problems; rare and severe issues need more, and each segment needs its own five.
- Run several small rounds rather than one large one.
- **Quantitative** benchmarks and comparisons need statistics: 20+ per group gives wide confidence intervals; compute margins of error or use a power calculation (Sauro and Lewis, *Quantifying the User Experience*). Report confidence intervals, not bare percentages.
- Card sorts: about 15–30; tree tests and first-click tests: about 50 per variant for stable results.

### Recruiting
- Write a screener with behavioural criteria ("used X in the last 30 days"), not demographic proxies; hide the qualifying answers; include an articulation question.
- Sources: own customers (CRM, in-product intercepts), panels (User Interviews, Respondent, Prolific), support and sales referrals. Over-recruit by about 20% for no-shows.
- Pay fairly for the time and expertise asked; record incentives for tax and anti-bribery rules where relevant (public sector, healthcare professionals).
- Recruit disabled participants and assistive-technology users deliberately; make sessions accessible (captions, screen-reader-compatible tools, flexible timing).

### Synthesis
- **Affinity mapping:** one observation per note, cluster bottom-up, name clusters as insights, not topics ("People cannot tell which plan they are on", not "Plans").
- **Reflexive thematic analysis** (Braun and Clarke) for rigour on larger qualitative sets.
- **Insight statement:** "We observed [behaviour] in [n of N, segment], because [reason], which means [implication for the decision]."
- **Atomic research** (Tomer Sharon's Polaris; Daniel Pidcock): store experiments → facts → insights → recommendations as linked units so findings outlive the report. Repositories: Dovetail, Condens, or a disciplined spreadsheet.
- **Opportunity solution tree** (Teresa Torres, *Continuous Discovery Habits*): outcome → opportunities from research → solutions → assumption tests; supports weekly customer contact.

### Research operations
Research ops covers recruitment pipelines, consent templates, participant panels, repositories, tooling and governance (ResearchOps Community). Set up when more than one team does research or "democratised" research by non-researchers needs guardrails: templates, review of guides, and a rule that evaluative research can be democratised before generative research is.

### Ethics, consent and data protection
- **Informed consent:** purpose, what is recorded, who sees it, retention, right to stop at any time without losing the incentive. Consent to take part and consent to record are separate.
- **GDPR / UK GDPR:** identify the lawful basis (often consent or legitimate interests), minimise data, set retention (delete raw recordings after synthesis where possible), pseudonymise transcripts, sign DPAs with tool vendors, check international transfers. Health, biometric or other special-category data needs an Article 9 condition and often a DPIA.
- No covert recording; no deception without debrief and ethics approval.
- AI transcription and summarisation tools process personal data: check vendor terms, training use and data location before uploading recordings.

## Idea-generation moves

- **"What would we do differently if the answer were X?"** If nothing, skip the research.
- **"Last time, not usually."** Replace every "do you usually…" with "tell me about the last time…".
- **"Watch, then ask."** Observe the task first, interview second.
- **"Find the extreme users."** Power users and people who quit reveal what the average hides.
- **"Recruit the non-customer."** People who chose a competitor or nothing explain the market.
- **Five-second and first-click tests** to check whether the page communicates its purpose before a full test.

## Challenge and pitfalls

- **Challenge the premise:** do you need new research, or are the answers already in support tickets, sales calls and analytics? Would a concierge or fake-door test answer the question faster?
- **Leading questions and pitching.** "Would you use a feature that…?" produces polite yeses.
- **Confirmation bias in synthesis.** Have a second person code a sample; count disconfirming evidence.
- **Unrepresentative samples.** Colleagues, friends and panel professionals are not your users.
- **Quant claims from qual samples.** "80% of users" from five sessions is meaningless.
- **Findings that die in a deck.** Tie each insight to a decision owner and a backlog item.
- **Red-team question:** "If this study had come back with the opposite result, would we have believed it?"

## Output shapes

- **Research plan:** decision, research questions, method and rationale, participants and screener, sample, schedule, consent and data plan, owner.
- **Interview or discussion guide** with timings per section only if the user wants them.
- **Usability test plan:** tasks, success criteria, metrics (success, SEQ, SUS), moderation, sample per segment.
- **Findings table:** #, finding, evidence (n/N, quotes, clips), severity 0–4, affected task, recommendation, owner.
- **Insight statements** and an opportunity solution tree in Mermaid `flowchart TD`.

## Related references

`user-experience-design.md` · `customer-experience.md` · `ab-testing-integration.md` · `lean-startup-methodology.md` · `gdpr-compliance-frameworks.md`
