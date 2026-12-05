import React from 'react'
import { Link } from 'react-router-dom';
import "./PatientSideBar.css"

function PatientSidebar() {
    return (
        <div>
            {/* Sidebar */}
            <aside className="patient-sidebar">

                <div className="patient-brand">
                    <h2>XIONS</h2>
                    <span>HEALTHCARE & WELLNESS</span>
                </div>

                <div className="patient-menu-title">
                    MAIN MENU
                </div>

                <nav className="patient-nav">

                    {/* <a href="#dashboard" className="patient-nav-link active">
                        <i className="bi bi-grid"></i>
                        <span>Dashboard</span>
                    </a> */}

                    <Link to="/patient-dashboard" className="patient-nav-link active">
                        <i className="bi bi-grid"></i>
                        <span>Dashboard</span>
                    </Link>

                    {/* <a href="#appointments" className="patient-nav-link">
                        <i className="bi bi-calendar-check"></i>
                        <span>My Appointments</span>
                    </a> */}

                    <Link to="/patient-dashboard/appointments" className="patient-nav-link">
                        <i className="bi bi-calendar-check"></i>
                        <span>My Appointments</span>
                    </Link>

                    {/* <a href="#doctors" className="patient-nav-link">
                        <i className="bi bi-person-badge"></i>
                        <span>Find Doctors</span>
                    </a> */}

                    <Link to="/patient-dashboard/find-doctors" className="patient-nav-link">
                        <i className="bi bi-person-badge"></i>
                        <span>Find Doctors</span>
                    </Link>

                    {/* <a href="#records" className="patient-nav-link">
                        <i className="bi bi-file-medical"></i>
                        <span>Medical Records</span>
                    </a> */}

                    <Link to="/patient-dashboard/medical-records" className="patient-nav-link">
                        <i className="bi bi-file-medical"></i>
                        <span>Medical Records</span>
                    </Link>

                    {/* <a href="#prescriptions" className="patient-nav-link">
                        <i className="bi bi-capsule"></i>
                        <span>Prescriptions</span>
                    </a> */}

                    <Link to="/patient-dashboard/prescriptions" className="patient-nav-link">
                        <i className="bi bi-capsule"></i>
                        <span>Prescriptions</span>
                    </Link>

                    {/* <a href="#vaccination" className="patient-nav-link">
                        <i className="bi bi-shield-plus"></i>
                        <span>Vaccination</span>
                    </a> */}

                    <Link to="/patient-dashboard/vaccination" className="patient-nav-link">
                        <i className="bi bi-shield-plus"></i>
                        <span>Vaccination</span>
                    </Link>

                    <div className="patient-menu-title">
                        ACCOUNT
                    </div>

                    {/* <a href="#notifications" className="patient-nav-link">
                        <i className="bi bi-bell"></i>
                        <span>Notifications</span>
                    </a> */}

                    <Link to="/patient-dashboard/notifications" className="patient-nav-link">
                        <i className="bi bi-bell"></i>
                        <span>Notifications</span>
                    </Link>

                    {/* <a href="#profile" className="patient-nav-link">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </a> */}

                    <Link to="/patient-dashboard/my-profile" className="patient-nav-link">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </Link>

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
