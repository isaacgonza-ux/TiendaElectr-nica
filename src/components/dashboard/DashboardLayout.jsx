import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-grow-1 main-content">
        <Topbar onToggleSidebar={() => setSidebarOpen((s) => !s)} />

        {sidebarOpen && (
          <div className="sidebar-overlay show" onClick={() => setSidebarOpen(false)} />
        )}

        <div className="dashboard-container">
          {children}
        </div>
      </div>
    </div>
  );
}
