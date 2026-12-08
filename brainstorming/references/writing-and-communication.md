# Writing and Communication

> **Load when:** planning or improving a document or message: structuring an argument, writing a decision paper, executive summary, report, briefing, email or narrative memo, making data tell a story, editing for plain English, or making a document accessible.
> **Not for:** communicating during a live crisis (→ `crisis-management.md`); bringing people through organisational change (→ `change-management-psychology.md`); interface microcopy and on-screen wording (→ `user-interface-design.md`, `user-experience-design.md`); running the meeting where the document is discussed (→ `workshop-facilitation.md`); diagrams as code (→ `mermaid-diagrams.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **Who is the reader, and what do they already know and believe?** A sceptical finance director and a supportive peer need different documents.
2. **What should the reader do, decide or believe after reading?** If you cannot say it in one sentence, the thinking is not finished yet.
3. **How will it be read?** Skimmed on a phone between meetings, read silently at the start of a meeting, forwarded to people you have never met, or searched for later.
4. **What is the single most important point, and what is the strongest objection to it?**
5. **Are there format, house-style or legal constraints?** Templates, word limits, accessibility duties (public sector), regulated disclosures.

## Frameworks and tools

### Audience analysis
Fill this before drafting:
| Reader | What they know | What they care about | Likely objection | What I need from them |
|---|---|---|---|---|
Write for the most important reader, not the average one. If readers differ sharply, write a short top section for the decision maker and appendices for specialists.

### Minto Pyramid Principle and SCQA
Barbara Minto developed the Pyramid Principle at McKinsey; her book *The Pyramid Principle* sets it out.
1. **Governing thought first:** the answer at the top, in one sentence.
2. **Key line:** three to five points that directly support it. Each answers the question the governing thought raises ("why?" or "how?").
3. **Groups below each point** are mutually exclusive and collectively exhaustive (MECE) and of the same kind (all reasons, all steps, all options).
4. **Order each group logically:** by time, structure, or importance.
5. **Introduce with SCQA:** **Situation** (what the reader already accepts), **Complication** (what changed or went wrong), **Question** (which this raises), **Answer** (your governing thought).
Mini-example. S: "We serve 40,000 customers from one warehouse." C: "Next-day orders have doubled and the warehouse is full by Thursday." Q: "How do we meet demand without a second warehouse this year?" A: "Move slow-moving stock to a third-party store and extend picking to two shifts."
Test: read only the governing thought and key line. If they make sense alone, the structure works.

### BLUF and the inverted pyramid
- **BLUF (bottom line up front):** a US military writing convention. First paragraph states the conclusion and the request: "Recommend we pause the launch two weeks. Decision needed by Friday." Then the reasons.
- **Inverted pyramid** (journalism): most important information first, then supporting detail, then background. Readers can stop anywhere and still have the essentials.
- Use both for emails, briefings and status updates. Do not use BLUF when the reader must first accept a surprising premise; then SCQA earns the answer.

### Plain English
- **UK:** the GOV.UK style guide and content design guidance (Government Digital Service) ask for short sentences, common words, active voice, front-loaded information and no jargon. GOV.UK guidance commonly cited by councils and departments aims for a reading age of about 9, even for specialists, because clear text is faster for everyone. The Plain English Campaign offers similar guidance.
- **US:** the Plain Writing Act of 2010 requires federal agencies to write clearly. The Federal Plain Language Guidelines lived on plainlanguage.gov; in September 2025 that site was redirected to digital.gov, and the Center for Plain Language has reposted the original guidelines. Check current locations before citing.
- **International:** ISO 24495-1:2023 sets out plain language principles: readers can find what they need, understand it and use it.
- **Rules of thumb:** one idea per sentence; average under about 20 words; "we" and "you"; verbs not nouns ("decide", not "make a decision"); define unavoidable terms once; lists for steps and options.

### Amazon six-page narratives and PR/FAQ
- **Narrative memo:** Amazon's senior meetings replaced slide decks with prose memos (Jeff Bezos's 2004 email, and his 2017 shareholder letter on what makes a great memo). Meetings start with silent reading. Prose forces connected reasoning that bullets hide.
- **Typical memo shape:** context and problem, tenets or principles, current state with data, proposal, alternatives considered and why rejected, risks, what you need decided. Appendices for detail and FAQs.
- **PR/FAQ ("working backwards"):** draft the future press release and the customer and internal FAQs before building (described in Colin Bryar and Bill Carr's *Working Backwards*, 2021). Good for testing whether a product idea is worth building.
- Wrong tool when the audience will not read beforehand or in the room; then a short BLUF note plus a conversation works better.

### Executive summaries
- Stand-alone: a reader who reads nothing else knows the answer, the main reasons, the cost and risk, and the decision required.
- Write it last, put it first, keep it to a page or less.
- Include numbers with their comparison ("£1.2 m, 30% over the approved budget"), not adjectives ("significant").
- End with the ask and the deadline.

### Data storytelling
Cole Nussbaumer Knaflic's *Storytelling with Data* (2015) gives a workable sequence: understand the context, choose an appropriate display, remove clutter, focus attention on what matters, tell a story.
- **Action titles:** "Churn doubled after the March price rise", not "Monthly churn".
- **One chart, one message;** highlight the series that matters and grey out the rest.
- **Show the comparison** that gives meaning: target, last year, peer group.
- **Annotate** turning points directly on the chart rather than in a legend.
- **Say what it means and what to do,** in the sentence under the chart.

### Making messages memorable
Chip and Dan Heath's *Made to Stick* (2007) lists six traits of ideas that stick: **Simple, Unexpected, Concrete, Credible, Emotional, Stories (SUCCESs)**. Use it to check a key message, not to structure a whole report.

### Accessibility of documents
- **Prefer HTML to PDF** for anything published online; GOV.UK guidance favours HTML because it is easier to make accessible.
- **Structure:** use real heading styles (not bold text), meaningful link text ("download the 2026 budget", not "click here"), lists made with list tools and tables with header rows.
- **Images and charts:** alt text that gives the point, not a description of shapes; a data table or summary for complex charts; do not rely on colour alone; sufficient contrast.
- **Standards and law:** WCAG 2.2 (W3C, October 2023) is the current reference; UK public bodies must meet the Public Sector Bodies Accessibility Regulations 2018; the European Accessibility Act has applied to many consumer products and services since 28 June 2025. Check which rules apply to the user's organisation.
- **Easy Read** versions (short sentences with supporting images) help readers with learning disabilities.

## Idea-generation moves

- **One sentence first.** "I want [reader] to [action] because [reason]." Draft nothing until it is right.
- **Headline skim test.** Read only the headings and first sentences. Does the argument survive?
- **Sceptical-reader pass.** Rewrite each paragraph as an answer to "So what?" or "Says who?"
- **Cut a third.** Remove 30% of words without losing a point; it is almost always possible.
- **Swap the opening.** Try three openings: the answer, the surprising number, the customer story. Keep the one the reader cannot ignore.
- **Explain it aloud.** Tell someone the argument in two minutes, record it, write down what you said.
- **Make the ask a sentence.** "Please approve £50,000 by 12 January" beats "your support would be appreciated".

## Challenge and pitfalls

- **Challenge the premise:** does this need a document? A five-minute call, a diagram or a decision log entry may serve the reader better.
- **Writing to think in public.** A first draft follows the writer's discovery order; the reader needs the answer first. Restructure before polishing.
- **Burying the ask.** If the request is in the last paragraph, many readers never see it.
- **Bullet fog.** Bullets without verbs or connecting logic ("Synergies; Stakeholders; Risk") hide whether there is an argument.
- **Hedging everything.** Distinguish what you know, what you estimate (give the range) and what you do not know.
- **Chart junk and default charts.** Default software titles and 3-D effects distract from the message.
- **Over-reliance on AI drafting.** Generated text tends towards generic, adjective-heavy prose; check every fact, figure and quotation, and edit for the specific reader.
- **Red-team question:** "If the reader read only the first paragraph and the chart titles, what would they believe, and is that what I want?"

### Editing checklist

1. Is the main point in the first two sentences, and the ask explicit with a deadline?
2. Does every section heading say something ("Costs rise 12% in 2027"), not just label a topic ("Costs")?
3. Is each group of points MECE and in a logical order?
4. Are all numbers sourced, dated and compared to something?
5. Have you removed jargon, acronyms not defined on first use, passive constructions that hide the actor, and filler ("in order to", "it is important to note")?
6. Are headings, links, images and tables accessible?
7. Has someone from the target audience read it and told you, in their words, what it says?

## Output shapes

- **SCQA outline:** situation, complication, question, answer, then the key line of three to five supporting points.
- **Pyramid diagram:** governing thought, key line and supporting groups (Mermaid flowchart top-down).
- **Message house:** umbrella message, three pillars, proof points under each.
- **Decision memo:** BLUF, background, options with pros and cons, recommendation, risks, decision required by date.
- **Executive summary:** one page, answer first, with the ask.

## Related references

`workshop-facilitation.md` · `change-management-psychology.md` · `crisis-management.md` · `mermaid-diagrams.md` · `business-case-development.md`
