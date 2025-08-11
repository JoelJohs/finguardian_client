// src/layouts/UserLayout.tsx
import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import MobileNav from "../components/MobileNav";
import { useState } from "react";

const UserLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            {/* Sidebar desktop */}
            <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

            {/* Overlay móvil */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Contenido principal */}
            <div className="flex-1 flex flex-col">
                <MobileNav onToggle={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default UserLayout;
