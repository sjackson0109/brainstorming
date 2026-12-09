# Technical Networking

> **Load when:** designing or rethinking enterprise networks: campus, WAN and SD-WAN, SASE/SSE and zero trust access, data-centre fabrics, cloud and hybrid connectivity, Wi-Fi, IPv6, routing and switching choices, network observability and automation.
> **Not for:** attacking or testing networks (→ `network-penetration-testing.md`, `wireless-network-penetration-testing.md`), application and service architecture (→ `software-architecture.md`), moving workloads to cloud (→ `cloud-migration.md`), live fault-finding on any system (→ `troubleshooting-and-problem-solving.md`), security programme strategy (→ `cybersecurity.md`).

## Opening questions

Conversation rules: ask **one question at a time**; prefer **multiple choice** with trade-offs; **lead with a recommendation** (2–3 options, recommend one and say why); stay **standards-based** (RFCs, IEEE) and vendor-neutral unless the user has a vendor; **validate incrementally**, one layer or site type at a time.

1. **What is driving this?** New site, refresh, outage history, cloud move, security mandate, or cost (MPLS renewal). The driver sets the design priorities.
2. **What must keep working when something fails?** Per site type: tolerated outage, RTO, and which failure domain (link, device, site, region, provider) must be survived.
3. **Where are users and applications now?** On-site versus remote users; data centre versus SaaS versus IaaS. If most traffic goes to SaaS, backhauling to a hub is the wrong default.
4. **What are the security and compliance drivers?** PCI DSS v4.0.1 segmentation, OT/IoT isolation, NIS2 or sector rules, a zero trust mandate.
5. **Who runs it day to day?** CLI experts, a small generalist team, or a managed service. Controller- and cloud-managed designs trade flexibility for operability.
6. **What is fixed?** Vendor estate, address plan, contracts, budget cycle, IPv6 requirements.

## Frameworks and tools

### Design principles to apply in every session
- **Hierarchy and failure domains:** collapsed core for most campuses; three-tier only when distribution genuinely aggregates many access blocks. Keep Layer 2 domains small; route at the access or distribution edge where you can.
- **Addressing plan first:** summarisable blocks per region and site, room for growth, no overlap with cloud VPCs/VNets or partners. For IPv6, a /48 per site and a /64 per subnet; plan dual-stack and decide where IPv6-only (with NAT64/DNS64) makes sense.
- **Oversubscription and convergence:** state target ratios (for example access-to-uplink) and convergence goals (BFD for sub-second failure detection) explicitly rather than implying them.
- **Simplicity as a requirement:** every feature (stacking, MLAG, multiple routing protocols) adds failure modes. Ask what operating it at 3 a.m. looks like.

### Routing and switching choices

| Need | Default choice | When not |
|---|---|---|
| Enterprise IGP | OSPF (areas, summarisation at ABRs) or IS-IS | EIGRP is fine in Cisco estates (published as informational RFC 7868, but rarely multi-vendor) |
| WAN, internet, cloud edge, large policy | BGP (eBGP to providers and cloud; iBGP with route reflectors) | Tiny sites with one exit: static plus tracking |
| Loop prevention | Rapid PVST+ or MST, with root placement planned | Prefer routed access or fabrics to remove STP dependence |
| First-hop redundancy | VRRP (standard) or HSRP (Cisco) | Fabrics with anycast gateway |
| Link redundancy | LACP port-channels, MLAG/vPC pairs | Where MLAG adds more complexity than routed uplinks |

### SD-WAN, SASE and SSE
- **SD-WAN:** policy-based path selection over several transports (internet broadband, MPLS, 5G fixed wireless access, satellite). Ask which applications need SLA steering and whether MPLS is still justified.
- **SASE** (term coined by Gartner, 2019) converges SD-WAN with cloud-delivered security. **SSE** (Security Service Edge) is the security half: secure web gateway (SWG), CASB, ZTNA and often firewall-as-a-service.
- Decide single-vendor SASE versus best-of-breed SD-WAN plus SSE on operating model, not features. Ask where policy will be defined once.

### Zero trust networking (NIST SP 800-207, 2020)
- Core idea: no implicit trust from network location; every access decision is per session, based on identity, device posture and context, enforced by a policy decision point and policy enforcement points.
- **ZTNA versus VPN:** VPN puts a user on a network; ZTNA connects a user to an application. Migrate by application group, starting with third parties and high-risk apps.
- Inside the network: microsegmentation for east-west traffic, 802.1X or MAC authentication bypass with dynamic policy for wired and wireless, OT/IoT segments.
- Implementation examples: NIST SP 1800-35 (final, June 2025). CISA's Zero Trust Maturity Model v2.0 for a staged view.

### Data-centre fabrics
- **Spine-leaf** with ECMP; every leaf one hop from every other. Scale by adding spines (bandwidth) or leaves (ports).
- **EVPN-VXLAN:** BGP EVPN control plane (RFC 7432, RFC 8365) over a VXLAN data plane (RFC 7348). Gives multitenancy (VRFs), anycast gateways and Layer 2 stretch without flooding-based learning.
- **MTU:** VXLAN adds about 50 bytes; raise underlay MTU (jumbo frames) end to end or expect silent fragmentation and drops.
- Ask whether a fabric is warranted at all; a small server room may need two switches and good routing.

### Cloud and hybrid networking
- Hub-and-spoke per cloud: AWS Transit Gateway or Cloud WAN, Azure Virtual WAN or hub VNets, Google Cloud Network Connectivity Center.
- Private connectivity (Direct Connect, ExpressRoute, Cloud Interconnect) versus IPsec over internet; design for provider-side maintenance.
- Watch overlapping CIDRs, DNS resolution across environments (hybrid resolvers), egress charges, and stateful firewalls inserted asymmetrically.

### Wireless
- **Wi-Fi 6E** opened the 6 GHz band; 6 GHz requires WPA3 (and Enhanced Open/OWE for open networks), so legacy clients stay on 2.4/5 GHz.
- **Wi-Fi 7** (IEEE 802.11be; Wi-Fi Alliance certification since January 2024, IEEE standard published July 2025): multi-link operation (mandatory for certification), 320 MHz channels (optional, 6 GHz only), 4096-QAM.
- How much 6 GHz spectrum is allowed varies by country (for example the EU and UK allow less than the US); check local rules before promising 320 MHz.
- Design for capacity, not coverage: clients per AP, channel reuse, roaming (802.11r/k/v), and wired uplinks (multigigabit, PoE budget) that can carry the radios.

### Observability and automation
- **Telemetry:** move from SNMP polling to streaming telemetry (gNMI with OpenConfig models) where supported; flow data (NetFlow/IPFIX) for traffic; synthetic tests for user experience across SaaS and SD-WAN paths.
- **Model-driven management:** YANG (RFC 7950) data models over NETCONF (RFC 6241) or RESTCONF (RFC 8040).
- **Network as code:** a source of truth (for example NetBox or Nautobot), templates, version control, peer review and pre-change validation (for example Batfish), pushed by Ansible, Nornir or a controller. Start with read-only automation (compliance checks, backups).

### Example: branch SD-WAN with SSE

```mermaid
flowchart LR
  subgraph Branch
    LAN[Branch LAN 10.20.1.0/24] --> Edge[SD-WAN edge]
  end
  Edge -->|Broadband| SSE[SSE / SASE PoP]
  Edge -->|5G FWA backup| SSE
  Edge -->|IPsec or MPLS| DC[Data centre hub]
  SSE --> SaaS[SaaS apps]
  SSE --> Cloud[Cloud hub VNet/VPC]
```

## Idea-generation moves

- **"Fail it on paper."** Walk each component and link: what fails over, how fast, and who notices.
- **"Follow one packet."** Trace a user session from laptop to SaaS and back, naming every policy, NAT and stateful device on the path.
- **"Remove a layer."** Could routed access, a fabric or SASE remove STP, a VPN concentrator or a hub hop?
- **"Design for the operator."** What would a junior engineer need to change a VLAN safely? Automate that first.
- **"IPv6 by default."** Where would IPv6-only simplify (cloud workloads, address exhaustion, overlapping RFC 1918 space)?

## Challenge and pitfalls

- Flat networks and sprawling VLANs stretched across sites: large failure domains and lateral-movement paths.
- Asymmetric routing through stateful firewalls, and NAT hiding the real problem.
- MTU mismatches in overlays (VXLAN, IPsec, GRE) causing intermittent application failures.
- Backhauling SaaS traffic through a data centre "for security" while users suffer latency.
- Redundancy that shares a hidden dependency: same duct, power feed, provider or controller.
- Legacy kit in a modern design: for example Cisco ASA is now succeeded by Cisco Secure Firewall; check vendor end-of-life notices.
- **Challenge the premise:** "Is this a network problem? Would better application design, caching or SaaS selection remove the need?"
- **Red-team question:** "If one user laptop is compromised, what can it reach in one hop?"

## Output shapes

- **Requirements table:** site type × availability target × users × apps × security zone.
- **Option comparison:** 2–3 designs scored on resilience, security, operability, cost, migration risk, with a recommendation.
- **Addressing and summarisation plan** (IPv4 and IPv6) per region and site.
- **Topology diagram** in Mermaid (see `mermaid-diagrams.md` for syntax): subgraphs for zones and sites, dashed lines for tunnels.
- **Migration runbook outline:** waves, pre-checks, rollback point, success test per wave.

## Related references

`network-penetration-testing.md` · `wireless-network-penetration-testing.md` · `cloud-migration.md` · `cybersecurity.md` · `mermaid-diagrams.md`
