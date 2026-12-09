# Physical Security Assessment

> **Load when:** planning, scoping or reviewing an authorised physical security assessment or intrusion test of offices, data centres, plants or other sites; layered-defence reviews; CPTED reviews; or testing guard, access-control and alarm response.
> **Not for:** phishing, vishing and help-desk testing (→ `social-engineering-assessment.md`); objective-led red-team campaigns that combine cyber and physical (→ `red-team-operations-planning.md`); Wi-Fi and RF testing on site (→ `wireless-network-penetration-testing.md`); business continuity after a physical incident (→ `crisis-management.md`).
> **Boundary:** authorised assessments only. Before any test detail, confirm a signed scope letter from someone with legal authority over **every** building and area in scope, rules of engagement, and an authorisation ("get out of jail") letter with 24/7 contacts. Without the property owner's authority, entry can be trespass, burglary or "going equipped" (e.g. UK Theft Act 1968; US state burglary and burglary-tools statutes), and some UK sites carry criminal trespass offences (SOCPA 2005 s.128). Stay at methodology level: no lock-bypass, badge-cloning or alarm-defeat instructions for use against real premises.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who signed, and do they actually control the property?** Tenant versus landlord, shared lobbies, managed security contractors, government or county-owned buildings. The 2019 Coalfire arrests at the Dallas County, Iowa courthouse arose because the state judicial branch authorised a test of a county-owned building; the county settled with the testers for US$600,000 in January 2026, but the county attorney said he would still prosecute similar cases. Get every owner's sign-off.
2. **What are we protecting, and from whom?** Crown-jewel rooms or assets and a design-basis threat (opportunist thief, insider, activist, organised crime, state actor). The adversary sets the depth of the test.
3. **What kind of test?** Desk review and walk-through, overt survey with escorts, covert intrusion test, or combined with social engineering or cyber. Which hours (day, night, weekend)?
4. **Who knows?** A small trusted-agent group; whether guards and the alarm receiving centre are informed; whether police will be pre-notified and how.
5. **What is off limits?** Forced entry or damage, climbing, roofs, restricted areas (labs, plant, children's or patient areas), carrying out real assets, touching IT systems.
6. **Which jurisdiction and standards?** UK (NPSA guidance, ISO/IEC 27001:2022 Annex A 7.x), US (local law, sector rules such as HIPAA or NERC CIP), or regulated test schemes (CBEST, TIBER, DORA TLPT).

## Frameworks and tools

### Authorisation chain and scope letter
- **Scope letter:** named sites with addresses and maps, in- and out-of-scope areas, dates and time windows, permitted techniques, prohibited actions, evidence rules (photos, planting a marker rather than removing assets), named testers with ID.
- **Authorisation letter** carried by every tester: signed by the property owner's authorised officer, with two 24/7 verification contacts who know the test is running and can be reached by guards or police.
- **Verification test:** before go-live, phone the listed contacts at the times of testing. An unreachable contact is a stop condition.
- **Police-risk management:** decide with the client whether to pre-notify local police or rely on the letter; brief testers to comply immediately, identify themselves, keep hands visible and never run. Never carry anything that looks like a weapon.
- **Abort and safe word:** any tester or trusted agent can stop the test; agreed signal for guards to verify a tester without blowing the test for others.

### Coordination with guards and monitoring
- Decide deliberately whether the guard force is a **target** (covert test of their response) or a **partner** (informed supervisor only). Contract guards may need their employer's consent.
- Brief the alarm receiving centre or security operations room supervisor so a real alarm is not dismissed as "the testers" and vice versa.
- Agree how a challenged tester proves authority without alerting the rest of the shift (call to a trusted agent, code phrase).
- Hold a hot debrief with the guard team after the test: what they saw, what worked, what support they need.

### Layered defence: Deter, Detect, Delay, Respond
From Garcia's *The Design and Evaluation of Physical Protection Systems* (2nd ed., 2007): a system works only if **detection happens early enough that delay outlasts response time**.
| Layer | Assess |
|---|---|
| Deter | Lighting, signage, visible guarding, perceived surveillance |
| Detect | Perimeter detection, intruder alarms, CCTV with someone watching, staff challenge behaviour |
| Delay | Fences, doors, locks, glazing, cages; LPS 1175 (Issue 8: tool category A–H × minutes of delay) or EN 1627 (RC1–RC6) ratings |
| Respond | Guard and police response time, alarm receiving centre, escalation procedures |
Compute or estimate adversary task time along the path versus response time; the weakest path, not the strongest door, sets the result.

### Access control and credential classes (methodology level)
- **Tailgating and piggybacking:** test whether staff challenge, whether turnstiles or mantraps are enforced and staffed, and how smokers' doors and loading bays are controlled.
- **Badge technology:** low-frequency 125 kHz proximity cards and legacy high-frequency cards with broken cryptography (e.g. MIFARE Classic, legacy iCLASS) can be copied; modern secure credentials (e.g. DESFire EV2/EV3, SEOS) resist this when correctly configured. Also check reader-to-controller wiring (Wiegand versus OSDP Secure Channel).
- **Request-to-exit and door hardware:** REX sensors, door position switches, propped-door alarms, under-door gaps, glazing, key control and master-key management.
- Tools a tester might use (Proxmark3, lock-sport kits, under-door tools) must be listed in the scope letter.

### CPTED (ISO 22341:2021)
Walk the site applying natural surveillance, natural access control, territorial reinforcement and maintenance/management. It is cheap and often finds the cause behind intrusion findings (blind spots, unclear boundaries, poor upkeep).

### Standards and guidance
- **UK:** NPSA (National Protective Security Authority, which replaced CPNI in March 2023) guidance on hostile reconnaissance and protective security; **ISO/IEC 27001:2022 Annex A controls 7.1–7.14** (physical controls).
- **US:** ASIS International standards and the ASIS Physical Security Professional (PSP) body of knowledge; sector rules (HIPAA physical safeguards, NERC CIP-006 for electricity).

## Idea-generation moves

- **"Walk from the car park to the crown jewels."** List every layer crossed and one bypass class per layer.
- **"Follow the deliveries, cleaners and contractors."** Loading bays, out-of-hours access and contractor badges are often the soft path.
- **"Time it."** Estimate detection point and response arrival for each path; where does delay run out first?
- **"Read the site as hostile reconnaissance would."** What do public photos, job adverts and badge photos on social media reveal?
- **"Test the challenge culture."** Does anyone ask an unfamiliar person without a visible badge who they are, and is reporting easy?
- **Pair with CPTED.** For each finding, ask which environmental change would have prevented it.

## Challenge and pitfalls

- **Incomplete authority.** The single most common cause of tester arrests; check ownership of every door you might pass.
- **Safety last.** No climbing, roof work or entering hazardous plant without competence and permission; work in pairs; carry first aid and a charged phone.
- **Real confrontation.** Guards and staff may react physically; brief testers to de-escalate and stop. Debrief challenged staff positively.
- **Taking real assets or data.** Plant a marker or photograph instead.
- **Reporting individuals.** Report process and control failures, not the guard who let you through.
- **Point-in-time bias.** Night, weekend and shift changes behave differently from Tuesday at ten.
- **Red-team question:** "If our alarm triggered at 2 a.m. on a Sunday, how long until someone physically arrives, and what could an intruder reach first?"

## Output shapes

- **Scope and RoE checklist:** owners and signatories, sites and maps, windows, permitted and prohibited techniques, tester IDs, 24/7 contacts, police plan, abort process, evidence rules.
- **Layered-defence table:** layer × control × observed state × bypass class found × fix.
- **Attack-path diagram** (Mermaid): perimeter → building → floor → crown-jewel room, with detection points and estimated delay versus response time.
- **Findings table:** ID, location, layer, finding, risk rating, evidence (photo), recommendation, owner.
- **CPTED observations** and a quick-wins list (lighting, signage, maintenance, door alarms).

## Related references

`social-engineering-assessment.md` · `red-team-operations-planning.md` · `wireless-network-penetration-testing.md` · `crisis-management.md` · `risk-management-frameworks.md`
