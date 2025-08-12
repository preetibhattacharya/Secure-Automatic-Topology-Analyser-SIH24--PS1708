import { useState, useEffect } from "react";
import Papa from "papaparse"; // Import PapaParse for CSV export
import { Download, CheckCircle } from "lucide-react";

const DeviceInventory = () => {
  const [devices, setDevices] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch device details on component mount
  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/device/alldevices");
        const data = await response.json();
        setDevices(data);
      } catch (error) {
        console.error("Error fetching devices:", error);
      }
    };

    fetchDevices();
  }, []);

  // Filter devices based on search input
  const filteredDevices = devices.filter(
    (device) =>
      search === "" ||
      device.ip_address.includes(search) ||
      device.device_name.toLowerCase().includes(search.toLowerCase())
  );

  // Function to format uptime from an object
  const formatUptime = (uptime) => {
    if (typeof uptime === 'object' && uptime !== null) {
      const { hours, minutes, seconds } = uptime;
      return `${hours} hours, ${minutes} minutes, ${seconds} seconds`;
    }
    return uptime; // If it's not an object, just return as is
  };

  // Handle Export to CSV
  const exportToCSV = () => {
    const csv = Papa.unparse(filteredDevices);
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "device_inventory.csv";
    link.click();
  };

  return (
    <div className="flex flex-col gap-y-6 p-6 bg-slate-100 dark:bg-slate-900 rounded-lg shadow-lg">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Device Inventory</h1>

      {/* Top Bar: Search and Filters */}
      <div className="flex items-center justify-between p-4 bg-slate-200 dark:bg-slate-800 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Search by Device Name or IP Address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/3 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
        />
        <div className="flex gap-x-4">
          {/* Export Button */}
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
            onClick={exportToCSV}
          >
            <Download className="inline-block mr-2" size={20} />
            Export as CSV
          </button>
          
        </div>
      </div>

      {/* Device Table */}
      <div className="relative overflow-auto bg-white dark:bg-slate-950 rounded-lg shadow-md">
        <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
          <thead className="bg-slate-300 dark:bg-slate-800">
            <tr>
              <th className="px-4 py-2">Device Name</th>
              <th className="px-4 py-2">IP Address</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">CPU Usage</th>
              <th className="px-4 py-2">Memory Usage</th>
              <th className="px-4 py-2">Uptime</th>
              <th className="px-4 py-2">Ports</th>
              <th className="px-4 py-2">Protocols</th>
              <th className="px-4 py-2">Bandwidth Usage</th>
            </tr>
          </thead>
          <tbody>
            {filteredDevices.map((device) => (
              <tr
                key={device.id}
                className="border-b dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <td className="px-4 py-2">{device.device_name}</td>
                <td className="px-4 py-2">{device.ip_address}</td>
                <td className="px-4 py-2">{device.role}</td>
                <td
                  className={`px-4 py-2 ${
                    device.status === "Active" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {device.status}
                </td>
                <td className="px-4 py-2">{device.cpu_usage}</td>
                <td className="px-4 py-2">{device.memory_usage}</td>
                <td className="px-4 py-2">{formatUptime(device.uptime)}</td>
                <td className="px-4 py-2">{device.ports}</td>
                <td className="px-4 py-2">{device.protocols}</td>
                <td className="px-4 py-2">{device.bandwidth_usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DeviceInventory;
