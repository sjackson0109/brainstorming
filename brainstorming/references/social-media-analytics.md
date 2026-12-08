# Social Media Analytics

> **Load when:** planning what to measure on owned social channels, designing social listening or share-of-voice tracking, working out what platform data can actually be obtained, or judging whether social signals mean anything for a business decision.
> **Not for:** writing social content and running growth campaigns (→ `writing-and-communication.md`, `e-commerce-growth.md`), broader competitor research (→ `competitive-intelligence.md`), handling a live reputational crisis (→ `crisis-management.md`), customer journey and feedback programmes (→ `customer-experience.md`), EU platform regulation itself (→ `digital-services-act.md`), UK platform regulation (→ `uk-online-safety-act.md`).
> **Boundary:** collecting and profiling people's posts is personal-data processing. Raise data protection and platform terms before designing scraping, profiling or monitoring of individuals; do not help monitor employees' personal accounts or build tools to target or harass individuals.

## Opening questions

Ask one at a time; skip any already answered.

1. **What decision will this data change?** Budget between channels, a product fix, a message, a crisis response or a research question. No decision, no dashboard.
2. **Owned, paid or earned?** Your own account analytics, ad results, or listening to what others say. They use different data and methods.
3. **Which platforms does your audience actually use, in which countries and languages?** This decides access, cost and legal regime.
4. **What access do you have?** Native analytics, an ads account, a listening vendor contract, an approved research programme, or nothing yet.
5. **Who is asking: a company, an academic, a journalist or a regulator?** Researcher programmes generally exclude commercial use.
6. **What outcome sits downstream?** Sales, sign-ups, retention, trust, policy change. Social metrics must link to one.

## Frameworks and tools

### Platform data access reality (late 2026; verify before committing)
Access has narrowed sharply since 2023. Always check current terms and prices.

| Platform | Current position | Implication |
|---|---|---|
| **X** (formerly Twitter) | Self-serve API moved to pay-per-use credits in early 2026; legacy Basic/Pro subscriptions closed to new sign-ups; high volume needs Enterprise. Monthly read caps apply. | Budget per post read; full-archive listening is expensive. Check the official pricing page. |
| **Meta** (Facebook, Instagram, Threads) | CrowdTangle shut down 14 August 2024. Replacement is the **Meta Content Library** and API, for researchers at qualifying academic or non-profit research institutions, with applications reviewed independently; for-profit media and commercial users are generally ineligible. | Brands rely on native Insights, Graph API for owned accounts and licensed listening vendors. |
| **Reddit** | Paid commercial API since 2023; commercial use needs a contract. Reported in 2025–26 that new Data API clients need Reddit's approval; academic access runs through Reddit for Researchers. Reports in 2026 of further restrictions on public API access: check current status. | Do not assume free scraping or Pushshift-style archives. |
| **TikTok** | Research API for non-profit academic researchers in eligible regions, with an application and ethics approval. US operations moved to a US joint venture in early 2026; check whether US research terms changed. Commercial Content API covers ads. | No general commercial firehose; brands use native analytics and vendors. |
| **Bluesky** | Open AT Protocol: the firehose and Jetstream give public posts in real time without a key; history and search are limited. | Easiest platform for experiments, but small and skewed audience. |
| **EU: DSA Article 40** | Delegated Regulation (EU) 2025/2050 (adopted July 2025, in force from late October 2025) lets researchers vetted by a Digital Services Coordinator request **non-public** data from very large online platforms and search engines to study systemic risks, via the DSA data access portal. Art. 40(12) separately covers publicly accessible data. | Powerful for academic and civil-society research on systemic risk; not a route for commercial analytics. |

### Metrics that matter versus vanity
Use a hierarchy, and tie each level to the next:

| Level | Examples | Use |
|---|---|---|
| Outputs | Posts, impressions, reach, followers | Activity; never a goal on its own |
| Outtakes | Engagement rate per reach, saves, shares, comment quality, click-through | Did people notice and care? |
| Outcomes | Sign-ups, leads, purchases, brand search lift, attitude shift from surveys | Did behaviour or belief change? |
| Impact | Revenue, retention, reputation, policy change | Organisational result |

This follows AMEC's Integrated Evaluation Framework and the Barcelona Principles (version 3.0, 2020; AMEC has since released Barcelona Principles 4.0, so check the current text): set goals first, measure outcomes not just outputs, never use advertising value equivalents (AVEs), and be transparent about methods.

Vanity signs: follower counts (bought or bot-inflated), raw impressions, "virality" without conversion, engagement totals not normalised by reach.

### Social listening setup
1. **Question:** e.g. "Why is churn rising among younger customers?" not "monitor the brand".
2. **Query plan:** brand names, products, misspellings, hashtags, competitor names; exclusions (homonyms, job ads, your own posts); languages and regions.
3. **Sample and test:** read 100–200 matched posts by hand; measure precision (share relevant) and refine before trusting volumes.
4. **Coverage statement:** which platforms the vendor actually covers, and how (official API, licensed data, scraping). Coverage gaps are the norm after 2023.
5. **Analysis:** volume over time with annotated events, themes (manual coding or topic modelling validated by hand), share of voice, top authors (are they real?).
6. **Action log:** what changed because of it.

**Share of voice:** brand mentions ÷ total mentions for a defined competitor set, same query rules, same sources. Report with the query and coverage caveat; compare trends, not single values.

### Sentiment analysis limits
- Automated sentiment misreads sarcasm, irony, slang, mixed sentiment, domain terms ("sick", "killer feature") and non-English or code-switched text; accuracy varies widely by domain and language.
- Most posts are neutral; small shifts in the negative share often reflect classifier noise or a change in sample.
- Validate: hand-code a random sample, report agreement with the model, and re-check after any model or vendor change.
- LLM classifiers help with nuance but still need validation and introduce their own drift.
- Do not use "emotion detection" on identifiable individuals for decisions about them; in the EU, emotion recognition is prohibited in workplace and education settings (AI Act Art. 5(1)(f)).

### Attribution caveats
- Platform-reported conversions are self-attributed and overlap: summing them overstates impact.
- Privacy changes (Apple's App Tracking Transparency, cookie consent) cut tracked conversions; modelled figures fill gaps.
- Use **incrementality tests** (geo holdouts, platform conversion-lift studies) or marketing mix modelling for spend decisions; see `ab-testing-integration.md`.
- Correlating mention volume with sales is weak evidence; both often follow the same campaigns and seasons.

### Bots and inauthentic activity
- Check for clusters of new accounts, identical or near-identical text, synchronised posting times, high post rates, stock or AI-generated avatars and follower/following ratios that look automated.
- Remove or flag suspected inauthentic activity before reporting volumes, sentiment or share of voice. A spike driven by a few hundred accounts is not public opinion.
- Bot classifiers are imperfect and have suffered from API restrictions; treat scores as leads, not verdicts.

### Legal limits (GDPR/UK GDPR and platform terms)
- Public posts are still personal data. You need a lawful basis (usually legitimate interests with a documented balancing test), transparency (Art. 14 notice obligations, with limited exemptions), minimisation and retention limits.
- Inferring special-category data (health, politics, religion, sexuality) from posts triggers Art. 9; profiling with legal or similarly significant effects triggers Art. 22.
- Several EU data protection authorities have fined or ordered scrapers (Clearview AI is the leading example) and issued guidance on scraping; check the regulator relevant to the user.
- Scraping can also breach platform terms and, in some jurisdictions, computer misuse or database rights. Prefer official APIs, licensed vendors or approved research access.
- Monitoring employees' or candidates' personal social media needs a specific justification and notice; the ICO's employment practices guidance on monitoring workers is the UK reference. Route to `gdpr-compliance-frameworks.md` for detail.

## Idea-generation moves

- **Start from the decision.** "If this metric doubled, what would we do differently?" If nothing, drop it.
- **Read before you count.** Have someone read 200 posts before any dashboard is built; themes found by reading are usually better than the default categories.
- **Search for the silent.** Who matters but does not post (B2B buyers, older customers)? Combine listening with surveys or interviews (`user-research.md`).
- **Competitor complaint mining.** Listen to competitors' unhappy customers for product and positioning ideas.
- **Event annotation.** Overlay launches, outages, news and campaigns on every time series before interpreting spikes.
- **Holdout a channel.** Pause one channel in one region to see what it really drives.

## Challenge and pitfalls

- **Challenge the premise:** is social data the right source? Social users are not the customer base; for representative views, a survey or behavioural data may serve better.
- **Platform sample bias:** each platform skews by age, country, politics and profession; X and Reddit opinion is not public opinion.
- **Coverage drift:** a vendor losing API access looks like a fall in mentions.
- **Engagement bait:** optimising for engagement rewards outrage and controversy that may damage the brand.
- **Unvalidated sentiment trends** presented to executives as fact.
- **Red-team question:** "If 30% of these accounts were bots or our vendor lost a source last month, would our conclusion change?"

## Output shapes

- **KPI tree:** business objective → outcome metrics → outtake metrics → channel outputs, each with source and owner.
- **Listening query plan:** question, keywords, exclusions, languages, platforms, coverage caveats, validation sample result.
- **Data access map:** platform × data needed × access route × cost × legal basis × status.
- **Monthly insight note:** three findings, evidence, confidence, recommended action; not a screenshot dump.

## Related references

`competitive-intelligence.md` · `customer-experience.md` · `crisis-management.md` · `gdpr-compliance-frameworks.md` · `digital-services-act.md`
