# Mobile Application Penetration Testing

> **Load when:** planning, scoping, running or reviewing an authorised security assessment of an iOS or Android app (native, Flutter, React Native, Xamarin/.NET MAUI, hybrid WebView), choosing MASVS controls and MAS testing profiles, or deciding how deep to test resilience and privacy.
> **Not for:** the backend APIs the app calls (→ `api-security-testing.md`, which this file hands off to); browser-based apps (→ `web-application-penetration-testing.md`); secure coding guidance (→ `secure-web-development.md`); device fleet, MDM or wireless testing (→ `wireless-network-penetration-testing.md`, `network-penetration-testing.md`).
> **Boundary:** authorised testing only. Confirm written authorisation from the app owner, scope and rules of engagement first. Unauthorised access is an offence under the UK Computer Misuse Act 1990 and the US CFAA; backends, third-party SDK endpoints and cloud services need their owners' permission or published testing policy. App store terms and anti-reverse-engineering clauses do not authorise or forbid testing on their own: get it in writing. Stay at test-objective level: no working exploits, bypass scripts or tamper recipes for apps the user does not own.

## Opening questions

Ask one at a time and skip any already answered.

1. **Who authorised it, and what is in scope?** App IDs and versions, platforms, store versus enterprise builds, the backend APIs (in or out), third-party SDK endpoints (usually out), test windows and contacts.
2. **What builds and access will testers get?** Release and debug builds, source code, test accounts per role, and whether certificate pinning, root/jailbreak detection or obfuscation can be disabled in a test build to save time.
3. **What test devices are available?** Rooted Android and jailbroken iOS devices on supported OS versions, emulators/simulators, and current non-rooted devices to check behaviour in the real world.
4. **What is the risk profile?** Banking, health, government ID, payments or high-value IP raise the need for resilience (anti-tamper) and privacy testing; a content app may need only the baseline.
5. **What is the driver?** Pre-release assurance, a regulator or scheme (PSD2 strong customer authentication, PCI MPoC for payment acceptance on phones, health-data rules), app-store privacy declarations, or a customer due-diligence request.

## Frameworks and tools

### OWASP MAS project (verify current versions at mas.owasp.org)
- **MASVS v2.1.0** (January 2024): the verification standard. 24 controls in eight groups; v2 removed the v1 L1/L2/R levels from the standard itself.
- **MASWE:** weakness enumeration linking each MASVS control to concrete weaknesses (and CWE).
- **MASTG v2.0.0** (June 2026): the testing guide, refactored into atomic tests, techniques, demos and best practices, each linked to a MASWE weakness and MASVS control. Old v1 test IDs are deprecated: remap legacy test plans.
- **MAS testing profiles:** **MAS-L1** (baseline), **MAS-L2** (defence in depth for sensitive apps), **MAS-R** (resilience against reverse engineering and tampering), **MAS-P** (privacy). Pick profiles per app instead of claiming "full MASVS".

| MASVS group | What to brainstorm tests for |
|---|---|
| MASVS-STORAGE | Secrets and PII in files, databases, preferences, logs, backups, keyboard caches, screenshots and clipboard |
| MASVS-CRYPTO | Hard-coded keys, weak algorithms, misuse of Keychain/Keystore, hardware-backed keys (Secure Enclave, StrongBox) |
| MASVS-AUTH | Local versus server-side authentication, biometric binding to a key (not a boolean), session and token handling, step-up for sensitive actions |
| MASVS-NETWORK | TLS validation, cleartext traffic, Android Network Security Config, iOS App Transport Security exceptions, pinning design and rotation |
| MASVS-PLATFORM | Exported components, intents and deep links (Android App Links, iOS Universal Links, URL schemes), WebView JavaScript bridges, pasteboard, app extensions |
| MASVS-CODE | Outdated SDKs and third-party libraries, unsafe deserialisation, input validation, forced updates and minimum OS |
| MASVS-RESILIENCE | Root/jailbreak, debugger, emulator and hooking detection; integrity and attestation; obfuscation. Only in scope when the threat model needs it |
| MASVS-PRIVACY (added v2.1.0) | Data minimisation, preventing user identification, transparency about collection, user control over data; check against store privacy declarations |

**OWASP Mobile Top 10 (2024)** is for awareness and executive reporting (M1 Improper Credential Usage through M10 Insufficient Cryptography); test against MASVS/MASTG.

### Platform changes to account for (check current status)
- **Android:** SafetyNet Attestation has been replaced by the **Play Integrity API**; testers should verify the server enforces verdicts, not just the client. **Developer verification** became mandatory for installs on certified devices in Brazil, Indonesia, Singapore and Thailand from 30 September 2026, with global rollout planned from 2027: affects sideloaded test builds and enterprise distribution. Check target SDK, Credential Manager/passkey use and Network Security Config.
- **iOS:** privacy manifests and required-reason API declarations have been enforced at App Store submission since 1 May 2024, including for third-party SDKs; compare declared versus observed data flows. **App Attest** (DeviceCheck framework) is Apple's app-integrity signal: check server-side validation. In the EU, alternative app marketplaces change the distribution and tamper threat model; check current rules.
- **Cross-platform frameworks** move logic into JS bundles (React Native/Hermes), Dart snapshots (Flutter) or .NET assemblies: adjust static analysis and hooking approach accordingly.

### Backend API linkage
Most critical mobile findings are server-side. Capture traffic, build the endpoint inventory from the app binary and traffic, then run the API authorisation matrix from `api-security-testing.md` (BOLA, BFLA, mass assignment, rate limits). Check that every control the app enforces locally (price, entitlement, premium features, attestation verdict) is re-enforced by the server.

### Methodology and reporting
PTES or NIST SP 800-115 for engagement structure; CVSS v4.0 plus business context for severity; map each finding to MASVS control, MASWE ID and MASTG test.

### Tooling to suggest (choose by context, never list them all)
MobSF (automated static and dynamic triage); jadx, apktool (Android static); Ghidra or Hopper (native code); Frida and objection (dynamic instrumentation); Burp Suite or mitmproxy (traffic); Android Studio emulator and adb; Xcode and Console (iOS logs); Semgrep or CodeQL (source review).

## Idea-generation moves

- **"Assume the device is hostile."** Anything on the device can be read and changed by its owner: which secrets and decisions are therefore in the wrong place?
- **"Every exported thing is an API."** List activities, services, receivers, providers, deep links and extensions; who else can call them, with what input?
- **"Diff mobile and web."** The mobile API is often an older or more trusting version of the web API.
- **"Follow one token."** Issue, storage, refresh, biometric unlock, logout, device change: where is it exposed?
- **"Resilience is a speed bump, not a wall."** Ask what root detection is protecting, and what server-side control should exist instead.
- **"Read the privacy label against the traffic."** Compare store declarations and privacy manifests with SDK calls actually observed.

## Challenge and pitfalls

- **Testing only the client.** Pinning bypass and storage findings look impressive but the backend authorisation flaw is usually the critical one.
- **Over-scoping resilience.** Not every app needs MAS-R; anti-tamper effort on a low-risk app is wasted, and on a banking app its absence is a finding.
- **Rooted-device-only testing.** Some behaviour (attestation, Keystore, biometrics) differs on stock devices; test both.
- **Third-party SDKs out of sight.** Analytics and ad SDKs often drive privacy and data-leak findings; get permission before testing their endpoints.
- **Stale references.** Reports citing "MSTG", MASVS v1 levels, or SafetyNet need updating.
- **Red-team question:** "If someone repackaged this app with a hook that flips every client-side check, what would the server still refuse?"

## Output shapes

- **Rules of engagement:** apps, builds, devices, backends in/out, SDK endpoints, accounts, windows, contacts, data handling.
- **Coverage matrix:** MASVS group × platform, with chosen MAS profiles and MASTG tests planned versus executed.
- **Findings table:** ID, title, platform, MASVS control and MASWE ID, CVSS v4.0 and business priority, evidence summary, fix, retest status.
- **Data-flow map (Mermaid):** app → SDKs → backend → third parties, marking where sensitive data is stored or sent.
- **Handover list for the API test:** endpoints, roles and client-enforced controls that the server must re-check.

## Related references

`api-security-testing.md` · `web-application-penetration-testing.md` · `secure-web-development.md` · `vulnerability-management-strategy.md` · `gdpr-compliance-frameworks.md`
