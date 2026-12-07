# Value Proposition Design

> **Load when:** defining or sharpening what a product or service offers a specific customer segment, filling in a Value Proposition Canvas, choosing positioning against competitive alternatives, or mapping and testing the assumptions behind a proposition.
> **Not for:** MVP types, pivots and startup validation loops (→ `lean-startup-methodology.md`), product strategy, prioritisation and roadmaps (→ `product.md`), setting price levels and price models (→ `pricing-strategies.md`), revenue streams and business model mechanics (→ `revenue-model-design.md`), go-to-market and sales motion (→ `commercial-strategy.md`), uncontested-market strategy (→ `blue-ocean-strategy.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **Who exactly is the customer?** One segment per canvas. If there are several (user, buyer, approver, or two sides of a platform), each gets its own profile.
2. **What do they do today instead?** The real competitive alternative is often a spreadsheet, an agency, a workaround or doing nothing, not a named competitor.
3. **What evidence do you have about their jobs, pains and gains?** Observed behaviour and past spending, interviews, or team assumptions. Mark each.
4. **Is this a new proposition, a repositioning of an existing product, or a new segment for an existing product?** Repositioning goes to Dunford's process first.
5. **What would make you abandon or change this proposition?** If nothing would, it is a belief, not a hypothesis.

## Frameworks and tools

### Value Proposition Canvas (Osterwalder, Pigneur, Bernarda and Smith, *Value Proposition Design*, 2014)
Two halves: the **customer profile** (circle) and the **value map** (square). Always fill the customer profile first, and from evidence.

**Step 1: Customer jobs.** What the customer is trying to get done in their work or life.
- Functional (complete a task), social (look good, gain status), emotional (feel secure), plus supporting jobs (buying, co-creating, transferring value).
- Ask: "Walk me through the last time you had to…". Write jobs as verbs, with no reference to your solution.

**Step 2: Pains.** Undesired outcomes, obstacles and risks before, during or after the job.
- Make each one concrete: "waiting more than 10 minutes" beats "slow".
- Rank by severity (extreme ↔ moderate) and frequency.

**Step 3: Gains.** Outcomes and benefits the customer requires, expects, desires or would be surprised by (required → unexpected).
- A gain is not the opposite of a pain written backwards. Ask what success looks like and how they would measure it.
- Rank by relevance (essential ↔ nice to have).

**Step 4: Products and services.** List what you offer, with no claims attached yet.

**Step 5: Pain relievers.** For each top-ranked pain, say exactly how the offer reduces or removes it. Leave low-ranked pains alone.

**Step 6: Gain creators.** For each essential gain, say how the offer produces it.

**Step 7: Check fit.** Tick each pain and gain your value map addresses. Fit is achieved when you address the *top-ranked* items, not when you address many items.

**Three types of fit** (from the book), tested in order:
| Fit | Meaning | Evidence that shows it |
|---|---|---|
| Problem–solution fit | Customers care about these jobs, pains and gains, and the value map addresses them | Interviews and low-fidelity tests on paper |
| Product–market fit | Customers actually choose, use and pay for it | Usage, retention, conversion, payment |
| Business model fit | The proposition can be delivered profitably and at scale | Unit economics, acquisition cost versus lifetime value |

Worked mini-example (segment: independent physiotherapists): job "fill every appointment slot"; top pain "late cancellations leave unpaid gaps"; essential gain "a full diary without phoning clients". Pain reliever: automatic waitlist fill when a slot frees up. Gain creator: SMS rebooking with one tap. A dashboard of clinic statistics addresses no top-ranked item, so it is not part of the core proposition.

### Positioning: Dunford's process (*Obviously Awesome*, 2019)
Use after the canvas, to decide how the proposition is framed in the market. Run the steps in order:
1. **Competitive alternatives:** what customers would do if you did not exist.
2. **Unique attributes:** capabilities you have that the alternatives lack.
3. **Value (and proof):** what those attributes enable for customers, with evidence.
4. **Target customers who care most:** the characteristics of customers for whom that value matters a lot.
5. **Market category:** the frame of reference that makes your value obvious.
6. **Relevant trends** (optional, and only if they genuinely help).

Then write a positioning statement. Moore's template (*Crossing the Chasm*): "For [target customer] who [need], [product] is a [category] that [key benefit]. Unlike [alternative], we [primary differentiation]."

### Complementary lenses
- **Bain Elements of Value** (Almquist, Senior and Bloch, *HBR* 2016 for 30 consumer elements; 2018 for 40 B2B elements): a checklist to find gains you have missed, sorted into a pyramid from functional to life-changing or inspirational. Use it as a prompt, not as a scoring system.
- **Kano model:** separate must-be pain relievers from attractive gain creators (method in `product.md`).
- **Jobs-to-be-done:** for deeper job discovery, use switch interviews (Bob Moesta) to learn why people changed solutions, or outcome statements (Tony Ulwick, Outcome-Driven Innovation) to measure underserved needs. Interview planning sits in `user-research.md`.

### Assumption mapping and testing cards (Bland and Osterwalder, *Testing Business Ideas*, 2019)
1. **Extract assumptions** from the canvas, sorted as desirability (do they want it?), feasibility (can we deliver it?) and viability (should we, profitably?).
2. **Map them** on a 2×2 of importance (how fatal if wrong) against evidence (how much observed evidence exists). Bland calls this assumptions mapping.
3. **Test the important, low-evidence quadrant first.**
4. **Write a Test Card** for each: *We believe that* [hypothesis]. *To verify that, we will* [experiment]. *And measure* [metric]. *We are right if* [success criterion, set before the test].
5. **After the test, write a Learning Card:** *We believed that* … *We observed* … *From that we learned that* … *Therefore, we will* …
6. **Prefer stronger evidence:** what people do (pre-orders, letters of intent, time spent) beats what they say (survey intent, compliments).

For experiment types and MVP choice, hand off to `lean-startup-methodology.md`; for statistical design of a split test, to `ab-testing-integration.md`.

## Idea-generation moves

- **10× one pain reliever.** "Pick the most severe pain. What would remove it completely rather than reduce it?"
- **Delete a feature.** "Which product or service in the value map addresses no top-ranked pain or gain? Remove it and see what sharpens."
- **Swap the segment.** "Who else has this job with a worse version of this pain?" Redo the customer profile for them.
- **Change the alternative.** "If we positioned against the spreadsheet rather than the market leader, what category and value would we claim?"
- **Unexpected gain.** "What would make the customer tell a colleague about this without being asked?"
- **Social and emotional jobs.** "Who sees the customer doing this job, and what do they want to be seen as?"
- **Challenge the premise.** "Is the problem the proposition, or is it that the wrong segment is being targeted, or that the message hides a good proposition? Would a concierge test answer this before any build?"

## Challenge and pitfalls

- **Features dressed as gains:** "AI-powered dashboard" is a product, not a gain. Ask "so that…?" until you reach the customer outcome.
- **The "everyone" segment:** a customer profile that fits everyone fits no one. Split by job and context.
- **Value map first:** starting with your solution produces a profile that mirrors it. Fill the circle first.
- **Unranked lists:** without ranking, the canvas cannot show fit, only coverage.
- **Assumptions recorded as facts:** mark every item as observed or assumed; untested canvases look complete and are often wrong.
- **Compliments as evidence:** "I'd use that" is not validation (see The Mom Test in `lean-startup-methodology.md`).
- **Positioning by adjective:** "easy, powerful, secure" is what every competitor claims. Tie claims to unique attributes and proof.
- **Red-team question:** "If our best competitor copied our top three pain relievers next quarter, what would still make the target customer choose us?"

## Output shapes

- **Value Proposition Canvas as a table:**

| Customer profile | Ranked items (evidence: observed/assumed) | Value map response |
|---|---|---|
| Jobs | 1. … 2. … | Products and services: … |
| Pains | 1. … (severity) | Pain relievers: … |
| Gains | 1. … (relevance) | Gain creators: … |
| Fit check | Top items addressed? Yes/No per item | Gaps and next test |

- **Positioning sheet:** Dunford's five components, then a one-sentence positioning statement.
- **Assumption map:** importance × evidence 2×2 with each assumption placed and tagged D/F/V.
- **Test Card and Learning Card** pairs for the top three risky assumptions.
- **Value proposition statement:** "Our [product] helps [segment] who want to [job] by [pain reliever] and [gain creator], unlike [alternative]."

## Related references

`lean-startup-methodology.md` · `product.md` · `user-research.md` · `pricing-strategies.md` · `commercial-strategy.md`
