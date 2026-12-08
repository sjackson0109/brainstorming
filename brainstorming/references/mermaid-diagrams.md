# Mermaid Diagrams

> **Load when:** turning a brainstorm into a diagram (idea tree, 2×2 prioritisation, roadmap, journey, process, system context, state or data model), or fixing Mermaid that will not render.
> **Not for:** deciding the architecture itself (→ `software-architecture.md`), journey research and service design (→ `customer-experience.md`, `user-experience-design.md`), causal-loop and stock-flow modelling (→ `systems-thinking.md`), data model design (→ `data-architecture.md`).
> **Boundary:** syntax below is checked against the official Mermaid docs (mermaid.js.org, v12 line). Renderers (GitHub, IDEs, wikis) often run older versions; if a diagram type fails, fall back to `flowchart`.

## Opening questions

Ask one at a time; skip any already answered.

1. **What question should the diagram answer?** "What are our options?", "What first?", "Who talks to whom?" Each points to a different diagram type (table below).
2. **Who reads it, and where?** Executives in a slide need under ~12 nodes; engineers in a repo can take more. Where it renders (GitHub, Notion, Confluence, a docs site) limits which types are safe.
3. **What is the boundary?** What is inside the system, team or scope, and what is outside? Most messy diagrams have no agreed boundary.
4. **What do the arrows mean?** Data, control, money, dependency or time. Pick one meaning per diagram.
5. **Is this as-is or to-be?** Never mix both in one diagram; draw two.

## Frameworks and tools

### Which diagram for which question

| Brainstorm question | Diagram | Mermaid keyword |
|---|---|---|
| What are all the options / themes? | Mind map | `mindmap` |
| What should we do first? (impact/effort, value/risk) | 2×2 matrix | `quadrantChart` |
| What happens when, in what order? (Now/Next/Later, milestones) | Timeline | `timeline` |
| Which tasks depend on which, with dates? | Gantt | `gantt` |
| Where does the user experience hurt? | User journey | `journey` |
| What is in scope, who interacts with it, what crosses the boundary? | System context / DFD level 0 | `flowchart LR` (or `C4Context`) |
| What are the steps and decisions? | Process / decision tree | `flowchart TD` |
| Who calls whom, in what order? | Sequence | `sequenceDiagram` |
| What states can a thing be in? | State machine | `stateDiagram-v2` |
| What are the entities and how do they relate? | ER / class | `erDiagram`, `classDiagram` |
| How is a total split? | Pie | `pie` (use sparingly; a table is often clearer) |

### Mind map: diverge on options
Use when generating or clustering ideas. Indentation sets the hierarchy; there is one root. Keep each label to a few words.

```mermaid
mindmap
  root((Reduce churn))
    Onboarding
      Guided setup
      Template library
    Pricing
      Annual discount
      Pause instead of cancel
    Support
      In-app chat
```

### Quadrant chart: converge and prioritise
Use for impact/effort, value/risk or importance/urgency. Score each option 0–1 on both axes *with the user*, then plot. `quadrant-1` is top right, `quadrant-2` top left, `quadrant-3` bottom left, `quadrant-4` bottom right.

```mermaid
quadrantChart
    title Impact vs effort
    x-axis Low effort --> High effort
    y-axis Low impact --> High impact
    quadrant-1 Major projects
    quadrant-2 Quick wins
    quadrant-3 Fill-ins
    quadrant-4 Avoid
    Guided setup: [0.30, 0.80]
    Annual discount: [0.20, 0.40]
    Rebuild billing: [0.85, 0.70]
    In-app chat: [0.60, 0.30]
```

### Timeline: sequence without fake dates
Use for Now/Next/Later roadmaps, history or milestones. Format is `period : event : event`; sections group periods. Prefer `gantt` only when real dates and dependencies exist.

```mermaid
timeline
    title Rollout plan
    section Now
        Q1 2027 : Pilot with three customers
    section Next
        Q2 2027 : Self-serve onboarding : Pricing test
    section Later
        H2 2027 : Partner integrations
```

### User journey: find the pain
Use to locate the worst steps before ideating fixes. Format is `Task: score: actors`, score 1 (bad) to 5 (good). Scores should come from research, not guesses; label guesses as assumptions.

```mermaid
journey
    title New customer onboarding
    section Sign up
      Create account: 4: Customer
      Verify email: 2: Customer
    section First use
      Import data: 1: Customer, Support
      See first report: 5: Customer
```

### System context diagram (C4 level 1 / DFD level 0)
Use at the start of any system or service brainstorm to agree scope. Steps:
1. Draw the system as **one** node. No internals at this level.
2. List **actors** (people and roles) and **external systems** (anything you do not build or control).
3. Label every arrow with **what crosses the boundary** (data, money, requests), as a noun phrase.
4. Check: does every external have at least one flow? Is any flow missing a source? Is anything inside that should be outside?

Yourdon/DeMarco DFD level 0 is the same picture: one process, external entities, labelled data flows, no data stores. The C4 model (Simon Brown) calls it the System Context diagram.

```mermaid
flowchart LR
    guest["Guest"] -->|search and booking request| sys(("Booking platform"))
    sys -->|confirmation email| guest
    sys -->|payment request| pay["Payment provider"]
    pay -->|payment result| sys
    sys -->|reservation| pms["Hotel PMS"]
    sys ~~~ staff
    staff["Hotel staff"] -->|rates and availability| sys
```

Edge order drives the layout. If labels collide, reorder edges or add an invisible link (`a ~~~ b`) to move a node to the other side.

Mermaid also has a native `C4Context` type (PlantUML-compatible syntax; older docs labelled it experimental, and layout is set by statement order, not automatic). Use it when the reader expects C4 notation and the renderer supports it:

```mermaid
C4Context
    title Booking platform: system context
    Person(guest, "Guest", "Books rooms")
    System(booking, "Booking platform")
    System_Ext(pay, "Payment provider")
    Rel(guest, booking, "Searches and books")
    Rel(booking, pay, "Requests payment", "HTTPS")
    UpdateRelStyle(guest, booking, $offsetX="-50", $offsetY="-35")
    UpdateRelStyle(booking, pay, $offsetX="-40", $offsetY="-40")
```

C4 relationship labels often sit on top of boxes; nudge them with `UpdateRelStyle(from, to, $offsetX, $offsetY)`.

### Process, sequence and state
- **Flowchart:** `TD` for decision trees, `LR` for pipelines and context. Use `{Decision?}` diamonds only for real branches; label both exits.
- **Sequence:** one lifeline per actor; solid `->>` for calls, dashed `-->>` for replies.

```mermaid
sequenceDiagram
    actor U as User
    participant API as API gateway
    participant Auth as Auth service
    U->>API: Log in
    API->>Auth: Validate credentials
    Auth-->>API: Token
    API-->>U: Session token
```

- **State:** use for lifecycles (order, application, ticket) where the brainstorm is about rules and edge cases.

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Review : submit
    Review --> Draft : changes requested
    Review --> Published : approve
    Published --> [*]
```

### Class and ER relationships
Class diagram arrows: `<|--` inheritance, `*--` composition, `o--` aggregation, `-->` association, `..>` **dependency**, `..|>` **realisation** (implements an interface), `--` and `..` plain links. ER cardinality: `||--o{` is one-to-zero-or-many; keys are `PK`, `FK`, `UK`.

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
```

### Styling (only when colour carries meaning)

```mermaid
flowchart LR
    A["Idea"] --> B["Test"]
    B -.-> C["Decision"]
    classDef risk fill:#ffe3e3,stroke:#c92a2a,stroke-width:2px
    class C risk
    linkStyle 1 stroke:#1c7ed6,stroke-width:2px
```

Colours must be hex (`#c92a2a`) or CSS names (`red`), never `#red`. `linkStyle` counts links from 0 in the order they are defined. Always add a text legend; never rely on colour alone.

## Idea-generation moves

- "Put the problem at the root of a mind map and give me six branches before any sub-branches."
- "Plot every option on impact/effort. What is in Quick wins, and what are we pretending is a quick win?"
- "Draw the context diagram. Who is missing from the outside of the box?"
- "Redraw the journey with the lowest-scoring step removed. What would have to be true?"
- "Turn the as-is flowchart into to-be: which boxes disappear?"
- "Swap the axes of the 2×2 (value/risk instead of impact/effort). Do the rankings change?"

## Challenge and pitfalls

### Thinking pitfalls
- **Diagram before question.** A diagram nobody asked a question of is decoration. Ask "what decision will this support?"
- **Internals at context level.** Databases and microservices inside a context diagram mean it has become a container diagram.
- **Unlabelled or mixed arrows.** Data flow, control flow and dependency in one picture confuse everyone.
- **False precision.** Quadrant coordinates and journey scores look like data. Say where they came from.
- **Too big.** Over ~20 nodes, split into several diagrams with a consistent naming scheme.
- **Red-team question:** "If someone saw only this diagram, what wrong conclusion could they draw?"

### Syntax pitfalls (check before sending)
| Problem | Fix |
|---|---|
| Lowercase `end` as a flowchart node id or label breaks the parser | Capitalise it (`End`, `END`) or use another word (`Done`) |
| Node ids starting with `o` or `x` after `---` / `-->` create circle or cross edges (`A---oB`) | Add a space or capitalise: `A--- ops` |
| Parentheses, colons, slashes, `#`, `<`, `>` or quotes in labels | Wrap the label in double quotes: `A["Load balancer (80/443)"]`; escape `"` as `#quot;` |
| Subgraph title with spaces used as an edge target | Give the subgraph an id: `subgraph web [Web tier]`, then link to `web` |
| Long labels | Insert `<br>` inside a quoted label, or shorten |
| Parentheses inside mindmap labels | They are read as node shapes; rephrase without brackets |
| Colons inside `timeline` or `journey` text | Colons are field separators; reword |
| Quotes in sequence aliases (`actor U as "User"`) may render literally | Write the alias without quotes |
| A ```` ```mermaid ```` block inside a ```` ```markdown ```` block closes the outer block early | Use a four-backtick or `~~~` outer fence |
| Comments | `%%` on its own line |

## Output shapes

- **One fenced ` ```mermaid ` block per diagram**, with a one-line caption stating the question it answers and what arrows mean.
- **Small first:** a 6–12 node draft, then ask what to add or cut.
- **Pair with a table** when the diagram encodes scores (quadrant, journey) so values can be challenged.
- **Accessibility:** add `accTitle:` and `accDescr:` lines, and a two-sentence prose summary under the diagram.
- **Portability note:** if the target renderer is unknown, say which types (`mindmap`, `quadrantChart`, `C4Context`) may need a recent Mermaid version.
- **Self-check:** before sending, re-read each block against the syntax pitfalls table.

## Related references

`systems-thinking.md` · `software-architecture.md` · `customer-experience.md` · `workshop-facilitation.md` · `writing-and-communication.md`
