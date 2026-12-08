# Talent Acquisition

> **Load when:** designing or fixing how an organisation hires: role definition, sourcing, selection methods, interview design, candidate experience, offer and onboarding handover, hiring metrics, and the use of AI or automated tools in recruitment.
> **Not for:** deciding how many people and which skills are needed over time (→ `workforce-planning.md`), inclusion strategy beyond hiring (→ `diversity-inclusion.md`), technical bias testing of models (→ `algorithmic-bias-detection.md`), AI Act classification in depth (→ `eu-ai-act-compliance.md`), retention and engagement (→ `employee-engagement.md`).
> **Boundary:** employment and equality law varies by jurisdiction and changes often. Give method-level advice and flag where legal review is needed. Do not recommend automated rejection, emotion or facial analysis of candidates, or unvalidated personality typologies (e.g. MBTI) for selection.

## Opening questions

Ask one at a time; skip any already answered.

1. **Which role, and what must the person achieve in the first 12 months?** Outcomes, not a list of traits.
2. **Where is the process failing?** Too few applicants, wrong applicants, slow process, candidates dropping out, offers declined, or poor quality of hire. Each needs a different fix.
3. **What volume and timeline?** One executive search, a team of ten, or 2,000 seasonal hires change everything about method and tooling.
4. **Which jurisdictions?** Candidate and employer location set rules on pay transparency, right to work, data protection, AI tools and permissible questions.
5. **What tools are already in the process,** especially any that screen, rank or score candidates automatically?
6. **Who makes the final decision, and how are disagreements settled?**

## Frameworks and tools

### Job analysis and the role scorecard
Start every hire with job analysis: interview top performers and managers, list critical tasks and the knowledge, skills and behaviours they need (critical incident technique works well). Turn it into a scorecard:

| Outcome in 12 months | Competency or skill needed | How we will assess it | Who assesses | Must-have or trainable |
|---|---|---|---|---|

Remove requirements that do not trace to an outcome (degree, years of experience, "culture fit"). Each one shrinks the pool and can create indirect discrimination.

### Choose selection methods on evidence
Sackett, Zhang, Berry & Lievens (2022, *Journal of Applied Psychology*) re-estimated the validities in Schmidt & Hunter (1998) after correcting overcorrection for range restriction. Most estimates fell by about .10 to .20; the rank order changed.

| Method | Schmidt & Hunter 1998 | Sackett et al. 2022 | Notes |
|---|---|---|---|
| Structured interview | .51 | .42 | Highest in the revised table; needs real structure (below) |
| Job knowledge test | .48 | .40 | Only for roles with a defined knowledge base |
| Work sample test | .54 | .33 | High face validity and candidate acceptance |
| General cognitive ability | .51 | .31 | Larger group differences; adverse-impact risk |
| Unstructured interview | .38 | .19 | Weak; also the most bias-prone |

Use these as relative guidance, not precise forecasts, and combine methods that measure different things. Sackett and colleagues also caution against treating any one number as a "horse race" winner.

### Structured interview design
1. Derive 4 to 6 competencies from the scorecard.
2. Write questions per competency: past behaviour ("Tell me about a time…") and situational ("What would you do if…").
3. Write **behaviourally anchored rating scales** (what a 1, 3 and 5 answer sounds like) before interviewing.
4. Ask every candidate the same core questions; allow structured follow-ups only.
5. Interviewers score independently **before** the debrief; the debrief discusses evidence against anchors, and the most senior person speaks last.
6. Train interviewers and calibrate on sample answers.

### Work samples
Design a short task that mirrors real work (a case, a code review, a drafting exercise), time-box it, pay for long take-home work where possible, score against a rubric, and offer reasonable adjustments for disabled candidates (UK Equality Act 2010 duty; similar duties elsewhere).

### Funnel and sourcing analysis
- Build a stage table: applicants → screened → interviewed → offered → accepted → still employed and performing at 12 months. Find the stage with the worst conversion or the longest wait.
- Score sourcing channels (referrals, job boards, direct sourcing, agencies, internal mobility, community and education partnerships) on **quality of hire and retention**, not volume. Referrals often perform well but reproduce the existing workforce's demographics.
- Track time to hire, offer acceptance rate, candidate drop-off by stage, and hiring-manager satisfaction alongside quality.

### Candidate experience
Tell candidates the stages and timeline up front, respond to everyone, keep assessments proportionate to seniority, give useful feedback where feasible, and survey both hired and rejected candidates. Drop-off before interview is usually process friction (long forms, slow replies), not candidate quality.

### Adverse impact monitoring
Compare selection rates by group at each stage. The US four-fifths rule (Uniform Guidelines on Employee Selection Procedures, 1978) is a common first screen; small samples need statistical tests too. Investigate the stage and method causing the gap, and look for equally valid, less discriminatory alternatives.

### AI and automated tools in hiring (date-sensitive)
- **EU AI Act:** AI for recruitment and selection (targeted job ads, filtering applications, evaluating candidates) is high-risk (Annex III point 4). Deployer duties include human oversight by competent people, monitoring, log keeping and informing affected persons. Application originally due 2 August 2026; Regulation (EU) 2026/1744 (the AI Omnibus) moved it to 2 December 2027. Emotion recognition in the workplace has been prohibited since 2 February 2025 (Art. 5); vendors' "video interview sentiment" features fall foul of this in the EU.
- **GDPR/UK GDPR:** solely automated decisions with significant effects are restricted (Art. 22; the UK's Data (Use and Access) Act 2025 amends this, check commencement). The ICO published audit findings on AI recruitment tools in November 2024.
- **NYC Local Law 144 (in force since July 2023):** automated employment decision tools need an independent annual bias audit, a published summary and candidate notice. A December 2025 New York State Comptroller audit found enforcement weak, so expect tightening. Other US laws include Illinois' Human Rights Act amendment on AI in employment (from 1 January 2026) and Colorado's revised AI law (reportedly effective 1 January 2027). Verify current status.
- **Vendor questions:** what does the tool predict, validated against which outcome, on which population; adverse impact results by group; whether you can explain a rejection; and who holds the bias-audit and data-protection obligations.

### Legal checkpoints
- **EU Pay Transparency Directive (EU) 2023/970:** candidates must get pay information or ranges before interview, employers may not ask about pay history, and job titles and processes must be gender-neutral (Art. 5). Transposition was due 7 June 2026; only a few Member States had fully transposed by then. Check national law.
- **UK:** right-to-work checks before employment start (civil penalties up to £60,000 per illegal worker since February 2024; digital checks via certified identity providers or Home Office share codes); Equality Act 2010 (positive action allowed under ss.158–159, positive discrimination is not); Employment Rights Act 2025 changes are phasing in through 2027.
- **US (changed in 2025):** federal affirmative-action requirements for contractors under EO 11246 were revoked in January 2025, and federal agencies have deprioritised disparate-impact enforcement; Title VII and state laws still apply, including disparate-impact claims. Get counsel before changing diversity practices.

## Idea-generation moves

- **"Hire for the 12-month outcome."** Rewrite the job ad from the scorecard and delete every requirement that does not trace to an outcome.
- **"Make the process a preview."** Replace one interview round with a realistic work sample both sides learn from.
- **"Find the leak."** Put real numbers in the funnel table; fix the single worst stage first.
- **"Look inside first."** Internal mobility and returners before external search.
- **"Culture add, not culture fit."** Ask what the team lacks and assess for it explicitly.
- **"Who never applies?"** Map talent pools the current channels never reach and test one new channel.

## Challenge and pitfalls

- **Challenge the premise:** is a hire the answer, or would redesigning the work, redeploying someone or a contractor solve it faster? (→ `workforce-planning.md`)
- **Unstructured interviews and gut feel** dressed up as "chemistry"; low validity and high bias.
- **Culture-fit scoring** as a proxy for similarity.
- **AI screening sold as "bias-free"** with no adverse-impact evidence or validation for your roles.
- **Personality typologies used for selection** without validity evidence for the role; use validated measures only, if at all, as one input.
- **Measuring time to hire without quality of hire.**
- **Red-team question:** "If a rejected candidate asked us to explain and justify the decision in writing, what evidence could we show?"

## Output shapes

- **Role scorecard** (outcomes × competencies × assessment method × assessor).
- **Interview plan matrix:** competency × interviewer × questions × rating anchors.
- **Funnel table:** stage × volume × conversion × time in stage × drop-off reasons × selection rate by group.
- **Sourcing scorecard:** channel × cost × quality of hire × 12-month retention × diversity of pool.
- **AI tool due-diligence checklist:** purpose, validation, adverse impact, legal classification, notices, human review, vendor obligations.

## Related references

`workforce-planning.md` · `diversity-inclusion.md` · `algorithmic-bias-detection.md` · `eu-ai-act-compliance.md` · `employee-engagement.md`
