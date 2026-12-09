# Root Cause Analysis

> **Load when:** investigating why something went wrong after the fact (a defect, outage, safety event, failed project, customer complaint) and turning the findings into actions that prevent recurrence; also when designing a post-incident review process or a just culture.
> **Not for:** diagnosing a live fault right now (→ `troubleshooting-and-problem-solving.md`), running a cyber incident while it is happening (→ `incident-response-strategy.md`), designing the quality system that tracks CAPA (→ `quality-assurance.md`), modelling feedback loops in general (→ `systems-thinking.md`).
> **Boundary:** investigations into serious harm, regulated incidents or possible misconduct may have legal, regulatory or disciplinary consequences. Keep learning reviews separate from disciplinary processes, and point the user to their legal, safety or HR function where those apply.

## Opening questions

Ask one at a time; skip any already answered.

1. **What exactly happened, and what should have happened?** A specific problem statement (what, where, when, how big) prevents the investigation from wandering.
2. **How serious is it, and is it a one-off or a pattern?** This sets the depth: a 30-minute 5 Whys or a multi-week investigation.
3. **What evidence exists?** Logs, data, records, physical parts, timelines, witnesses. Evidence decays fast; preserve it first.
4. **Why are you investigating: learning, accountability, a regulator or a customer?** Mixed purposes poison learning; agree the purpose.
5. **What has changed recently?** New people, process, supplier, software, volume or season.
6. **Who will own and fund the actions?** Investigations that end with no owner produce reports, not change.

## Frameworks and tools

### Run sheet for any investigation
1. **Contain** the harm and preserve evidence.
2. **Problem statement:** what, where, when, extent. Add **IS / IS NOT** (Kepner-Tregoe): where does it occur and where could it but does not? The contrast points at causes.
3. **Timeline** of events and conditions, built from evidence, not memory alone.
4. **Causal analysis** with one or more of the methods below.
5. **Verify** each proposed cause against the evidence: could it explain the IS and the IS NOT? Can you reproduce or switch the effect on and off?
6. **Actions** ranked by strength (see action hierarchy), each with owner, date and success measure.
7. **Effectiveness check** after an agreed period: did recurrence stop?

### Method chooser
| Method | Use when | How | Weakness |
|---|---|---|---|
| **5 Whys** (Toyota production system, Taiichi Ohno) | Simple, local problems; quick team sessions | Ask "why?" from the problem until you reach a cause you can act on; write each answer as a fact you can check | Single path, stops where the team's knowledge stops, often ends at "human error". Card (*BMJ Quality & Safety*, 2017) argues it is unfit for complex safety events. Branch it into a tree and verify each link. |
| **Fishbone / Ishikawa** (Kaoru Ishikawa) | Brainstorming many possible causes in a group | Problem at the head; bones such as people, methods, machines, materials, measurement, environment (or policies, procedures, systems for services). Then vote on likely causes and test them | Generates candidates, proves nothing; categories can become a checklist |
| **Fault tree analysis** (Bell Labs, 1960s) | Safety-critical or technical systems; combinations of failures | Top event → AND/OR gates → basic events. Find minimal cut sets; add probabilities if data exists | Effort; needs system knowledge; weak on human and organisational factors |
| **Apollo RCA / RealityCharting** (Dean Gano) | Contested events where people hold different stories | Every effect has at least one **action** and one **condition** cause; build a cause-and-effect chart where each cause needs evidence | Charts grow large; needs a facilitator who enforces evidence |
| **Events and causal factor charting** | Complex sequences, multiple actors | Timeline of events (boxes) with conditions (ovals) beneath; mark causal factors where removing them would have prevented or reduced the outcome | Shows sequence well, explains "why" less well without another method |
| **Change analysis** | Something used to work and now does not | Compare the problem situation with a similar one without the problem; list every difference and every change; test which explains the effect | Misses latent conditions that were always there |
| **Barrier analysis / Swiss cheese** (James Reason) | Several defences should have stopped it | List each barrier, whether it existed, worked, failed or was bypassed, and why | Linear picture of a non-linear system |
| **8D** (Ford) | Customer-facing manufacturing problems needing a standard report | Team, describe, contain, root cause, corrective action, validate, prevent, recognise | A report format; still needs a real causal method inside D4 |

### Blameless post-incident reviews
- **Google SRE** (*Site Reliability Engineering*, 2016, chapter on postmortem culture): write a postmortem for defined triggers, assume good intentions, focus on systems, share widely, track action items.
- **Learning from Incidents (LFI)** community and resilience engineering: ask how the work normally succeeds and what made sense to people at the time; capture the messy detail of real work rather than compliance with procedure.
- **"There is no root cause."** Richard Cook's *How Complex Systems Fail* (1998) and John Allspaw's writing argue that incidents in complex systems arise from several contributing factors combining, and that naming one root cause is a social choice that ends inquiry. Use "contributing factors" for complex sociotechnical events; keep "root cause" for simpler technical failures where it fits.
- **Just culture** (Sidney Dekker, *Just Culture*): separate honest mistakes and at-risk behaviour from reckless conduct; ask "who is hurt, what do they need, whose obligation is it to meet that need?" rather than "who broke the rule?". Restorative, not retributive.
- **Healthcare:** NHS England replaced the Serious Incident Framework with the **Patient Safety Incident Response Framework (PSIRF)**, introduced from 2022, which favours system-based learning responses (for example SEIPS, after-action reviews) over traditional RCA. Check the current version for clinical contexts.

### Action hierarchy
Rank actions by how much they depend on people remembering to do the right thing (after the US VA National Center for Patient Safety; NPSF's *RCA²*, 2015):
| Strength | Examples |
|---|---|
| **Stronger** | Remove the hazard, forcing functions and interlocks, simplify the process, standardise equipment, physical or architectural change |
| **Intermediate** | Checklists and cognitive aids, redundancy, more staff, software enhancements, reduce distractions, simulation training |
| **Weaker** | Double checks, warnings, new procedures or policies, training, "be more careful" memos, disciplinary action |
Every serious finding needs at least one stronger or intermediate action, or a stated reason why none is possible.

### Turning findings into tracked actions
Write each action as: action, contributing factor it addresses, strength, owner, due date, measure of success, verification date. Put them in the same tracker as other work, not a separate document. Review overdue actions at a standing meeting and report closure **with effectiveness evidence**, not just completion.

## Idea-generation moves

- **Second story.** "What made this action reasonable to the person at the time?"
- **IS / IS NOT.** "Where could this have happened but did not? What is different there?"
- **Branch the why.** "What else, together with this cause, was needed for the outcome?"
- **Normal work.** "How does this usually go right, and what was different this time?"
- **Three incidents test.** "Would this action have prevented the last three similar incidents?"
- **Strengthen the action.** "Can we turn this training action into a design change?"

## Challenge and pitfalls

- **Stopping at "human error".** Treat it as a symptom: ask what in the system made the error likely or undetected.
- **Hindsight and outcome bias.** Judging decisions by what is now known, or by how bad the outcome was.
- **Confirmation bias.** The first plausible cause stops the search. Require evidence for each link and test at least one rival explanation.
- **Counterfactual language.** "Should have", "failed to" and "could have" describe what did not happen and explain nothing.
- **Weak actions only.** Retraining and new procedures feel decisive and rarely change outcomes.
- **Blameless in name only.** If anyone is disciplined after a "blameless" review, reporting will stop.
- **Challenge the premise:** "Is this one incident worth a deep dive, or are we missing the pattern across many small ones?"
- **Red-team question:** "Which of our existing defences failed silently here, and where else do we rely on it?"

## Output shapes

- **Problem statement and IS / IS NOT table.**
- **Timeline:** time, event, source of evidence, conditions, decision points.
- **Fishbone diagram** (Mermaid mindmap or flowchart) or a **branched cause tree** with evidence on each link.
- **Post-incident review:** summary, impact, timeline, contributing factors, what went well, where we got lucky, actions.
- **Action tracker:** action, factor addressed, strength, owner, due date, success measure, effectiveness result.
- **8D report** skeleton for automotive or customer-mandated formats.

## Related references

`troubleshooting-and-problem-solving.md` · `incident-response-strategy.md` · `quality-assurance.md` · `systems-thinking.md` · `decision-tracking.md`
