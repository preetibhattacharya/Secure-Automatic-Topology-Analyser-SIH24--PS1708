# Secure Automatic Network Topology Analyzer (SANTA) 🔒📊
---
## Overview
In critical infrastructure environments like pipeline **SCADA systems**, maintaining a **real-time, accurate, and secure network topology map** is paramount. Traditional network discovery protocols such as Cisco Discovery Protocol (CDP) and Link Layer Discovery Protocol (LLDP) fall short in these highly sensitive settings due to inherent security vulnerabilities, including a lack of authentication and the broadcast of sensitive information.

This project introduces the **Secure Automatic Network Topology Analyzer (SANTA)**, a robust solution designed to address these challenges. **SANTA** provides **secure, automated discovery and visualization** of network topology, eliminating reliance on insecure protocols and enhancing overall network security and operational efficiency.
---
## Problem Statement
The core problem addressed by SANTA is the need for **automatic network topology discovery** in **EIGRP-routed networks** without compromising security, specifically by avoiding vulnerable protocols like CDP and LLDP. The primary challenges include:

* **Accurate device identification:** Discovering devices without broadcast capabilities.
* **Physical and logical connection determination:** Mapping intricate network links.
* **Real-time updates:** Ensuring the topology map reflects live network changes.
* **Scalability:** Efficiently supporting networks from small to large scales.
* **Maintaining network security:** Preventing unauthorized access and data leakage during discovery.
---
## Proposed Solution & Key Features
SANTA leverages secure and robust protocols to build and maintain a comprehensive network topology.

### Key Features:
* **Secure Protocol Usage:**
    * **SNMPv3:** For secure, encrypted collection of network management data.
    * **EIGRP:** To discover routing and intricate connectivity information.
    * **NetFlow:** For comprehensive traffic monitoring and path analysis.
* **Automatic Topology Discovery:**
    * Dynamically maps devices, links, and paths across the network.
    * Real-time detection of network changes (device additions/removals, link status updates).
* **Visualization of Network Topology:**
    * Intuitive **graphical representation** with physical, logical, and traffic heatmap views.
    * Color-coded visual cues for device status, bandwidth utilization, and link status.
* **Robust Security Mechanisms:**
    * Real-time tracking of **unauthorized devices**.
    * Automated alerts for configuration violations, **SNMP authentication failures**, and **Access Control List (ACL) breaches**.
* **Centralized Data Management:**
    * Utilizes **PostgreSQL** and **TimescaleDB** for efficient storage of device, interface, and topology data.
    * Enables historical analysis of network traffic and configuration changes.
* **User-Friendly Interface:**
    * A sleek, modern dashboard that provides insights into:
    * **Device inventory** and performance.
    * **Security alerts** and logs.
    * **Network traffic** patterns.
---
## Components of the Solution
SANTA is built with a modular architecture, ensuring scalability and maintainability:

* **SNMP Collector:**
    * **Secure SNMPv3-based data collection** for comprehensive device and interface details.
    * Real-time **SNMP traps** for immediate alerts on device status changes.
* **NetFlow Collector:**
    * Captures and analyzes network flows to provide insights into bandwidth usage and traffic patterns.
* **EIGRP Collector:**
    * Gathers neighbor relationships and routing data directly from **EIGRP MIBs**, ensuring accurate logical topology.
* **Database Management:**
    * **PostgreSQL** serves as the primary relational database for structured network data.
    * **TimescaleDB** (a PostgreSQL extension) is integrated for efficient handling of time-series data, crucial for historical performance and traffic analysis.
    * Robust backend with different endpoints and schemas in **PGAdmin** for efficient data management.
* **Dashboard:**
    * An **interactive and intuitive User Interface (UI)** built with **React**, **Lucide React**, **React Draggable**, and **Tailwind CSS**.
    * Features include filtering, search capabilities, and various visualization tools.
    * Dedicated tabs for device inventory, detailed device views, topology maps, security metrics, alerts, and traffic analytics.
    * Supports both **dark and light modes** for user preference.
---
## User Interface (UI) Overview
The SANTA dashboard features a sleek, modern, and highly intuitive UI, meticulously designed to provide network administrators with a comprehensive and easy-to-digest view of their SCADA network.

The UI is engineered with **React**, leveraging **Lucide React** for crisp, scalable icons, and **React Draggable** for interactive elements, enhancing the user's ability to manipulate and organize the visual data. **Tailwind CSS** underpins the styling, ensuring a consistent, responsive, and aesthetically pleasing design across various devices.

Key aspects of the UI include:

* **Interactive Visualizations:** The **Topology Map** presents a dynamic graphical representation of devices and their connections. This visual map clearly indicates active/inactive statuses and device layers through color-coded cues, allowing for quick identification of network health. Users can interact with this map by adding or removing devices directly from the interface.
* **Comprehensive Data Tables:** The **Device Inventory** view offers a comprehensive list of all discovered devices with key operational details, including IP address, role, CPU/memory usage, uptime, ports, protocols, and bandwidth utilization. Similarly, the **Alerts & Logs** panel provides a clear table for tracking network events, displaying details such as severity, timestamp, alert type, device, and description.
* **Detailed Information Panels:** The **Device Details** section offers multi-tabbed views, enabling deep dives into individual device metrics. Users can explore **EIGRP Neighbors** to understand routing relationships between devices, examine **Traffic Patterns** for granular bandwidth usage insights (packet and byte counts for input and output), and review **SNMP Details** for granular performance data (CPU usage, memory usage, traffic metrics, and timestamps).
* **Analytical Dashboards:** The **Traffic Analytics** view provides a high-level overview of network traffic, featuring graphs illustrating bandwidth consumption over time, identifying top bandwidth consumers, and charts depicting protocol distribution. The **Security Overview** provides critical security metrics at a glance, showing total unauthorized devices, SNMPv3 compliance percentages, and ACL violations, along with a list of security alerts like failed authentication attempts.
* **Dynamic Navigation and Customization:** A clear sidebar navigation allows for seamless transitions between core sections like the Dashboard, Topology Map, Device Inventory, Device Details, and various Security & Logs sub-sections (Traffic Analytics, Alerts & Logs, Security Overview), along with Settings. The dashboard also supports both **dark and light modes**, allowing users to personalize their viewing experience based on preference or ambient lighting conditions.

The combination of these UI elements creates a highly functional and user-friendly experience, making complex network monitoring accessible and efficient for critical infrastructure management.
---
## Benefits of the Proposed Solution
* **Enhanced Security:** Eliminates reliance on insecure protocols, safeguarding critical SCADA networks.
* **Real-time Insights:** Provides immediate visibility into network performance and potential security threats.
* **Simplified Network Management:** Automates topology discovery, reducing manual effort and human error.
* **Comprehensive Overview:** Offers a centralized, up-to-date map of all network devices and their interrelationships.
* **Scalable Architecture:** Designed to efficiently handle growth from small to very large-scale network deployments.
