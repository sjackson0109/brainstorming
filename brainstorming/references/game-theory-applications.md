# Game Theory Applications

> **Load when:** a decision depends on what others will do in response: competitor moves, price wars, entry and deterrence, negotiations and bargaining, auctions and bids, alliances with rivals, incentive and contract design, or reading signals.
> **Not for:** partner selection and alliance governance (→ `strategic-partnerships.md`), setting price levels and packaging (→ `pricing-strategies.md`), platform cold-start and network effects (→ `platform-strategy.md`), gathering facts about competitors (→ `competitive-intelligence.md`), scenarios where no rival reacts (→ `scenario-modelling.md`).
> **Boundary:** strategies to coordinate prices, signal prices to rivals, share competitively sensitive information or deter entry can breach competition law (Article 101/102 TFEU, UK Competition Act 1998 Chapters I and II, US Sherman Act). Do not help design them; flag legal review.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who are the players, including the ones not in the room?** Competitors, customers, suppliers, complementors, regulators, potential entrants, your own board.
2. **What can each player actually do, and in what order?** Simultaneous (sealed bids, launch timing) or sequential (they see your move first)?
3. **What does each player really want?** Profit, share, survival, career safety, political cover. Payoffs in the wrong currency give wrong answers.
4. **Is this one-off or repeated?** Repeated interactions change everything about cooperation and reputation.
5. **Who knows what?** Private costs, hidden capacity, unknown budgets. Asymmetric information calls for signalling or screening.
6. **What happens if no deal or no move?** Each side's outside option (BATNA) sets bargaining power.

## Frameworks and tools

### Setting up the game in a conversation
1. List players (keep to 2–3 at first; group the rest).
2. List each player's realistic moves (2–3 each).
3. Rank outcomes for each player **ordinally** (best to worst). Only use numbers if you have real estimates.
4. Decide timing: simultaneous → matrix; sequential → tree.
5. Solve (below), then ask: **is this the game we want to play, or should we change it?**

### Strategic form and Nash equilibrium
Use a payoff matrix for simultaneous moves. Example (price, ranks 4 = best):

| | Rival holds price | Rival cuts |
|---|---|---|
| **We hold** | 3, 3 | 1, 4 |
| **We cut** | 4, 1 | 2, 2 |

- **Dominant strategy:** best whatever the other does (here, cutting). Look for these first.
- **Nash equilibrium** (Nash, 1950): no player gains by changing strategy alone. Find it by marking each player's best response to each column/row; cells marked for both are equilibria.
- Several equilibria (coordination games, standards battles) mean the outcome depends on focal points, commitment or who moves first.
- **Mixed strategies** matter where predictability is exploited (audits, inspections, promotions timing).

### Prisoner's dilemma and repeated games
The matrix above is a **prisoner's dilemma**: individually rational moves leave both worse off. One-shot, defection wins. Repeated with an uncertain end and a valued future, cooperation can be sustained (folk theorem). Robert Axelrod's tournaments (*The Evolution of Cooperation*, 1984) found **tit-for-tat** did well: nice, retaliatory, forgiving, clear.
- Business uses: supplier relationships, industry standards, avoiding destructive discount wars by competing on value.
- **Warning:** "cooperation" between competitors on price is collusion. Apply repeated-game logic to customers, suppliers, partners and lawful standard-setting, not to rival pricing.

### Sequential games and backward induction
Draw a tree, start at the last move, pick each player's best choice there, and roll back. The result is the **subgame-perfect equilibrium** (Selten): it strips out threats that would not be carried out when the time came.
- Classic test: an incumbent threatens a price war if a rival enters. If fighting is worse for the incumbent than accommodating *after* entry, the threat is not credible and the entrant should ignore it.

### Commitment and credible threats
Thomas Schelling (*The Strategy of Conflict*, 1960): limiting your own options can improve your position, if others see it and believe it.
- Credibility comes from **irreversibility** (sunk capacity, public announcements with reputation at stake, contracts), **reputation** across repeated games, or **delegation** to an agent who cannot back down.
- Test every threat or promise: "After the other side moves, would we really still want to do this?" If not, it is cheap talk.

### Signalling and screening
With hidden information, the informed side **signals** with costly actions that a weaker type could not afford (Spence, job-market signalling, 1973): long warranties, money-back guarantees, founders' own capital, certifications. The uninformed side **screens** by offering menus that make types self-select (insurance deductibles, tiered contracts). A signal only works if it is costlier for the type you want to rule out.

### Auctions and bidding
- Formats: English (ascending), Dutch (descending), first-price and second-price sealed bid, simultaneous multiple-round and combinatorial auctions (Milgrom and Wilson, Nobel economics prize 2020, for auction theory and new formats).
- **Winner's curse:** in common-value auctions, the winner is the one who most overestimated; shade bids accordingly.
- **Spectrum auction lessons** (Klemperer, "What Really Matters in Auction Design", 2002): the UK 3G auction (2000), designed with more licences than incumbents to attract entrants, raised about £22.5bn; similar auctions elsewhere in Europe that year (e.g. Netherlands, Switzerland) raised far less per head because design did not attract enough bidders or deter collusion. What matters most: **attracting entry and preventing collusion**, not elegant theory. Apply this to procurement: more credible bidders beat cleverer rules.
- For a bid: estimate your walk-away value *before* the auction and stick to it.

### Bargaining
- **BATNA** (Fisher and Ury, *Getting to Yes*, 1981): the best alternative to a negotiated agreement. The zone of possible agreement (ZOPA) lies between the two sides' walk-away points.
- Power moves come from improving your BATNA, worsening theirs (lawfully), or changing what is being bargained over (add issues to trade).
- **Patience and deadlines matter** (Rubinstein alternating-offers model): the side that bears higher costs of delay concedes more.
- **Shapley value**: a fair-division rule for splitting joint gains by each party's average marginal contribution; useful for consortium cost and revenue sharing.

### Co-opetition and the value net
Brandenburger and Nalebuff (*Co-opetition*, 1996; "The Right Game", HBR 1995).
- **Value net:** the firm with customers and suppliers on the vertical axis, **competitors** and **complementors** on the horizontal. A complementor makes your product more valuable to customers (or makes it more attractive for a supplier to serve you). Many players are both.
- **PARTS** to change the game: **Players** (bring in or remove players), **Added value** (raise yours, lower others'), **Rules** (contract terms, most-favoured-customer clauses, meet-the-competition clauses), **Tactics** (shape perceptions), **Scope** (link or separate games).
- Added value test: "How much smaller would the pie be without us?" That caps what you can capture.

## Idea-generation moves

- **"Change the game, not the move."** For each PARTS lever, propose one change before optimising within the current game.
- **Look forward, reason back.** "If we do this, what is their best response, and then ours?" two steps deep before deciding.
- **Put yourself in their payoffs.** Rewrite the rival's ranking from their CFO's and their CEO's point of view; they may differ.
- **Make it repeated.** Turn a one-off deal into a relationship (framework agreements, staged contracts) to make cooperation rational.
- **Find the complementor.** Who makes our product more valuable? Can we grow the pie with them before splitting it?
- **Burn a bridge on purpose.** What visible, irreversible commitment would make our promise or threat credible?
- **Challenge the premise:** "Is this really strategic? If rivals cannot see or respond to our move in time, plain decision analysis may be enough."

## Challenge and pitfalls

- **Pseudo-precision.** Invented cardinal payoffs (e.g. "+£4.2m") produce equilibria that look exact and are not. Use ordinal ranks unless numbers have a source, and test whether the answer flips under plausible changes.
- **Wrong player set.** Missing the regulator, the entrant, the customer who can multi-source, or the internal stakeholder who can veto.
- **Assuming hyper-rationality.** Real players have limited attention, rules of thumb and organisational politics; behavioural evidence shows people punish unfairness at a cost to themselves.
- **Ignoring outside options and timing.** Most bargaining errors come from misjudging the other side's BATNA or deadline.
- **Cheap talk mistaken for commitment.** A press release is not a sunk investment.
- **Competition-law blind spots.** Tacit collusion (parallel pricing without agreement) is generally lawful, but **facilitating practices** are not safe: exchanging future pricing or capacity plans, public price signalling aimed at rivals, and hub-and-spoke coordination via a shared supplier or platform (EU Horizontal Guidelines 2023 on information exchange; CJEU *Eturas*, C-74/14, 2016).
- **Algorithmic pricing.** Using the same third-party pricing algorithm fed with rivals' non-public data is under active enforcement: US *Topkins* (2015) and UK CMA online posters case (2016) involved agreed repricing software; the US DOJ's case against RealPage led to a proposed settlement in November 2025 restricting use of non-public competitor data (check whether final judgment and state cases have concluded). Research (e.g. Calvano et al., *American Economic Review*, 2020) shows learning algorithms can reach supra-competitive prices without explicit instruction. Treat shared pricing tools, data pools and "match the market" rules as legal-review items.
- **Red-team question:** "What is the rival's smartest response that we would least like, and why have we assumed they will not find it?"

## Output shapes

- **Game set-up sheet:** players, moves, information, timing, ordinal payoffs, assumptions.
- **2×2 or 3×3 payoff matrix** with best responses marked and equilibria circled.
- **Game tree** (Mermaid flowchart, top-down), with backward-induction choices highlighted and non-credible threats noted.
- **Value net diagram** and a **PARTS table:** lever, change proposed, expected effect, risk, legal check.
- **Negotiation prep:** our BATNA, their estimated BATNA, ZOPA, issues to trade, walk-away point.
- **Bid plan:** valuation, walk-away price, format-specific strategy, winner's-curse adjustment.

## Related references

`strategic-partnerships.md` · `pricing-strategies.md` · `platform-strategy.md` · `competitive-intelligence.md` · `scenario-modelling.md`
