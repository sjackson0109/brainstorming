# Decision Tracking

> **Load when:** setting up or improving how a person, team or organisation records decisions and learns from them: decision journals, decision logs, architecture decision records (ADRs), who decides what, pre-mortems, kill criteria and decision reviews.
> **Not for:** updating beliefs quantitatively as evidence arrives (→ `bayesian-strategy-updating.md`), building forecasts (→ `forecasting-and-prediction-models.md`), wider knowledge capture and wikis (→ `knowledge-management.md`), moral reasoning about a choice (→ `ethical-decision-making.md`), board-level governance and delegations (→ `governance-frameworks.md`), adversarial review of a plan (→ `challenge-red-team.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What goes wrong today?** Decisions relitigated, nobody knows who decided, the same mistakes repeat, or projects never get stopped. Each points to a different fix.
2. **Whose decisions, and how many?** One founder's journal, a product team's log, an engineering team's ADRs, or an executive portfolio. Volume decides how light the format must be.
3. **Which decisions are worth recording?** Use reversibility and stakes (see below); logging everything kills the habit.
4. **Who decides, who must agree, and who is just informed?** If nobody can answer, fix decision rights before the log.
5. **When and by whom will decisions be reviewed?** No review date means no learning.
6. **Where does work already happen?** Repo, wiki, ticketing tool or spreadsheet. Put the log there.

## Frameworks and tools

### Which decisions to track
- **One-way and two-way doors** (Jeff Bezos, Amazon 2015 shareholder letter: "Type 1" and "Type 2"). Irreversible, high-stakes decisions get a full record and a pre-mortem; reversible ones get one line or nothing, and should be made fast.
- Rough triage: track a decision if it is hard to reverse, commits significant money or people, sets a precedent, or someone will later ask "why did we do this?".

### Decision record (journal or log entry)
Write it **before** the outcome is known. Minimum fields:

| Field | Prompt |
|---|---|
| Decision and date | What exactly did we choose? |
| Owner | One named person who decided (not a committee) |
| Context | What situation forced the choice? What constraints applied? |
| Options considered | Including "do nothing" and the option we nearly chose |
| Key assumptions | What must be true for this to work? |
| Expected outcome | Specific and measurable, with a date ("churn below 3% by Q3") |
| Confidence | Probability the expected outcome happens (e.g. 70%) |
| Kill criteria | The signals that will make us stop or reverse, set now |
| Review date | When we check, and who attends |
| State of mind (optional, personal journals) | Tired, rushed, under pressure? |

### Architecture decision records (ADRs)
Michael Nygard's format (2011): **Title, Status (proposed / accepted / superseded), Context, Decision, Consequences**. One short Markdown file per decision, numbered, stored in the code repository and reviewed like code. Never edit an accepted ADR's decision; write a new one that supersedes it. MADR (Markdown Any Decision Records) is a widely used extended template that adds considered options and pros and cons. ADR practice works for non-technical decisions too.

### Decision quality versus outcome quality
Annie Duke (*Thinking in Bets*, 2018) calls judging a decision by its result **"resulting"**. Good decisions can lose and bad ones can win. Review with a 2×2:

| | Good outcome | Bad outcome |
|---|---|---|
| **Good process** | Deserved success (check it was not luck) | Bad luck: keep the process |
| **Poor process** | Dumb luck: fix the process anyway | Deserved failure: fix the process |

Judge process with the **decision quality chain** (Spetzler, Winter and Meyer, *Decision Quality*, 2016): appropriate frame, creative alternatives, relevant and reliable information, clear values and trade-offs, sound reasoning, commitment to action. The decision is only as strong as its weakest link. Score each 0–100% "of the way to good enough" at review.

### Pre-mortem
Gary Klein (HBR, 2007). Before committing: "Imagine it is a year from now and this decision has failed badly. Write down every reason why." Everyone writes silently first, then share round-robin, then turn the top reasons into assumptions to monitor, mitigations, or kill criteria. It legitimises dissent that groups otherwise suppress.

### Kill criteria
Annie Duke (*Quit*, 2022) recommends setting **"state and date"** criteria in advance: "If by [date] we are not at [state], we stop." Write them into the record when commitment is lowest, because sunk cost and identity make quitting harder later. Name who has authority to trigger the stop.

### Decision rights
- **RAPID** (Bain & Company; Rogers and Blenko, "Who Has the D?", HBR 2006): Recommend, Agree (veto, use sparingly), Perform, Input, Decide. Exactly one D per decision.
- **DACI**: Driver, Approver, Contributors, Informed. Lighter; popularised by Atlassian's Team Playbook for project decisions.
- **RACI** suits task accountability, not decisions; do not use it to say who decides.
Map the 10–20 recurring decisions that cause friction, not every decision in the organisation.

### Review cadence and calibration
- Review each tracked decision at its review date, and run a **quarterly or half-yearly batch review** of the log.
- At review: what happened, which assumptions held, was the process sound (quality chain), what was luck, what do we change.
- **Calibration:** across many decisions with stated confidence, compare predicted probabilities with outcomes (a Brier score, or simply "of the decisions we were 80% sure of, how many came good?"). This needs dozens of records before it means anything.
- Review the decision *as made with the information then available*; read the original record before discussing the outcome, to limit hindsight bias.

### Tooling (keep it light)
A Markdown file per decision in the repo (ADR tooling such as `adr-tools` or a MADR template), a wiki page template, a shared spreadsheet, or a "decision" issue type in the team's tracker. The habit matters more than the tool: if writing a record takes over ten minutes for a routine decision, the format is too heavy.

## Idea-generation moves

- **"What would make us reverse this?"** Asked at decision time, it produces kill criteria and the key assumptions in one go.
- **Write the expected outcome as a number and a date.** Vague expectations cannot be reviewed.
- **Log the option you rejected and why.** It is the most useful line when the decision is questioned later.
- **Flip the pre-mortem.** After "why did it fail?", ask "it succeeded beyond expectations: why?" to find upside worth protecting.
- **Decision inventory.** List the last ten decisions that were relitigated; each one is a gap in decision rights or records.
- **Challenge the premise:** "Is the problem that decisions are not tracked, or that they are made unclearly in the first place? Would naming one owner per decision fix more than a new log?"

## Challenge and pitfalls

- **Resulting and hindsight bias.** Reviews that only ask "did it work?" teach the wrong lessons.
- **Records written after the fact.** They rationalise; write before the outcome is known.
- **Logging everything.** Volume kills the habit; triage by reversibility and stakes.
- **No review date or nobody turns up.** A log without reviews is an archive, not a learning system.
- **Committee decisions with no owner.** "We decided" means nobody can be asked why.
- **Records as blame tools.** If reviews punish bad outcomes, people stop recording honest confidence and assumptions. Keep reviews about process.
- **Over-built systems.** Dashboards, AI "decision recommenders" and analytics on a few dozen records are noise; start with a template and a calendar reminder.
- **Red-team question:** "Which decision in this log would we be most embarrassed to have reviewed, and why has it not been?"

## Output shapes

- **Decision record template** (the table above) or an ADR Markdown file.
- **Decision log table:** ID, date, decision, owner, type (one-way or two-way), confidence, expected outcome, kill criteria, review date, status, outcome, process score.
- **Decision rights matrix:** recurring decisions × RAPID or DACI roles.
- **Pre-mortem output:** failure reasons → assumption, mitigation or kill criterion, with owner.
- **Review pack:** the 2×2 luck/skill grid per decision, calibration summary, and process changes agreed.

## Related references

`bayesian-strategy-updating.md` · `forecasting-and-prediction-models.md` · `knowledge-management.md` · `challenge-red-team.md` · `governance-frameworks.md`
