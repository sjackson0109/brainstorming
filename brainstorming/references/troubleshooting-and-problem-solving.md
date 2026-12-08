# Troubleshooting and Problem Solving

> **Load when:** diagnosing a live or reproducible technical problem: a bug, a performance regression, an intermittent failure, a network or infrastructure fault, or a service degrading during an incident; planning how to narrow down a cause; or writing a good bug report.
> **Not for:** post-incident causal analysis and preventing recurrence (→ `root-cause-analysis.md`), running the incident itself (roles, communication, escalation) (→ `incident-response-strategy.md`), network design (→ `technical-networking.md`), fuzzy organisational or strategic problems (→ `systems-thinking.md`, `hypothesis-testing.md`).

## Opening questions

Ask one at a time; skip any already answered. In a live incident, ask only the first three and get moving.

1. **What exactly is the symptom?** Exact error text, metric, screenshot, request ID; expected versus actual behaviour. "It's slow" is not a symptom.
2. **What is the impact and is it getting worse?** Who and how many are affected. If customers are hurting, mitigation (rollback, failover, feature flag off) comes before diagnosis.
3. **What changed?** Deployments, config, feature flags, dependencies, certificates, data volume, traffic pattern, infrastructure, time (DST, month end, expiry).
4. **When did it start, and is it constant, intermittent or getting worse?** Line up the first occurrence with the change log.
5. **Where is it, and where is it not?** Which users, regions, versions, hosts, browsers are affected, and which similar ones are not.
6. **Can you reproduce it?** On demand, sometimes, or only in production. This decides between experiments and observation.

## Frameworks and tools

### Mitigate first, then diagnose
During an incident, separate the two loops: **stabilise** (rollback, scale, shed load, disable the feature) and **understand**. Preserve evidence before mitigation destroys it (logs, heap dump, a failing host taken out of rotation, not rebuilt). Hand coordination to `incident-response-strategy.md`.

### Scientific debugging
Run every step as a loop and write it down (Andreas Zeller's *Why Programs Fail* treats debugging this way; David Agans's *Debugging: The 9 Indispensable Rules* gives the practical rules, such as "make it fail", "quit thinking and look", "change one thing at a time").

| # | Observation | Hypothesis | Prediction (if true, we will see…) | Test | Result | Next |
|---|---|---|---|---|---|---|

- Prefer hypotheses that are cheap to test and that split the remaining space in half.
- Change one variable at a time; revert changes that did not help.
- A hypothesis is only confirmed when the fix makes the symptom go away and putting the cause back brings it back.

### Divide and conquer
- **Half-split:** test at the midpoint of the path (network hop, pipeline stage, call chain) and discard the healthy half.
- **Bisect history:** `git bisect` across commits; the same idea works for config versions, dependency versions and data sets.
- **Minimise the input:** shrink the failing case until removing anything makes it pass (delta debugging, also from Zeller).
- **Networks:** work the OSI layers bottom-up for physical/link faults, top-down when the application reports a specific error; "follow the packet" with captures at each side.

### Kepner-Tregoe problem analysis (Kepner and Tregoe, *The Rational Manager*, 1965)
Fill an IS / IS NOT grid, then list distinctions and changes that explain the boundary:

| Dimension | IS | IS NOT (but could be) | What is distinctive? | What changed? |
|---|---|---|---|---|
| What (object, defect) | | | | |
| Where (location, component) | | | | |
| When (first seen, pattern) | | | | |
| Extent (how many, trend) | | | | |

Test each candidate cause against every row: the true cause explains both the IS and the IS NOT.

### USE and RED methods for systems
- **USE** (Brendan Gregg): for every **resource** (CPU, memory, disk, network, connection pools, thread pools, locks), check **Utilisation, Saturation, Errors**. Finds bottlenecks in infrastructure fast.
- **RED** (Tom Wilkie): for every **service**, check request **Rate, Errors, Duration**. Matches what users feel.
- Use RED to find the unhappy service, then USE on the resources behind it. Google SRE's four golden signals (latency, traffic, errors, saturation) cover similar ground.

### Observability: logs, metrics, traces
- **Metrics** tell you that something is wrong and when; **traces** show where in the call path; **logs** say why at one point. Correlate them with a shared trace or request ID (OpenTelemetry is the vendor-neutral standard).
- Compare against a baseline: the same time last week, a healthy region, the previous version.
- If you cannot answer a question about the system without shipping new code, note it as an observability gap for afterwards.

### Rubber-ducking and fresh eyes
Explain the problem line by line to someone (or something) that knows nothing (*The Pragmatic Programmer*, Hunt and Thomas). Stating assumptions aloud often exposes the wrong one. Swap in a fresh person after a time box rather than letting one person tunnel.

### Writing a good bug report
Title with symptom and scope; environment and version; exact steps to reproduce; expected versus actual; frequency; evidence (logs, trace IDs, screenshots); what you already ruled out; impact. One bug per report.

## Idea-generation moves

- **"What changed?"** Pull the change log for the window before first occurrence before forming any theory.
- **"Where is it not?"** The healthy comparison usually narrows faster than the broken case.
- **"What would have to be true?"** For each hypothesis, list what else you should see; look for it.
- **"Make it fail on purpose."** Find the smallest, fastest reproduction, then automate it.
- **"Check the boring things."** DNS, certificates, clocks, disk full, quotas, limits, permissions, caches.
- **"Assume your tools lie."** Verify the dashboard, the test, and the version actually deployed.

## Challenge and pitfalls

- **Fixing the first plausible cause** without confirming it; the symptom returns.
- **Changing several things at once,** so nobody knows which helped (or harmed).
- **Diagnosing in production without a rollback** or without preserving evidence.
- **Correlation taken as cause:** the error rate rose with the deploy, but so did traffic.
- **Tunnel vision under pressure:** set a time box per hypothesis and an owner who keeps the hypothesis log.
- **Stopping at the fix:** for anything significant, hand over to `root-cause-analysis.md` for a blameless review.
- **Challenge the premise:** "Is this the problem, or a symptom of a requirement or capacity decision that will keep producing problems like it?"
- **Red-team question:** "What evidence would prove our leading hypothesis wrong, and have we looked for it?"

## Output shapes

- **Hypothesis log** (table above), kept live during the investigation.
- **IS / IS NOT grid** with candidate causes tested against it.
- **Timeline:** time, event, source, who noticed; changes and symptoms on one line.
- **USE/RED checklist** per service and resource with current readings.
- **Bug report or handover note** in the format above, ready for the RCA owner.

## Related references

`root-cause-analysis.md` · `incident-response-strategy.md` · `hypothesis-testing.md` · `systems-thinking.md` · `technical-networking.md`
