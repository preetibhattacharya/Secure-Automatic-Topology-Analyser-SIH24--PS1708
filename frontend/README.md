# Tool for Secure Automatic Network Topology Creation

## Problem Statement
**ID:** 1708  
**Title:** Tool for Secure Automatic Network Topology Creation

## Overview
The goal of this project is to develop a secure, automated solution for discovering and visualizing network topology in environments where security is critical, such as pipeline SCADA systems. Traditional tools for network topology discovery rely on protocols like CDP/LLDP, which may not meet stringent security requirements. This project addresses these challenges by proposing an alternative secure solution.

---

## Proposed Solution

### Key Features
- **Secure Protocol Usage:**
  - SNMPv3 for secure, encrypted network management data.
  - EIGRP for discovering routing and connectivity information.
  - NetFlow for traffic monitoring and path analysis.

- **Automatic Topology Discovery:**
  - Dynamically map devices, links, and paths across the network.
  - Real-time detection of network changes such as device addition/removal or link status updates.

- **Visualization of Network Topology:**
  - Intuitive graphical representation with physical, logical, and traffic heatmap views.
  - Color-coded visual cues for device status, bandwidth utilization, and link status.

- **Robust Security Mechanisms:**
  - Real-time tracking of unauthorized devices.
  - Alerts for configuration violations, SNMP authentication failures, and ACL breaches.

- **Centralized Data Management:**
  - PostgreSQL and TimescaleDB for storing device, interface, and topology data.
  - Historical analysis of network traffic and configuration changes.

- **User-Friendly Interface:**
  - A sleek, modern dashboard that provides insights into:
    - Device inventory and performance.
    - Security alerts and logs.
    - Network traffic patterns.

---

### Components of the Solution
1. **SNMP Collector:**
   - Secure SNMPv3-based data collection for device and interface details.
   - Real-time SNMP traps for device status changes.

2. **NetFlow Collector:**
   - Capture and analyze network flows for bandwidth usage and traffic patterns.

3. **EIGRP Collector:**
   - Gather neighbor relationships and routing data using EIGRP MIBs.

4. **Database Management:**
   - Efficient storage and querying of topology, performance, and security data.

5. **Dashboard:**
   - Interactive UI with filtering, search, and visualization tools.
   - Tabs for device inventory, topology views, and security metrics.

---

### Benefits of the Proposed Solution
- Enhanced security by eliminating reliance on insecure protocols like CDP/LLDP.
- Real-time insights into network performance and security issues.
- Simplified network management with automated topology discovery.
- Comprehensive, centralized view of network devices and their relationships.
- Scalable architecture for future network growth.

---

## Technology Stack
- **Backend:** Python (for collectors and processing)
- **Frontend:** React (for interactive user interface)
- **Database:** PostgreSQL + TimescaleDB
- **Security:** SNMPv3, secure user authentication



