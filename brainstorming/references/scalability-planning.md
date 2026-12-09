# Scalability Planning

> **Load when:** working out whether and how a system will cope with more load (users, transactions, data, tenants, regions): capacity planning, load modelling, finding the first bottleneck, choosing scaling patterns (horizontal, caching, queues, database scaling), setting SLOs and error budgets, load testing and cost-aware scaling.
> **Not for:** overall application structure and service boundaries (→ `software-architecture.md`), moving workloads to cloud (→ `cloud-migration.md`), data platform design (→ `data-architecture.md`), headcount and skills planning (→ `workforce-planning.md`), process throughput in operations (→ `operational-excellence.md`), scaling a business model or platform economics (→ `platform-strategy.md`).

## Opening questions

Ask one at a time; skip any already answered.

1. **What load, by when, and how sure are you?** Current peak (requests per second, transactions per hour, concurrent users, data volume) and the forecast. A marketing guess and a signed contract deserve different designs.
2. **What is the shape of the load?** Steady, daily cycle, seasonal peak, or spiky (launches, ticket sales, batch jobs, bots). Peak-to-average ratio matters more than the average.
3. **What must stay true under load?** Latency target (p95/p99, not average), availability, correctness (no double-charging), data freshness. These become SLOs.
4. **What breaks first at 10× today's peak?** Database, a third-party API's rate limit, a single-threaded job, the on-call team, the support desk, the budget. If nobody knows, measure before designing.
5. **What does it cost per unit now, and how should that change with volume?** Unit cost should fall or hold flat; if it rises, scaling is destroying margin.
6. **What have you already measured?** Load-test results, production metrics, incident history. Design from evidence, not intuition.

## Frameworks and tools

### Load models (use the arithmetic, not just the names)
- **Little's Law** (L = λW): items in the system = arrival rate × time in system. Example: 200 requests/s × 0.25 s = 50 concurrent requests in flight. Use it to size thread pools, connection pools and queue depth, and to sanity-check claimed concurrency.
- **Utilisation and queueing:** as utilisation of a resource approaches 100%, waiting time rises steeply (non-linearly). Set an explicit headroom target per tier at forecast peak (tighter for latency-sensitive tiers) and state the assumption.
- **Amdahl's Law:** speed-up from parallelism is capped by the serial fraction. If 10% of the work is serial, no number of nodes gives more than 10×.
- **Universal Scalability Law** (Neil Gunther): adds a coherency (crosstalk) penalty to Amdahl's contention term, so throughput can *fall* as nodes are added. Fit it to three or more load-test points to find where adding capacity stops helping.

### Capacity planning loop
1. Pick the **business driver** (orders, active users, API calls) and the **resource ratios** (CPU-seconds, DB IOPS, storage per order).
2. Measure ratios from production at current load.
3. Forecast the driver (with a range: base, high, extreme).
4. Multiply through to resource demand per tier; add headroom and redundancy (N+1, zone failure).
5. Compare with limits (instance sizes, database maximums, provider quotas, third-party rate limits, licences) and **lead times** (procurement, quota increases, re-architecture).
6. Revisit quarterly or on any forecast change.

### Scaling patterns chooser

| Pattern | Use when | Watch for |
|---|---|---|
| **Vertical scaling** (bigger machine) | Quick relief, stateful component, still well below the largest size | Hard ceiling; single point of failure; cost steps |
| **Horizontal scaling** (more stateless instances behind a load balancer) | Web/API tiers, workers | State must move out (sessions, caches, files); autoscaling lag |
| **AKF scale cube** (Abbott and Fisher, *The Art of Scalability*): X = clone, Y = split by function, Z = split by customer/tenant/key | Structuring which axis to scale | Y-axis splits are an architecture and team change, not just an ops change |
| **Caching** (CDN, application, distributed, database result) | Read-heavy, tolerates some staleness | Invalidation, stampedes on expiry, hit-rate collapse after deploys |
| **Queues and async processing** | Work that need not finish within the request; smoothing spikes | Backlog growth, poison messages, ordering, idempotency |
| **Backpressure and load shedding** | Protecting a dependency from overload | Decide what to reject (lowest priority first) and how clients retry (exponential backoff with jitter) |
| **Rate limiting and quotas** | Multi-tenant fairness, abuse protection | Noisy-neighbour tenants; communicate limits |

### Database scaling ladder (climb only as far as needed)
1. Query and index tuning; connection pooling.
2. Vertical scaling of the primary.
3. **Read replicas** for read-heavy load (accept replication lag; route read-your-own-writes carefully).
4. Caching hot reads.
5. **Partitioning** within one database (by time or key) for manageability.
6. **Functional split**: separate databases per domain.
7. **Sharding** by key across nodes or a distributed SQL database. Hard to undo: cross-shard queries, rebalancing, hot keys, operational complexity.
Name the CAP/PACELC trade-off explicitly when distributing data: under partition, choose consistency or availability; otherwise, latency or consistency.

### SLOs and error budgets (Google SRE book, 2016; *The Site Reliability Workbook*, 2018)
- Define **SLIs** from the user's view (successful requests, latency under threshold, freshness).
- Set **SLOs** (e.g. 99.9% of requests under 300 ms over 28 days) per user journey, not per server.
- The **error budget** is 100% minus the SLO. When it is spent, prioritise reliability work over features; when plenty remains, take more release risk.
- Alert on **burn rate** (how fast the budget is being consumed), not on raw CPU.

### Load testing
- Test types: **load** (expected peak), **stress** (find the breaking point), **soak** (hours, for leaks), **spike** (sudden jumps), **breakpoint** (ramp until SLO fails).
- Model realistic user journeys and data volumes, including caches cold and warm. Test against production-like data size; small test databases flatter results.
- Tools: k6, Gatling, Locust, Apache JMeter; pick what the team can script and maintain.
- Record the knee of the curve (where latency climbs) and the first bottleneck; fit USL if you have several points.

### Cost-aware scaling
- Track **unit cost** (cost per order, per active user, per 1,000 API calls) alongside throughput.
- Autoscale on a demand signal (queue depth, requests) rather than CPU alone; set maximums to cap runaway cost.
- Use cheaper capacity for interruptible work (spot/preemptible instances for batch).
- Ask whether scaling the expensive tier can be avoided with caching or async work. FinOps practices → `cloud-migration.md`.

## Idea-generation moves

- **"10× and 100×."** For each tier and each team (tech, support, ops, finance, on-call), ask what breaks at 10× and at 100×. The first non-technical bottleneck often comes before the technical one.
- **"Find the one big lock."** Look for the single shared resource everyone waits on: a primary database, a global counter, a mutex, a batch job window.
- **"Make it async."** List every synchronous call in the critical path and ask which could become a message.
- **"Degrade gracefully."** Decide which features switch off first under load (recommendations, search suggestions) so the core journey survives.
- **"Shard the customers, not the code."** Consider cell-based or per-tenant isolation (Z-axis) to limit blast radius and noisy neighbours.
- **"Buy time cheaply."** Which vertical upgrade or cache buys 12 months while the real fix is built?

## Challenge and pitfalls

- **Scaling before product-market fit.** Engineering for millions of users while the product has hundreds spends runway on the wrong problem.
- **Premature microservices or sharding:** both add permanent operational cost; exhaust simpler steps first.
- **Averages hide pain:** design and alert on p95/p99 and the worst-served tenant.
- **Autoscaling as a strategy:** it cannot help a database primary, a third-party rate limit or a cold start longer than the spike.
- **Retry storms:** clients retrying without backoff amplify outages; check every retry policy.
- **Ignoring lead times:** quota increases, hardware and re-architecture take weeks to months; plan from the forecast, not the incident.
- **Testing on toy data** and declaring victory.
- **Challenge the premise:** "Do you actually need to scale? Is the forecast real, is the current system actually at its limit, and could a query fix, a cache or a bigger instance solve it for years?"
- **Red-team question:** "If traffic tripled in the next hour (a viral post, a competitor outage, a bot), which component fails first, what does the user see, and who finds out?"

## Output shapes

- **Constraint table:** dimension (tier, dependency, team, budget), current peak, measured limit, breaking point, headroom, mitigation, lead time, owner.
- **Capacity forecast:** driver forecast (base/high/extreme) × resource ratios → demand per tier per quarter, against limits.
- **SLO sheet:** user journey, SLI, SLO, window, error budget, burn-rate alerts, owner.
- **Load-test plan and report:** scenarios, data volumes, targets, results curve, first bottleneck, fixes.
- **Mermaid diagram:** request path with caches, queues and databases, annotated with current and limit throughput.

## Related references

`software-architecture.md` · `cloud-migration.md` · `data-architecture.md` · `operational-excellence.md` · `incident-response-strategy.md` · `workforce-planning.md`
