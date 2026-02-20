import React, { useState } from "react";
import Sidebar from "../../components/dashboard/Sidebar";
import StatsCards from "../../components/dashboard/StatsCards";
import QuickActions from "../../components/dashboard/QuickActions";
import Topbar from "../../components/dashboard/Topbar";
import "../../style/Dashboard.css";

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <div className="d-flex">

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* CONTENEDOR PRINCIPAL */}
            <div className="flex-grow-1 main-content">

                <Topbar onToggleSidebar={() => setSidebarOpen(prev => !prev)} />

                {/* Overlay para cerrar sidebar en móvil */}
                {sidebarOpen && (
                    <div className="sidebar-overlay show" onClick={() => setSidebarOpen(false)} />
                )}

                <div className="dashboard-container">
                    <h2>Dashboard</h2>
                    <p>Resumen de las actividades diarias</p>

                    <StatsCards />
                    <QuickActions />
                </div>

            </div>
        </div>
    );
}
