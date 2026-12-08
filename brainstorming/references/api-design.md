# API Design

> **Load when:** designing, reviewing or governing an API contract: choosing REST, GraphQL, gRPC, webhooks or event streams; modelling resources; defining errors, pagination, versioning and idempotency; writing OpenAPI or AsyncAPI; setting up API-first design reviews, linting and an API style guide.
> **Not for:** testing the security of a running API (→ `api-security-testing.md`), secure implementation and threat modelling (→ `secure-web-development.md`), service boundaries and overall system structure (→ `software-architecture.md`), connecting packaged or legacy systems (→ `technology-integration.md`), API products as a business model (→ `platform-strategy.md`).

## Opening questions

Ask one at a time; each answer changes the recommendation.

1. **Who calls it?** Your own front end, internal services, named partners or the public. The wider and less controllable the audience, the more stability, documentation and backward compatibility matter.
2. **What is the interaction shape?** Request/response on resources, complex read queries across many entities, high-volume service-to-service calls, or notifications when something happens.
3. **How long must a published version live, and can you make clients upgrade?** You can force your own app to update; you cannot force a bank partner.
4. **What operations are dangerous to repeat?** Payments, orders, sends. These need idempotency design from day one.
5. **What already exists?** An organisation style guide, gateway, schema registry, identity provider, existing APIs that new ones must be consistent with.
6. **What will success look like?** Time to first successful call for a new developer, number of breaking changes per year, partner integrations live.

## Frameworks and tools

### Choosing the style

| Style | Fits when | Watch out for |
|---|---|---|
| REST over HTTP | Resource-oriented domains, public and partner APIs, caching matters, widest tooling | Over- and under-fetching for complex UIs; chatty clients |
| GraphQL (spec: September 2025 edition) | Many client types needing different shapes of the same graph; a back end for front ends | Query cost and depth limits, caching, N+1 resolvers, authorisation per field |
| gRPC (Protocol Buffers over HTTP/2) | Internal, high-throughput, low-latency service-to-service calls; streaming; strong typing | Browser support needs gRPC-Web or a proxy; harder to debug and to expose publicly |
| Webhooks | Notifying external consumers of events | Delivery retries, signatures, replay protection, consumer downtime |
| Event streams / messaging (Kafka, AMQP, MQTT) | Many consumers, decoupled in time; event-driven architecture | Schema evolution, ordering, at-least-once delivery means idempotent consumers |

A common pattern: REST or GraphQL at the edge, gRPC or events inside. Pick per audience, not one style for everything.

### REST resource design
1. List the domain **nouns** and their relationships; they become resources (`/orders`, `/orders/{id}/items`). Keep nesting to one level where possible.
2. Map operations to HTTP methods. Model non-CRUD actions as resources (`POST /orders/{id}/cancellation`) or as clearly named sub-resources, not as `/doCancel` verbs scattered everywhere.
3. Choose identifiers: opaque, non-sequential IDs for anything exposed externally.
4. Decide representations: field naming (camelCase or snake_case, once), date-times in RFC 3339, money as amount plus currency, explicit nullability.
5. Define filtering, sorting and sparse fieldsets consistently across collections.

### HTTP semantics (RFC 9110, June 2022)
Respect method semantics: GET and HEAD are **safe**; GET, HEAD, PUT, DELETE and OPTIONS are **idempotent**; POST and PATCH are neither by default. Use status codes for their meaning: `201` with `Location` on create, `202` for accepted async work, `204` for no content, `400` malformed, `401` unauthenticated, `403` forbidden, `404` not found, `409` conflict, `412` precondition failed, `422` semantically invalid, `429` too many requests (with `Retry-After`). Use `ETag` with `If-Match` for optimistic concurrency and `If-None-Match` for caching. Clients must be able to rely on these semantics because caches, proxies and retry libraries do.

### Errors: Problem Details (RFC 9457, July 2023, obsoletes RFC 7807)
Return `application/problem+json` with `type` (a URI identifying the problem type), `title`, `status`, `detail` and `instance`, plus extension members (for example a list of field-level validation errors). Maintain a catalogue of problem types, each documented. Never leak stack traces or internal identifiers.

### Versioning and evolution
- **Prefer evolution to versions.** Additive changes (new optional fields, new endpoints) are non-breaking if clients ignore unknown fields. Write down what counts as breaking: removing or renaming fields, tightening validation, changing types or defaults, changing error codes.
- If you must version: URI major version (`/v2/`) is simplest to route and see; header or media-type versioning keeps URIs stable but is harder to test. Date-based versions (as Stripe uses) suit APIs with frequent small changes and many pinned clients.
- **Deprecate visibly:** the `Deprecation` response header (RFC 9745, March 2025) and the `Sunset` header (RFC 8594), a documented timeline, usage tracking per client, and direct contact with remaining callers before switch-off.

### Pagination
- **Cursor (keyset) pagination** for large or changing collections: stable under inserts, efficient. Return an opaque `next` cursor.
- **Offset/limit** only for small, stable collections or where users need page numbers.
- Expose links in the body or the `Link` header (RFC 8288). Set a default and a maximum page size and document both. Avoid exact total counts on large tables unless needed.

### Idempotency keys
For unsafe operations that clients may retry (payments, orders): the client sends a unique `Idempotency-Key` header; the server stores key plus request fingerprint plus response for a defined window and replays the stored response on retry. Return an error if the same key arrives with a different payload, and `409` if the original is still processing. The header is being standardised in an IETF HTTPAPI working group Internet-Draft (draft-ietf-httpapi-idempotency-key-header; draft-07 in October 2025); check its current status before citing it as a standard. Stripe's implementation is the widely copied reference.

### Contract formats
- **OpenAPI** for HTTP APIs. **3.2.0** was released in September 2025 (adds streaming/sequential media types, hierarchical tags, the `QUERY` method, OAuth device flow); **3.1** aligned schemas with JSON Schema 2020-12 and remains the most widely supported. Tool support for 3.2 is still spreading in 2026: check your generators, gateways and doc renderers before adopting it.
- **AsyncAPI** (3.0 was a major redesign separating channels from operations; 3.1.0 is current) for event-driven and message-based APIs.
- **Protocol Buffers** `.proto` files for gRPC; **GraphQL SDL** for GraphQL. Use Buf or similar for proto linting and breaking-change detection.

### API-first and design reviews
1. Write the contract before code; mock it (Prism, Microcks or similar) and let a real consumer try it.
2. Review against a checklist: naming and consistency with the style guide, resource model, error catalogue, pagination, idempotency, security scheme, versioning impact, examples for every operation.
3. Run **consumer-driven contract tests** (for example Pact) or schema-based tests in CI so the implementation cannot drift from the contract.
4. Record significant contract decisions as ADRs (see `software-architecture.md`).

### Linting and governance
- Encode the style guide as lint rules. **Spectral** rulesets are the de facto format; upstream maintenance slowed in 2025–26 (check current status), and **Redocly CLI** and **vacuum** (Spectral-compatible rulesets) are alternatives. Run linting and breaking-change diff (for example oasdiff) on every pull request.
- Borrow from public style guides (Zalando RESTful API Guidelines, Microsoft REST API Guidelines, Google AIP) rather than writing one from nothing.
- Governance that works is **automated and lightweight**: a catalogue of every API with an owner, lifecycle state and consumers; lint in CI; a design review only for new public APIs and breaking changes. An inventory also closes the "zombie API" gap that security testers find (OWASP API9).

### Security as design input
Decide the authentication scheme (OAuth 2.0 with the OAuth 2.0 Security BCP, RFC 9700; mTLS for service-to-service; API keys only for identification and low-risk use), object-level authorisation on every ID, rate limits and quotas, and input size limits at design time. For test planning, route to `api-security-testing.md`.

## Idea-generation moves

- **"Write the client code first."** Sketch the three calls a consumer would make for their top use case. Awkward client code means an awkward API.
- **"Retry everything."** For each operation, ask what happens if the client retries after a timeout. Any answer other than "same result" needs idempotency.
- **"Delete a field."** Imagine removing each field next year: who breaks? This reveals what is really part of the contract.
- **"One style per audience."** Partners get REST with OpenAPI, the mobile app gets a BFF or GraphQL, internal services get gRPC or events.
- **"Events instead of polling."** Where consumers poll for status, offer webhooks or an event stream.
- **"Error-first review."** Design the error responses before the happy path; they reveal missing states.

## Challenge and pitfalls

- **Exposing the database.** Resources that mirror tables leak internal structure and make every schema change breaking.
- **GraphQL by default.** It moves complexity to the server (cost limiting, caching, field authorisation). Ask whether two or three REST endpoints or a BFF would do.
- **Versioning too early or too often.** Every live version is a product you maintain. Evolve compatibly first.
- **Inconsistent conventions** across teams (pagination styles, error shapes, naming). Lint for them.
- **Ignoring async work.** Long operations behind synchronous calls time out; use `202` plus a status resource, or events.
- **Missing non-functional contract:** rate limits, SLAs, payload limits and timeouts are part of the API and should be documented.
- **Red-team question:** "If a partner integrates against this today, what change in the next 12 months would break them, and how would they find out?"

## Output shapes

- **Resource and operation table:** resource, method, path, purpose, idempotent?, auth scope, success and error codes.
- **Style decision note:** REST/GraphQL/gRPC/events per audience, with the trade-off stated.
- **OpenAPI or AsyncAPI skeleton** with info, servers, security schemes, one fully worked operation with examples and Problem Details errors.
- **API style guide outline** plus the lint ruleset that enforces it.
- **Breaking-change policy and deprecation timeline.**
- **Sequence diagram** in Mermaid for retries, idempotency or async flows (→ `mermaid-diagrams.md`).

## Related references

`api-security-testing.md` · `software-architecture.md` · `secure-web-development.md` · `technology-integration.md` · `technical.md`
