# Cloud Penetration Testing

> **Load when:** planning, scoping or reviewing an authorised security assessment of AWS, Azure, Google Cloud or multi-cloud estates: IAM and identity attack paths, cloud control planes, Kubernetes and containers, serverless, storage exposure, or deciding how pentesting fits alongside CSPM and CIS Benchmark checks.
> **Not for:** testing the web apps or APIs that run in the cloud (→ `web-application-penetration-testing.md`, `api-security-testing.md`); on-premises and internal network testing (→ `network-penetration-testing.md`); objective-led adversary emulation across people, process and technology (→ `red-team-operations-planning.md`); moving workloads to the cloud (→ `cloud-migration.md`), compliance certification such as FedRAMP (→ `fedramp-authorisation.md`).
> **Boundary:** authorised testing only. Confirm written authorisation from the account or tenant owner, scope and rules of engagement before test detail, and check the provider's current penetration testing policy. Unauthorised access is an offence (UK Computer Misuse Act 1990, US CFAA). Stay at methodology level: no working exploit chains or evasion recipes against systems the user does not own.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who authorised this, and do they own everything in scope?** Account, subscription and project IDs; tenant IDs; who signs. SaaS tenants, managed services run by a third party and shared or partner accounts need their owner's permission too.
2. **Which providers and services?** AWS, Azure/Entra ID, Google Cloud, Kubernetes (EKS, AKS, GKE or self-managed), serverless, SaaS (Microsoft 365, Google Workspace). IaaS, PaaS and SaaS change what you can test (see shared responsibility below).
3. **What access do you start with?** None (external), a leaked or low-privilege credential ("assumed breach"), a workload foothold, or read-only audit access for a configuration review. This decides black-, grey- or white-box.
4. **What would hurt most?** Production data stores, CI/CD and deployment roles, the identity provider, cross-account trust, backups, billing. Name the crown jewels.
5. **Production or not?** Many cloud findings only exist in production IAM. Agree which actions are read-only, which can create resources, and who can stop the test.
6. **Why now?** Compliance (PCI DSS 4.0 req. 11.4, SOC 2, DORA resilience testing or TLPT, CREST/CHECK in the UK), a post-migration check, or a specific worry such as a leaked key.

## Frameworks and tools

### Shared responsibility: decide what is actually testable
| Model | Provider owns | Customer owns (and can test) |
|---|---|---|
| IaaS | Hypervisor, physical, provider network | OS, network rules, IAM, data, workloads |
| PaaS / managed K8s | Platform runtime, control plane hosting | Configuration, IAM bindings, app code, data, node and workload config |
| SaaS | Almost everything | Tenant configuration, identities, sharing, integrations and OAuth consents |

Testing the provider's own infrastructure, other tenants or hypervisor isolation is out of scope; report suspected provider vulnerabilities through their disclosure programme.

### Provider penetration testing policies (verify the live page before every engagement; they change)
- **AWS** (Penetration Testing policy): no pre-approval for a listed set of services. Prohibited: DoS/DDoS and simulated DoS (separate DDoS Simulation Testing policy via approved partners), request or protocol flooding, Route 53 hosted-zone walking, DNS hijacking and pharming via Route 53. Other simulated events (e.g. red-team, phishing, malware simulation) have their own request process; check the page.
- **Microsoft** (Microsoft Cloud Penetration Testing Rules of Engagement, MSRC): no pre-approval, but you must follow the rules. Prohibited: DoS of any kind including simulation (use listed DDoS-simulation partners), excessive automated traffic, accessing other customers' data, and breaking out of shared service containers.
- **Google Cloud** (Cloud Security FAQ): no need to notify Google; testing must stay within your own projects and follow the Acceptable Use Policy and Terms of Service.
- **SaaS:** each vendor sets its own rules; many forbid active testing and expect a configuration review instead.

### Identity-centric attack paths (where most critical findings are)
Map test objectives to MITRE ATT&CK (Cloud matrices; v20 at Oct 2026, check current) and record the class, not a recipe:
- **IAM misconfiguration and privilege escalation:** wildcard actions, `iam:PassRole` or equivalent, policy-editing rights, overly broad managed roles, service accounts with Owner or Contributor.
- **Role chaining and cross-account trust:** trust policies that accept any principal in another account, missing external IDs, federated workload identity with loose subject conditions (GitHub Actions OIDC is a common example).
- **Instance metadata service (IMDS) credential exposure** (ATT&CK "Cloud Instance Metadata API"): SSRF to IMDS was the root of the 2019 Capital One breach. Check IMDSv2 enforcement on AWS (an account-level default and enforcement option exists since March 2024; existing instances are unaffected), and header-gated metadata on Azure and GCP.
- **Long-lived secrets:** access keys and service-account keys in code, CI variables, user data, container images, Terraform state.
- **Entra ID / Microsoft 365:** app registrations and consent grants, Conditional Access gaps, guest access, privileged role assignment outside PIM.
- **Logging and detection:** is CloudTrail/Activity Log/Audit Log complete and alerting? Agree in the RoE whether testing detection is in scope and who in the SOC knows.

### Kubernetes and containers
Use the **CIS Kubernetes Benchmark** (and managed-service variants for EKS, AKS, GKE) and the **OWASP Kubernetes Top Ten** (2025 edition; incubator project) for coverage. Test objectives: RBAC over-permission (wildcards, `create pods`, secrets read), Pod Security Standards enforcement (PodSecurityPolicy was removed in 1.25), privileged or host-namespace pods, service-account token exposure, node-to-cloud-IAM pivot via node roles or workload identity, network policy absence, exposed dashboards or kubelet APIs, image supply chain.

### CSPM versus pentest
| | CSPM / CIS Benchmark scan | Cloud pentest |
|---|---|---|
| Answers | "Is each setting compliant?" | "What can an attacker actually reach from here?" |
| Strength | Breadth, continuous, cheap | Chains low findings into real paths; tests detection |
| Misses | Combinations, business impact | Breadth; only a snapshot |
Use the **CIS Foundations Benchmarks** (AWS, Azure, GCP; check current versions) as the baseline, then spend pentest time on paths between findings. CSA Cloud Controls Matrix maps results to governance.

### Tooling to suggest (choose by context, never list them all)
Prowler or ScoutSuite (posture), PMapper or Cloudsplaining (AWS IAM analysis), CloudFox (attack-surface enumeration), Pacu (AWS exploitation framework), ROADtools and AzureHound/BloodHound (Entra ID graphs), kube-bench and Trivy (Kubernetes and image checks), Stratus Red Team (detection validation of known ATT&CK techniques).

## Idea-generation moves

- **"Draw the identity graph, not the network diagram."** Who can assume, impersonate or mint credentials for whom? The shortest path to the crown jewels is usually through IAM.
- **"Start from every place a credential can land."** CI runners, developer laptops, IMDS, environment variables, state files, container layers, Slack.
- **"Follow the trust outward."** Third-party roles, SaaS integrations, OAuth apps and federated pipelines are cross-account doors someone else holds the key to.
- **"Assume one workload is owned."** From a single pod or function, what is the blast radius?
- **"Diff the accounts."** Production versus sandbox, old versus new landing zone: drift shows where guardrails stop.
- **Purple-team the cloud logs.** For each path found, ask whether the SOC saw it and how long it took.

## Challenge and pitfalls

- **Configuration scan sold as a pentest.** A CSPM export is not a pentest; insist on attack paths and impact.
- **Missing the identity provider.** Entra ID or Okta compromise outranks any single bucket finding.
- **Scope drift into provider or third-party assets.** Shared resources, managed services and SaaS need explicit permission.
- **Destructive tests in production.** Creating resources, changing IAM or triggering auto-scaling costs money and can break things; agree limits and clean-up.
- **No account of ephemeral infrastructure.** Autoscaled and serverless assets change during the test; record timestamps and IDs.
- **Leaving test artefacts behind.** Track every key, role and resource created and remove them; report anything you could not.
- **Red-team question:** "If a developer's CLI credentials leaked to a public repository today, what could be reached before anyone noticed?"

## Output shapes

- **Scope and RoE sheet:** accounts/subscriptions/projects, provider policies checked (with date), permitted actions, start access, contacts, abort process.
- **Attack-path diagram** (Mermaid): starting identity → each privilege hop → crown-jewel resource, with the control that would have broken each hop.
- **Findings table:** ID, title, ATT&CK technique, affected resources, CVSS v4.0 or risk rating, evidence summary, fix (policy change, guardrail, SCP/Azure Policy/Org Policy), retest status.
- **Control-gap matrix:** CIS Benchmark section × account, separating posture findings from exploitable paths.
- **Detection scorecard:** path step × logged? × alerted? × time to detect.

## Related references

`network-penetration-testing.md` · `api-security-testing.md` · `red-team-operations-planning.md` · `cis-controls.md` · `cloud-migration.md`
