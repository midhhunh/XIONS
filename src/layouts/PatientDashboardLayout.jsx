import React from 'react'
import PatientSidebar from './PatientSidebar';
import PatientTopBar from './PatientTopBar';
import { Outlet } from 'react-router-dom';
import "./PatientDashboardLayout.css";

function PatientDashboardLayout() {
    return (
        <div className="xions-patient-dashboard">
            <PatientSidebar />

            <main className="patient-main">
                <PatientTopBar />

                <div className="patient-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default PatientDashboardLayout
