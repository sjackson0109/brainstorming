# Social Engineering Assessment

> **Load when:** planning, scoping, running or improving an authorised social engineering programme: phishing simulations, vishing, smishing, pretexting, help-desk and MFA-reset testing, MFA-fatigue susceptibility, deepfake-payment controls, or measuring a security-reporting culture.
> **Not for:** breaking into buildings, tailgating and badge testing (→ `physical-security-assessment.md`); full objective-led red-team campaigns (→ `red-team-operations-planning.md`); designing awareness training content (→ `training-and-development.md`); employee-monitoring compliance in general (→ `gdpr-compliance-frameworks.md`).
> **Boundary:** authorised assessments only, with written sign-off from a senior sponsor, HR and legal (and works council or unions where they exist) and agreed rules of engagement before any pretext detail. Never impersonate real third parties (banks, regulators, police, named external brands) without their permission, never target people outside the client, and never collect real passwords beyond proving capture. Stay at methodology level: no ready-to-send lures or scripts for use against real people outside an authorised programme.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who has authorised this, and who knows?** Sponsor, HR, legal, data protection officer, works council; a small "trusted agent" group (including the help-desk manager and SOC lead) and a safe word to stop it.
2. **What is the objective?** Measure reporting culture, test a specific control (help-desk identity verification, payment-change callback, MFA number matching), meet a requirement (TIBER/CBEST/DORA TLPT, PCI DSS), or train? Testing and training need different designs.
3. **Which channels and which people?** Email, SMS, voice, collaboration tools (Teams, Slack), QR codes, video. Whole workforce or high-risk roles (finance, help desk, executives' assistants, admins). Who is excluded (people on leave, under investigation, or with known welfare concerns)?
4. **What happens to the results?** Aggregate only, or named? Any link to discipline must be ruled out in writing; otherwise you are measuring fear, not behaviour.
5. **Which jurisdictions?** Recording calls, monitoring employees and processing results are regulated differently across the UK, EU member states and US states.

## Frameworks and tools

### Legal and ethics frame
- **Unauthorised access:** using captured credentials can be an offence (UK Computer Misuse Act 1990, US CFAA) unless the system owner authorised it.
- **Employee data (UK GDPR / EU GDPR):** identify a lawful basis (usually legitimate interests, with a balancing test), run a DPIA for large or intrusive programmes, tell staff in policy that simulated tests happen, minimise and time-limit results. The ICO's *Data protection and monitoring workers* guidance (Oct 2023) is the UK reference.
- **Call recording:** UK business recording relies on the Investigatory Powers Act 2016 and the 2018 lawful-business-monitoring regulations plus UK GDPR; US federal law is one-party consent, but several states (e.g. California, Florida, Pennsylvania, Washington) require all-party consent. Take legal advice before recording vishing calls across borders.
- **No-go pretexts:** bereavement, illness or health scares, pay cuts, redundancies, bonuses, disciplinary action, family emergencies, real disasters or security incidents, and anything playing on protected characteristics. Ask: "Would this be humiliating or distressing if the target found out?"
- **Welfare:** debrief people promptly and kindly, offer support, never name or shame, and have an aftercare route for anyone upset.
- **UK NCSC phishing guidance:** blaming users does not work, punitive simulations damage trust and reporting, and no training lets people spot every phish. Design controls that assume someone will click.

### Programme design: test versus train
| Purpose | Design choice |
|---|---|
| Measure reporting culture | Mid-difficulty lures, whole population, report rate as headline, no just-in-time training pop-up that hides the measurement |
| Test a control (help desk, payment change, MFA) | Small number of targeted scenarios agreed with the process owner; success = the control held |
| Train | Frequent, varied, low-stakes; immediate constructive feedback; no reporting to line managers |
| Regulatory or red-team scenario | Threat-intelligence-led pretexts, trusted-agent oversight, results feed the wider test report |

### Persuasion model: Cialdini's seven principles
Reciprocity, commitment and consistency, social proof, authority, liking, scarcity and unity (added in *Influence, New and Expanded*, 2021). Use them to classify pretexts and to explain to staff why an attack worked, not to maximise distress.

### Technique classes and ATT&CK mapping (check IDs against current ATT&CK, v20 at Oct 2026)
| Class | ATT&CK | Control under test |
|---|---|---|
| Credential phishing (email, QR, collaboration apps) | Phishing (T1566), Phishing for Information (T1598) | Mail filtering, phishing-resistant MFA, report button, SOC triage time |
| Vishing / help-desk impersonation for password or MFA reset | Phishing for Information; Valid Accounts | Help-desk identity verification, out-of-band callback, manager approval |
| MFA fatigue / push bombing | Multi-Factor Authentication Request Generation (T1621) | Number matching, push rate limits, user reporting of unexpected prompts |
| Smishing | Phishing | Mobile reporting route, MDM controls |
| Business email compromise / payment-change fraud, deepfake voice or video | Phishing; impersonation | Callback to a known number, dual authorisation, finance process |

**Why help desks matter:** the 2025 attacks on Marks & Spencer and Co-op began with attackers impersonating staff to IT help desks to get passwords reset (widely attributed to Scattered Spider; attribution not fully settled). The Arup case (2024) lost about US$25m after a finance employee joined a video call with deepfaked colleagues. Test the process, not just the person.

**MFA:** CISA recommends phishing-resistant MFA (FIDO2/WebAuthn, PKI) and number matching as an interim mitigation for push fatigue (fact sheets, Oct 2022).

### Measurement that avoids a blame culture
- **Lead metrics:** report rate, time to first report, time from first report to SOC action (e.g. purge from mailboxes), help-desk verification pass rate.
- **Lag metrics:** credential-submission rate (not just clicks), repeat-susceptibility in aggregate.
- **Normalise difficulty:** rate each lure with the **NIST Phish Scale** (TN 2276, Nov 2023) so a harder lure does not look like a worse workforce.
- Report by team or role at a size that prevents identifying individuals.

### Tooling to suggest (choose by context, never list them all)
GoPhish (self-hosted simulations), the client's own platform (Microsoft Defender Attack simulation training, KnowBe4, Proofpoint), Evilginx-type adversary-in-the-middle frameworks only in tightly scoped tests of MFA resilience with sponsor approval, SET (Social-Engineer Toolkit) for lab demonstrations, OSINT tools (theHarvester, LinkedIn review) limited to business information.

## Idea-generation moves

- **"Attack the process, not the person."** For each high-value action (password reset, supplier bank-detail change, MFA re-enrolment), list who can trigger it and what proves identity.
- **"Pretext grid."** Channel × pretext theme (IT update, delivery, invoice, HR policy, executive request) × target role × control under test; cut every cell on the no-go list.
- **"What does the attacker already know?"** OSINT on org charts, job adverts, supplier names and press releases shows which pretexts are plausible; then fix the exposure.
- **"Celebrate the reporter."** Design every campaign so the success story is someone reporting quickly.
- **"Run the help-desk call as a tabletop first."** Walk the verification script with the team before testing it live.
- **Test the escalation path.** When someone reports, does the SOC act, and does the reporter hear back?

## Challenge and pitfalls

- **Click rate as the headline.** It rewards easy lures and punishes curiosity; lead with report rate and response time.
- **Gotcha campaigns.** Lures about bonuses or redundancies get high clicks and destroy trust; they are also a likely employment-relations and data-protection problem.
- **Named league tables.** Individual shaming suppresses reporting and may breach data minimisation.
- **Testing only email.** Real intrusions use phone, SMS, Teams and the help desk.
- **No abort plan.** Agree a safe word, a stop mechanism and who calls it if a target escalates to police, media or distress.
- **Capturing real credentials.** Prove capture without storing passwords; force resets afterwards.
- **Red-team question:** "If someone phoned our help desk claiming to be a locked-out executive on a deadline, what exactly would stop them getting a reset?"

## Output shapes

- **Rules of engagement and ethics checklist:** sponsor, trusted agents, legal basis, DPIA status, channels, exclusions, no-go list, data retention, abort and aftercare process.
- **Campaign matrix:** channel × pretext × target group × control tested × success signal × Phish Scale rating.
- **Help-desk verification test plan:** scenario × caller claim × expected verification step × observed outcome.
- **Results dashboard:** report rate, time to report, SOC response time, submission rate, trend over campaigns, by team (aggregated).
- **Control improvement roadmap:** process and technical fixes (phishing-resistant MFA, callback rules, report button) ranked above "more training".

## Related references

`physical-security-assessment.md` · `red-team-operations-planning.md` · `training-and-development.md` · `gdpr-compliance-frameworks.md` · `security-operations-center.md`
