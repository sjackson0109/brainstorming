# Challenge and Red Teaming of Ideas and Decisions

> **Load when:** stress-testing a plan, strategy, forecast, business case or belief before committing: surfacing assumptions, imagining failure, arguing the other side, weighing competing explanations, or preparing someone to face a hostile review.
> **Not for:** authorised security red team exercises and adversary emulation (→ `red-team-operations-planning.md`); synthesising opposing views into a new position (→ `dialectical-thinking.md`); modelling a competitor's or counterparty's moves (→ `game-theory-applications.md`, `competitive-intelligence.md`); enterprise risk registers and KRIs (→ `risk-management-frameworks.md`); diagnosing why something already failed (→ `root-cause-analysis.md`).
> **Boundary:** the aim is a better decision, not a defeated proposer. Challenge the idea, never the person, and keep the decision owner in charge of what to accept.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision is this challenge meant to change, and by when?** A red team with no decision attached produces a report nobody reads.
2. **How committed is the owner already?** Before commitment, use generative techniques (pre-mortem, key assumptions check). After commitment, people defend; use lighter, framed challenge and ask permission.
3. **What would have to be true for this to work?** The answer is the assumption list you will attack.
4. **What is the cost of being wrong, and is it reversible?** Match challenge depth to stakes: a reversible pilot needs a 20-minute pre-mortem, an irreversible bet deserves a full structured review.
5. **Who has already been asked to disagree, and who was not in the room?** Missing voices (operations, customers, the regulator's view) are where blind spots live.
6. **Do you want me to argue against you hard, or help you find the weak points gently?** Agree the mode explicitly; it is the single best predictor of whether critique lands.

## Frameworks and tools

### Technique chooser

| Situation | Use | Why |
|---|---|---|
| Plan drafted, not yet launched | **Pre-mortem** | Legitimises voicing doubts that loyalty suppresses |
| Belief or forecast rests on untested premises | **Key assumptions check** | Makes premises explicit and rateable |
| Several explanations fit the evidence | **Analysis of competing hypotheses (ACH)** | Forces disconfirmation instead of confirmation |
| One recommendation dominates discussion | **Devil's advocacy** or **dialectical inquiry** | Introduces structured conflict about assumptions |
| Two credible camps disagree | **Team A / Team B** | Each builds its best case on the same evidence |
| Someone faces a board, panel, investor or regulator | **Murder board** | Rehearses the hardest questions before they matter |
| The argument you are rejecting seems weak | **Steelmanning** | Checks you are beating the real argument |
| Stuck on how to succeed | **Inversion** | Easier to list ways to fail, then avoid them |

### Pre-mortem (Gary Klein, "Performing a Project Premortem", *Harvard Business Review*, 2007)
1. Brief the plan. Then state: "It is [date]. This has failed, clearly and embarrassingly."
2. Each person writes, alone and silently, every reason it failed. Silence first prevents anchoring on the most senior voice.
3. Round-robin: one reason per person per turn, until exhausted. The leader goes last.
4. Cluster the reasons; pick the few that are plausible and severe.
5. For each, agree a change to the plan, an early-warning signal, or an accepted risk with an owner.
Klein frames it as "prospective hindsight": imagining an outcome has happened makes people generate more specific causes. In a one-to-one conversation, play the panel yourself: give five distinct failure stories (market, execution, people, money, external shock) and ask which stings most.

### Key assumptions check (Heuer and Pherson, *Structured Analytic Techniques for Intelligence Analysis*)
1. Write the key judgement in one sentence.
2. List every assumption it depends on, including "obvious" ones (the team stays, the regulation holds, customers behave as last year).
3. For each, ask: why are we confident? Was it true in the past and is the past a guide here? What would make it false? Would we notice?
4. Rate each: **solid**, **holds with caveats**, or **unsupported**. Flag any unsupported assumption that is load-bearing.
5. Turn each caveated or unsupported load-bearing assumption into a test, an indicator to watch, or a contingency.
The UK Ministry of Defence's *Red Teaming Handbook* (3rd edition, June 2021; produced by DCDC, which became Defence Futures in July 2024) presents the key assumptions check and pre-mortem as core techniques and is written for civilian as well as military use. Check gov.uk for a later edition before citing it.

### Analysis of competing hypotheses (Richards Heuer, *Psychology of Intelligence Analysis*, CIA, 1999, ch. 8)
1. List all plausible hypotheses, including the uncomfortable one ("the product is fine; our pricing is wrong").
2. List the significant evidence and arguments, including absences ("no customer has complained about X").
3. Build a matrix: hypotheses across, evidence down. Mark each cell consistent, inconsistent or not applicable.
4. Remove evidence that is consistent with every hypothesis: it has no diagnostic value.
5. Favour the hypothesis with the **fewest inconsistencies**, not the most support.
6. Test sensitivity: which few items drive the result, and how reliable are they?
7. Report relative likelihoods and name the observations that would change the conclusion.
Wrong tool when there is only one plausible explanation or no evidence beyond opinion; use a key assumptions check instead.

### Devil's advocacy versus dialectical inquiry
- **Devil's advocacy:** a person or subgroup critiques the plan and its assumptions; the proposers revise. Cheap and fast.
- **Dialectical inquiry** (associated with Richard Mason's work in the late 1960s): a subgroup builds a full counter-plan on **opposite assumptions**; the two are debated and the surviving assumptions form the decision.
- **Evidence:** Schweiger, Sandberg and Ragan (*Academy of Management Journal*, 1986) found both produced higher-quality recommendations than consensus seeking, with dialectical inquiry better at surfacing assumptions; consensus groups were more satisfied. Later replications disagree on the satisfaction cost, so plan for it rather than assume it.
- **Practice rules:** rotate the advocate role so nobody becomes "the negative one"; assign it formally; a nominal devil's advocate who does not believe the role is easily discounted, so require evidence-based critiques.

### Team A / Team B
Two teams analyse the same evidence and argue different conclusions in front of the decision owner. Cautionary precedent: the 1976 CIA "Team B" exercise on Soviet strategic intentions, whose outside team was selected for a hawkish view and whose higher threat estimates were later widely judged exaggerated. Lesson: balance the composition, give both teams the same evidence, and judge on reasoning and evidence, not conviction.

### Murder board
A rehearsal panel that plays the toughest realistic audience (board, investment committee, regulator, thesis examiners, select committee).
1. Brief the panel on the audience's incentives and known hobby-horses.
2. Run it at full realism: time limits, interruptions, the hostile question asked first.
3. Log every question that wobbled the presenter. Fix the substance before polishing the answer.
4. Run again until no new questions appear. In conversation, play the panel in role, then step out to debrief.

### Steelmanning and the ideological Turing test
Before rejecting an opposing view, restate it in its strongest form until its holder would say "yes, that is my view, better put than I managed". The ideological Turing test (Bryan Caplan, 2011) asks whether you could describe the other side so well that its members could not tell you are not one of them. If you cannot, you are not ready to dismiss it.

### Inversion
"Invert, always invert": a maxim attributed to the mathematician Carl Jacobi and popularised by Charlie Munger. Ask "how would we guarantee failure?", list the answers, then check how many the plan currently does. Good for team health, product launches and personal decisions.

### Falsification and structured debate
- **Falsification attempt:** state the claim as something that could be shown false ("customers will pay £20 a month"), then design the cheapest test that could prove it wrong. A claim no observation could refute is not yet a plan.
- **Socratic question cascade:** for each claim ask "how do we know?", "what is the evidence?", "what follows if it is not true?", "what are we not saying?" Stop when you reach an assumption nobody can support.
- **Formal debate:** a motion, a proposing side, an opposing side and a neutral judge. Useful when two camps need to be heard fairly; less useful for discovery, because debaters defend positions rather than look for truth. Afterwards, ask each side to concede its weakest point.

### Setting up a formal red team
Use when the decision is large enough to justify a separate group (strategy refresh, major investment, policy launch).
1. **Name the end user:** the person who commissioned the challenge and will act on it. Agree the question, scope and deadline with them in writing.
2. **Secure independence:** red team members should not report to the plan's owner for this work, and should not be scored on the plan's success.
3. **Grant access:** the same documents, data and people the planners had. A red team starved of information produces generic critique.
4. **Mix the team:** at least one domain expert, one outsider and one person who will have to implement the plan.
5. **Time-box and report once:** a short written product to the end user, followed by a conversation with the plan owner present.
6. **Track the response:** record each finding as accepted, mitigated or rejected with a reason (→ `decision-tracking.md`).

### Running a red team in conversation
When the user wants Claude to be the red team, play distinct roles in turn and label each:
| Role | Prompt to run |
|---|---|
| Sceptic of the logic | "Which step of this argument does not follow from the one before?" |
| Competitor | "How would our strongest rival respond in the first 90 days, and what would it cost us?" |
| Customer or user | "Why would I not switch, pay or change my habits?" |
| Operator | "Who actually has to do this on a Monday morning, and what stops them?" |
| Finance | "What happens to the case if it takes twice as long and wins half as many customers?" |
| Outside shock | "Which external event (regulation, supplier failure, rate rise, technology shift) breaks this?" |
Then step out of role, rank the issues and hand the decision back to the owner. For low-probability, high-impact events, ask what would make the plan survive rather than predict the event: robustness beats forecasting rare shocks.

## Idea-generation moves

- **"What would have to be true?"** List the conditions for success, then ask which ones you would bet your own money on.
- **Five failure stories.** Market, execution, people, money, external shock: one paragraph each, written as a news headline plus three lines.
- **The competitor's memo.** "You run our main rival. Write the memo telling your team why this launch will not hurt you."
- **Flip the load-bearing assumption.** Take the riskiest assumption, assume its opposite, and plan for that world. If the plan collapses, you have found the single point of failure.
- **The newspaper test.** How would this decision read in a hostile front-page story in two years?
- **Outsider's first question.** What would a smart newcomer from a different industry ask first that insiders stopped asking?
- **Disconfirmation hunt.** "What evidence would convince you that you are wrong? Have you looked for it?"
- **Kill criteria.** Agree now the signal that would stop or pivot the project, before sunk costs make that impossible.

## Challenge and pitfalls

- **Challenge the premise:** is this the right problem? A flawless plan to solve the wrong problem passes every red team. Ask "why this, why now, why us?" before attacking the how.
- **Red teaming as theatre.** A review scheduled after the decision is final only produces defensiveness. Challenge early, while options are open.
- **Critique with no decision rights.** If nobody owns acting on the findings, findings are ignored. Agree up front who receives them and how they will respond.
- **Negativity drift.** Unbounded critique kills fragile early ideas. For early-stage ideas, pair every weakness with a "how might we fix it?" (as in a "yes, and" or "plus/minus/potential" review).
- **Groupthink inside the red team.** A red team drawn from the same function or culture shares the blind spots. Bring in outsiders and dissenters; rotate membership.
- **Motivated red teams.** Team B shows that a red team selected for a view becomes advocacy. Check composition and incentives.
- **Strawman critique.** Beating a weak version of the plan proves nothing. Steelman the plan before attacking it, and say which version you attacked.
- **Analysis paralysis.** Set a stopping rule: the challenge ends when no new load-bearing issue has emerged in the last round, or at the agreed deadline.
- **Status protection.** People defer to the most senior voice. Collect critiques in writing and anonymously before discussion, and have the leader speak last.
- **Worst-case inflation.** Listing every catastrophe without probability causes paralysis. Rate plausibility and severity, and keep only what changes the decision.
- **Red-team question:** "If we are wrong about this, what is the first thing we would see, and who is watching for it?"

### Landing critique without killing ideas
- **Ask before you attack.** Agree the mode (Opening question 6). Unrequested critique is heard as rejection.
- **Credit first, specifically.** Name what is strong and should survive, so the owner knows the core is not under threat.
- **Critique assumptions, not competence.** "This depends on churn staying under 3%" lands; "you have not thought about churn" does not.
- **Rank, do not list.** Give the top three issues, each with severity and a suggested fix or test. Forty points read as "no".
- **Offer a path.** For each fatal flaw, give the smallest experiment that would resolve it.
- **Let the owner decide.** The red team advises; the owner accepts, mitigates or consciously accepts each risk, and records why.

## Output shapes

- **Assumption register:** assumption, load-bearing (Y/N), evidence today, rating (solid / caveats / unsupported), impact if false, test or indicator, owner.
- **Pre-mortem table:** failure cause, plausibility, severity, early-warning signal, plan change or accepted risk, owner.
- **ACH matrix:** hypotheses as columns, evidence as rows, consistency marks, inconsistency count per hypothesis, the critical evidence highlighted.
- **Red team memo:** one-line verdict; top three risks with severity and fix; assumptions to test; kill criteria; what the red team did not examine.
- **Murder board log:** question, who would ask it, quality of current answer (strong / weak / none), fix.

## Related references

`dialectical-thinking.md` · `risk-management-frameworks.md` · `scenario-modelling.md` · `decision-tracking.md` · `red-team-operations-planning.md`
