import React from 'react'
import StaffSidebar from './StaffSidebar';
import StaffTopbar from './StaffTopbar';
import { Outlet } from 'react-router-dom';
import "./StaffDashboardLayout.css"

function StaffDashboardLayout() {
    return (
        <div className="staff-dashboard-layout">

            <StaffSidebar />

            <div className="staff-main-content">

                <StaffTopbar />

                <main className="staff-outlet-content">
                    <Outlet />
                </main>

            </div>

        </div>
    )
}

export default StaffDashboardLayout
