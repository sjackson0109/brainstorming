# API Security Testing

> **Load when:** planning, scoping or reviewing a security assessment of REST, GraphQL, gRPC, SOAP or WebSocket APIs, or deciding how to build API testing into a delivery pipeline.
> **Not for:** browser-side web app testing (→ `web-application-penetration-testing.md`), designing secure APIs from scratch (→ `api-design.md`, `secure-web-development.md`), mobile client analysis (→ `mobile-application-penetration-testing.md`).
> **Boundary:** authorised testing only. Confirm scope, written permission and rules of engagement before getting into test detail. Stay at methodology level; do not write working exploits against systems the user does not own.

## Opening questions

Ask one at a time and skip any the user has already answered.

1. **What is in scope?** Which APIs, versions, environments (prod or staging), and which third-party or partner APIs are explicitly out.
2. **What do you have?** OpenAPI/GraphQL schema, Postman collections, source code, test accounts for each role and tenant. The answer decides black-, grey- or white-box testing.
3. **Who calls it?** Public clients, mobile apps, partners or internal services (east-west). Which identity provider, and which token type (JWT, opaque, mTLS, API key)?
4. **What would hurt most?** Cross-tenant data access, financial transactions, PII exposure or abuse of a business flow (sign-up, voucher, booking). This sets test priorities.
5. **What is the goal?** A point-in-time pentest, a compliance requirement (PCI DSS v4.0.1 req. 11.4, SOC 2, DORA TLPT) or continuous testing in CI.

## Frameworks and tools

### OWASP API Security Top 10 (2023): the coverage backbone
Use it as a coverage checklist and map every planned test to an item.

| ID | Risk | What to brainstorm tests for |
|---|---|---|
| API1 | Broken Object Level Authorisation (BOLA) | Swap object IDs across users and tenants on every endpoint that takes an ID; try UUIDs, sequential IDs and IDs in nested objects |
| API2 | Broken Authentication | Token lifetime, refresh-token reuse, JWT `alg` confusion and `none`, weak reset flows, credential stuffing protection |
| API3 | Broken Object Property Level Authorisation | Mass assignment (`isAdmin`, `price`, `tenantId` in PATCH bodies) and excessive data in responses |
| API4 | Unrestricted Resource Consumption | Pagination limits, GraphQL depth and complexity, batch endpoints, upload sizes, cost of SMS and email sends |
| API5 | Broken Function Level Authorisation | Call admin and internal routes as a low-privilege role; method swaps (GET→DELETE) |
| API6 | Unrestricted Access to Sensitive Business Flows | Automating purchase, sign-up or booking flows; scalping; referral abuse |
| API7 | Server-Side Request Forgery | Any parameter that takes a URL: webhooks, import-from-URL, image fetch, PDF render |
| API8 | Security Misconfiguration | CORS, verbose errors, missing TLS and HSTS, unnecessary HTTP methods, default credentials on gateways |
| API9 | Improper Inventory Management | Old `/v1/` still live, shadow and zombie endpoints, debug or staging hosts, undocumented GraphQL fields |
| API10 | Unsafe Consumption of APIs | Trusting upstream or partner API responses without validation; redirects and TLS on outbound calls |

### Authorisation matrix (the highest-value artefact)
Build a grid of **endpoint × method × role/tenant → expected result**, then test every cell. Most critical API findings are authorisation failures that a scanner cannot see. Tools such as Burp Suite's Autorize and AuthMatrix extensions, or a scripted Postman/Newman run per role, make this repeatable.

### Methodology references
- **OWASP WSTG** for the underlying web techniques, and **OWASP ASVS 5.0** (May 2025) for verification requirements: V4 API and Web Service, V8 Authorization, V9 Self-contained Tokens, V10 OAuth and OIDC. (In ASVS 4.0.3 these were V4 Access Control and V13 API; do not mix the numbering.)
- **PTES** or **NIST SP 800-115** for engagement structure: pre-engagement, recon, testing, reporting.
- **GraphQL specifics:** introspection (and field suggestion when introspection is off), alias- and batching-based brute force, deeply nested queries.

### Tooling to suggest (choose by context, never list them all)
Burp Suite or OWASP ZAP (proxy, active scanning); Postman/Newman or Bruno (collections per role); Schemathesis or RESTler (schema-driven fuzzing); InQL, graphql-cop or Clairvoyance (GraphQL); jwt_tool (token analysis); Kiterunner or ffuf (endpoint discovery); Nuclei (templated checks in CI).

## Idea-generation moves

- **"Every ID is a door."** List every parameter that names a resource, then ask who else's resource it could name.
- **"Read the client, not the docs."** Mobile apps, SPAs and JS bundles reveal endpoints and fields the documentation leaves out.
- **"Walk the business flow backwards."** Start from the most valuable outcome (refund issued, admin created) and ask which API calls produce it, then whether they can be called out of order, repeated or raced.
- **"Diff the versions."** Compare v1 and v2 or mobile and web endpoints; older versions often lack newer controls.
- **"What does the gateway assume?"** Find which checks live only at the gateway (rate limits, auth) and whether services are reachable directly or through other routes.
- **Race the state changes.** Look for double-spend and TOCTOU on redeem, transfer and approve endpoints using parallel requests (Burp single-packet attack).

## Challenge and pitfalls

- **Scanner-only testing.** Automated tools miss BOLA, BFLA and business-logic flaws, which are usually the critical findings. Plan manual authorisation testing explicitly.
- **One test account per role.** BOLA testing needs at least two users per role and two tenants, or cross-tenant issues stay invisible.
- **Testing staging only.** Gateway, WAF and identity configuration often differ in production. Agree whether production read-only checks are allowed.
- **Ignoring non-HTTP channels.** WebSockets, gRPC and message-queue consumers often skip the auth middleware the REST layer uses.
- **Findings without fixes.** Developers need the vulnerable pattern and the control (central authorisation policy, allow-listed DTOs, per-object ownership checks), not only the proof of concept.
- **Red-team question:** "If an attacker had a valid low-privilege token today, what is the worst single request they could make?"

## Output shapes

- **Scope and test plan:** endpoints in and out of scope, roles and accounts, environments, dates, rules of engagement, contacts.
- **Coverage matrix:** OWASP API Top 10 item × endpoint group, showing planned and tested status.
- **Authorisation matrix:** endpoint × role → expected and actual result.
- **Findings table:** ID, title, OWASP mapping, CVSS v4.0 or risk rating, affected endpoints, evidence summary, fix, retest status.
- **Pipeline plan:** which checks run per commit (schema linting with Spectral, contract tests), nightly (Schemathesis or ZAP API scan) and per release (manual review).

## Related references

`api-design.md` · `web-application-penetration-testing.md` · `secure-web-development.md` · `cloud-penetration-testing.md` · `vulnerability-management-strategy.md`
