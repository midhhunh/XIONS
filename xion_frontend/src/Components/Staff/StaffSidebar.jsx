import React, { useState } from 'react'
import "./StaffSidebar.css"
import { NavLink } from 'react-router-dom';

function StaffSidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuItems = [
        {
            title: 'Dashboard',
            icon: 'bi-grid-1x2-fill',
            path: '/staff-dashboard',
            end: true
        },
        {
            title: 'Patient Registration',
            icon: 'bi-person-plus',
            path: '/staff-dashboard/register-patient'
        },
        {
            title: 'Patient Management',
            icon: 'bi-people',
            path: '/staff-dashboard/patients'
        },
        {
            title: 'Appointments',
            icon: 'bi-calendar-check',
            path: '/staff-dashboard/appointments'
        },
        {
            title: 'Doctor Directory',
            icon: 'bi-person-badge',
            path: '/staff-dashboard/doctors'
        },
        {
            title: 'Doctor Schedules',
            icon: 'bi-calendar-week',
            path: '/staff-dashboard/schedules'
        },
        {
            title: 'Notifications',
            icon: 'bi-bell',
            path: '/staff-dashboard/notifications'
        },
        {
            title: 'My Profile',
            icon: 'bi-person-circle',
            path: '/staff-dashboard/profile'
        }
    ];
    const closeSidebar = () => {
        setIsOpen(false);
    };
    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                className="staff-sidebar-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle sidebar"
            >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="staff-sidebar-overlay"
                    onClick={closeSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`staff-sidebar ${isOpen ? 'staff-sidebar-open' : ''}`}>

                {/* Brand */}
                <div className="staff-sidebar-brand">
                    <div className="staff-brand-logo">
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>

                    <div className="staff-brand-details">
                        <h3>XIONS</h3>
                        <span>HEALTHCARE & WELLNESS</span>
                    </div>
                </div>

                {/* Staff Information */}
                <div className="staff-sidebar-user">
                    <div className="staff-sidebar-user-icon">
                        <i className="bi bi-person-fill"></i>
                    </div>

                    <div className="staff-sidebar-user-info">
                        <h6>Hospital Staff</h6>
                        <span>Staff Dashboard</span>
                    </div>
                </div>

                {/* Navigation */}
                <div className="staff-sidebar-menu">
                    <p className="staff-sidebar-heading">MAIN MENU</p>

                    <nav>
                        {menuItems.map((item, index) => (
                            <NavLink
                                key={index}
                                to={item.path}
                                end={item.end}
                                onClick={closeSidebar}
                                className={({ isActive }) =>
                                    `staff-sidebar-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <i className={`bi ${item.icon}`}></i>
                                <span>{item.title}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* Sidebar Footer */}
                <div className="staff-sidebar-footer">
                    <div className="staff-sidebar-footer-icon">
                        <i className="bi bi-shield-check"></i>
                    </div>

                    <div>
                        <h6>Secure Healthcare</h6>
                        <span>Staff Access Portal</span>
                    </div>
                </div>

            </aside>
        </>
    )
}

export default StaffSidebar
