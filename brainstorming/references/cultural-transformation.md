# Cultural Transformation

> **Load when:** diagnosing an organisation's culture, defining a target culture, or designing how to shift it: values that do not match behaviour, culture clashes after a merger, a safety or speak-up problem, or a strategy the current culture will block.
> **Not for:** running a specific change programme, readiness or change comms (→ `change-management-psychology.md`), structure and decision rights (→ `organisational-design.md`), engineering and DevOps culture practices (→ `devops-culture.md`), national and cross-cultural differences (→ `cultural-intelligence.md`), engagement surveys and retention (→ `employee-engagement.md`), inclusion programmes (→ `diversity-inclusion.md`).
> **Boundary:** culture diagnosis uses consented surveys, interviews, observation and operational data. Do not suggest monitoring messages, sentiment scraping, facial or emotion analysis (workplace emotion recognition is prohibited under EU AI Act Art. 5 since 2 February 2025; GDPR/UK GDPR and local labour law also apply). Linking pay or dismissal to "values" ratings carries legal and fairness risk; involve HR and counsel.

## Opening questions

Ask one at a time.

1. **What business problem does the culture cause?** "Decisions take months", "near-misses are not reported", "teams hoard information". Culture change without a performance link becomes a values poster.
2. **What would we see people doing differently?** Get three to five observable behaviours, with who does them and when.
3. **What do leaders reward, tolerate and punish today?** Real examples: who got promoted, what happened after the last failure.
4. **Whose culture?** Whole organisation, a function, an acquired company, a site. Subcultures often matter more than the corporate one.
5. **What evidence do you already have?** Surveys, exit interviews, incident reviews, grievance data, customer complaints.
6. **Are the top team willing to change their own behaviour first?** If not, scope down or stop.

## Frameworks and tools

### Schein's three levels (*Organizational Culture and Leadership*)
- **Artefacts:** what you see and hear (office layout, meetings, dress, jargon, processes). Easy to observe, hard to interpret.
- **Espoused beliefs and values:** what people say they value (strategy, values statements).
- **Basic underlying assumptions:** taken-for-granted beliefs that actually drive behaviour.
- **How:** for each stated value, list artefacts that support it and artefacts that contradict it. Where they contradict, ask "what must people believe for this behaviour to make sense?" That is the assumption to work on.
- **Embedding mechanisms (Schein's primary ones):** what leaders pay attention to, measure and control; how they react to crises and critical incidents; how they allocate resources; deliberate role modelling and coaching; how they allocate rewards and status; how they recruit, select, promote and remove people. Use these as the intervention checklist; they outweigh any communications campaign.

### Competing Values Framework and OCAI (Quinn & Rohrbaugh; Cameron & Quinn)
Two axes (flexibility vs stability; internal vs external focus) give four culture types: **Clan** (collaborate), **Adhocracy** (create), **Market** (compete), **Hierarchy** (control).
- **How:** the OCAI asks respondents to split 100 points across the four types on six dimensions, for "now" and "preferred". Plot both profiles; discuss the biggest gaps and what each type would *lose* if you shifted.
- **Caveats:** scores are ipsative (a gain in one type is a loss elsewhere), so they show relative emphasis, not absolute strength. All four types are needed somewhere; a "move everything to Adhocracy" target is a red flag.

### Denison model (Daniel Denison)
Four traits linked in Denison's research to performance: **mission**, **adaptability**, **involvement**, **consistency**, each with three indices. The survey is proprietary (Denison Consulting) and benchmarked. Use the four traits as a conversation frame even without the survey: "Where are we strong on consistency but weak on adaptability?"

### Westrum typology (Ron Westrum, 2004)
Classifies culture by how information flows: **pathological** (power-oriented: messengers shot, failure leads to scapegoating), **bureaucratic** (rule-oriented: messengers neglected, failure leads to "justice"), **generative** (performance-oriented: messengers trained, failure leads to inquiry, novelty implemented). Widely used in safety-critical settings and in DORA's software-delivery research, which uses short Likert survey items based on it.
- **How:** take the last significant failure. Walk through what happened to the person who raised it, who was blamed, and what changed. Place it on the typology.

### Cultural web (Gerry Johnson, with Scholes)
Six elements around a central **paradigm**: stories, rituals and routines, symbols, power structures, organisational structures, control systems.
- **How:** draw two webs, current and desired. For each element, write two or three concrete items. The gaps become the intervention list (e.g. "control systems: approvals over £5k need three signatures" → "budget holders approve to £50k").

### Culture as behaviours and systems
Treat culture as the pattern of behaviour that systems and leaders make rational. Build a **from/to behaviour table**, then trace each behaviour to the systems that sustain it:

| From (now) | To (target) | Sustaining systems to change | Leader signal |
|---|---|---|---|
| Problems hidden until escalation | Problems raised within a day | Blameless reviews; targets that do not punish red status | CEO thanks the first person to report a red |
| Decisions escalated to the top | Decided by the team closest to the work | Decision rights, delegated budgets | Executives push decisions back down |

### Measurement caveats
- Surveys capture climate and espoused values more than underlying assumptions; triangulate with interviews, observation and operational data (time to decision, escalation rates, incident reporting, internal mobility).
- Engagement scores are not culture scores.
- Before averaging survey scores into a team or unit "culture", check that respondents agree; high variance means there are subcultures, not one culture.
- Set a minimum group size for reporting and say how results will be used. Anonymity breaches destroy the candour you are measuring.
- Any behavioural metric you target will be gamed (Goodhart's law). Pair each one with a qualitative check.
- Expect years, not quarters, for shifts in assumptions; set interim behaviour milestones instead of a single "culture score" target.

## Idea-generation moves

- **"Follow the promotion."** List the last ten promotions; what behaviours did they reward? That is the real values statement.
- **"Last crisis replay."** What did leaders do in the last crisis, and what did everyone learn from it?
- **"One system, one behaviour."** Pick one target behaviour and change one system (a meeting, a metric, an approval) that blocks it. Run it as a 90-day experiment in one unit.
- **"Kill a ritual."** Which meeting, report or sign-off most embodies the old culture? What happens if it stops?
- **"Symbol audit."** Car parks, offices, who speaks first, whose calendar wins. Which symbols contradict the target?
- **"Preserve list."** Before changing anything, name what in the current culture must be protected.
- **"Merger web."** For two merging companies, draw both cultural webs and identify the three collisions most likely to hit customers.

## Challenge and pitfalls

- **Challenge the premise:** is this really culture, or is it unclear strategy, broken incentives, bad structure or one leader? "Culture" is often blamed for problems systems can fix faster.
- **Values poster syndrome.** New values with no change to rewards, promotions or controls increase cynicism.
- **Leader exemption.** Senior people who do not change their behaviour cancel the programme, whatever is said.
- **Copying another company's culture.** Cultures fit strategies and histories; imported slogans do not carry their systems.
- **One culture assumption.** Sales, engineering and operations may legitimately differ; target shared core behaviours, not uniformity.
- **Culture fit as a hiring filter.** It tends to reproduce sameness; assess against specific target behaviours instead.
- **Surveillance as measurement.** Monitoring staff for "culture signals" damages the trust you are trying to build and may be unlawful.
- **Red-team question:** "What would a cynical employee say this programme is really about, and what evidence would prove them wrong in six months?"

## Output shapes

- **Schein gap table:** espoused value × supporting artefacts × contradicting artefacts × inferred assumption.
- **OCAI profile:** now vs preferred plot on the four quadrants, with the three largest gaps explained.
- **Cultural web:** current and desired, side by side, with gap actions.
- **From/to behaviour table:** behaviour, sustaining systems, leader signals, owner.
- **Embedding-mechanism plan:** Schein's six primary mechanisms × specific actions × owner.
- **Measurement plan:** indicators (survey, operational, qualitative), reporting thresholds, cadence.

## Related references

`change-management-psychology.md` · `organisational-design.md` · `employee-engagement.md` · `devops-culture.md` · `diversity-inclusion.md`
