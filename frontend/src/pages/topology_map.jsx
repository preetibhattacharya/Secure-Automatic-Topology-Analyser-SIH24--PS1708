import { useState, useEffect } from "react";
import { Package, Users, Network, TrendingUp, Plus, Minus } from "lucide-react";
import { Footer } from "@/layouts/footer";

// Sample devices and connections (replace with actual data source)
const devices = [
    { id: 1, name: "R1", layer: "CORE", status: "ACTIVE", x: "10%", y: "10%" },
    { id: 2, name: "Dist Switch1", layer: "DISTRIBUTION", status: "ACTIVE", x: "40%", y: "20%" },
    { id: 3, name: "Access Switch1", layer: "ACCESS", status: "ACTIVE", x: "70%", y: "30%" },
    { id: 4, name: "R2", layer: "CORE", status: "ACTIVE", x: "5%", y: "80%" },
    { id: 5, name: "R3", layer: "DISTRIBUTION", status: "ACTIVE", x: "55%", y: "80%" },
    { id: 6, name: "IOU1", layer: "ROUTER", status: "ACTIVE", x: "20%", y: "50%" },
    { id: 7, name: "IOU2", layer: "ROUTER", status: "ACTIVE", x: "50%", y: "50%" },
    { id: 8, name: "Access Switch2", layer: "ACCESS", status: "ACTIVE", x: "80%", y: "50%" },
    { id: 9, name: "R4", layer: "DISTRIBUTION", status: "ACTIVE", x: "30%", y: "70%" },
    { id: 10, name: "Dist Switch2", layer: "DISTRIBUTION", status: "ACTIVE", x: "10%", y: "60%" },
    { id: 11, name: "Access Switch3", layer: "ACCESS", status: "ACTIVE", x: "50%", y: "60%" },
    { id: 12, name: "Access Switch4", layer: "ACCESS", status: "ACTIVE", x: "70%", y: "60%" },
];

const connections = [
    { source: 1, target: 4, status: "VERIFIED" },
    { source: 1, target: 6, status: "VERIFIED" },
    { source: 4, target: 7, status: "VERIFIED" },
    { source: 7, target: 6, status: "VERIFIED" },
    { source: 6, target: 5, status: "VERIFIED" },
    { source: 7, target: 9, status: "VERIFIED" },
    { source: 5, target: 2, status: "VERIFIED" },
    { source: 9, target: 10, status: "VERIFIED" },
    { source: 10, target: 11, status: "VERIFIED" },
    { source: 10, target: 12, status: "VERIFIED" },
    { source: 2, target: 3, status: "VERIFIED" },
    { source: 2, target: 8, status: "VERIFIED" },


    
];

const TopologyMap = () => {
    const [devicePositions, setDevicePositions] = useState(devices);
    const [connectionList, setConnectionList] = useState(connections);
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [connectionStart, setConnectionStart] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleRemoveDevice = (deviceId) => {
        setDevicePositions(prev => prev.filter(d => d.id !== deviceId));
        setConnectionList(prev => prev.filter(c => c.source !== deviceId && c.target !== deviceId));
    };

    const handleAddDevice = (e) => {
        if (isConnecting) return; // Don't add device while in connection mode

        const container = e.currentTarget;
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        const newDevice = {
            id: Date.now(),
            name: `Device ${devicePositions.length + 1}`,
            layer: "NEW",
            status: "ACTIVE",
            x: `${x}%`,
            y: `${y}%`
        };

        setDevicePositions(prev => [...prev, newDevice]);
    };

    const handleDeviceClick = (e, device) => {
        e.stopPropagation();
        setSelectedDevice(device);
    };

    const handleMouseDown = (e, device) => {
        e.preventDefault();
        setSelectedDevice(device);
        setIsDragging(true);
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !selectedDevice) return;

        const container = e.currentTarget;
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setDevicePositions(prev => prev.map(device => 
            device.id === selectedDevice.id 
                ? { ...device, x: `${x}%`, y: `${y}%` }
                : device
        ));
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        setSelectedDevice(null);
    };

    const handleMouseMoveWhileConnecting = (e) => {
        if (isConnecting && connectionStart) {
            const container = e.currentTarget;
            const rect = container.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setMousePosition({ x: `${x}%`, y: `${y}%` });
        }

        if (isDragging && selectedDevice) {
            handleMouseMove(e);
        }
    };

    return (
        <div className="flex flex-col gap-y-4">
            <h1 className="title">Topology Map</h1>

            <div className="flex gap-x-4 p-4">
                <button 
                    className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600"
                    onClick={handleAddDevice}
                >
                    <Plus size={18} /> Add Device
                </button>
                <button 
                    className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600"
                    onClick={() => handleRemoveDevice(selectedDevice?.id)}
                    disabled={!selectedDevice}
                >
                    <Minus size={18} /> Remove Device
                </button>
            </div>

            <div className="relative bg-slate-100 dark:bg-slate-900 h-[500px] w-full rounded-lg shadow-md topology-container"
                onMouseMove={handleMouseMoveWhileConnecting}
                onMouseUp={handleMouseUp}
                onMouseLeave={() => {
                    handleMouseUp();
                    if (isConnecting) {
                        setIsConnecting(false);
                        setConnectionStart(null);
                    }
                }}
                onClick={handleAddDevice}
            >
                {/* Connections */}
                {connectionList.map((connection, index) => {
                    const source = devicePositions.find(d => d.id === connection.source);
                    const target = devicePositions.find(d => d.id === connection.target);

                    if (!source || !target) return null;

                    return (
                        <svg
                            key={index}
                            className="absolute w-full h-full pointer-events-none"
                            style={{ zIndex: 1 }}
                        >
                            <line
                                x1={source.x}
                                y1={source.y}
                                x2={target.x}
                                y2={target.y}
                                stroke={connection.status === "VERIFIED" ? "#22c55e" : "#ef4444"}
                                strokeWidth="2"
                                strokeDasharray={connection.status === "VERIFIED" ? "none" : "5,5"}
                                className="connection-line"
                            />
                            <circle
                                cx={target.x}
                                cy={target.y}
                                r="3"
                                fill={connection.status === "VERIFIED" ? "#22c55e" : "#ef4444"}
                            />
                        </svg>
                    );
                })}

                {/* Temporary Connection Line */}
                {isConnecting && connectionStart && (
                    <svg
                        className="absolute w-full h-full pointer-events-none"
                        style={{ zIndex: 1 }}
                    >
                        <line
                            x1={connectionStart.x}
                            y1={connectionStart.y}
                            x2={mousePosition.x}
                            y2={mousePosition.y}
                            stroke="#3b82f6"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                            className="temporary-connection"
                        />
                    </svg>
                )}

                {/* Devices */}
                {devicePositions.map((device) => (
                    <div
                        key={device.id}
                        onClick={(e) => handleDeviceClick(e, device)}
                        onMouseDown={(e) => !isConnecting && handleMouseDown(e, device)}
                        className={`absolute device-node ${selectedDevice?.id === device.id ? 'dragging' : ''} ${connectionStart?.id === device.id ? 'connecting' : ''} ${isConnecting ? 'connectable' : ''}`}
                        style={{
                            top: device.y,
                            left: device.x,
                            transform: 'translate(-50%, -50%)',
                            zIndex: selectedDevice?.id === device.id ? 1000 : 2,
                        }}
                    >
                        <div className={`device-status ${device.status === 'ACTIVE' ? 'bg-green-500' : 'bg-red-500'}`}>
                            <Package
                                size={32}
                                className="text-white"
                            />
                            <p className="device-label text-white">{device.name}</p>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveDevice(device.id);
                                }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                            >
                                ×
                            </button>
                        </div>
                        {selectedDevice?.id === device.id && (
                            <div className="device-details bg-white p-2 absolute top-20 left-0 transform -translate-x-1/2 shadow-lg rounded-md">
                                <p><strong>Status:</strong> {device.status}</p>
                                <p><strong>Layer:</strong> {device.layer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <Footer />
        </div>
    );
};

export default TopologyMap;
