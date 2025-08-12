import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { ThemeProvider } from "@/contexts/theme-context";

import Layout from "@/routes/layout";
import DashboardPage from "@/routes/dashboard/page";
import DeviceInventory from "./pages/device_inventory";
import TrafficAnalytics from "./pages/traffic_analytics";
import AlertLogs from "./pages/alerts_logs";
import SettingsOverview from "./pages/setting";
import DeviceOverview from "./pages/device_details";
import SecurityOverview from "./pages/security_overview";

function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <DashboardPage />,
                }, 
                {
                    path: "analytics",
                    element: <DeviceInventory />,
                },
                {
                    path: "/traffic-analytics",
    element: <TrafficAnalytics />,
                },
                {
                    path: "alerts-logs",
                    element: <AlertLogs />,
                },
                {
                    path: "device-overview",
                    element: <DeviceOverview />,
                },
                {
                    path: "settings",
                    element: <SettingsOverview />,
                },
                {
                    path: "security-overview",
                    element: <SecurityOverview />,
                },
                {
                    path: "verified-customers",
                    element: <h1 className="title">Verified Customers</h1>,
                },
                {
                    path: "products",
                    element: <h1 className="title">Products</h1>,
                },
                {
                    path: "new-product",
                    element: <h1 className="title">New Product</h1>,
                },
                {
                    path: "inventory",
                    element: <h1 className="title">Inventory</h1>,
                },
                {
                    path: "settings",
                    element: <h1 className="title">Settings</h1>,
                },
            ],
        },
    ]);

    return (
        <ThemeProvider storageKey="theme">
            <RouterProvider router={router} />
        </ThemeProvider>
    );
}

export default App;
