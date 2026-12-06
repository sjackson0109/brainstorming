# Wireless Network Penetration Testing

> **Load when:** planning, scoping or reviewing an authorised assessment of Wi-Fi (WPA2, WPA3, 802.1X/EAP enterprise, guest and captive-portal networks), rogue and evil-twin access point detection, Bluetooth/BLE, or RF-based IoT in a site the client controls.
> **Not for:** wired internal network testing (→ `network-penetration-testing.md`); designing or troubleshooting a wireless network (→ `technical-networking.md`); getting physically into the building to test (→ `physical-security-assessment.md`); mobile app testing (→ `mobile-application-penetration-testing.md`).
> **Boundary:** authorised testing only, with written authorisation, an SSID/BSSID and location scope and rules of engagement agreed before test detail. Never recommend jamming or RF denial of service: deliberate interference is a criminal offence in the UK (Wireless Telegraphy Act 2006 s.68, up to two years and an unlimited fine) and prohibited in the US (Communications Act 47 U.S.C. §333; the FCC fined Marriott US$600,000 in 2014 for Wi-Fi blocking using deauthentication). Intercepting third parties' traffic also engages WTA 2006 s.48 (UK) and wiretap law (US). Unauthorised access is an offence (Computer Misuse Act 1990, CFAA). Stay at methodology level.

## Opening questions

Ask one at a time; skip any already answered.

1. **Who has authorised this, and do they control the airspace?** Landlords, shared buildings and managed Wi-Fi providers (e.g. a co-working operator) may own the infrastructure. Get the network owner's written permission.
2. **What exactly is in scope?** SSIDs and BSSIDs, bands (2.4, 5, 6 GHz), sites and floors, Bluetooth/BLE devices, other RF (Zigbee, sub-GHz, RFID/NFC). Which networks and clients are explicitly out (neighbours, guests, staff personal devices)?
3. **What does each network protect?** Corporate (802.1X to internal), BYOD, guest internet-only, OT/IoT, point-of-sale. Segmentation behind the SSID often matters more than the cipher.
4. **What authentication does each use?** WPA2-PSK, WPA3-SAE, WPA3 transition mode, WPA2/WPA3-Enterprise with which EAP method, Enhanced Open (OWE), captive portal.
5. **Are clients in scope?** Testing whether corporate laptops and phones will connect to an evil twin is often the highest-value test, but only with managed devices and agreed limits.
6. **Is any active disruption allowed?** Default is no. Any targeted deauthentication of in-scope test clients needs explicit written authorisation and legal advice; never untargeted floods or jamming.

## Frameworks and tools

### Reference standards
- **NIST SP 800-153** (Feb 2012) Guidelines for Securing WLANs; **SP 800-97** (802.11i robust security networks); **SP 800-121 Rev. 2** (Bluetooth, updated Jan 2022). Old but still the NIST baseline; pair with vendor WPA3 guides.
- **Wi-Fi Alliance WPA3** specification (check current version) and vendor deployment guides (Cisco, HPE Aruba, Juniper Mist).
- **PTES** or **NIST SP 800-115** for engagement structure; **OSSTMM** has a wireless channel if the client uses it.

### Engagement flow
1. **Passive survey:** inventory SSIDs, BSSIDs, bands, security settings and signal bleed outside the premises; identify unknown APs.
2. **Reconcile with the client's inventory:** every unexplained AP is a finding or an out-of-scope neighbour; confirm before touching it.
3. **Authentication testing** per network type (table below), using only in-scope networks and test or managed client devices.
4. **Post-association testing:** segmentation, client isolation and reachable services from each SSID.
5. **Client-side testing:** whether managed devices will join an impersonating network or leak credentials.
6. **Detection check:** whether WIDS/WIPS and the SOC noticed each step.
7. **Clean-up and report:** remove test APs, delete captured third-party data, record times and locations.

### Test objectives by authentication type
| Network type | What to test (classes, not recipes) |
|---|---|
| WPA2-PSK | Offline guessing exposure of the passphrase via captured handshake or PMKID; passphrase strength and rotation; PSK shared with contractors; WPS enabled |
| WPA3-SAE | Transition mode allowing WPA2 downgrade (the Dragonblood research class, 2019); SAE hash-to-element (H2E) versus hunting-and-pecking; PMF actually required; SAE-PK where used |
| WPA2/3-Enterprise (802.1X) | Clients not validating the RADIUS server certificate (PEAP-MSCHAPv2, EAP-TTLS), which lets an evil twin harvest credentials; wildcard or missing server-name pinning in supplicant profiles; EAP-TLS certificate lifecycle; WPA3-Enterprise 192-bit mode where required |
| Guest / captive portal / OWE | Client isolation; captive-portal bypass; route from guest VLAN to internal; OWE versus open |
| Any | Segmentation and firewalling behind each SSID; management interfaces reachable from wireless; legacy protocols (WEP, TKIP) still enabled; known protocol flaw classes (KRACK 2017, FragAttacks 2021) patched on APs and clients |

**6 GHz and Wi-Fi 7:** vendor guidance consistently states 6 GHz permits only WPA3 or OWE, requires PMF and H2E, and does not allow transition modes. A mixed estate often keeps weaker settings on 2.4/5 GHz: test the weakest band, not the newest.

### Rogue and evil-twin detection (defensive objective)
Treat WIDS/WIPS as a control under test: does it detect an unauthorised AP on the wired network, an SSID impersonating the corporate one, and a client associating to it? How quickly does someone respond? Note that automated "rogue containment" itself sends deauthentication frames and can breach §333/WTA if it hits neighbours; check the client's own configuration.

### Bluetooth, BLE and RF/IoT
- **BLE:** pairing mode (Just Works offers no MITM protection), unauthenticated GATT characteristics, static addresses enabling tracking, firmware-update integrity. Classic Bluetooth flaw classes include KNOB (2019) and BLUFFS (2023).
- **Other RF:** keep to passive capture and analysis of in-scope devices unless transmission is explicitly authorised and within licence-exempt limits. Replay against access-control or alarm systems needs the owner's consent and a safety plan.

### Tooling to suggest (choose by context, never list them all)
Kismet (survey and WIDS-style monitoring), Wireshark, aircrack-ng suite, hcxdumptool/hcxtools with hashcat (offline passphrase auditing), Bettercap, EAPHammer (evil-twin for enterprise EAP testing), Ekahau or similar survey tools (coverage and bleed), Ubertooth One or nRF Sniffer (Bluetooth/BLE), RTL-SDR or HackRF (passive RF analysis).

## Idea-generation moves

- **"Walk the perimeter, not the floor plan."** Survey from the car park, the street and neighbouring floors: signal bleed defines who can attack.
- **"Test the client, not just the AP."** The enterprise weakness is usually the supplicant profile on laptops and phones.
- **"Follow each SSID to its VLAN."** For every network, ask what you can reach once associated.
- **"Find the forgotten radio."** Printers, conference systems, IoT hubs and contractor hotspots broadcast their own networks.
- **"Weakest band wins."** Compare security settings across 2.4, 5 and 6 GHz and across sites.
- **Purple-team the WIPS.** Stand up a clearly labelled test AP with permission and time the detection and response.

## Challenge and pitfalls

- **Deauth as a default technique.** It is disruption, may hit third parties and carries legal risk. Prefer passive capture and client-side testing of managed devices.
- **Capturing neighbours' traffic.** Filter by in-scope BSSIDs; do not retain or inspect third-party data; record what you discarded.
- **Cracking a passphrase and stopping.** The finding is what that access reaches, plus whether the PSK should exist at all.
- **Ignoring transition mode.** "We have WPA3" often means WPA3 transition mode with WPA2 still accepted.
- **No location record.** Log where each finding was observed and signal strength; it drives the fix.
- **Red-team question:** "If someone sat in the lobby with a laptop for an afternoon, which corporate credentials or networks could they reach?"

## Output shapes

- **Scope and RoE sheet:** SSIDs/BSSIDs, bands, locations, dates and times, permitted active techniques (none by default), out-of-scope networks, contacts, abort process.
- **Wireless attack-surface map:** site plan with coverage bleed, SSIDs, rogue or unknown APs found.
- **Per-SSID findings table:** SSID, auth type, PMF/H2E/transition status, segmentation result, finding, CVSS v4.0 or risk rating, fix.
- **Client-configuration findings:** device group × supplicant setting × certificate validation status.
- **Detection scorecard:** test event × detected by WIPS? × alerted? × responded in how long?

## Related references

`network-penetration-testing.md` · `technical-networking.md` · `physical-security-assessment.md` · `red-team-operations-planning.md` · `security-operations-center.md`
