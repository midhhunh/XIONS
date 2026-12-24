import React, { useState } from 'react'
import "./HSidebar.css"
import { NavLink } from 'react-router-dom';

function HSidebar() {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        {
            title: "Dashboard",
            icon: "bi-grid-1x2-fill",
            path: "/hospital-dashboard",
            end: true
        },
        {
            title: "Departments",
            icon: "bi-diagram-3",
            path: "/hospital-dashboard/departments"
        },
        {
            title: "Doctors",
            icon: "bi-person-badge",
            path: "/hospital-dashboard/doctors"
        },
        {
            title: "Hospital Staff",
            icon: "bi-people",
            path: "/hospital-dashboard/staff"
        },
        {
            title: "Patients",
            icon: "bi-person-heart",
            path: "/hospital-dashboard/patients"
        },
        {
            title: "Appointments",
            icon: "bi-calendar-check",
            path: "/hospital-dashboard/appointments"
        },
        {
            title: "Doctor Schedules",
            icon: "bi-calendar-week",
            path: "/hospital-dashboard/schedules"
        },
        {
            title: "Leave Management",
            icon: "bi-calendar-x",
            path: "/hospital-dashboard/leaves"
        },
        {
            title: "Reports",
            icon: "bi-file-earmark-bar-graph",
            path: "/hospital-dashboard/reports"
        },
        {
            title: "Notifications",
            icon: "bi-bell",
            path: "/hospital-dashboard/notifications"
        },
        {
            title: "Hospital Profile",
            icon: "bi-hospital",
            path: "/hospital-dashboard/profile"
        }
    ];
    return (
        <>
            {/* Mobile Sidebar Toggle */}
            <button
                type="button"
                className="hospital-mobile-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`}></i>
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="hospital-sidebar-overlay"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`hospital-sidebar ${isOpen ? "show" : ""}`}>

                {/* Brand */}
                <div className="hospital-sidebar-brand">

                    <div className="hospital-brand-logo">
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>

                    <div className="hospital-brand-info">
                        <h3>XIONS</h3>
                        <span>HEALTHCARE & WELLNESS</span>
                    </div>

                </div>

                {/* Hospital Details */}
                <div className="hospital-sidebar-details">
                    <div className="hospital-sidebar-hospital-icon">
                        <i className="bi bi-hospital"></i>
                    </div>

                    <div>
                        <h6>XIONS Hospital</h6>
                        <span>Hospital Administration</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="hospital-sidebar-nav">

                    <span className="hospital-sidebar-section-title">
                        MAIN MENU
                    </span>

                    <div className="hospital-sidebar-menu">

                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    isActive
                                        ? "hospital-nav-link active"
                                        : "hospital-nav-link"
                                }
                            >
                                <i className={`bi ${item.icon}`}></i>
                                <span>{item.title}</span>

                                <i className="bi bi-chevron-right hospital-nav-arrow"></i>
                            </NavLink>
                        ))}

                    </div>

                </nav>

                {/* Sidebar Footer */}
                <div className="hospital-sidebar-footer">

                    <div className="hospital-sidebar-footer-icon">
                        <i className="bi bi-shield-check"></i>
                    </div>

                    <div>
                        <h6>Secure Administration</h6>
                        <span>Authorized access only</span>
                    </div>

                </div>

                <div className="hospital-sidebar-copyright">
                    © 2026 XIONS Healthcare
                </div>

            </aside>
        </>
    )
}

export default HSidebar
