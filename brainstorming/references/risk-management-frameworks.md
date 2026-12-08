# Risk Management Frameworks

> **Load when:** building or fixing an enterprise or project risk process: choosing a framework, writing risk statements, setting appetite and tolerances, assessing and quantifying risk, designing key risk indicators (KRIs) and continuous risk monitoring.
> **Not for:** board structures and decision rights (→ `governance-frameworks.md`), internal control design and testing (→ `coso-framework.md`), financial stress tests and scenario models (→ `financial-modelling-stress-testing.md`, `scenario-modelling.md`), running a live crisis (→ `crisis-management.md`), EU financial-sector ICT risk rules (→ `dora-resilience.md`), financial-crime and AML programme design (→ `anti-money-laundering.md`), HIPAA Security Rule risk analysis (→ `hipaa-compliance.md`).
> **Boundary:** "dynamic risk assessment" has a specific UK operational meaning (see below). If the user means on-scene safety decisions, stay with general principles and point them to their service's own procedures and competent safety advisers; do not improvise safety-critical procedures.

## Opening questions

Ask one at a time; skip any already answered.

1. **What is the scope?** Enterprise-wide, one programme or project, one domain (cyber, safety, third party, climate) or a single decision.
2. **Who is it for, and who must sign it off?** A board risk committee, a regulator, an insurer, an investor, or the team itself. This sets the depth and the vocabulary.
3. **Is there already an appetite statement, register or framework?** Improve what exists before introducing a new standard.
4. **Do you need numbers or a ranking?** A capital, insurance or investment decision needs quantification; a prioritisation workshop may not.
5. **Which risks move fastest, and what early signals exist today?** This sets the monitoring design.
6. **Who acts when a threshold trips, and how quickly?** No named owner means no monitoring.

## Frameworks and tools

### Framework chooser

| Need | Use | How to apply |
|---|---|---|
| A common process vocabulary for any organisation | **ISO 31000:2018** Risk management: Guidelines | Principles → framework (leadership, integration, design, implementation, evaluation, improvement) → process (scope and context, identify, analyse, evaluate, treat, monitor and review, communicate, record). Not certifiable. A third edition is at committee-draft stage (ISO/TC 262); flag if the user's date horizon is long. |
| Linking risk to strategy and performance | **COSO ERM: Integrating with Strategy and Performance (2017)** | Five components, 20 principles. Use it to ask "what risks does *this strategy* create?", not only "what might stop it?". |
| Federal or US-style information-system risk | **NIST RMF, SP 800-37 Rev. 2 (2018)** | Seven steps: Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor. Pair with **SP 800-30 Rev. 1 (2012)** for threat-based risk assessment and **NIST IR 8286** for rolling cyber risk up into ERM. |
| Cyber or operational loss in money | **FAIR** (Open Group O-RT/O-RA standards) | Risk = loss event frequency × loss magnitude. Estimate ranges with calibrated experts, then run a Monte Carlo simulation for a loss-exceedance curve. |
| Visualising causes, controls and consequences of one major risk | **Bow-tie analysis** | Threats → preventive barriers → top event → mitigating barriers → consequences. Add escalation factors that defeat barriers, and name the owner of each barrier. |
| Assurance roles | **IIA Three Lines Model (2020)** | Clarify who owns risk (management), who challenges and supports it (second-line roles) and who independently assures it (internal audit). |

### Risk statements
Write each one as **cause → event → consequence**: "Because [cause], [event] may occur, leading to [consequence for objective X]." Registers that mix causes ("staff shortage"), events and consequences ("reputational damage") cannot be scored or owned.

### Appetite, tolerance and capacity
- **Capacity:** the maximum the organisation can absorb (capital, liquidity, licence, safety). It is a fact to estimate.
- **Appetite:** the amount and type of risk the board is willing to pursue for its objectives. Qualitative per category, set and owned by the board (COSO ERM 2017; ISO 31000 leadership).
- **Tolerance or limits:** measurable bounds that put appetite into operation per metric, with owners and escalation.
- Rule: appetite < capacity, and every tolerance traces to an appetite statement. Algorithms can monitor against appetite; they do not set it.

### Assessment methods
- **Likelihood × impact matrix:** fine for ranking a workshop, but say what each scale point means in numbers (for example, "likely = more than 50% in 12 months").
- **Add velocity and proximity:** how fast impact arrives after the event, and how soon the event could happen. A slow, likely risk and a sudden, rare one need different responses.
- **Quantitative:** three-point estimates, Monte Carlo, FAIR and loss-exceedance curves when the decision is about money (insurance limits, control investment, capital).

### Dynamic risk monitoring and KRIs (enterprise meaning)
In enterprise use, "dynamic risk assessment" means re-assessing as conditions change instead of once a year.
- **Design KRIs per top risk:** one or two **leading** indicators (precursor signals such as staff turnover in a key team, patch backlog, supplier concentration) and one **lagging** indicator (incidents, losses). COSO's *Developing Key Risk Indicators to Strengthen Enterprise Risk Management* (2010) is a usable guide.
- **For each KRI define:** source, frequency, owner, green/amber/red thresholds tied to tolerance, and the **pre-agreed action** at each threshold (trigger → response playbook).
- **Horizon scanning:** a quarterly emerging-risk review (PESTLE, regulatory pipeline, near misses, peer incidents) feeding new risks into the register.
- **Correlation:** group risks that share drivers (one supplier, one cloud region, one key person), because they will trip together.
- **Re-assessment triggers:** a KRI breach, a material change (acquisition, new market, new system), an incident or near miss, or external events.

### "Dynamic risk assessment" in UK operational safety
In UK fire and rescue, policing and health and safety, the phrase means the **continuous assessment of risk at an incident, in a rapidly changing environment, often with incomplete information**. The NFCC's National Operational Guidance treats it as one of three levels, alongside individual and analytical risk assessment; JESIP's Joint Decision Model frames multi-agency decisions. If the user means this, it sits under the employer's statutory health and safety duties. Help structure thinking (hazards, people at risk, control measures, re-assessment points) but defer to the service's procedures.

## Idea-generation moves

- **Pre-mortem.** "It is two years from now and this strategy failed. Write the headline." Then turn each cause into a risk statement.
- **Risk of the strategy.** For each strategic objective, ask what risks pursuing it *creates* (concentration, capability stretch, regulatory exposure), not only what threatens it.
- **One bow-tie per top-five risk.** It shows quickly which barriers are missing, untested or owned by nobody.
- **"What would we see first?"** For each top risk, name the earliest observable signal. That signal is your leading KRI.
- **Invert the appetite.** "Where are we taking *too little* risk to meet our objectives?" Appetite is about pursuit as well as avoidance.
- **Reference-class check.** Ask how often comparable projects or organisations suffered this event before trusting internal likelihood scores.

## Challenge and pitfalls

- **Heat-map false precision.** Multiplying ordinal scores (3 × 4 = 12) implies arithmetic that the scales do not support, and matrices can rank risks wrongly (Cox, "What's wrong with risk matrices?", 2008; Hubbard, *The Failure of Risk Management*).
- **Registers with no owners or dates.** Every risk needs a named owner, treatment actions with dates and a review date.
- **Lagging-only KRIs.** Incident counts tell you after the fact. Insist on at least one leading indicator per top risk.
- **Thresholds nobody acts on.** A red KRI without a pre-agreed response becomes dashboard theatre. Test it: "What happened last time this went red?"
- **Automating appetite.** Models can recalibrate tolerances for approval; changing appetite is a board decision.
- **Ignoring correlation and opportunity.** Independent scoring hides common drivers; ISO 31000 defines risk as the effect of uncertainty on objectives, which can be positive.
- **Red-team question:** "Which single event would trip three of our top-ten risks at once, and who would be in charge that morning?"

## Output shapes

- **Risk register:** ID, cause, event, consequence, objective affected, owner, inherent and residual rating (with scale definitions), velocity, controls, treatment actions and dates, KRIs, review date.
- **Appetite statement:** per category, the appetite level, rationale and linked tolerances or limits.
- **KRI sheet:** KRI, leading or lagging, source, frequency, thresholds, owner, action at amber and red.
- **Bow-tie diagram** (Mermaid flowchart from threats to consequences, with barriers as nodes).
- **Loss-exceedance curve** from a FAIR or Monte Carlo run, with the inputs and assumptions table.

## Related references

`governance-frameworks.md` · `coso-framework.md` · `scenario-modelling.md` · `financial-modelling-stress-testing.md` · `crisis-management.md` · `nist-cybersecurity-frameworks.md`
