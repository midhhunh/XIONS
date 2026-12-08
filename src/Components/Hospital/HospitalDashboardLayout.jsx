import React from 'react'
import "./HospitalDashboardLayout.css"
import HSidebar from "./HSidebar"
import HTopbar from "./HTopbar"
import { Outlet } from 'react-router-dom';

function HospitalDashboardLayout() {

    return (
        <div className="hospital-dashboard-layout">

            <HSidebar />

            <div className="hospital-main-content">

                <HTopbar />

                <main className="hospital-outlet-content">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default HospitalDashboardLayout
