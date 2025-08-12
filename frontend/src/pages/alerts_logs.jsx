import { useState } from "react";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

const alertsData = [
    {
        timestamp: "2024-12-10 10:15",
        alertType: "Unauthorized",
        device: "Core-R1",
        description: "Unauthorized device detected on network.",
        severity: "Critical",
    },
    {
        timestamp: "2024-12-10 10:12",
        alertType: "Link Down",
        device: "Core-SW1",
        description: "Link down detected between Core-SW1 and Dist1.",
        severity: "Warning",
    },
    {
        timestamp: "2024-12-09 08:30",
        alertType: "High Traffic",
        device: "Dist-SW2",
        description: "High traffic observed on interface Gi0/1.",
        severity: "Info",
    },
];

const severityIcons = {
    Critical: <AlertTriangle className="text-red-500" size={20} />,
    Warning: <AlertTriangle className="text-yellow-500" size={20} />,
    Info: <Info className="text-blue-500" size={20} />,
};

const AlertLogs = () => {
    const [filterType, setFilterType] = useState("");
    const [filterSeverity, setFilterSeverity] = useState("");
    const [selectedAlert, setSelectedAlert] = useState(null);

    const filteredAlerts = alertsData.filter((alert) => {
        return (
            (filterType ? alert.alertType.includes(filterType) : true) &&
            (filterSeverity
                ? alert.severity.toLowerCase() === filterSeverity.toLowerCase()
                : true)
        );
    });

    return (
        <div className="flex flex-col gap-y-4 text-white">
            {/* Page Title */}
            <h1 className="text-4xl font-bold">Alert Logs</h1>

            {/* Top Bar: Filters */}
            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg shadow-sm">
                <div className="flex gap-x-4">
                    <input
                        type="text"
                        placeholder="Search by Device Name"
                        className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 text-white"
                        onChange={(e) => setFilterType(e.target.value)}
                    />
                    <select
                        className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 text-white"
                        onChange={(e) => setFilterSeverity(e.target.value)}
                    >
                        <option value="">Filter by Severity</option>
                        <option value="Critical">Critical</option>
                        <option value="Warning">Warning</option>
                        <option value="Info">Info</option>
                    </select>
                </div>
            </div>

            {/* Alerts Table */}
            <div className="p-4 bg-slate-800 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Alerts Table</h3>
                <div className="overflow-auto rounded-lg">
                    <table className="w-full text-left border-collapse border border-slate-700">
                        <thead>
                            <tr className="bg-slate-700">
                                <th className="px-4 py-2 border-b border-slate-600">Severity</th>
                                <th className="px-4 py-2 border-b border-slate-600">Timestamp</th>
                                <th className="px-4 py-2 border-b border-slate-600">Alert Type</th>
                                <th className="px-4 py-2 border-b border-slate-600">Device</th>
                                <th className="px-4 py-2 border-b border-slate-600">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAlerts.map((alert, index) => (
                                <tr
                                    key={index}
                                    className="hover:bg-blue-900 cursor-pointer"
                                    onClick={() => setSelectedAlert(alert)}
                                >
                                    <td className="px-4 py-2 border-b border-slate-600">
                                        {severityIcons[alert.severity]}
                                    </td>
                                    <td className="px-4 py-2 border-b border-slate-600">{alert.timestamp}</td>
                                    <td className="px-4 py-2 border-b border-slate-600">{alert.alertType}</td>
                                    <td className="px-4 py-2 border-b border-slate-600">{alert.device}</td>
                                    <td className="px-4 py-2 border-b border-slate-600">{alert.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Panel: Log Details */}
            {selectedAlert && (
                <div className="p-4 bg-slate-800 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Log Details</h3>
                    <div className="p-4 border border-slate-700 bg-slate-900 rounded-lg">
                        <p>
                            <strong>Timestamp:</strong> {selectedAlert.timestamp}
                        </p>
                        <p>
                            <strong>Alert Type:</strong> {selectedAlert.alertType}
                        </p>
                        <p>
                            <strong>Device:</strong> {selectedAlert.device}
                        </p>
                        <p>
                            <strong>Description:</strong> {selectedAlert.description}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AlertLogs;