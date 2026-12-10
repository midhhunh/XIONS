import React, { useState } from 'react'
import DoctorSidebar from './DoctorSidebar';
import DoctorTopbar from './DoctorTopbar';
import { Outlet } from 'react-router-dom';
import "./DoctorDashboardLayout.css"

function DoctorDashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleToggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };
    return (
        <div className="doctor-dashboard-layout">

            <DoctorSidebar
                isOpen={sidebarOpen}
                closeSidebar={closeSidebar}
            />

            {sidebarOpen && (
                <div
                    className="doctor-sidebar-overlay"
                    onClick={closeSidebar}
                ></div>
            )}

            <div className="doctor-main-content">

                <DoctorTopbar
                    onToggleSidebar={handleToggleSidebar}
                />

                <main className="doctor-outlet-content">
                    <Outlet />
                </main>

            </div>

        </div>
    )
}

export default DoctorDashboardLayout
