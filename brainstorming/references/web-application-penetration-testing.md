# Web Application Penetration Testing

> **Load when:** planning, scoping, running or reviewing an authorised security assessment of a browser-based web application (server-rendered, SPA, multi-tenant SaaS, portal), or deciding test depth, coverage and reporting for one.
> **Not for:** API-only targets and pipeline API testing (→ `api-security-testing.md`); building secure code and design patterns (→ `secure-web-development.md`); cloud control-plane and IAM testing (→ `cloud-penetration-testing.md`); objective-led adversary emulation (→ `red-team-operations-planning.md`); mobile clients (→ `mobile-application-penetration-testing.md`).
> **Boundary:** authorised testing only. Confirm written authorisation, scope and rules of engagement before discussing test detail. Unauthorised access is an offence under the UK Computer Misuse Act 1990 and the US CFAA; third-party, CDN, SaaS and cloud-hosted components need the owner's or provider's permission or published testing policy. Stay at methodology and test-objective level: no working exploits or payloads against systems the user does not own.

## Opening questions

Ask one at a time and skip any already answered.

1. **Is it authorised, and by whom?** Signed scope letter from the system owner, named hosts and URLs, out-of-scope items (payment provider, SSO IdP, WAF/CDN vendor), testing windows, emergency contact and stop conditions.
2. **Production or staging?** Are destructive or state-changing tests allowed (account creation, payments, emails to real users, file uploads)? Is data in the environment real?
3. **What access will testers get?** Black-, grey- or white-box: source code, architecture diagrams, and at least two accounts per role and per tenant.
4. **What would hurt most?** Cross-tenant data access, account takeover, fraud through a business flow, admin compromise or regulated-data exposure. This sets priorities.
5. **Why now, and against what bar?** Pre-release assurance, a contractual or compliance driver (PCI DSS v4.0.1 req. 11.4, SOC 2, ISO/IEC 27001, DORA), or a target verification level such as ASVS 5.0 Level 2.
6. **What happened last time?** Prior reports, open findings, and whether retesting of fixes is in scope.

## Frameworks and tools

### Standards: how they fit together (verify editions before quoting)

| Standard | Role in the engagement | How to use it |
|---|---|---|
| **OWASP WSTG v4.2** (latest stable; v5.0 in development, "latest" web edition changes frequently) | Test method catalogue | Plan by WSTG category (INFO, CONF, IDNT, ATHN, ATHZ, SESS, INPV, ERRH, CRYP, BUSL, CLNT, APIT); cite versioned IDs such as WSTG-v42-ATHZ-02 because IDs change between versions |
| **OWASP ASVS 5.0.0** (May 2025; 17 chapters, levels 1–3) | Verification target and acceptance criteria | Agree the level up front (L1 baseline, L2 most apps handling sensitive data, L3 high assurance). Note new standalone chapters for self-contained tokens and OAuth/OIDC. Requirement IDs changed from 4.0.3, so remap old test plans |
| **OWASP Top 10:2025** | Awareness and reporting language, not a test plan | Tag findings for executive summaries; do not claim "Top 10 coverage" as assurance |
| **OWASP API Security Top 10 2023** | Coverage for the app's own APIs | Hand deep API work to `api-security-testing.md` |
| **CVSS v4.0** (FIRST) plus business context | Severity | Score technical severity, then adjust priority for exposure and data value |

### OWASP Top 10:2025 as a coverage prompt

| ID | Category | Brainstorm tests for |
|---|---|---|
| A01 | Broken Access Control (now includes SSRF) | IDOR, vertical and horizontal escalation, tenant isolation, forced browsing, URL-fetch features (webhooks, import, PDF render) |
| A02 | Security Misconfiguration | Headers, CORS, verbose errors, default admin panels, debug modes, cloud storage exposure |
| A03 | Software Supply Chain Failures | Outdated framework and JS libraries, third-party scripts, SRI, build artefacts exposed |
| A04 | Cryptographic Failures | TLS configuration, sensitive data in transit and at rest, weak token signing |
| A05 | Injection (includes XSS) | SQL/NoSQL, command, template (SSTI), LDAP, stored/reflected/DOM XSS |
| A06 | Insecure Design | Business-logic abuse, missing rate limits, trust in client-side state |
| A07 | Authentication Failures | Credential stuffing defences, MFA bypass paths, reset and recovery, passkey/WebAuthn fallback |
| A08 | Software or Data Integrity Failures | Unsigned updates, insecure deserialisation, tampered cookies or hidden fields |
| A09 | Security Logging & Alerting Failures | Do tests trigger alerts? Agree with the blue team whether detection is being measured |
| A10 | Mishandling of Exceptional Conditions | Fail-open error paths, partial transactions, unhandled edge states |

### Authentication, session and authorisation matrix
The highest-value artefact. Build it before testing and fill it during.
- **Authentication:** login, MFA enrolment and step-up, password reset, account recovery, SSO/OAuth/OIDC flows (redirect URI, state, PKCE), remember-me, lockout and enumeration.
- **Session:** cookie flags (Secure, HttpOnly, SameSite), fixation, rotation on privilege change, logout and server-side invalidation, idle and absolute timeouts, JWT validation and revocation.
- **Authorisation:** grid of **function or object × role × tenant → expected result**. Test every cell with two users per role and two tenants. Burp extensions such as Autorize or AuthMatrix make it repeatable.

### Business-logic testing (WSTG-BUSL)
Scanners do not find these. For each high-value flow (checkout, refund, voucher, approval, sign-up, KYC), map the intended sequence, then test: skipping steps, repeating steps, reordering, parallel requests (race conditions, single-packet attack), negative or extreme quantities, currency and rounding, and limits enforced only in the browser.

### Modern classes to keep on the list
HTTP request smuggling and desync; web cache poisoning and deception; client-side prototype pollution; OAuth/OIDC misbinding; GraphQL introspection and batching; WebSocket authorisation; file upload handling; LLM features (prompt injection, insecure output handling: OWASP Top 10 for LLM Applications 2025). Check framework-specific advisories for the stack, e.g. Next.js middleware authorisation bypass CVE-2025-29927 and the React Server Components RCE CVE-2025-55182 (December 2025, "React2Shell").

### Methodology and assurance schemes
- **PTES** or **NIST SP 800-115** (2008, still current) for engagement structure: pre-engagement, recon, testing, reporting.
- **UK:** CREST-accredited providers for commercial work; NCSC **CHECK** for public-sector and CNI systems.

### Tooling to suggest (choose by context, never list them all)
Burp Suite Professional or OWASP ZAP (proxy, scanning); browser DevTools; ffuf or feroxbuster (content discovery); Nuclei (templated checks); sqlmap (confirming injection, with care in production); Semgrep or CodeQL (white-box review); testssl.sh (TLS).

## Idea-generation moves

- **"Per feature, ask the attacker's question."** Upload → what parses it? Search → what queries it? Export → whose data? Invite → which tenant? URL field → what does the server fetch?
- **"Chain the lows."** Combine an open redirect, a permissive CORS rule and a self-XSS into an account takeover story; report the chain, not just the parts.
- **"Diff the roles."** Crawl as admin and as a basic user; every admin-only request is a vertical-escalation test case.
- **"Break the happy path."** For each business flow, list the five steps and ask what happens if step 3 is skipped, repeated or raced.
- **"Follow the identity."** Trace a user from sign-up to deletion: where are tokens issued, refreshed, stored and revoked?
- **"What does the framework do for free, and where did the team opt out?"** Raw SQL, `dangerouslySetInnerHTML`, disabled CSRF middleware, custom auth.

## Challenge and pitfalls

- **Scanner-only coverage.** Access control and business logic dominate critical findings and need manual testing time in the plan.
- **One account per role.** Hides IDOR and tenant leaks. Insist on at least two of each.
- **WAF testing instead of app testing.** Agree whether testers are allow-listed past the WAF/CDN; otherwise you are measuring the WAF.
- **Production side effects.** Emails to customers, real payments, lockouts, log floods. Agree safe test data and throttling.
- **Treating the Top 10 as a test standard.** It is an awareness document; use WSTG for method and ASVS for acceptance.
- **Stale references.** Old reports cite WSTG v4.1, ASVS 4.0.3 IDs or Top 10 2021 names; update mappings.
- **Red-team question:** "With one ordinary customer account, what is the most damaging thing you could do to another customer?"

## Output shapes

- **Rules of engagement:** scope (in/out), accounts, environments, windows, safe-test limits, contacts, stop conditions, data handling.
- **Coverage matrix:** WSTG category × application area, planned versus tested, with ASVS level targeted.
- **Authorisation matrix:** function/object × role × tenant → expected versus actual.
- **Findings table:** ID, title, WSTG and Top 10:2025 mapping, CVSS v4.0 vector and business priority, evidence summary, root cause, fix, retest status.
- **Attack-chain diagram (Mermaid):** individual findings linked into the end-to-end impact story.
- **Developer-facing fix themes:** grouped by root cause (central authorisation, output encoding, session handling) rather than by instance.

## Related references

`api-security-testing.md` · `secure-web-development.md` · `cloud-penetration-testing.md` · `vulnerability-management-strategy.md` · `red-team-operations-planning.md`
