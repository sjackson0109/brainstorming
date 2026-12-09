# Analogical Reasoning and Biomimicry

> **Load when:** the user is stuck and wants solutions borrowed from another industry, field, era or from nature; or is relying on an analogy ("we're the Uber of…", "this is like Kodak") that needs testing.
> **Not for:** tracing knock-on effects across functions or feedback loops (→ `systems-thinking.md`), user-centred design process (→ `design-thinking.md`), weighing two opposing positions (→ `dialectical-thinking.md`), environmental design rules for products (→ `zero-waste-design.md`, `sustainability-frameworks.md`).
> **Boundary:** an analogy suggests a hypothesis; it never proves one. Any idea borrowed from biology, medicine or engineering needs checking by someone who knows the source field before anyone relies on it.

## Opening questions

Ask one at a time; skip any already answered.

1. **What must the solution do, stated as a function?** "Move heat without power", "match supply to unpredictable demand", "spot fraud early". A function finds analogies; a product name does not.
2. **What is the core conflict?** What gets worse when you improve the thing you want (speed against safety, strength against weight)? A named conflict unlocks TRIZ.
3. **Do you want near ideas you can adopt now, or far ideas for a breakthrough?**
4. **What constraints must any borrowed idea respect?** Regulation, cost, scale, timeframe, materials.
5. **Is there an analogy already driving the thinking?** If so, test it before you generate new ones.

## Frameworks and tools

### Structure-mapping (Dedre Gentner, 1983)
Good analogies share **relations**, not surface features. Gentner's **systematicity principle**: prefer mappings that carry a connected system of causal relations over isolated matches.
How to run it:
1. **Abstract the target.** Write the problem as relations: "X causes Y, which limits Z". Remove industry words.
2. **Search sources** that share that relational structure (see near/far below).
3. **Map** each source element to a target element in a two-column table. Mark any element with no counterpart.
4. **Infer.** What does the source do next that the target has not tried? That is the candidate idea.
5. **Test** where it breaks (below).
Holyoak and Thagard (*Mental Leaps*, 1995) add two checks: similarity of elements and fit with the solver's purpose.

### Near and far analogies

| | Near (same or adjacent domain) | Far (distant domain) |
|---|---|---|
| Example | A bank copying a rival's onboarding flow | A hospital handover copying Formula 1 pit-stop drills |
| Strength | Easy to transfer, lower risk | More novel, more likely to break assumptions |
| Risk | Copies the industry's blind spots | Breaks in more places; needs translation |
Lab studies show people rarely transfer a distant solution unprompted, even when it fits (Gick and Holyoak's radiation-problem experiments, 1980); they do much better when given two diverse source examples and asked to compare them (Gick and Holyoak, 1983). So generate at least two sources per function and ask what they share.

### TRIZ (Genrich Altshuller)
A theory of inventive problem-solving drawn from patent analysis.
- **Technical contradiction:** improving parameter A worsens B. Look up the pair in the **contradiction matrix** (39 parameters in the classic version) to get suggested **inventive principles** from the 40.
- **Physical contradiction:** one element must be both X and not-X (hot and cold, rigid and flexible). Use the **separation principles**: in time, in space, on condition, or between the system and its parts.
- **Ideal final result:** describe the outcome where the function is delivered with no cost, harm or extra parts, then work back.
Principles that transfer well beyond engineering: segmentation (1), taking out (2), local quality (3), asymmetry (4), merging (5), universality (6), prior action (10), cushion in advance (11), the other way round (13), dynamics (15), partial or excessive action (16), feedback (23), intermediary (24), self-service (25), copying (26), cheap short-lived objects (27). Pick three principles at random and force an idea from each.

### Biomimicry (Janine Benyus, 1997; Biomimicry Institute)
**Design spiral** (Biomimicry Institute), used iteratively:
1. **Define** the impact wanted and the success criteria.
2. **Biologise:** restate the function in biological terms ("how does nature keep surfaces clean?", "how does nature distribute resources without a centre?").
3. **Discover** organisms or ecosystems facing the same function and context. **AskNature** (asknature.org, Biomimicry Institute, free) organises biological strategies by function.
4. **Abstract** the mechanism into plain-language design principles, without biology words.
5. **Emulate:** turn patterns across several strategies into design concepts.
6. **Evaluate** concepts against the criteria, then loop back.
Function, not form: copy what the mechanism does and why it works, not what the organism looks like.

Well-documented cases to use as examples:
- **Shinkansen 500 series nose** shaped after the kingfisher's beak to reduce tunnel boom (Eiji Nakatsu, JR West).
- **Ant colony optimisation** (Marco Dorigo, 1992): pheromone-style reinforcement for routing and scheduling.
- **Honeybee nest-site selection** (Thomas Seeley, *Honeybee Democracy*, 2010): independent scouting, a quorum threshold and cross-inhibition, a model for group decisions that avoids early lock-in.
- **Slime mould network** (Tero et al., 2010): *Physarum* grew a network comparable in efficiency and resilience to the Tokyo rail system.
- **Velcro** from burdock burrs (George de Mestral).

## Testing an analogy: where does it break?

Run every analogy, borrowed or proposed, through this table before acting on it:

| Check | Question |
|---|---|
| Causal match | Does the mechanism that makes it work in the source exist in the target? |
| Missing elements | Which source elements have no counterpart in the target? |
| Extra elements | What in the target (law, incentives, people who adapt) has no counterpart in the source? |
| Scale and time | Does it work at the target's size, speed and lifetime? |
| Disconfirming analogy | Find a second analogy that predicts the opposite. Which fits the evidence better? |
| Expert check | What would a specialist in the source field say we have got wrong? |

### Famous misleading analogies (cautionary examples)
- **Munich 1938** has been used to argue against negotiation in many later crises; Yuen Foong Khong (*Analogies at War*, 1992) shows how the Munich and Korea analogies shaped US Vietnam decisions.
- **"Data is the new oil":** data is not used up when used, copies cost almost nothing, and its value depends on context. Strategy built on scarcity logic misleads.
- **"Business is war":** competitors are not enemies to be destroyed, and customers and regulators are not terrain. Most markets are positive-sum.
- **Eastgate Centre, Harare (Mick Pearce):** often cited as copying termite mound ventilation. Later research (J. Scott Turner and Rupert Soar) found mounds do not regulate temperature the way the story assumes. The building works; the biology it was said to copy was misunderstood. Check the science behind a nature story.
- **"Wood wide web":** claims that trees share resources and "communicate" through fungal networks are contested (Karst et al., 2023, *Nature Ecology & Evolution*). Do not base an organisational model on the popular version.
- **Fibonacci or fractal "growth laws"** for business scaling are metaphor, not mechanism. Use only as loose inspiration.

## Idea-generation moves

- **"Who else has this problem?"** Name three industries and one natural system where the same function is critical.
- **"Strip the nouns."** Rewrite the problem with no industry words, then search for it again.
- **"Two sources, one principle."** Find two unrelated examples and state what they share; that shared principle is the transferable idea.
- **"Biologise it."** "How does nature…?" plus the function, then look it up on AskNature.
- **"Random TRIZ principle."** Apply "the other way round" or "prior action" to the problem literally.
- **"Historical twin."** What earlier technology or market went through the same transition, and what did winners do?
- **"Break your own analogy."** List three ways the current guiding analogy is wrong and what you would do differently if it were.

## Challenge and pitfalls

- **Challenge the premise:** is the problem one of ideas at all? If the obstacle is budget, politics or data, more analogies will not help.
- **Surface similarity.** Matching on looks ("both are networks") rather than causal structure. Ask for the mechanism.
- **Single-analogy lock-in.** One vivid analogy crowds out the rest. Always produce at least two and compare them.
- **Over-extension.** Carrying an analogy past the point where it holds. Say where it stops.
- **Analogy as argument.** "It worked for Netflix" is not evidence that it will work here.
- **Romanticising nature.** Evolution optimises for survival under its own constraints, not for your goals; nature also produces waste, parasitism and collapse.
- **Red-team question:** "If this analogy were exactly wrong, what would we see, and are we seeing it?"

## Output shapes

- **Mapping table:** source element ↔ target element ↔ confidence ↔ gaps.
- **Analogy portfolio:** 4–6 sources (near and far), each with the transferable principle, a concrete idea and the break point.
- **TRIZ worksheet:** contradiction (improving / worsening), matrix principles, one idea per principle.
- **Biomimicry brief:** function, biologised question, 2–3 biological strategies, abstracted principles, design concepts, evaluation against criteria.
- **Break-point table** (from the testing section) attached to any recommendation built on an analogy.

## Related references

`systems-thinking.md` · `design-thinking.md` · `dialectical-thinking.md` · `disruptive-innovation.md` · `sustainability-frameworks.md`
