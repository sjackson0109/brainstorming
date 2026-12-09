# Reference Skill Template

Each file in `brainstorming/references/` gets loaded into Claude's context when the orchestrator (`brainstorming/SKILL.md`) routes a request to it. That makes it a **prompt for Claude**, not a brochure for humans. A good reference makes Claude ask better questions, reach for the right frameworks, generate sharper options and catch the mistakes an expert would catch.

`references/api-security-testing.md` is the worked example.

## Structure

```markdown
# <Domain name>

> **Load when:** <one line: the situations this file is for>.
> **Not for:** <near-miss topics> (→ `sibling-file.md`).
> **Boundary:** <only where needed, e.g. legal, safety or authorisation limits>.

## Opening questions
3–6 domain-specific questions, asked one at a time. Each should change what you would recommend.

## Frameworks and tools
Named, real frameworks. For each, say **when** to use it and **how** to apply it in a session
(steps, a table or a scoring rule). Avoid adjective lists.

## Idea-generation moves
Short, quotable prompts or techniques that produce options in this domain.

## Challenge and pitfalls
Failure modes, things experts check that novices miss, and at least one red-team question.

## Output shapes
What a good deliverable looks like: table, matrix, canvas, roadmap, checklist or Mermaid diagram.

## Related references
2–5 sibling files by filename.
```

## Style rules

- **Instruct, don't describe.** Write "Map every endpoint to a role…", not "This skill enables comprehensive endpoint mapping…".
- **Concrete beats comprehensive.** Ten precise lines are worth more than a hundred generic ones. The target is 80–180 lines.
- **Name real things.** Standards with versions (OWASP API Top 10 2023, ISO/IEC 27001:2022), tools and authors. Do not invent framework names.
- **Date-sensitive facts.** Regulations, standards and versions go stale. Give the version or date, and where something is still changing, tell Claude to flag it.
- **No fake precision.** No "Phase 2 (70 minutes)" timings or success percentages unless they come from a cited source.
- **UK English** (organisation, optimise, colour, behaviour, defence, modelling).
- **No per-file YAML frontmatter.** Only `SKILL.md` has frontmatter.
- **New file?** Add it to the reference map in `brainstorming/SKILL.md` and to the README domain list.
