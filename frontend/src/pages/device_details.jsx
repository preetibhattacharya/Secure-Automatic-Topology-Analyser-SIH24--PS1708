import { useState, useEffect } from "react";
import { ArrowDownUp } from "lucide-react";

// DeviceOverview Component
const DeviceOverview = () => {
    const [activeTab, setActiveTab] = useState("Interfaces");
    const [interfaces, setInterfaces] = useState([]); // State to hold interface data
    const [eigrpNeighbors, setEigrpNeighbors] = useState([]); // State to hold EIGRP neighbors data
    const [trafficPatterns, setTrafficPatterns] = useState([]); // State to hold traffic pattern data
    const [snmpDetails, setSnmpDetails] = useState([]); // State to hold SNMP details data

    const deviceDetails = {
        name: "Core-R1",
        role: "Core Router",
        ip: "10.0.0.1",
        mac: "00:11:22:33:44:55",
        uptime: "24 days",
    };

    // Fetch data from backend APIs
    useEffect(() => {
        // Fetch Interfaces data
        const fetchDeviceOverview = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/device/overview");
                const data = await response.json();
                setInterfaces(data); // Update state with interface data
            } catch (error) {
                console.error("Error fetching device overview:", error);
            }
        };

        // Fetch EIGRP neighbors data (only source_device_id and target_device_id)
        const fetchEigrpNeighbors = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/device/EIGRP");
                const data = await response.json();
                setEigrpNeighbors(data); // Update state with EIGRP neighbor data
            } catch (error) {
                console.error("Error fetching EIGRP neighbors:", error);
            }
        };

        // Fetch Traffic Patterns data (complete data for the table)
        const fetchTrafficPatterns = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/device/Traffic");
                const data = await response.json();
                setTrafficPatterns(data); // Update state with traffic pattern data
            } catch (error) {
                console.error("Error fetching traffic patterns:", error);
            }
        };

        // Fetch SNMP Details data (complete data for the table)
        const fetchSnmpDetails = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/device/SNMP");
                const data = await response.json();
                setSnmpDetails(data); // Update state with SNMP details data
            } catch (error) {
                console.error("Error fetching SNMP details:", error);
            }
        };

        // Call all the data fetch functions
        fetchDeviceOverview();
        fetchEigrpNeighbors();
        fetchTrafficPatterns();
        fetchSnmpDetails();
    }, []);

    const tabs = ["Interfaces", "EIGRP Neighbors", "Traffic Patterns", "SNMP Details"];

    return (
        <div className="flex flex-col gap-y-6 p-6 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-lg">
            {/* Page Heading */}
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-6">Device Overview</h1>


            {/* Tabs */}
            <div className="flex gap-x-4 border-b border-slate-300 dark:border-slate-700 pb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 font-medium ${
                            activeTab === tab
                                ? "text-blue-500 border-b-2 border-blue-500"
                                : "text-slate-900 dark:text-slate-50 hover:text-blue-500"
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="p-4 bg-white dark:bg-slate-950 rounded-lg shadow-md">
                {activeTab === "Interfaces" && (
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Interface Details</h2>
                        <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                            <thead className="bg-slate-200 dark:bg-slate-800">
                                <tr>
                                    <th className="px-4 py-2">Interface</th>
                                    <th className="px-4 py-2">IP Address</th>
                                    <th className="px-4 py-2">Status</th>
                                    
                                </tr>
                            </thead>
                            <tbody>
                                {interfaces.map((intf, index) => (
                                    <tr
                                        key={index}
                                        className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                    >
                                        <td className="px-4 py-2">{intf.interface_name}</td>
                                        <td className="px-4 py-2">{intf.interface_ip}</td>
                                        <td
                                            className={`px-4 py-2 ${intf.status === "Up" ? "text-green-500" : "text-red-500"}`}
                                        >
                                            {intf.status}
                                        </td>
                                        
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeTab === "EIGRP Neighbors" && (
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">EIGRP Neighbors</h2>
                        <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                            <thead className="bg-slate-200 dark:bg-slate-800">
                                <tr>
                                    <th className="px-4 py-2">Source Device ID</th>
                                    <th className="px-4 py-2">Target Device ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {eigrpNeighbors.map((neighbor, index) => (
                                    <tr key={index} className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
                                        <td className="px-4 py-2">{neighbor.source_device_id}</td>
                                        <td className="px-4 py-2">{neighbor.target_device_id}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeTab === "Traffic Patterns" && (
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Traffic Patterns</h2>
                        <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                            <thead className="bg-slate-200 dark:bg-slate-800">
                                <tr>
                                    <th className="px-4 py-2">traffic_id</th>
                                    <th className="px-4 py-2">interface_id</th>
                                    <th className="px-4 py-2">packet_input</th>
                                    <th className="px-4 py-2">input bytes</th>
                                    <th className="px-4 py-2">packet output</th>
                                    <th className="px-4 py-2">output bytes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trafficPatterns.map((traffic, index) => (
                                    <tr key={index} className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
                                        <td className="px-4 py-2">{traffic.traffic_id}</td>
                                        <td className="px-4 py-2">{traffic.interface_id}</td>
                                        <td className="px-4 py-2">{traffic.packet_input}</td>
                                        <td className="px-4 py-2">{traffic.input_bytes}</td>
                                        <td className="px-4 py-2">{traffic.packet_output}</td>
                                        <td className="px-4 py-2">{traffic.output_bytes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {activeTab === "SNMP Details" && (
                     <div>
                     <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">SNMP Details</h2>
                     <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                         <thead className="bg-slate-200 dark:bg-slate-800">
                             <tr>
                                 <th className="px-4 py-2">Device ID</th>
                                 <th className="px-4 py-2">Interface ID</th>
                                 <th className="px-4 py-2">Metric Value</th>
                                 <th className="px-4 py-2">Metric Type</th>
                                 <th className="px-4 py-2">Timestamp</th>
                             </tr>
                         </thead>
                         <tbody>
                             {snmpDetails.map((snmp, index) => (
                                 <tr key={index} className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
                                     <td className="px-4 py-2">{snmp.device_id}</td>
                                     <td className="px-4 py-2">{snmp.interface_id}</td>
                                     <td className="px-4 py-2">{snmp.metric_value}</td>
                                     <td className="px-4 py-2">{snmp.metric_type}</td>
                                     <td className="px-4 py-2">{snmp.timestamp}</td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
             )}
         </div>
     </div>
                
    );
};

export default DeviceOverview;
