import { useState } from "react";
import { LineChart, Line, PieChart, Pie, Tooltip, Cell, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { useTheme } from "@/hooks/use-theme";

const bandwidthData = [
    { time: "00:00", usage: 100 },
    { time: "01:00", usage: 120 },
    { time: "02:00", usage: 80 },
    { time: "03:00", usage: 150 },
    { time: "04:00", usage: 130 },
    { time: "05:00", usage: 170 },
];

const protocolData = [
    { name: "EIGRP", value: 66.666 },
    { name: "HTTP", value: 33.333 },
    
];

const topBandwidthConsumers = [
    { name: "Core-R1", bandwidth: "1.2 Gbps" },
    { name: "Dist-SW1", bandwidth: "0.8 Gbps" },
    { name: "Access-SW2", bandwidth: "0.5 Gbps" },
];

const TrafficAnalytics = () => {
    const { theme } = useTheme();
    const [timeRange, setTimeRange] = useState("Last 1 hr");

    const COLORS = ["#2563eb", "#10b981", "#f59e0b"];

    return (
        <div className="flex flex-col gap-y-4">
            {/* Heading */}
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Traffic Details</h1>

            {/* Top Bar: Filters */}
            <div className="flex items-center justify-between p-4 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-sm">
                <div className="flex gap-x-4">
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 bg-white dark:bg-slate-800"
                    >
                        <option>Last 1 hr</option>
                        <option>Last 24 hrs</option>
                        <option>Last 7 days</option>
                    </select>
                    <select className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 bg-white dark:bg-slate-800">
                        <option>Filter by Device</option>
                        <option>Core-R1</option>
                        <option>Dist-SW1</option>
                        <option>Access-SW2</option>
                    </select>
                    <select className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 bg-white dark:bg-slate-800">
                        <option>Filter by Protocol</option>
                        <option>EIGRP</option>
                        <option>HTTP</option>
                        <option>SNMP</option>
                    </select>
                    <select className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-50 bg-white dark:bg-slate-800">
                        <option>Filter by Top Talkers</option>
                        <option>Core-R1</option>
                        <option>Dist-SW1</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Left Sidebar: Key Metrics */}
                <div className="col-span-1 p-4 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Key Metrics</h3>
                    <div>
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Top Bandwidth Consumers</h4>
                        <ul className="mt-2">
                            {topBandwidthConsumers.map((consumer, index) => (
                                <li
                                    key={index}
                                    className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800"
                                >
                                    <span className="text-slate-800 dark:text-slate-50">{consumer.name}</span>
                                    <span className="text-blue-500 font-medium">{consumer.bandwidth}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="mt-6">
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Protocol Distribution</h4>
                        <ul className="mt-2">
                            {protocolData.map((protocol, index) => (
                                <li
                                    key={index}
                                    className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-800"
                                >
                                    <span className="text-slate-800 dark:text-slate-50">{protocol.name}</span>
                                    <span className="text-blue-500 font-medium">{protocol.value}%</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Center: Interactive Charts */}
                <div className="col-span-1 lg:col-span-3 flex flex-col gap-y-4">
                    {/* Bandwidth Usage Graph */}
                    <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Bandwidth Usage</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={bandwidthData}>
                                <XAxis dataKey="time" stroke={theme === "light" ? "#475569" : "#94a3b8"} />
                                <YAxis stroke={theme === "light" ? "#475569" : "#94a3b8"} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="usage"
                                    stroke="#2563eb"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Protocol Usage Chart */}
                    <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Protocol Usage</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={protocolData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label
                                >
                                    {protocolData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrafficAnalytics;
