import React from 'react'
import "./PatientDashboard.css"
import { Link } from 'react-router-dom';

export default function PatientDashboard() {
    return (

        <div className="xions-patient-dashboard">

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

                    <a href="#dashboard" className="patient-nav-link active">
                        <i className="bi bi-grid"></i>
                        <span>Dashboard</span>
                    </a>

                    {/* <a href="#appointments" className="patient-nav-link">
                        <i className="bi bi-calendar-check"></i>
                        <span>My Appointments</span>
                    </a> */}

                    <Link to="/patient-dashboard/appointments" className="patient-nav-link">
                        <i className="bi bi-calendar-check"></i>
                        <span>My Appointments</span>
                    </Link>

                    <a href="#doctors" className="patient-nav-link">
                        <i className="bi bi-person-badge"></i>
                        <span>Find Doctors</span>
                    </a>

                    <a href="#records" className="patient-nav-link">
                        <i className="bi bi-file-medical"></i>
                        <span>Medical Records</span>
                    </a>

                    <a href="#prescriptions" className="patient-nav-link">
                        <i className="bi bi-capsule"></i>
                        <span>Prescriptions</span>
                    </a>

                    <a href="#vaccination" className="patient-nav-link">
                        <i className="bi bi-shield-plus"></i>
                        <span>Vaccination</span>
                    </a>

                    <div className="patient-menu-title">
                        ACCOUNT
                    </div>

                    <a href="#notifications" className="patient-nav-link">
                        <i className="bi bi-bell"></i>
                        <span>Notifications</span>
                    </a>

                    <a href="#profile" className="patient-nav-link">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </a>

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

            {/* Main Content */}
            <main className="patient-main">

                {/* Top Navbar */}
                <header className="patient-topbar">

                    <div>
                        <h5>Patient Portal</h5>
                        <p>Manage your healthcare journey</p>
                    </div>

                    <div className="patient-top-actions">

                        <button className="patient-notification-btn" type="button">
                            <i className="bi bi-bell"></i>
                            <span></span>
                        </button>

                        <div className="patient-user-info">
                            <div className="patient-avatar">P</div>
                            <div>
                                <h6>Patient Name</h6>
                                <span>Patient Account</span>
                            </div>
                            <i className="bi bi-chevron-down"></i>
                        </div>

                    </div>

                </header>

                {/* Dashboard Content */}
                <div className="patient-content">

                    {/* Welcome Section */}
                    <section className="patient-welcome">
                        <div>
                            <span className="patient-welcome-label">
                                WELCOME TO XIONS
                            </span>
                            <h1>Your Health, <span>Our Priority.</span></h1>
                            <p>
                                Take control of your healthcare with easy access
                                to appointments, medical records and more.
                            </p>
                            <button type="button" className="patient-book-btn">
                                <i className="bi bi-calendar-plus"></i>
                                Book an Appointment
                            </button>
                        </div>

                        <div className="patient-welcome-icon">
                            <i className="bi bi-heart-pulse"></i>
                            <span className="welcome-plus">+</span>
                        </div>
                    </section>

                    {/* Statistics */}
                    <section className="patient-stats">

                        <div className="patient-stat-card">
                            <div className="stat-icon red">
                                <i className="bi bi-calendar-check"></i>
                            </div>
                            <div>
                                <span>Total Appointments</span>
                                <h3>08</h3>
                                <small>Appointments booked</small>
                            </div>
                        </div>

                        <div className="patient-stat-card">
                            <div className="stat-icon green">
                                <i className="bi bi-file-medical"></i>
                            </div>
                            <div>
                                <span>Medical Records</span>
                                <h3>12</h3>
                                <small>Available records</small>
                            </div>
                        </div>

                        <div className="patient-stat-card">
                            <div className="stat-icon blue">
                                <i className="bi bi-shield-check"></i>
                            </div>
                            <div>
                                <span>Vaccinations</span>
                                <h3>05</h3>
                                <small>Completed doses</small>
                            </div>
                        </div>

                        <div className="patient-stat-card">
                            <div className="stat-icon orange">
                                <i className="bi bi-prescription2"></i>
                            </div>
                            <div>
                                <span>Prescriptions</span>
                                <h3>04</h3>
                                <small>Prescriptions available</small>
                            </div>
                        </div>

                    </section>

                    {/* Main Grid */}
                    <section className="patient-dashboard-grid">

                        {/* Upcoming Appointment */}
                        <div className="patient-panel appointment-panel">
                            <div className="patient-panel-heading">
                                <div>
                                    <h4>Upcoming Appointment</h4>
                                    <p>Your next scheduled visit</p>
                                </div>
                                <a href="#appointments">View All</a>
                            </div>

                            <div className="appointment-details">
                                <div className="appointment-date">
                                    <span>DEC</span>
                                    <h2>08</h2>
                                    <small>2026</small>
                                </div>

                                <div className="appointment-info">
                                    <span className="appointment-status">
                                        <i className="bi bi-circle-fill"></i>
                                        Confirmed
                                    </span>
                                    <h5>Dr. Doctor Name</h5>
                                    <p>Cardiology Department</p>

                                    <div className="appointment-meta">
                                        <span>
                                            <i className="bi bi-clock"></i>
                                            10:30 AM
                                        </span>
                                        <span>
                                            <i className="bi bi-geo-alt"></i>
                                            Hospital
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="appointment-footer">
                                <span>Appointment ID: #XNS001</span>
                                <button type="button">View Details</button>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="patient-panel quick-actions-panel">
                            <div className="patient-panel-heading">
                                <div>
                                    <h4>Quick Actions</h4>
                                    <p>Access healthcare services</p>
                                </div>
                            </div>

                            <div className="quick-action-list">

                                <a href="#doctors">
                                    <div className="quick-action-icon">
                                        <i className="bi bi-person-plus"></i>
                                    </div>
                                    <div>
                                        <h6>Find a Doctor</h6>
                                        <span>Explore specialists</span>
                                    </div>
                                    <i className="bi bi-arrow-up-right"></i>
                                </a>

                                <a href="#appointments">
                                    <div className="quick-action-icon">
                                        <i className="bi bi-calendar-plus"></i>
                                    </div>
                                    <div>
                                        <h6>Book Appointment</h6>
                                        <span>Schedule a visit</span>
                                    </div>
                                    <i className="bi bi-arrow-up-right"></i>
                                </a>

                                <a href="#vaccination">
                                    <div className="quick-action-icon">
                                        <i className="bi bi-shield-plus"></i>
                                    </div>
                                    <div>
                                        <h6>Book Vaccination</h6>
                                        <span>Schedule a vaccine dose</span>
                                    </div>
                                    <i className="bi bi-arrow-up-right"></i>
                                </a>

                            </div>
                        </div>

                    </section>

                    {/* Bottom Grid */}
                    <section className="patient-dashboard-grid bottom-grid">

                        <div className="patient-panel">
                            <div className="patient-panel-heading">
                                <div>
                                    <h4>Vaccination Overview</h4>
                                    <p>Keep track of your vaccinations</p>
                                </div>
                                <a href="#vaccination">View All</a>
                            </div>

                            <div className="vaccination-reminder">
                                <div className="vaccination-reminder-icon">
                                    <i className="bi bi-shield-plus"></i>
                                </div>
                                <div>
                                    <span>UPCOMING VACCINATION</span>
                                    <h5>Next Dose Reminder</h5>
                                    <p>Check your vaccination schedule.</p>
                                </div>
                            </div>

                            <button className="vaccination-book-btn" type="button">
                                Book Vaccination
                                <i className="bi bi-arrow-right"></i>
                            </button>
                        </div>

                        <div className="patient-panel">
                            <div className="patient-panel-heading">
                                <div>
                                    <h4>Recent Activity</h4>
                                    <p>Your recent healthcare updates</p>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="activity-icon">
                                    <i className="bi bi-calendar-check"></i>
                                </div>
                                <div>
                                    <h6>Appointment Confirmed</h6>
                                    <span>Your appointment has been confirmed.</span>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="activity-icon">
                                    <i className="bi bi-file-medical"></i>
                                </div>
                                <div>
                                    <h6>Medical Record Updated</h6>
                                    <span>A new medical record is available.</span>
                                </div>
                            </div>

                        </div>

                    </section>

                    <footer className="patient-footer">
                        © 2026 XIONS Healthcare & Wellness. All rights reserved.
                    </footer>

                </div>
            </main>
        </div>
    )
}
