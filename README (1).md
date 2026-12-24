<div align="center">

# 🌐 Network

### A Cisco-style network simulator that fits in your pocket

Build, configure, break and fix networks from the phone you already own — with an Arabic-speaking teaching assistant.

**[▶ Try it live](https://npmcrazy-del.github.io)**

`HTML` · `CSS` · `JavaScript` · `No build step` · `No account`

</div>

---

## Contents

[Why](#-why) · [Screenshots](#-screenshots) · [Features](#-features) · [Quick start](#-quick-start) · [Tech](#-tech) · [بالعربي](#-بالعربي)

## 🎯 Why

Learning networking usually needs a computer or real equipment, and many students have neither. When a command fails, "Invalid input" rarely tells a beginner what to fix.

**Network** puts the lab on a phone and explains mistakes: what is wrong, where it is, and which commands repair it. It is built for networking students (CCNA level), Arabic-speaking self-learners and instructors.

## 📱 Screenshots

| Build a topology | Smart CLI | Network Check |
|:--:|:--:|:--:|
| ![Topology](docs/01-topology.png) | ![CLI](docs/02-cli.png) | ![Check](docs/03-check.png) |

| Guided labs | Design tools | Switching lessons |
|:--:|:--:|:--:|
| ![Labs](docs/04-labs.png) | ![Tools](docs/05-tools.png) | ![Lessons](docs/06-lessons.png) |

## ✨ Features

### 🖥 Network simulator
- **74 devices in 8 categories:** routers (20), switches (9), hubs (3), wireless (15), security (2), WAN emulation (4), end devices (18) and components (3).
- **Cabling** with automatic cable selection, readable port labels and separated parallel links.
- **Realtime and Simulation modes** with a PDU event list.
- **Messaging** between PCs, laptops, servers and routers, travelling as real packets through routing and ACLs.
- Notes, inspect, undo/redo, save/open projects and session restore (network and CLI screens).

### ⌨️ Command line
- IOS-style modes and prompts on routers and switches, plus a PC Command Prompt.
- **Tab completion**, by keyboard or on-screen button.
- **"Did you mean"** corrections for mistyped words, interface names and hyphens.
- **"You forgot"** hints for incomplete commands, and a warning when a command belongs to another device or mode.

```
R1#shwo ip route
% Invalid input detected at '^' marker.
Did you mean: show ip route
(type 'y' to run it)
```

### 🌐 Protocols and services

| Area | Includes |
|---|---|
| Switching | VLANs, trunks, VTP, STP, EtherChannel, port security |
| Routing | Static, floating static, Null0, RIP, EIGRP, OSPF, BGP |
| Services | DHCP and relay, NAT/PAT, HSRP, QoS |
| Security and management | ACLs, 802.1X/RADIUS, IPsec, SNMP, NetFlow |

Behaviour is simulated for learning; not every IOS command or option is supported.

### 🔍 Check (network doctor)
- Points to the **device and interface** at fault.
- Explains the problem, lists the fix commands with a **Copy** button, and offers an Arabic explanation.
- Works on your own topologies and inside labs.

### 📚 Learning
- **25 guided labs** with automatic grading, hints and solutions: Network Fundamentals, Switching, On-site Networks, IP Routing, IP Services and Security.
- **6 narrated Switching lessons** in Egyptian Arabic: MAC table, VLANs, trunking, VTP, STP and EtherChannel, with hands-on steps and an exit button.
- **Betho**, an animated teaching assistant.
- **Teacher tools** to verify student results and share custom labs.

### 🔌 Physical Lab (3D)
- Walk around a lab, place hardware and connect real ports with Console, Straight-Through, Crossover, USB Console or Serial cables.
- Connections are validated and explained, with 8 guided missions and sound effects.
- Runs on a built-in WebGL engine with no external 3D library.

### 🧰 Design and analysis tools
- Subnet and VLSM calculator, addressing plan with conflict detection.
- Export to SVG, PNG, PDF and draw.io.
- Export, apply and compare device configurations.
- Bill of materials and cable schedule.
- Link delay/loss, traffic generator, link utilisation and single-failure analysis.

## 🚀 Quick start

1. Open **https://npmcrazy-del.github.io**.
2. Tap **Demo**, open **🧪 Labs**, or add devices from the bottom bar.
3. Tap a device, open **CLI**, and type `enable`.

To run it locally, download `index.html` and open it in a modern browser.

```bash
git clone https://github.com/npmcrazy-del/npmcrazy-del.github.io.git
```

## 🧱 Tech

| | |
|---|---|
| App | Plain HTML, CSS and JavaScript in a single `index.html` |
| 3D | Custom WebGL engine |
| Storage | Browser storage for session restore |
| Hosting | GitHub Pages |

## 🇪🇬 بالعربي

**Network** محاكي شبكات على طريقة سيسكو يشتغل من الموبايل. ابني الشبكة، واكتب الأوامر، وحل المعامل، ولو غلطت هيقولك الغلط فين وتصلحه إزاي. وفيه دروس Switching بالعربي المصري مع المساعد «بيثو».

## 👤 Author

**Abdullah Mostafa (عبدالله مصطفى)** · [@npmcrazy-del](https://github.com/npmcrazy-del)

<sub>Independent educational project, not affiliated with or endorsed by Cisco.</sub>
