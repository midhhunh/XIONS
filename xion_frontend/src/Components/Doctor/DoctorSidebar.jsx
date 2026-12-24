import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import "./DoctorSidebar.css"

function DoctorSidebar({ isOpen, closeSidebar }) {
    // const [isOpen,setIsOpen]=useState(false)
    const menuItems = [
        {
            title: "Dashboard",
            icon: "bi-grid-1x2-fill",
            path: "/doctor-dashboard",
            end: true
        },
        {
            title: "My Appointments",
            icon: "bi-calendar-check",
            path: "/doctor-dashboard/appointments"
        },
        {
            title: "Patient Management",
            icon: "bi-people",
            path: "/doctor-dashboard/patients"
        },
        {
            title: "My Schedule",
            icon: "bi-calendar-week",
            path: "/doctor-dashboard/schedule"
        },
        {
            title: "Leave Management",
            icon: "bi-calendar-x",
            path: "/doctor-dashboard/leaves"
        },
        {
            title: "Prescriptions",
            icon: "bi-prescription2",
            path: "/doctor-dashboard/prescriptions"
        },
        {
            title: "Medical Records",
            icon: "bi-file-earmark-medical",
            path: "/doctor-dashboard/medical-records"
        },
        {
            title: "My Profile",
            icon: "bi-person-circle",
            path: "/doctor-dashboard/profile"
        }
    ];

    return (
        <aside className={`doctor-sidebar ${isOpen ? "open":""}`}>
            {/* Brand */}
            <div className="doctor-sidebar-brand">
                <div className="doctor-brand-logo">
                    <i className="bi bi-heart-pulse-fill"></i>
                </div>

                <div className="doctor-brand-text">
                    <h4>XIONS</h4>
                    <span>HEALTHCARE & WELLNESS</span>
                </div>
            </div>

            {/* Doctor Information */}
            <div className="doctor-sidebar-profile">
                <div className="doctor-sidebar-avatar">
                    <i className="bi bi-person-fill"></i>
                </div>

                <div className="doctor-sidebar-details">
                    <h6>Doctor Name</h6>
                    <span>Medical Professional</span>
                </div>

                <span className="doctor-online-status"></span>
            </div>

            {/* Navigation */}
            <div className="doctor-sidebar-menu">

                <p className="doctor-menu-heading">
                    MAIN MENU
                </p>
                
                <nav>
                    {menuItems.map((item, index) => (
                        <NavLink
                            key={index}
                            to={item.path}
                            end={item.end}
                            onClick={closeSidebar}
                            className={({ isActive }) =>
                                `doctor-nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <i className={`bi ${item.icon}`}></i>
                            <span>{item.title}</span>
                        </NavLink>
                    ))}
                </nav>

            </div>

            {/* Sidebar Footer */}
            <div className="doctor-sidebar-footer">
                <div className="doctor-support-icon">
                    <i className="bi bi-headset"></i>
                </div>

                <div>
                    <h6>Need Help?</h6>
                    <span>Contact XIONS Support</span>
                </div>
            </div>

        </aside>

    )
}

export default DoctorSidebar
