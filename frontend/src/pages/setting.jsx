import { useState } from "react";

const SettingsOverview = () => {
    const [snmpEnabled, setSnmpEnabled] = useState(true);
    const [pollingInterval, setPollingInterval] = useState(30);
    const [snmpCredentials, setSnmpCredentials] = useState({
        username: "Admin",
        authProtocol: "SHA",
        privProtocol: "AES",
    });

    const [role, setRole] = useState("Viewer");
    const [users, setUsers] = useState([
        { id: 1, name: "John Doe", role: "Admin" },
        { id: 2, name: "Jane Smith", role: "Viewer" },
    ]);

    const handleAddUser = () => {
        const newUser = { id: users.length + 1, name: "New User", role: "Viewer" };
        setUsers([...users, newUser]);
    };

    const handleRoleChange = (id, newRole) => {
        setUsers(
            users.map((user) => (user.id === id ? { ...user, role: newRole } : user))
        );
    };

    return (
        <div className="flex flex-col gap-y-4">
            <h1 className="title">Settings Overview</h1>

            {/* Top Bar: Settings Options */}
            <div className="flex items-center justify-start gap-x-4 p-4 bg-slate-100 rounded-lg shadow-sm dark:bg-slate-950">
                {["SNMP Settings", "Polling Intervals", "Role Management"].map((option) => (
                    <button
                        key={option}
                        className="px-4 py-2 rounded-lg font-medium bg-slate-200 text-slate-800 hover:bg-blue-100 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-blue-500"
                    >
                        {option}
                    </button>
                ))}
            </div>

            {/* SNMP Settings Section */}
            <div className="p-4 bg-slate-100 rounded-lg shadow-sm dark:bg-slate-950">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    SNMP Settings
                </h2>
                <div className="flex flex-col gap-y-4 mt-4">
                    <div className="flex items-center gap-x-4">
                        <label className="text-slate-900 dark:text-slate-50">Enable SNMP Polling:</label>
                        <input
                            type="checkbox"
                            checked={snmpEnabled}
                            onChange={(e) => setSnmpEnabled(e.target.checked)}
                            className="h-6 w-6 text-blue-500 dark:text-blue-600"
                        />
                    </div>
                    <div className="flex items-center gap-x-4">
                        <label className="text-slate-900 dark:text-slate-50">Polling Interval:</label>
                        <input
                            type="number"
                            value={pollingInterval}
                            onChange={(e) => setPollingInterval(Number(e.target.value))}
                            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
                        />
                        <span className="text-slate-900 dark:text-slate-50">seconds</span>
                    </div>
                    <div>
                        <label className="block text-slate-900 dark:text-slate-50 mb-2">
                            SNMPv3 Credentials:
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                            <input
                                type="text"
                                value={snmpCredentials.username}
                                onChange={(e) =>
                                    setSnmpCredentials({ ...snmpCredentials, username: e.target.value })
                                }
                                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
                                placeholder="Username"
                            />
                            <select
                                value={snmpCredentials.authProtocol}
                                onChange={(e) =>
                                    setSnmpCredentials({ ...snmpCredentials, authProtocol: e.target.value })
                                }
                                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
                            >
                                <option value="SHA">SHA</option>
                                <option value="MD5">MD5</option>
                            </select>
                            <select
                                value={snmpCredentials.privProtocol}
                                onChange={(e) =>
                                    setSnmpCredentials({ ...snmpCredentials, privProtocol: e.target.value })
                                }
                                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
                            >
                                <option value="AES">AES</option>
                                <option value="DES">DES</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Role Management Section */}
            <div className="p-4 bg-slate-100 rounded-lg shadow-sm dark:bg-slate-950">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    Role Management
                </h2>
                <div className="flex flex-col gap-y-4 mt-4">
                    <button
                        onClick={handleAddUser}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
                    >
                        Add User
                    </button>
                    <table className="table-auto w-full text-left text-slate-900 dark:text-slate-50">
                        <thead className="bg-slate-200 dark:bg-slate-800">
                            <tr>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Role</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-b dark:border-slate-800">
                                    <td className="px-4 py-2">{user.name}</td>
                                    <td className="px-4 py-2">
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50"
                                        >
                                            <option value="Viewer">Viewer</option>
                                            <option value="Editor">Editor</option>
                                            <option value="Admin">Admin</option>
                                        </select>
                                    </td>
                                    <td className="px-4 py-2">
                                        <button
                                            onClick={() =>
                                                setUsers(users.filter((u) => u.id !== user.id))
                                            }
                                            className="text-red-500 hover:underline"
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SettingsOverview;