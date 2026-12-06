# Network Penetration Testing

> **Load when:** planning, scoping, running or reviewing an authorised external or internal infrastructure test: perimeter exposure, internal and assumed-breach testing, Active Directory and identity attack paths, segmentation testing (including PCI DSS), or choosing a methodology or UK assurance scheme.
> **Not for:** Wi-Fi and radio (→ `wireless-network-penetration-testing.md`); cloud control planes and IAM (→ `cloud-penetration-testing.md`); objective-led, intelligence-led adversary emulation (→ `red-team-operations-planning.md`); web apps (→ `web-application-penetration-testing.md`); designing networks (→ `technical-networking.md`); prioritising scanner output (→ `vulnerability-management-strategy.md`).
> **Boundary:** authorised testing only. Confirm written authorisation, scope and rules of engagement first. Unauthorised access is an offence under the UK Computer Misuse Act 1990 and the US CFAA; hosted, colocated, MSP-managed and cloud assets need the owner's or provider's permission. Stay at technique-class and test-objective level: no exploit code, attack command sequences or evasion recipes.

## Opening questions

Ask one at a time and skip any already answered.

1. **Who has authorised it, and what is in scope?** Signed authorisation from the asset owner, IP ranges and domains, third-party-hosted ranges (need their consent), exclusions (fragile OT, medical, telephony), testing windows, deconfliction contact with the SOC/MSSP.
2. **External, internal or both? What starting position?** Internet-facing perimeter; internal unauthenticated (plugged into a port); assumed breach (standard domain user on a build laptop or VDI); or a specific segment.
3. **What is the objective?** Broad vulnerability coverage, a crown-jewel goal (domain admin is a means, not an end: e.g. reach payment systems or OT), segmentation validation, or a compliance test.
4. **What must not break?** Lockout thresholds, legacy or OT hosts sensitive to scanning, production change freezes. Are credential-capture and relay tests allowed?
5. **Is detection being measured?** If yes, agree how findings on SOC visibility will be reported; if no, tell the SOC so alerts are deconflicted, not suppressed.
6. **What scheme or regulator applies?** PCI DSS v4.0.1, UK public sector (CHECK), financial sector (CBEST, TIBER, DORA TLPT go to `red-team-operations-planning.md`).

## Frameworks and tools

### Methodology anchors
- **PTES** (Penetration Testing Execution Standard): pre-engagement, intelligence gathering, threat modelling, vulnerability analysis, exploitation, post-exploitation, reporting. Use for structure and ROE.
- **NIST SP 800-115** (2008, still the current edition): planning, discovery, attack, reporting; useful for US public-sector and audit audiences.
- **OSSTMM** where a client wants its operational-security metrics.
- **MITRE ATT&CK (Enterprise):** map each demonstrated step so defenders can test detections against it.

### UK assurance schemes (verify current rules on ncsc.gov.uk and crest-approved.org)
- **CHECK** (NCSC): approved companies testing public-sector and CNI systems. Since 2025 CHECK Team Leaders need a UK Cyber Security Council professional title (Principal or Chartered, Security Testing); Team Members needed the Practitioner title by 31 March 2026. Non-public-sector buyers do not need CHECK.
- **CREST:** company accreditation for penetration testing; individual CPSA, CRT and CCT (Infrastructure, Application) qualifications. CREST STAR underpins CBEST.

### External versus internal coverage

| Position | Test objectives |
|---|---|
| External | Asset discovery (forgotten ranges, subdomains, certificate transparency); exposed management (RDP, SSH, VPN and firewall admin portals); edge-device vulnerabilities on CISA KEV; mail and DNS configuration; password-spraying exposure on SSO/VPN within lockout policy |
| Internal unauthenticated | Name-resolution poisoning exposure (LLMNR, NBT-NS, mDNS, WPAD); IPv6 DHCP/router-advertisement trust; null/guest sessions; default credentials on printers, BMCs (iDRAC, iLO), switches; unpatched services |
| Assumed breach | AD attack-path analysis; credential exposure in shares and scripts; local admin reuse; privilege escalation on endpoints; lateral movement routes; access to crown-jewel segments |

### Active Directory exposure classes (map to ATT&CK)

| Class | What to assess | ATT&CK | Primary fix |
|---|---|---|---|
| Kerberoasting | Service accounts with SPNs and crackable passwords | T1558.003 | gMSA, long random passwords, AES-only |
| AS-REP roasting | Accounts with Kerberos pre-authentication disabled | T1558.004 | Re-enable pre-auth; review exceptions |
| AD CS misconfiguration (ESC1–ESC16) | Template, CA, enrolment-endpoint and certificate-mapping weaknesses; ESC15 (CVE-2024-49019) and ESC16 (CA-level security extension disabled) mean template-only audits are not enough | T1649 | Template hardening, disable web enrolment over HTTP, strong certificate mapping, patch CAs; treat CAs as Tier 0 |
| NTLM relay and authentication coercion | SMB/LDAP signing and channel binding, coercible services (print spooler, EFS RPC), relay to AD CS web enrolment | T1557.001, T1187 | Enforce SMB signing and LDAP signing/channel binding; EPA on HTTP; reduce NTLM |
| Delegation abuse | Unconstrained, constrained and resource-based constrained delegation | T1558 | Remove unconstrained delegation; mark privileged accounts sensitive; Protected Users |
| ACL and group abuse | Dangerous rights (GenericAll, WriteDACL, AddMember) on privileged objects | T1098 | Attack-path review with BloodHound; tiered administration |
| Credential exposure | GPP passwords, scripts on SYSVOL, LAPS readers, cached admin credentials | T1552 | Windows LAPS, clean SYSVOL, restrict LAPS read rights |
| Ticket forgery risk | krbtgt and service key hygiene (Golden/Silver ticket exposure) | T1558.001/.002 | krbtgt rotation, Tier 0 isolation, monitoring |

Defaults are shifting: Microsoft states Windows 11 24H2 requires SMB signing by default, Server 2025 enables LDAP channel binding support by default and removes NTLMv1. Mixed estates keep the old exposure; check per host.

### Segmentation testing, including PCI DSS v4.0.1 req. 11.4
- **11.4.1–11.4.4:** documented methodology (industry-accepted, covering CDE perimeter, critical systems, network and application layers), internal and external tests at least every 12 months and after significant change, remediation and retest.
- **11.4.5:** where segmentation reduces scope, test segmentation controls at least every 12 months and after changes, covering every segmentation method in use.
- **11.4.6 (service providers):** segmentation tests at least every six months and after changes.
- **Method:** from each out-of-scope segment, attempt to reach every CDE host and port (TCP and UDP) and vice versa; record "should be blocked / was blocked". Include cloud security groups, VPN pools, jump hosts and management networks.

### Tooling to suggest (choose by context, never list them all)
Nmap or Masscan (discovery); Nessus, Qualys or OpenVAS (vulnerability scanning); BloodHound CE or PingCastle (AD attack paths and hygiene); Certipy or Certify (AD CS auditing); NetExec and Impacket (authenticated enumeration); Responder (poisoning exposure, only where ROE allows); testssl.sh.

## Idea-generation moves

- **"Graph it, then cut it."** Draw the shortest paths from a standard user to Tier 0 and to crown jewels; each edge is a finding and each cut is a remediation.
- **"Assume the phish worked."** Start the internal test as a domain user to spend time on paths, not on initial access.
- **"Who can enrol?"** Review every AD CS template and CA setting as a first-class attack surface.
- **"Test the segmentation from both sides."** Out-of-scope to CDE, and CDE outbound to the internet and management networks.
- **"What would the SOC see?"** For each demonstrated step, note whether an alert fired; feed gaps to detection engineering.
- **"Edge first."** Internet-facing VPNs and firewalls are a leading initial-access route; check versions against KEV before anything clever.

## Challenge and pitfalls

- **Scan-and-dump reports.** Hundreds of medium findings with no attack path hide the three issues that matter.
- **Domain admin as the trophy.** Report business impact (payroll, CDE, OT) and the controls that would have stopped the path.
- **Lockouts and outages.** Spraying beyond policy, aggressive scans against OT, or relay tests breaking services. Agree throttles and exclusions.
- **Ignoring AD CS and identity hybrids.** Entra Connect sync servers and CAs are Tier 0; tests that skip them miss modern paths.
- **Credential handling.** Captured hashes and passwords are sensitive data: encrypt, limit, and destroy at close.
- **Red-team question:** "If a contractor laptop joined the guest VLAN today, how many hops to the system the board worries about most?"

## Output shapes

- **Rules of engagement:** authorisation, ranges, exclusions, start positions, windows, credential-handling and stop conditions, deconfliction contacts.
- **Attack-path diagram (Mermaid):** start position → steps (with ATT&CK IDs) → objective, with the control that breaks each edge.
- **Findings table:** ID, title, affected hosts, CVSS v4.0 and business priority, ATT&CK mapping, evidence summary, fix, retest status.
- **Segmentation matrix:** source segment × destination segment/port → expected versus observed.
- **AD hardening roadmap:** quick wins (LLMNR off, signing, LAPS), medium (AD CS remediation, delegation clean-up), structural (tiering, PAWs).

## Related references

`wireless-network-penetration-testing.md` · `cloud-penetration-testing.md` · `red-team-operations-planning.md` · `vulnerability-management-strategy.md` · `technical-networking.md`
