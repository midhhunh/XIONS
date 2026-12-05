import React from 'react'
import DoctorSidebar from './DoctorSidebar';
import DoctorTopbar from './DoctorTopbar';
import { Outlet } from 'react-router-dom';
import "./DoctorDashboardLayout.css"

function DoctorDashboardLayout() {
    return (
        <div className="doctor-dashboard-layout">

        <DoctorSidebar />

        <div className="doctor-main-content">

        <DoctorTopbar />

        <main className="doctor-outlet-content">
            <Outlet />
        </main>
        
        </div>

        </div>
    )
}

export default DoctorDashboardLayout
