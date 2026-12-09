# Lean Startup

> **Load when:** validating a new venture, product or internal innovation under high uncertainty: identifying leap-of-faith assumptions, choosing an MVP type, running customer discovery interviews, setting up innovation accounting, or deciding whether to pivot or persevere.
> **Not for:** filling in the Value Proposition Canvas or positioning (→ `value-proposition-design.md`), prioritisation and roadmaps for an established product (→ `product.md`), statistical design of split tests (→ `ab-testing-integration.md`, `hypothesis-testing.md`), interview and research-ethics planning in depth (→ `user-research.md`), stage-gate and innovation portfolio governance (→ `innovation-pipeline.md`), the financial case for investment (→ `business-case-development.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What must be true for this to work?** List the beliefs; the one that would kill the idea if wrong is the first thing to test.
2. **Who is the earliest customer with the most acute version of the problem?** Early adopters, not the eventual mass market.
3. **What have you learned from customers so far, and how?** Past behaviour and money spent, or opinions about your idea.
4. **What would make you stop or change direction?** Agree a pivot-or-persevere criterion and date before running anything.
5. **What is your runway in time and money, and how many learning cycles does that allow?** Ries measures runway in pivots remaining, not months.
6. **Are you a startup, or a team inside a larger organisation?** Corporate settings change what can be tested (brand, legal, data) and who can decide to pivot.

## Frameworks and tools

### Build-Measure-Learn (Ries, *The Lean Startup*, 2011)
Plan the loop in reverse: decide what you need to **learn**, then what you must **measure** to learn it, then the least you must **build** to get that measurement. The unit of progress is validated learning, not code shipped. Shorten the cycle time before improving anything else.

### Leap-of-faith assumptions
- **Value hypothesis:** customers get value from this when they use it (tested by behaviour, not survey intent).
- **Growth hypothesis:** new customers will find the product, through one of Ries's engines of growth: **sticky** (retention beats churn), **viral** (each user brings more than one user), or **paid** (lifetime value exceeds acquisition cost).
- Write each as a falsifiable statement with a number: "At least 30% of trial clinics will rebook through the SMS link within two weeks." Map and rank them with the assumptions map in `value-proposition-design.md`.

### Customer development (Steve Blank, *The Four Steps to the Epiphany*, 2005; Blank and Dorf, *The Startup Owner's Manual*, 2012)
Lean Startup builds on this. Four steps: **customer discovery** (is the problem real and who has it?), **customer validation** (will they buy, repeatably?), **customer creation** (create demand), **company building**. The first two form a search loop; if validation fails, return to discovery. "Get out of the building": the answers are with customers, not in the office.

### The Mom Test (Rob Fitzpatrick, 2013)
Interview so that even your mother could not lie to you.
- Talk about their life, not your idea.
- Ask about specific past events ("When did this last happen? What did you do? What did it cost?"), not hypotheticals ("Would you use…?").
- Talk less, listen more.
- Ignore compliments, fluff ("I usually…", "I would…") and feature requests; dig for the underlying problem.
- End with a commitment or advancement request (time, reputation or money: a pilot, an introduction, a deposit). No commitment means the meeting gave you no signal.
- Get informed consent before recording; follow GDPR (or local law) for notes and personal data; offer fair, non-coercive incentives.

### MVP types: choose by the riskiest assumption

| MVP type | What it is | Tests | Example and caveat |
|---|---|---|---|
| **Customer interviews (no product)** | Problem interviews using The Mom Test | Problem existence, current alternatives | Cheapest; tests the problem, not demand for your solution |
| **Smoke test / landing page** | A page or video describing the product, with a sign-up or pre-order | Demand and message | Dropbox's explainer video (cited by Ries). Sign-ups are weak evidence; pre-payments are strong |
| **Fake door** | A button or menu item for a feature that does not exist yet; clicks are counted | Interest in a specific feature inside an existing product | Ethics: tell the user straight away that it is not available yet and why; never take payment or data you cannot honour; limit exposure; check consumer-protection and dark-pattern rules; avoid it in sensitive contexts (health, finance, children) |
| **Concierge** | The service is delivered manually and openly by the team to a few customers | Value and workflow, before automation | Food on the Table (Ries). Does not test scale or unit economics |
| **Wizard of Oz** | The customer sees what looks like a working product; humans do the work behind it | Value and usability of an automated experience | Aardvark (Ries). Be transparent about data handling; do not pretend an AI or automated system is making decisions in regulated contexts |
| **Single-feature MVP** | Build only the one capability tied to the core job | Retention and repeat use | Easy to over-build; set a scope limit |
| **Pre-sale / letter of intent** | Customers commit money or a signed intent before build | Willingness to pay | Strongest pre-build evidence for B2B |

Rule: if you can learn it without building, do not build.

### Innovation accounting (Ries)
1. **Establish the baseline:** use an MVP to measure where the business really is on the key metrics (activation, retention, referral, revenue per customer).
2. **Tune the engine:** run experiments to move those metrics towards the ideal in the business plan.
3. **Pivot or persevere:** at a pre-agreed date, if the metrics are not moving towards the plan, pivot.
- Use **actionable metrics** (cohort-based, split-tested, tied to cause and effect), not **vanity metrics** (cumulative sign-ups, page views, downloads).
- Ries's three A's for a good metric: actionable, accessible, auditable.
- A common pre-scale check is Sean Ellis's test: if at least 40% of surveyed active users would be "very disappointed" without the product, you may have product–market fit. Treat it as a heuristic, not a law.

### Pivot types (Ries)

| Pivot | Change |
|---|---|
| Zoom-in | One feature becomes the whole product |
| Zoom-out | The whole product becomes one feature of a bigger product |
| Customer segment | Same problem, different customer |
| Customer need | Same customer, different problem |
| Platform | Application becomes a platform, or the reverse |
| Business architecture | Switch between high-margin, low-volume and low-margin, high-volume |
| Value capture | Change how you make money |
| Engine of growth | Switch between sticky, viral and paid growth |
| Channel | Change how you reach customers |
| Technology | Same solution, different technology |

### Lean Canvas (Ash Maurya, *Running Lean*)
A one-page adaptation of the Business Model Canvas for startups: problem, customer segments, unique value proposition, solution, channels, revenue streams, cost structure, key metrics, unfair advantage. Fill problem and segments first; mark every box as assumed or validated.

### Experiment design hand-off
For sample size, statistical power, significance and split-test set-up, hand off to `ab-testing-integration.md` and `hypothesis-testing.md`. Here, settle the hypothesis, metric, success criterion and decision rule before any test runs.

## Idea-generation moves

- **"What is the cheapest way to learn this by Friday?"** Then make it cheaper.
- **Remove the product.** "Could we deliver this by hand to five customers next week?" (concierge).
- **Reverse the build.** "What would we need to see in the data to persevere? What is the least we must build to see it?"
- **Pivot sweep.** Run through the ten pivot types and ask "what would this look like for us?" for each.
- **Money test.** "What could we ask a customer to pay, sign or commit today?"
- **Riskiest-assumption ladder.** Order assumptions so each test unlocks the next; do not test growth before value.
- **Challenge the premise.** "Would a concierge test or ten Mom Test interviews answer this before we build anything? Is this uncertainty really about customers, or about technology, regulation or a partner?"

## Challenge and pitfalls

- **MVP as a small product:** teams build a polished version 1 and call it an MVP. An MVP is an experiment.
- **No success criterion set in advance:** any result can be read as success afterwards.
- **Vanity metrics:** cumulative totals and press attention mask flat cohorts.
- **Pitching in interviews:** compliments and "I would buy that" are not evidence.
- **Perpetual pivoting or never pivoting:** both come from not setting a pivot-or-persevere date.
- **Lean as an excuse for poor quality or ethics:** fake doors, Wizard of Oz and dark patterns can harm trust, breach consumer law or misuse personal data. Be transparent.
- **Ignoring context:** regulated, safety-critical or hardware products cannot iterate in public as software can; use prototypes, simulations and pilots instead.
- **Red-team question:** "If this experiment succeeds, what decision will we make that we would not make otherwise? If the answer is 'none', why run it?"

## Output shapes

- **Assumption list** ranked by risk, each with value or growth tag and evidence level.
- **Experiment board:** hypothesis, MVP type, metric, success criterion, sample, date, result, decision (persevere, pivot or stop).
- **Lean Canvas** with assumed and validated items marked.
- **Interview guide** with Mom Test questions and the commitment to ask for at the end.
- **Innovation accounting dashboard:** cohort table of activation, retention and revenue per cohort, against the baseline and the target.
- **Pivot-or-persevere memo:** what we believed, what we observed, what we learned, what we will do next.

## Related references

`value-proposition-design.md` · `product.md` · `ab-testing-integration.md` · `hypothesis-testing.md` · `user-research.md` · `innovation-pipeline.md`
