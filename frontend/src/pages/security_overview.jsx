import { AlertCircle, ShieldCheck, Lock, Terminal } from "lucide-react";

const SecurityOverview = () => {
    const securityMetrics = {
        unauthorizedDevices: 1,
        snmpCompliance: "90%",
        aclViolations: 3,
    };

    const unauthorizedDevices = [
        { name: "Unknown Device", ip: "192.168.1.100", mac: "00:AA:BB:CC:DD:EE" },
    ];

    const securityAlerts = [
        { type: "Failed Authentication", description: "SNMPv3 auth failed on Core-R1", time: "10:15 AM" },
        { type: "Configuration Violation", description: "Missing MD5 auth on Dist-SW2", time: "10:05 AM" },
    ];

    return (
        <div className="flex flex-col gap-y-6 p-6 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-lg">
            {/* Title */}
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-4">Security Overview</h1>
            
            {/* Top Bar: Security Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card bg-blue-100 dark:bg-blue-800 p-4 rounded-lg shadow-md">
                    <ShieldCheck size={36} className="text-blue-500 dark:text-blue-300 mb-2" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                        Total Unauthorized Devices
                    </h3>
                    <p className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{securityMetrics.unauthorizedDevices}</p>
                </div>
                <div className="card bg-green-100 dark:bg-green-800 p-4 rounded-lg shadow-md">
                    <Lock size={36} className="text-green-500 dark:text-green-300 mb-2" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">SNMPv3 Compliance</h3>
                    <p className="text-2xl font-semibold text-green-500">{securityMetrics.snmpCompliance}</p>
                </div>
                <div className="card bg-red-100 dark:bg-red-800 p-4 rounded-lg shadow-md">
                    <AlertCircle size={36} className="text-red-500 dark:text-red-300 mb-2" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">ACL Violations</h3>
                    <p className="text-2xl font-semibold text-red-500">{securityMetrics.aclViolations}</p>
                </div>
            </div>

            {/* Left Sidebar: Security Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <div className="card bg-slate-200 dark:bg-slate-800 p-4 rounded-lg shadow-md col-span-1">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-4">Security Metrics</h2>
                    <ul className="list-disc ml-4 text-slate-700 dark:text-slate-300">
                        <li>Failed SNMP Auth Attempts</li>
                        <li>Unauthorized Devices</li>
                        <li>Missing Configurations (e.g., MD5 Auth)</li>
                    </ul>
                </div>

                {/* Center: Unauthorized Devices Table */}
                <div className="card bg-white dark:bg-slate-950 p-4 rounded-lg shadow-md col-span-3">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-4">Unauthorized Devices</h2>
                    <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                        <thead className="bg-slate-200 dark:bg-slate-800">
                            <tr>
                                <th className="px-4 py-2">Device Name</th>
                                <th className="px-4 py-2">IP Address</th>
                                <th className="px-4 py-2">MAC Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {unauthorizedDevices.map((device, index) => (
                                <tr
                                    key={index}
                                    className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                >
                                    <td className="px-4 py-2">{device.name}</td>
                                    <td className="px-4 py-2">{device.ip}</td>
                                    <td className="px-4 py-2">{device.mac}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Panel: Security Alerts */}
            <div className="card bg-slate-200 dark:bg-slate-800 p-4 rounded-lg shadow-md">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-4">Security Alerts</h2>
                <ul className="divide-y divide-slate-300 dark:divide-slate-700">
                    {securityAlerts.map((alert, index) => (
                        <li
                            key={index}
                            className="py-2 flex justify-between items-center hover:bg-slate-300 dark:hover:bg-slate-700 px-2 rounded-lg"
                        >
                            <div>
                                <p className="text-slate-900 dark:text-slate-50 font-medium">{alert.type}</p>
                                <p className="text-sm text-slate-700 dark:text-slate-300">{alert.description}</p>
                            </div>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{alert.time}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default SecurityOverview;
