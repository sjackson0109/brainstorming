# Training and Development

> **Load when:** deciding whether training is the answer to a performance problem, designing a learning programme or curriculum, choosing learning methods, building skills frameworks for development, or evaluating whether learning changed behaviour and results.
> **Not for:** deciding which skills the organisation needs and in what numbers (→ `workforce-planning.md`), capturing and sharing organisational knowledge (→ `knowledge-management.md`), behaviour change during a transformation (→ `change-management-psychology.md`), engagement and retention (→ `employee-engagement.md`), designing a single workshop session (→ `workshop-facilitation.md`).
> **Boundary:** use evidence-based learning science. Do not recommend matching instruction to "learning styles", "left/right brain" approaches or other neuromyths. AI literacy training may be a legal duty for EU deployers of AI (EU AI Act Art. 4; see `eu-ai-act-compliance.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What should people do differently, and how will you see it?** A behaviour on the job, not "understand X".
2. **What business measure should move, and what is it now?** Errors, sales conversion, time to competence, safety incidents, customer complaints.
3. **Why aren't they doing it already?** Lack of knowledge or skill, or unclear expectations, missing tools, poor feedback, conflicting incentives? Only the first is a training problem.
4. **Who are the learners?** Experience level, role, time available, location, access needs, language.
5. **What support exists after the course?** Manager involvement, practice opportunities, job aids.
6. **Is there a compliance or licensing driver** (health and safety, regulated roles, AI literacy) that fixes content or evidence requirements?

## Frameworks and tools

### Needs analysis: is it a training problem?
- **Gilbert's Behaviour Engineering Model** (*Human Competence*, 1978): check environment first (information and feedback, resources and tools, incentives), then the individual (knowledge and skills, capacity, motives). Gilbert argued environmental fixes usually give more leverage.
- **Mager & Pipe, *Analyzing Performance Problems*:** "Could they do it if their life depended on it?" If yes, it is not a skill gap; fix consequences, obstacles or feedback instead.
- **Action Mapping** (Cathy Moore): business goal → observable behaviours → realistic practice activities → only the information needed for that practice. Use it to cut content that does not change behaviour.
- Output: a gap table of behaviour × cause (skill / environment / motivation) × solution (training, job aid, process fix, management action).

### Writing objectives
Use Bloom's revised taxonomy (Anderson & Krathwohl, 2001) to pitch the verb at the right level (remember, understand, apply, analyse, evaluate, create), and write each objective as an observable performance with conditions and standard. If the job needs "apply", a quiz testing "remember" is not evidence.

### Evidence-based learning methods
| Principle | What to do | Key source |
|---|---|---|
| Retrieval practice | Make learners recall and apply, not reread: scenarios, low-stakes quizzes, explain-back | Roediger & Karpicke, 2006; Dunlosky et al., 2013 |
| Spaced practice | Spread practice over days and weeks; schedule follow-up refreshers instead of one long event | Cepeda et al., 2006 |
| Interleaving and varied practice | Mix problem types once basics are in place | Dunlosky et al., 2013 (moderate evidence) |
| Worked examples, then fading | Show solved examples for novices, remove support as skill grows | Sweller, cognitive load theory |
| Deliberate practice with feedback | Targeted practice on specific weaknesses with expert feedback | Ericsson et al., 1993 |
| Transfer support | Manager briefing before, practice on the job after, job aids at the point of need | Baldwin & Ford, 1988; Blume et al., 2010 |

Caveats: deliberate practice explains less variance in performance than once claimed, and less in professions than in games and music (Macnamara, Hambrick & Oswald, 2014 meta-analysis). Adjust format to the *content* and the task, not to a learner's preferred "style" (Pashler et al., 2008 found no adequate evidence for the meshing hypothesis).

### 70-20-10, as a heuristic only
Attributed to research at the Center for Creative Leadership and popularised by Lombardo & Eichinger: roughly 70% of development from challenging experience, 20% from others, 10% from formal courses. Use it to remind stakeholders that courses alone rarely change behaviour, and to design stretch assignments, coaching and feedback. It is not an empirically validated ratio and not a budget formula.

### Design process: ADDIE versus SAM
| | ADDIE (Analyse, Design, Develop, Implement, Evaluate) | SAM (Successive Approximation Model; Michael Allen, 2012) |
|---|---|---|
| Use when | Stable, regulated or large-scale content needing sign-offs | Requirements unclear, stakeholders need to see it to judge it |
| Strength | Traceability, thorough analysis | Early prototypes, fast feedback, less wasted build |
| Risk | Slow; errors found late if run as a strict waterfall | Scope creep without a clear goal and stop rule |

Either way, test a prototype with real learners before full build.

### Evaluation
- **Kirkpatrick four levels** (reaction, learning, behaviour, results; updated as the "New World Kirkpatrick Model", 2016): plan from Level 4 backwards. Critiques: the levels are not a causal chain, and reaction scores correlate weakly with learning (Alliger et al., 1997 meta-analysis; Holton, 1996).
- **Phillips ROI Methodology** adds a fifth level: monetary benefit versus cost, with isolation of the programme's effect (control groups, trend analysis, estimates). Use for expensive, high-visibility programmes; isolation is the hard and contestable part.
- **Thalheimer's LTEM** (Learning-Transfer Evaluation Model, 2018): eight tiers from attendance (1), activity (2) and learner perceptions (3) through knowledge (4), decision-making competence (5) and task competence (6) to transfer (7) and effects of transfer (8). Use it to show that tiers 1–3 say little about learning and to push evaluation up to realistic decision and task performance.
- **Brinkerhoff's Success Case Method:** study the most and least successful learners to learn what made transfer work or fail; cheap and persuasive.

### Skills frameworks for development
Use an existing framework as the backbone: SFIA 9 (2024) for digital and IT roles, ESCO or O\*NET for broad occupations, professional body frameworks where they exist (e.g. CIPD Profession Map). Define proficiency levels with observable evidence, link each level to development activities and on-the-job assignments, and review annually. Self-assessed skills ratings are a conversation starter, not evidence.

## Idea-generation moves

- **"Fix the environment first."** For each behaviour, ask what tool, feedback or incentive change would make training unnecessary.
- **"Practice, not content."** Replace one slide module with three realistic decision scenarios.
- **"Space it out."** Break one-day events into short sessions with retrieval tasks spread over weeks.
- **"Manager in the loop."** Design a ten-minute pre-brief and a 30-day follow-up conversation for managers.
- **"Job aid instead of course."** If it is rarely done and easy to look up, give a checklist at the point of need.
- **"Measure the behaviour."** Pick one observable behaviour and decide now how you will see it at 60 days.

## Challenge and pitfalls

- **Challenge the premise:** "We need training" is often a request to be seen doing something. Ask what will be different and whether a non-training fix is cheaper.
- **Learning styles and other neuromyths** still appear in vendor material; ask for evidence.
- **Happy sheets as proof:** satisfaction is not learning and learning is not transfer.
- **Information dumps:** content coverage measured instead of practice and performance.
- **No transfer climate:** learners return to managers who do not support the new behaviour.
- **Over-claiming ROI** with no isolation of effects.
- **Monitoring creep:** learning analytics that track individuals' behaviour or infer emotion raise data-protection issues, and emotion recognition at work is prohibited in the EU (AI Act Art. 5).
- **Red-team question:** "If we cancelled this programme, what measurable thing would get worse, and how would we know?"

## Output shapes

- **Performance gap table:** behaviour × cause × solution (training or not) × owner.
- **Action map:** goal → behaviours → practice activities → minimum information.
- **Programme blueprint:** objectives (Bloom level), methods, spacing schedule, practice and feedback, manager actions, job aids.
- **Evaluation plan:** LTEM tier or Kirkpatrick level × measure × source × timing × owner.
- **Skills matrix:** skill × proficiency level × evidence × development activity.

## Related references

`workforce-planning.md` · `knowledge-management.md` · `change-management-psychology.md` · `employee-engagement.md` · `workshop-facilitation.md`
