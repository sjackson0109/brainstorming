# Governance Frameworks

> **Load when:** designing or reviewing how an organisation is directed and held to account: board and committee structures, decision rights and delegations, assurance models, governance codes, or the governance layer over IT, data or AI.
> **Not for:** IT governance objectives in detail (→ `cobit-governance.md`), internal control design and SOX-style testing (→ `coso-framework.md`), risk assessment methods and appetite (→ `risk-management-frameworks.md`), data-sharing under the EU Data Governance Act (→ `data-governance-act.md`), org charts and team topology (→ `organisational-design.md`).
> **Boundary:** not legal or company-secretarial advice. Codes are "comply or explain" or "apply and explain", but listing rules, company law and sector regulators can make parts binding; recommend qualified counsel or a company secretary for binding decisions.

## Opening questions

Ask one at a time; each changes the recommendation.

1. **What kind of entity, where?** Listed (which market), large private, subsidiary, public body, charity, partnership or start-up. This decides which code applies, if any.
2. **What is the trigger?** A failure or near miss, a regulator letter, a listing or fundraise, rapid growth, a new board, or a specific domain (AI, cyber, ESG).
3. **Which decisions are slow, contested or happening in the wrong place?** Ask for two real examples; they reveal the actual decision-rights gap.
4. **Who can say no, and to what?** Map vetoes, reserved matters and approval limits as they work in practice, not as written.
5. **What triggers escalation today, and does it work?** Look for thresholds, who sees bad news first and how long it takes to reach the board.
6. **What assurance does the board get, and from whom?** Management reporting, risk and compliance, internal audit, external audit and other providers.

## Frameworks and tools

### Pick the reference code by entity and jurisdiction
Flag date-sensitivity: codes are revised every few years.

| Situation | Reference | Notes to use in session |
|---|---|---|
| UK company with equity shares in the commercial-companies listing category (formerly premium) | **UK Corporate Governance Code 2024** (FRC) | Applies to periods beginning on or after 1 Jan 2025. **Provision 29** (board declaration on the effectiveness of material controls at the balance-sheet date) applies from periods beginning on or after 1 Jan 2026, so the first declarations appear in 2027 annual reports. Comply or explain. |
| Large UK private company | **Wates Principles** (2018) | Six principles. Voluntary, but a common way to meet the statutory corporate-governance statement for large private companies. |
| South Africa, or orgs that want an outcomes-based model | **King V Code** (launched 31 Oct 2025) | Supersedes King IV for financial years beginning on or after 1 Jan 2026. 13 principles (King IV had 17). Apply and explain. |
| Cross-border or policy benchmark | **G20/OECD Principles of Corporate Governance** (2023 revision) | A benchmark for national codes, not a code a company signs up to. |
| Any organisation, including the public and non-profit sectors | **ISO 37000:2021** Governance of organisations | Guidance with 11 principles; purpose is the primary principle. Good neutral vocabulary for non-listed bodies. |
| Governance of IT or digital | **ISO/IEC 38500:2024** (3rd edition) | Aligns with ISO 37000 principles. Use it for board-level questions; go to `cobit-governance.md` for objectives and capability levels. |
| Assurance architecture | **IIA Three Lines Model** (2020) | Six principles. Roles, not boxes: the governing body, management (first- and second-line roles) and independent internal audit (third line). It replaced "Three Lines of Defence". |

### Decision-rights tools
- **Matters reserved for the board:** the list of decisions only the board takes, such as strategy, major transactions, dividend policy, risk appetite and senior appointments. Test each item: "Has the board actually taken this decision in the last year?"
- **Delegation of authority (DoA) matrix:** decision type × value or risk threshold → approver, consulted, notified. Include sub-delegation rules and an expiry or review date.
- **RACI / RAPID (Bain) / DACI:** use RACI for recurring processes, RAPID for contested strategic decisions (there is one "Decide"), and DACI for product and project decisions. There should be exactly one accountable person per decision.
- **Committee terms of reference:** purpose, membership and quorum, decisions it can take versus recommend, information it needs, reporting line and an annual effectiveness review. Kill or merge committees that only recommend to a body that rubber-stamps.

### Assurance map
Grid: **key risk or obligation × assurance provider** (first line, second line, internal audit, external audit, other) → coverage, rating and date. It exposes gaps and duplication, and supports the Provision 29 declaration.

### Group and subsidiary governance
- Write a **group governance framework** that says which decisions the parent reserves, which subsidiary boards own, and which require consultation.
- Check that local directors' duties still apply. A subsidiary board that only rubber-stamps group instructions is a legal and regulatory exposure, especially for regulated entities.
- Line up group and local DoA thresholds, and keep a single register of entities, directors and committees.

### Domain governance overlays
- **IT and digital:** ISO/IEC 38500:2024 and COBIT 2019's governance objectives (EDM01–EDM05).
- **Internal control:** COSO Internal Control–Integrated Framework (2013). See `coso-framework.md`.
- **Cyber:** NIST CSF 2.0 (2024) added a **Govern** function. Use it to frame board cyber oversight; the FRC also guides on non-financial controls such as cyber under Provision 29.
- **AI:** ISO/IEC 42001:2023 (AI management system) and EU AI Act deployer and provider roles (→ `eu-ai-act-compliance.md`).

## Idea-generation moves

- **"Follow one decision end to end."** Take a recent contested decision and trace who proposed, who could block, who decided and who found out late. Then redesign the path.
- **"Reserve less, monitor more."** For each reserved matter, ask whether the board needs to *decide* it or only to *set the limit and see the outcome*.
- **"Where does bad news stall?"** Find the layer where red becomes amber in reporting, and give that information a bypass route (for example, the chief risk officer or head of internal audit reporting directly to a committee chair).
- **Sunset everything.** Give every committee, policy and delegation a review date; ask which would be missed if they lapsed.
- **"Comply or explain, honestly."** For each code provision, list whether you comply, and if not, write the explanation a sceptical investor would accept. Weak explanations reveal real gaps.
- **Separate the "who" from the "how".** Governance sets direction, appetite and oversight; management designs processes. Move anything operational out of board packs.

## Challenge and pitfalls

- **Governance theatre.** Committees, charters and dashboards that never change a decision. Ask for one decision each forum changed last year.
- **Too many committees.** Each one adds delay and diffuses accountability. Two reporting into a third is usually a sign of fear, not control.
- **Unclear reserved matters and DoA.** Thresholds that do not add up across entities, or approvals that can be split to stay under a limit.
- **Treating the Three Lines as walls.** The 2020 model stresses coordination and shared reporting, while internal audit stays independent.
- **Assuming the code applies.** Most private companies, subsidiaries and start-ups are not bound by the UK Code. Use it as a benchmark, not as an obligation, and say so.
- **Out-of-date versions.** King IV, the 2018 UK Code, ISO/IEC 38500:2015 and "Three Lines of Defence" have all been superseded. Check what the user's documents cite.
- **Red-team question:** "If the CEO wanted to do something the board would hate, which route through our DoA would let them, and who would notice?"

## Output shapes

- **Governance map (Mermaid flowchart):** board → committees → executive forums, with the decisions each one owns on the edges.
- **Delegation of authority matrix:** decision type, threshold, approver, consulted, notified, sub-delegation allowed (Y/N), review date.
- **Code gap table:** provision, current practice, comply or explain, explanation draft, owner, date.
- **Committee terms of reference** (one page each) and an **annual board evaluation plan**.
- **Assurance map:** risk or obligation × line or provider, with coverage ratings and gaps highlighted.

## Related references

`cobit-governance.md` · `coso-framework.md` · `risk-management-frameworks.md` · `organisational-design.md` · `ethical-decision-making.md`
