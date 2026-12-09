# Design Thinking and Human-Centred Design

> **Load when:** framing a problem around people and generating, prototyping and testing solutions: Double Diamond, d.school modes, how-might-we questions, ideation sessions, prototyping, ISO 9241-210 human-centred design principles and inclusive design.
> **Not for:** interaction, usability heuristics and accessibility conformance detail (→ `user-experience-design.md`, `user-interface-design.md`), planning interviews, recruitment and research ethics (→ `user-research.md`), end-to-end service journeys and blueprints (→ `customer-experience.md`), running the room itself (→ `workshop-facilitation.md`), testing business-model assumptions (→ `lean-startup-methodology.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **Whose problem is it, and what do you already know from real people?** Separate observed evidence from team assumptions.
2. **Are you still choosing the problem, or solving a chosen one?** This places you in the first or second diamond.
3. **What is fixed?** Budget, policy, technology, brand, regulation. Constraints shape the how-might-we questions.
4. **Who will decide and build what comes out?** If they are not involved, ideas will die after the workshop.
5. **Who is most likely to be excluded by the current solution?** Disability, language, digital access, age, situation.
6. **What would count as a good result: a reframed problem, three tested concepts, or a decision?**

## Frameworks and tools

### Choose a process model

| Model | Use when | How |
|---|---|---|
| **Double Diamond** (Design Council, 2004–05) | You need a shared map of diverge/converge | Discover (diverge on the problem) → Define (converge on a problem statement) → Develop (diverge on solutions) → Deliver (converge, test, launch). |
| **Framework for Innovation** (Design Council, 2019) | Wider organisational or public-sector work | Keeps the Double Diamond and adds design principles (put people first; communicate visually and inclusively; collaborate and co-create; iterate), a methods bank (explore, shape, build) and leadership and engagement. For complex systemic challenges, see the Design Council's Systemic Design Framework (2021). |
| **d.school modes** (Stanford) | Hands-on team sprints | Empathise → Define → Ideate → Prototype → Test. Modes, not a linear sequence: loop back when tests surprise you. |
| **IDEO lens** (Tim Brown, *Change by Design*, 2009) | Screening concepts | Desirability (people), feasibility (technology), viability (business). Add a fourth: responsibility (harm, inclusion, environment). |
| **ISO 9241-210:2019** | Organisations that need a standard for human-centred design of interactive systems | See below. |

### ISO 9241-210:2019 human-centred design
Principles: design based on an explicit understanding of users, tasks and environments; users involved throughout design and development; design driven and refined by user-centred evaluation; an iterative process; addressing the whole user experience; a multidisciplinary team. Activities: understand and specify the context of use → specify user requirements → produce design solutions → evaluate against requirements, then iterate. Use it to audit a project: "Which principle is missing?" (Usually user involvement after discovery, or evaluation against requirements.)

### Inclusive design
- **Microsoft Inclusive Design** principles: recognise exclusion, learn from diversity, solve for one and extend to many. Use the **persona spectrum**: permanent, temporary and situational versions of a limitation (one arm; arm injury; holding a baby).
- Recruit people at the margins into research and co-design, not only as test subjects ("nothing about us without us").
- Treat accessibility as a design input from the first diamond. For WCAG 2.2 and the European Accessibility Act, go to `user-experience-design.md`.

### Framing: point of view and how-might-we
1. Write a **point of view**: "[User] needs [need] because [insight from evidence]." Example: "Night-shift nurses need to hand over patient status in under two minutes because handovers overlap with call-bell peaks."
2. Generate 5–10 **how-might-we (HMW)** questions from it, by varying scope: amplify the good, remove the bad, flip the assumption, change the context, break the need into parts. ("HMW make handover happen without a meeting?" "HMW let the patient do part of the handover?")
3. Test each HMW: narrow enough to spark ideas, broad enough to allow several solutions, and solution-free. "HMW build an app for handover?" fails.
4. Pick 1–3 to ideate on, by dot vote against the evidence.

### Ideation techniques that work

| Technique | How to run | Best for |
|---|---|---|
| **Silent start** | Everyone writes ideas alone before anyone speaks | Avoiding anchoring and loud voices (group brainstorming tends to produce fewer ideas than people working alone; blocking and evaluation apprehension) |
| **Brainwriting 6-3-5** (Rohrbach, 1968) | 6 people write 3 ideas each, pass the sheet, 5 rounds; build on the previous ideas | Volume and building on ideas |
| **Crazy 8s** (Google Ventures Design Sprint; Knapp, *Sprint*, 2016) | Fold paper into 8 panels; sketch 8 variants in 8 minutes | Many UI or concept variants fast |
| **SCAMPER** (Eberle, from Osborn's checklist) | Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse on an existing solution | Improving something that exists |
| **Worst possible idea** | Generate terrible ideas, then invert each | Unblocking tired or cautious groups |
| **Analogous inspiration** | "Who else solves a similar problem in a different field?" (pit stops for handover) | Breaking out of industry norms |
| **Assumption reversal** | List the category's assumptions; reverse each | Radical options |

Converge with dot voting by criteria (most desirable, most feasible, boldest), then storyboard the winners in 6 frames.

### Prototyping fidelity
Prototype to answer a question, not to show a solution. Houde & Hill ("What do prototypes prototype?", 1997) separate **role** (what it does for the user), **look and feel**, and **implementation**.
- **Low fidelity** (paper, storyboard, role-play, cardboard): test the concept and role. Cheap enough to throw away.
- **Wizard of Oz / concierge:** a human fakes the system behind the scenes. Tests value before building.
- **Mid fidelity** (clickable wireframes): test flow and comprehension.
- **High fidelity** (coded, realistic data): test usability details, performance, trust.
Rule: the lowest fidelity that can answer the riskiest question. Test with 5 or so users per round for qualitative findings, then iterate; plan sessions with `user-research.md`.

## Idea-generation moves

- **"What would this look like if it were free / instant / for a child / for someone who cannot see?"**
- **Extreme users:** design for the novice and the power user, the person in crisis and the person who never needs you.
- **Remove the product:** "How would they get this job done if our product did not exist?"
- **Change the actor:** "HMW let the customer, a neighbour or a machine do this step?"
- **Constraint flip:** "What if we had a tenth of the budget? Ten times?"
- **Service, not screen:** "Could a policy change, a phone call or a printed letter solve this better than a new interface?"

## Challenge and pitfalls

- **Challenge the premise:** is this a design problem, or a policy, pricing, staffing or power problem? Design thinking cannot fix a rule that causes the harm; say so.
- **Shallow empathy:** two desk interviews and a persona invented in the room. Ask: "Which insight came from observing someone, and who?"
- **Design thinking theatre:** sticky notes, no evidence, no owners, no follow-through. Critiques: Natasha Jen, "Design Thinking Is Bullsh*t" (2017); Lee Vinsel (2018); Natasha Iskander, "Design Thinking Is Fundamentally Conservative and Preserves the Status Quo" (HBR, 2018), arguing that the designer's empathy can keep power with the designer. Avoid it by: grounding each POV in evidence, co-designing with affected people, ending each session with owners and a test date, and judging success by what ships and changes.
- **Skipping the first diamond:** jumping to solutions because the brief named one.
- **Falling for the first prototype:** test at least two or three contrasting concepts.
- **Accessibility at the end:** retrofitting is expensive and excludes people from research.
- **Red-team question:** "If the people we designed for saw the final decision, would they recognise their needs in it, or ours?"

## Output shapes

- **Problem framing sheet:** evidence, POV statement, 5–10 HMW questions, chosen HMWs.
- **Concept cards:** name, sketch, the HMW it answers, the riskiest assumption, how to test it, desirability/feasibility/viability/responsibility notes.
- **Test plan:** question, prototype fidelity, participants (including excluded groups), success signal, date.
- **Double Diamond map** (Mermaid flowchart: discover → define → develop → deliver, with activities and outputs per stage).
- **HCD audit:** the six ISO 9241-210 principles, current status, gap, action.

## Related references

`user-experience-design.md` · `user-research.md` · `workshop-facilitation.md` · `customer-experience.md` · `lean-startup-methodology.md`
