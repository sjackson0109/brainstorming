# Secure Web Development

> **Load when:** designing, building or reviewing the security of a web application or its delivery pipeline: threat modelling, security requirements, secure SDLC, authentication and authorisation design, supply-chain and secrets controls, or framework-specific hardening (Node/Express, Python/Flask/Django/FastAPI, React/Next.js).
> **Not for:** testing a running app as an assessor (→ `web-application-penetration-testing.md`), API test planning (→ `api-security-testing.md`), API contract and interface design (→ `api-design.md`), triaging and patching findings at scale (→ `vulnerability-management-strategy.md`), organisation-wide security programmes (→ `cybersecurity.md`).
> **Boundary:** defensive design and review. Describe vulnerability classes, controls and test objectives; do not write working exploits or payloads.

## Opening questions

Ask one at a time and skip any already answered.

1. **What is the stack and rendering model?** Server-rendered (Express, Flask, Django), SPA plus API, or hybrid (Next.js App Router with Server Components and Server Actions)? This decides where trust boundaries sit.
2. **Where is authorisation enforced?** Gateway, middleware, route handler or the data-access layer? "Only in middleware" is a red flag (see Next.js below).
3. **Who are the users and tenants?** Single-tenant, multi-tenant SaaS, public sign-up, admin back office. Multi-tenancy makes cross-tenant access the top risk.
4. **What data and what obligations?** Payment data (PCI DSS v4.0.1; → `pci-dss.md`), personal data (UK/EU GDPR), health or regulated sectors; products sold in the EU with digital elements fall under the Cyber Resilience Act (vulnerability reporting from 11 September 2026; check current guidance).
5. **What assurance target?** ASVS level (L1, L2 or L3), a customer security questionnaire, a pentest gate before launch, or SSDF alignment for US federal customers (the common attestation form became optional when OMB M-26-05 rescinded M-22-18 in January 2026; some agencies still ask for it).
6. **Sessions or tokens, and behind what?** Cookie sessions or bearer tokens; CDN, load balancer or reverse proxy in front (affects client IP, scheme and host trust).

## Frameworks and tools

### OWASP Top 10:2025 (awareness and coverage)
Use as a checklist and shared vocabulary, not as a requirements standard. Map each design control to an item.

| ID | Risk | Design question |
|---|---|---|
| A01 | Broken Access Control (now includes SSRF) | Is every object and function access checked server-side against the caller and tenant? Are outbound URL fetches allow-listed? |
| A02 | Security Misconfiguration | Debug off, default credentials removed, headers and CORS set, cloud storage private? |
| A03 | Software Supply Chain Failures (new) | Lockfiles, pinned versions, provenance, SBOM, protected CI? |
| A04 | Cryptographic Failures | TLS everywhere, modern password hashing, keys in a KMS, no home-made crypto? |
| A05 | Injection (incl. XSS) | Parameterised queries, contextual output encoding, no string-built commands or templates? |
| A06 | Insecure Design | Was there a threat model? Abuse cases for business flows? |
| A07 | Authentication Failures | Phishing-resistant MFA, rate limiting, safe reset and session lifecycle? |
| A08 | Software or Data Integrity Failures | Signed updates, safe deserialisation, integrity of CI artefacts? |
| A09 | Security Logging & Alerting Failures | Are auth, authorisation and admin events logged and alerted on? |
| A10 | Mishandling of Exceptional Conditions (new) | Do errors fail closed, without leaking stack traces or partial state? |

### OWASP ASVS 5.0 (May 2025): the requirements standard
Use ASVS to write testable security requirements and acceptance criteria. Pick a level: **L1** baseline for all apps, **L2** for most apps handling sensitive data, **L3** for high-value or high-assurance systems. 5.0 renumbered the chapters, so do not reuse 4.0.3 references: e.g. **V4 API and Web Service, V6 Authentication, V7 Session Management, V8 Authorization, V9 Self-contained Tokens, V10 OAuth and OIDC, V11 Cryptography, V13 Configuration, V15 Secure Coding and Architecture, V16 Security Logging and Error Handling**. Requirement IDs take the form `v5.0.0-<chapter>.<section>.<req>`.

### Secure SDLC: NIST SSDF (SP 800-218)
SSDF v1.1 (Feb 2022) is final; a v1.2 draft (SP 800-218 Rev. 1) was published December 2025, so check status. Four practice groups give a gap-analysis frame:
- **PO** Prepare the Organisation: roles, training, security requirements, toolchain.
- **PS** Protect the Software: source and build integrity, signed releases, archived artefacts.
- **PW** Produce Well-Secured Software: threat modelling, secure defaults, code review, testing, safe dependencies.
- **RV** Respond to Vulnerabilities: intake (security.txt, disclosure policy), root-cause analysis, fix and notify.
For maturity scoring, OWASP SAMM is the usual companion. Map pipeline gates to these groups rather than to tools.

### Threat modelling
- **Four-question frame** (Shostack, Threat Modeling Manifesto): What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?
- **STRIDE per element** on a data-flow diagram: Spoofing (authentication), Tampering (integrity), Repudiation (logging), Information disclosure (confidentiality), Denial of service (availability), Elevation of privilege (authorisation). Walk each trust-boundary crossing, not each box.
- Run it per feature at design time (lightweight, in the PR or ticket), not once per year. Tools by context: OWASP Threat Dragon, Microsoft Threat Modeling Tool, pytm or threagile for threat-model-as-code.

### Core controls that are often got wrong
- **Authorisation:** deny by default; check ownership and tenant on every object access in the data layer; centralise policy (RBAC/ABAC, e.g. OPA, Cedar, Casbin). Unguessable IDs (UUIDs) reduce enumeration but are **never** the access control.
- **Injection:** parameterise SQL and NoSQL queries (SQL needs parameterisation, not encoding); encode output for its context (HTML body, attribute, JS, URL); avoid shelling out; never render user input as a template.
- **Authentication:** passkeys/WebAuthn or other phishing-resistant MFA; treat SMS OTP as a weaker fallback (NIST SP 800-63B); hash passwords with Argon2id, scrypt or bcrypt; breached-password checks; generic error messages and rate limiting.
- **Sessions and CSRF:** `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict` cookies; rotate on login and privilege change; server-side revocation. Add synchroniser or double-submit tokens for state-changing requests where SameSite alone is not enough (subdomains, older clients, GET side effects).
- **Browser hardening:** strict CSP with nonces or hashes and `strict-dynamic`; HSTS; `frame-ancestors`; tight CORS (never reflect arbitrary origins with credentials).
- **Errors:** fail closed; generic messages to users, detail to logs.

### Supply chain
- **Pin and lock:** commit lockfiles; install from them in CI (`npm ci`, `pip install --require-hashes`, `uv`/`poetry` locks); review new dependencies; consider a delay before adopting brand-new releases.
- **Reduce install-time execution:** disable or allow-list package install scripts where feasible; the 2025 npm "Shai-Hulud" worm (CISA alert, 23 Sept 2025) spread via stolen maintainer tokens and install-time code.
- **SBOM:** generate CycloneDX or SPDX per build (e.g. Syft, cdxgen); feed it to vulnerability matching (Dependency-Track, Grype, OSV-Scanner).
- **Provenance:** SLSA v1.2 (Nov 2025) has a Build track (L0–L3) and a new Source track; aim for Build L2–L3 with signed provenance (Sigstore/cosign, npm provenance, PyPI trusted publishing).
- **Protect CI:** least-privilege tokens, OIDC to cloud instead of long-lived keys, pinned third-party actions by commit SHA, branch protection and required review.

### Secrets management
Keep secrets out of code, images and client bundles. Use a secrets manager (Vault, AWS Secrets Manager, Azure Key Vault, GCP Secret Manager) or workload identity; rotate on a schedule and on staff exit; scan commits and history (gitleaks, TruffleHog, GitHub push protection); treat any leaked secret as compromised and rotate rather than just delete the commit.

### Tooling to suggest (choose by context, never list them all)
SAST: Semgrep, CodeQL, Bandit (Python). SCA: Dependabot, Renovate, npm audit, pip-audit, OSV-Scanner. DAST: OWASP ZAP, Burp Suite. IaC and containers: Checkov, Trivy.

## Framework-specific notes

### Node.js / Express
- **Express 5** forwards rejected promises from async handlers to the error handler; on Express 4 unhandled async errors can crash or hang. Register the error handler last and return generic messages.
- **Middleware order:** security headers (helmet) and body-size limits first, then sessions, auth, authorisation per route; do not serve static or admin routes before auth by accident.
- **`trust proxy`:** set it to the exact proxy hops; wrong values break rate limiting (express-rate-limit keys on IP), `req.secure` and logging.
- **Cookies and CSRF:** express-session with `secure`, `httpOnly`, `sameSite` and a store (not MemoryStore) in production. `csurf` is deprecated; use SameSite plus a maintained token library such as csrf-csrf.
- **Node-specific classes:** prototype pollution (deep merges of user JSON, `__proto__`/`constructor` keys), ReDoS in route or validation regexes, NoSQL operator injection (`$ne`, `$where`) in MongoDB queries, open redirects via `res.redirect(userInput)`, path traversal in file serving.
- **Validation:** schema-validate every body, query and header (zod, Joi, ajv); allow-list DTO fields to stop mass assignment.
- **Runtime:** run as non-root; consider the Node permission model (`--permission`) to restrict file system and child-process access.

### Python: Flask (with Django and FastAPI notes)
- **Flask's default session is a signed, client-side cookie:** users can read its contents and it is only as strong as `SECRET_KEY`. Store nothing sensitive in it; use a long random key from a secrets manager; use server-side sessions (e.g. Flask-Session) if you need revocation.
- **Never run the Werkzeug debugger in production:** its interactive console amounts to remote code execution.
- **SSTI:** never pass user input to `render_template_string`; keep Jinja2 autoescaping on and avoid `|safe` and `Markup()` on user data.
- **Config:** `SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE`, `MAX_CONTENT_LENGTH`; CSRF via Flask-WTF; use `send_from_directory` / `safe_join` for files; SQLAlchemy `text()` only with bound parameters.
- **Auth extensions:** Flask-Login (sessions) or Flask-Security (pallets-eco project, formerly published as Flask-Security-Too; the original Flask-Security is archived).
- **Deployment:** gunicorn or uWSGI behind a reverse proxy; configure `ProxyFix` with the exact number of trusted hops.
- **Django:** strong defaults (CSRF middleware, autoescaping, ORM parameterisation, clickjacking protection); run `manage.py check --deploy`; risks come from `raw()`/`extra()`, `mark_safe`, `DEBUG=True` and missing object-level permission checks in views.
- **FastAPI:** Pydantic models validate input but do not authorise; enforce auth and ownership through dependencies on every route; restrict CORS; keep `/docs` and `/openapi.json` off in production if the API is not public.

### React and Next.js
- **React escapes JSX by default.** Remaining XSS sinks: `dangerouslySetInnerHTML` (sanitise with DOMPurify), user-controlled `href`/`src` (`javascript:` and `data:` URLs), direct DOM access via refs, and third-party scripts. Back it with a nonce-based CSP.
- **The client is never a security boundary:** Redux, Context or hidden UI do not protect anything; every check happens on the server.
- **Token storage:** prefer `HttpOnly` cookie sessions (or a backend-for-frontend) over tokens in `localStorage`, which any XSS can read.
- **Secrets leakage:** anything prefixed `NEXT_PUBLIC_` is bundled into the browser. Import the `server-only` package in modules that must never reach the client; React's experimental taint APIs add a further guard.
- **Server Components over-exposure:** passing whole database records as props to Client Components serialises every field to the browser; map to minimal DTOs in a data-access layer.
- **Server Actions are public POST endpoints:** authenticate, authorise and validate input inside every action, as you would any API route. Do not rely on the action being "hidden".
- **Middleware is not your auth layer:** CVE-2025-29927 (March 2025) let attackers skip Next.js middleware with the `x-middleware-subrequest` header (fixed in 12.3.5, 13.5.9, 14.2.25, 15.2.3). Use middleware for redirects and optimistic checks only; re-check in route handlers, Server Actions and the data layer. (Next.js 16 renamed middleware to "proxy"; check current docs.)
- **RSC protocol vulnerabilities (December 2025):** CVE-2025-55182 ("React2Shell"), critical unauthenticated RCE via unsafe deserialisation in the React Server Components Flight protocol, affecting React 19.0–19.2 RSC packages and Next.js App Router (15.x, 16.x; the Next.js-specific CVE-2025-66478 was rejected as a duplicate). Follow-ups: CVE-2025-55184 and CVE-2025-67779 (DoS) and CVE-2025-55183 (Server Function source exposure). Exploitation was reported within days. Check the React and Next.js advisories for current fixed versions; patch, then rotate secrets if exposure is possible.
- **Tooling note:** Create React App was deprecated in February 2025; migrations to Vite or a framework are a good moment to revisit CSP, env handling and dependencies.

## Idea-generation moves

- **"Draw the trust boundaries, then STRIDE each crossing."** Browser to edge, edge to server, server to database, server to third-party API, CI to production.
- **"Where does authorisation actually live?"** Trace one sensitive request end to end and name the line of code that checks ownership and tenant.
- **"Abuse the happy path."** For each business flow (sign-up, refund, invite, export), ask how to repeat it, reorder it, race it or do it for another tenant.
- **"Assume one dependency is malicious."** What could a compromised package read at install time and at runtime, and what would stop it?
- **"Assume one secret leaked today."** How fast can you find out, rotate it and prove nothing else used it?
- **"Map every story to ASVS."** Attach the relevant ASVS 5.0 requirement IDs as acceptance criteria to tickets that touch auth, data or files.
- **"What does the framework do by default, and where did we turn it off?"** Search for `dangerouslySetInnerHTML`, `|safe`, `mark_safe`, `raw(`, CSRF exemptions and `cors({ origin: true })`.

## Challenge and pitfalls

- **Top 10 as a standard.** It is an awareness list; use ASVS for requirements and acceptance testing.
- **Auth at the edge only.** Middleware, gateways and client routing are bypassable; re-check at the data layer (the CVE-2025-29927 lesson).
- **Obscurity as access control.** UUIDs, hidden buttons and unlisted Server Actions do not authorise.
- **Encoding instead of parameterising.** Escaping SQL strings is fragile; use bound parameters.
- **One-off threat model.** A model written at project start and never updated misses every later feature.
- **Scanner green, app broken.** SAST and DAST miss IDOR, business-logic and multi-tenant flaws; plan manual review and authorisation tests.
- **Unpinned CI and dependencies.** Floating versions and third-party actions on tags let a compromised upstream ship straight to production.
- **Secrets "removed" by a later commit.** History, forks, caches and logs still hold them; rotate.
- **Framework CVE complacency.** "We're on a managed platform" is not a patch plan; track framework advisories (React, Next.js, Express, Django, Flask) as dependencies.
- **Red-team question:** "If an attacker controlled one npm or PyPI package we depend on, or held a valid low-privilege session, what is the worst thing they could do before we noticed?"

## Output shapes

- **Threat model:** data-flow diagram (Mermaid) with trust boundaries, plus a table: element, STRIDE category, threat, control, ASVS reference, owner, status.
- **Security requirements set:** chosen ASVS level, applicable chapters, requirement IDs mapped to epics or stories.
- **Request-pipeline diagram:** where each control sits (CDN/WAF, proxy, middleware, handler, data layer) for the chosen framework.
- **SSDF gap analysis:** PO/PS/PW/RV practice, current state, gap, action, owner, date.
- **Pipeline security plan:** per-commit (SAST, secret scan, SCA), per-build (SBOM, provenance, signing), nightly (DAST), per-release (manual review, pentest).
- **Framework hardening checklist:** the relevant section above turned into pass/fail items with evidence.

## Related references

`web-application-penetration-testing.md` · `api-security-testing.md` · `api-design.md` · `vulnerability-management-strategy.md` · `cybersecurity.md` · `cyber-resilience-act.md` · `pci-dss.md`
