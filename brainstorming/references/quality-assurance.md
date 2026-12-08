# Quality Assurance

> **Load when:** designing or fixing how an organisation assures quality, in either of two different worlds: (A) **product, process and service quality** — QMS, cost of quality, SPC, FMEA, supplier quality, CAPA; or (B) **software quality** — test strategy, test automation, shift-left. Decide which world first.
> **Not for:** choosing or certifying ISO management system standards (→ `iso-standards-compliance.md`), investigating a specific failure (→ `root-cause-analysis.md`), lean flow and waste (→ `operational-excellence.md`), delivery pipeline and DORA metrics (→ `devops-culture.md`), usability testing with users (→ `user-research.md`), managing a supplier relationship beyond quality (→ `vendor-management.md`).
> **Boundary:** regulated products (medical devices, pharma, aerospace, automotive, food) have sector rules that override general advice. Name them and send the user to their regulatory or quality function.

## Opening questions

Ask one at a time; skip any already answered.

1. **Is this about physical products or services, software, or both?** The two worlds share principles but not tools; do not blend them.
2. **What escaped to customers in the last quarter, and how was it found?** Escapes tell you where the system leaks.
3. **Where is inspection or testing doing a job that design should do?** This is where the biggest prevention gains are.
4. **Is there a sector or customer standard in play?** ISO 9001, IATF 16949, ISO 13485 / FDA QMSR, AS9100, GMP, or a customer's supplier manual.
5. **What does poor quality cost you today, and does anyone track it?** Without a cost, quality competes badly for budget.
6. **Who can stop the line or the release?** Authority to stop tells you whether quality is owned or just measured.

## Frameworks and tools: A. product, process and service quality

### ISO 9001 and the QMS
- **ISO 9001:2026** was published on 16 September 2026, replacing ISO 9001:2015. Certification bodies report a three-year transition to 30 September 2029 (confirm the IAF rules). The changes are evolutionary: stronger leadership and change-management emphasis, new defined terms, climate change considerations built in (after the 2024 amendment), and an expanded informative annex. Process approach, PDCA and risk-based thinking remain.
- Sector variants: **IATF 16949:2016** (automotive), **ISO 13485:2016** (medical devices; the US FDA **Quality Management System Regulation** incorporating it took effect on 2 February 2026), **AS9100D** (aerospace). Transition planning sits in `iso-standards-compliance.md`.
- Test any QMS by asking: "Show me a process where the documented way and the real way differ."

### Cost of quality (PAF)
Classify costs as **prevention** (training, design reviews, FMEA, supplier development), **appraisal** (inspection, testing, audits), **internal failure** (scrap, rework, downtime) and **external failure** (returns, warranty, recalls, lost customers). The model traces to Feigenbaum and Juran; Crosby framed it as the price of nonconformance. **How:** build a one-page estimate from finance data, show the ratio, and argue for moving spend leftwards. Flag that external failure is undercounted because lost business rarely appears in the ledger.

### Statistical process control
- **Pick the chart:** variables data — I-MR (individual values), X̄-R or X̄-S (subgroups); attributes data — p or np (defectives), c or u (defects).
- **Read it:** control limits come from the process (±3σ), not from the specification. Use the Western Electric or Nelson run rules to spot special causes.
- **Act correctly:** investigate special causes; reduce common-cause variation only by changing the system. Adjusting a stable process after each point (tampering, Deming's funnel experiment) increases variation.
- **Capability:** only for a process in control: Cp (spread versus tolerance), Cpk (also centring). Common customer minimums are 1.33 to 1.67; check the actual requirement.

### FMEA (AIAG-VDA handbook, 2019)
**When:** new design or process, or a change to either. **How:** follow the seven steps: (1) planning and preparation, (2) structure analysis, (3) function analysis, (4) failure analysis (failure mode, effect, cause), (5) risk analysis — rate severity, occurrence and detection, then use **Action Priority (AP: high, medium, low)**, which replaced RPN in this handbook, (6) optimisation (actions, owners, dates), (7) results documentation. Severity drives priority; never let high detection mask a severe failure. Pair process FMEA with a **control plan**.

### Prevention over inspection
Deming's third point: cease dependence on inspection. Work the hierarchy: design out the failure → **poka-yoke** (error-proofing that prevents or detects at source) → automatic detection → human inspection. Each step down catches less and costs more per defect.

### Supplier quality
Set requirements up front (supplier quality manual), qualify new parts through **APQP** and **PPAP** (AIAG) or the sector equivalent, monitor with incoming quality and PPM defect rates, and develop weak suppliers rather than only inspecting their output. Contract and relationship management sits in `vendor-management.md`.

### CAPA
ISO 9001 clause 10 (nonconformity and corrective action) and FDA QMSR expect: contain → correct → find root cause → corrective action → **verify effectiveness** → update risk analysis and documents. ISO 9001 folds preventive action into risk-based thinking; ISO 13485 keeps a separate preventive-action requirement. Close a CAPA only when evidence shows recurrence stopped. Investigation method sits in `root-cause-analysis.md`; 8D is the common automotive report format.

## Frameworks and tools: B. software quality

### Test strategy
- **Test pyramid** (Mike Cohn, *Succeeding with Agile*, 2009): many fast unit tests, fewer service or integration tests, few end-to-end UI tests. The **testing trophy** (Kent C. Dodds) weights integration tests more for front-end code. Ask: "Where do your failures actually occur, and where are your tests?" The shape should follow risk, not dogma.
- **Risk-based testing:** score features by likelihood of failure × impact, and spend test effort accordingly. Use **ISO/IEC 25010:2023** quality characteristics (functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility, safety) as a checklist of what "quality" means for this system.
- **Shift-left:** reviews, static analysis, unit tests and contract tests run before merge; testers help write acceptance criteria. **Shift-right** complements it: feature flags, canary releases, monitoring and synthetic checks in production.

### Test automation
Automate what is repeated, stable and deterministic. Keep the suite fast enough to run on every commit; quarantine and fix **flaky tests** quickly, because ignored failures train people to ignore all failures. Measure value by escaped defects and change failure rate, not by coverage percentage alone; mutation testing shows whether tests actually catch faults. Exploratory testing stays manual and finds what scripts do not.

## Idea-generation moves

- **Escape walk-back.** "Take the last five escapes. At which step could each have been prevented, not just detected?"
- **Move one inspection upstream.** "Which inspection could become a poka-yoke, a design rule or an automated check?"
- **Cost of quality flip.** "If we doubled prevention spend for a year, which failure costs would fall first?"
- **Severity-first FMEA.** "List every failure that could harm a person or breach a law, regardless of likelihood."
- **Test the tests.** "If we inserted a bug here, which test would fail?"
- **Customer's eye.** "What do customers call a defect that our specifications do not?"

## Challenge and pitfalls

- **Certificate equals quality.** ISO 9001 certification shows a system exists; it does not show the product is good.
- **Control limits confused with specification limits.** They answer different questions.
- **RPN arithmetic.** Multiplying ordinal ratings ranks risks inconsistently; that is why AIAG-VDA moved to Action Priority.
- **CAPA closed on action, not effect.** Ask for evidence that recurrence stopped.
- **Coverage as a target.** High coverage with weak assertions is false comfort.
- **Blending the two worlds.** SPC language applied to software releases, or test pyramids applied to a factory, confuses everyone.
- **Challenge the premise:** "Is this a quality problem, or an unclear requirement, an unrealistic specification or a capacity problem?"
- **Red-team question:** "What is the most severe defect that could reach a customer next month without any of our checks catching it?"

## Output shapes

- **Cost of quality table:** category, items, annual cost, data source, confidence.
- **FMEA worksheet:** item or step, function, failure mode, effect, severity, cause, occurrence, current controls, detection, AP, action, owner, date.
- **Control plan:** characteristic, specification, measurement method, sample size and frequency, control method, reaction plan.
- **Test strategy one-pager:** risk ranking, test levels and their share, environments, automation scope, exit criteria, quality gates.
- **CAPA log:** ID, source, containment, root cause, action, owner, due date, effectiveness check and result.

## Related references

`iso-standards-compliance.md` · `root-cause-analysis.md` · `operational-excellence.md` · `devops-culture.md` · `vendor-management.md`
