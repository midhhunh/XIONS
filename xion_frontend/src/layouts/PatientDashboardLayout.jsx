import React, { useState } from 'react'
import PatientSidebar from './PatientSidebar';
import PatientTopBar from './PatientTopBar';
import { Outlet } from 'react-router-dom';
import "./PatientDashboardLayout.css";

function PatientDashboardLayout() {
    const [sidebarOpen,setSidebarOpen]=useState(false);


    const handleToggleSidebar=()=>{
        setSidebarOpen(prev=>!prev)
    };

    const closeSidebar=()=>{
        setSidebarOpen(false);
    };
    return (
        <div className="xions-patient-dashboard">
            <PatientSidebar 
            isOpen={sidebarOpen}
            closeSidebar={closeSidebar}
            />

            {sidebarOpen &&(
                <div 
                    className="patient-sidebar-overlay"
                    onClick={closeSidebar}
                ></div>
            )}

            <main className="patient-main">
                <PatientTopBar 
                    onToggleSidebar={handleToggleSidebar}
                />

                <div className="patient-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default PatientDashboardLayout
