import React from 'react'
import {  NavLink } from 'react-router-dom';
import "./PatientSideBar.css"

function PatientSidebar({isOpen,closeSidebar}) {
    return (
        <div>
            {/* Sidebar */}
            <aside className={`patient-sidebar ${isOpen ? "open":""}`}>

                <div className="patient-brand">
                    <h2>XIONS</h2>
                    <span>HEALTHCARE & WELLNESS</span>
                </div>

                <div className="patient-menu-title">
                    MAIN MENU
                </div>

                <nav className="patient-nav">

                    <NavLink
                        to="/patient-dashboard"
                        end
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-grid"></i>
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/appointments"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-calendar-check"></i>
                        <span>My Appointments</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/find-doctors"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-person-badge"></i>
                        <span>Find Doctors</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/medical-records"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-file-medical"></i>
                        <span>Medical Records</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/prescriptions"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-capsule"></i>
                        <span>Prescriptions</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/vaccination"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-shield-plus"></i>
                        <span>Vaccination</span>
                    </NavLink>

                    <div className="patient-menu-title">
                        ACCOUNT
                    </div>

                    <NavLink
                        to="/patient-dashboard/notifications"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-bell"></i>
                        <span>Notifications</span>
                    </NavLink>

                    <NavLink
                        to="/patient-dashboard/my-profile"
                        onClick={closeSidebar}
                        className={({ isActive }) => isActive ? "patient-nav-link active" : "patient-nav-link"}
                    >
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </NavLink>

                </nav>

                <div className="patient-sidebar-bottom">
                    <div className="patient-help-icon">
                        <i className="bi bi-headset"></i>
                    </div>
                    <h6>Need Help?</h6>
                    <p>Contact our support team for assistance.</p>
                    <button type="button">Contact Support</button>
                </div>

            </aside>
        </div>
    )
}

export default PatientSidebar;
