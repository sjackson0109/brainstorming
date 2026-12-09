# Ethical Decision-Making

> **Load when:** the user faces a specific ethical dilemma at work, wants to test a decision against ethical lenses, needs to weigh harms to stakeholders, is designing or deploying AI responsibly, or is deciding whether and how to raise a concern or blow the whistle.
> **Not for:** EU AI Act obligations and risk classes (→ `eu-ai-act-compliance.md`), testing models for bias (→ `algorithmic-bias-detection.md`), board oversight and ethics committees (→ `governance-frameworks.md`), data protection law (→ `gdpr-compliance-frameworks.md`), recurring trade-offs between two goods with no wrongdoing (→ `dialectical-thinking.md`).
> **Boundary:** help the user reason; do not give legal advice. Whistleblowing protection depends on jurisdiction, who receives the report and how it is made, so anyone considering an external or public disclosure should get independent advice first (a lawyer, a union, or in the UK the charity Protect). If someone is in immediate danger, the first step is emergency services, not a framework.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision is actually in front of you, and by when?** One sentence. Separate "what should I do?" from "what should the organisation do?"
2. **What are the facts, and what is unknown?** Which unknowns would change the answer, and can any be checked before deciding?
3. **Who is affected, including people not in the room?** Customers, staff, contractors, communities, future users, people the data is about.
4. **What is your role and power here?** Decider, adviser, witness or subordinate under instruction. It changes the options.
5. **What options have you considered?** If only two, the first job is to find a third.
6. **What makes this hard?** A conflict of loyalties, a pressure to hit a target, fear of retaliation, or genuine uncertainty about right and wrong. Each needs a different kind of help.

## Frameworks and tools

### Six-step dilemma walkthrough
1. **Recognise the issue:** could this harm someone, or is it a choice between goods or between wrongs?
2. **Get the facts** and list stakeholders and their interests.
3. **Generate at least three options**, including a creative middle path and the option of escalating.
4. **Test each option** against the lenses below.
5. **Choose and justify:** write the reasons you would give the most affected person.
6. **Act, then review:** what will you watch to see if the choice was wrong, and when will you revisit it?
Steps 1–2 and 5–6 follow the shape of the Markkula Center framework below.

### Ethical lenses
| Lens | Core question | Watch out for |
|---|---|---|
| Consequentialist (utilitarian) | Which option produces the most good and least harm for everyone affected? | Sacrificing a minority for the total; harms that are hard to count |
| Deontological (rights and duties) | Which option respects everyone's rights and keeps our duties and promises, whatever the outcome? | Rigid rules when duties conflict |
| Virtue | What would a person of good character (honest, fair, courageous) do? Who do we become by doing this? | Vague without examples |
| Care | Which option responds best to the relationships and vulnerabilities involved? | Favouring people close to us |
| Justice (Rawls) | Would you accept this rule if you did not know which stakeholder you would be (veil of ignorance)? Does it benefit the least advantaged (difference principle)? | Ignoring merit and desert |
Run all lenses; agreement across them builds confidence, and disagreement shows where the real dilemma lies.

### Markkula Center framework (Santa Clara University)
Uses six lenses: rights, justice, utilitarian, common good, virtue and care. Its steps: recognise an ethical issue; get the facts; evaluate alternative actions through the lenses; choose an option and test it; implement and reflect on the outcome. Its tests for the chosen option include asking what a respected person would say and how you would feel if it were made public. The framework says it does not dictate the answer; the user weighs conflicts between lenses.

### Stakeholder harm mapping (ethical matrix)
Ben Mepham's **ethical matrix**: rows are stakeholder groups; columns are principles of **wellbeing**, **autonomy** and **fairness**. In each cell, write how the option affects that group on that principle (+, −, ?). Fill one matrix per option. Then score harms by **severity, likelihood, reversibility and number affected**; an irreversible harm to a vulnerable group outweighs a reversible inconvenience to many.

### Moral intensity (Thomas Jones, 1991)
People notice an issue as ethical when moral intensity is high. Six components: **magnitude of consequences**, **social consensus** that it is wrong, **probability of effect**, **temporal immediacy**, **proximity** to those affected, and **concentration of effect**. Use it two ways: to explain why a team is not seeing a problem (harm is distant, delayed, spread thin), and to raise attention by making the harm concrete, near and named. Rest's four-component model (awareness, judgement, motivation, action) shows where in that chain a team is failing.

### Ethical fading and rationalisation
- **Ethical fading** (Tenbrunsel and Messick, 2004): framing a choice as a "business decision", "a numbers issue" or "just a technical setting" removes the ethics from view. Euphemisms are a warning sign.
- **Moral disengagement** (Albert Bandura): moral justification, euphemistic labelling, advantageous comparison, displacement or diffusion of responsibility, distorting the consequences, dehumanising or blaming the victim.
- **Rationalisation tactics** (Anand, Ashforth and Joshi, 2004): denial of responsibility ("I had no choice"), denial of injury ("no one is really hurt"), denial of victim ("they had it coming"), social weighting ("others are worse"), appeal to higher loyalties ("for the team"), metaphor of the ledger ("I've earned this").
When you hear one of these phrases, name it gently and ask the user to restate the decision without it.

### AI ethics principles
- **OECD AI Principles** (adopted 2019, updated May 2024 to address general-purpose and generative AI, information integrity, intellectual property, safety and interoperable governance). Five values-based principles: inclusive growth, sustainable development and wellbeing; respect for the rule of law, human rights and democratic values, including fairness and privacy; transparency and explainability; robustness, security and safety; accountability. Use them as a checklist for any AI use case.
- **UNESCO Recommendation on the Ethics of AI** (2021) adds human oversight, environmental impact and awareness.
- For EU legal duties, including the Article 5 prohibitions (such as emotion recognition in the workplace) and high-risk uses in employment, hand off to `eu-ai-act-compliance.md`. Principles are not compliance.

### Speaking up and whistleblowing (check current law before relying on this)
- **EU Whistleblowing Directive (2019/1937):** protects people reporting breaches of EU law in listed areas (e.g. procurement, financial services, product and transport safety, environment, public health, consumer protection, privacy and data, competition). Legal entities with 50 or more workers must run internal channels, acknowledge reports within 7 days and give feedback within 3 months. Reporters can go to a competent authority without reporting internally first; public disclosure is protected only in narrower conditions. National laws transpose it and may go further, so check the member state's law.
- **UK Public Interest Disclosure Act 1998** (in the Employment Rights Act 1996): protects workers making a "qualifying disclosure" they reasonably believe is in the public interest and shows a crime, breach of legal obligation, miscarriage of justice, danger to health and safety, environmental damage or concealment of these. Since 6 April 2026 (Employment Rights Act 2025), sexual harassment is also a category. Disclosure to the employer or a "prescribed person" (a listed regulator) is easier to protect than disclosure to the media.
- **Elsewhere** (e.g. US federal and state programmes): rules differ by sector and regulator; tell the user to check.

### Escalation scripts
Start with the lowest step that could work, and keep notes (dates, what was said, to whom).
1. **Clarify:** "Can you help me understand how this fits with [policy / law / what we told customers]?"
2. **Name the concern:** "I'm not comfortable with this because [specific harm]. Can we look at [alternative]?"
3. **Escalate internally in writing:** "I'm raising a concern about [fact]. I believe it may [breach X / harm Y]. I'd like it reviewed by [compliance / legal / ethics line]. Please confirm receipt."
4. **External or regulator route:** only after advice, unless there is immediate danger or internal routes are compromised.
Help the user rehearse the conversation, including the likely pushback.

## Idea-generation moves

- **"Find the third option."** Delay, pilot, add safeguards, ask for consent, disclose, or escalate.
- **"Front-page test."** How would this read in an accurate news story? Who would be quoted?
- **"Explain it to the most affected person"** face to face. What would you be tempted to leave out?
- **"Reverse the roles."** Would you accept this if you were the customer, the junior employee or the data subject?
- **"Remove the euphemism."** Restate the decision in plain words.
- **"Who isn't here?"** Future users, non-users, the environment, the next generation.
- **"Make it reversible."** Can the decision be staged so that harm can be undone if the facts change?

## Challenge and pitfalls

- **Challenge the premise:** is this really an ethical dilemma (two genuine goods or duties in conflict), or a temptation where the right answer is clear but costly? The second needs courage and support, not more analysis.
- **Legal = ethical.** Compliance is a floor, not a ceiling; some lawful actions are wrong and some laws lag behind technology.
- **Analysis after the decision.** Using frameworks to justify a choice already made. Ask what result would make the user change their mind.
- **Only counting what is easy to count.** Dignity, trust and autonomy vanish from cost-benefit tables.
- **Diffused responsibility.** "Legal signed it off" or "the model decided". Someone still chose.
- **Ethics-washing.** Principles published without changes to incentives, budgets or the power to stop a launch.
- **Underestimating retaliation risk.** Do not tell anyone to "just report it" without helping them weigh personal risk and protection.
- **Red-team question:** "If the people harmed by this decision could see our reasoning, which sentence would they object to first?"

## Output shapes

- **Dilemma brief:** decision, facts and unknowns, stakeholders, options, lens results, choice, reasons, review trigger.
- **Lens table:** options × five lenses, with a one-line verdict per cell.
- **Ethical matrix:** stakeholders × wellbeing, autonomy, fairness, one per option.
- **Harm register:** harm, who, severity, likelihood, reversibility, mitigation, owner.
- **AI principles checklist:** use case × OECD principles, with evidence and gaps.
- **Escalation plan:** steps, recipients, scripts, records to keep, advice sources.

## Related references

`eu-ai-act-compliance.md` · `algorithmic-bias-detection.md` · `governance-frameworks.md` · `dialectical-thinking.md` · `gdpr-compliance-frameworks.md`
