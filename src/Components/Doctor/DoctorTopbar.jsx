import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./DoctorTopbar.css"

function DoctorTopbar() {
    const navigate = useNavigate();
    const [showAccountMenu, setShowAccountMenu] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");

        navigate("/login", { replace: true });
    };
    return (
        <header className="doctor-topbar">

            {/* Left Section */}
            <div className="doctor-topbar-left">

                <div className="doctor-page-heading">
                    <h4>Doctor Dashboard</h4>
                    <p>Welcome back! Here's your healthcare overview.</p>
                </div>

            </div>

            {/* Right Section */}
            <div className="doctor-topbar-right">

                {/* Search */}
                <div className="doctor-topbar-search">
                    <i className="bi bi-search"></i>
                    <input
                        type="text"
                        placeholder="Search patients, appointments..."
                    />
                    <span>⌘ K</span>
                </div>

                {/* Notifications */}
                <button
                    className="doctor-notification-btn"
                    onClick={() => navigate("/doctor-dashboard/notifications")}
                    aria-label="Notifications"
                >
                    <i className="bi bi-bell"></i>
                    <span className="doctor-notification-dot"></span>
                </button>

                {/* Account */}
                <div className="doctor-account-wrapper">

                    <div
                        className="doctor-user-info"
                        onClick={() => setShowAccountMenu(!showAccountMenu)}
                        role="button"
                        aria-expanded={showAccountMenu}
                    >
                        <div className="doctor-user-avatar">
                            <i className="bi bi-person-fill"></i>
                        </div>

                        <div className="doctor-user-details">
                            <h6>Doctor Name</h6>
                            <span>Medical Professional</span>
                        </div>

                        <i className={`bi bi-chevron-down doctor-account-chevron ${showAccountMenu ? "account-chevron-open" : ""
                            }`}></i>
                    </div>

                    {showAccountMenu && (
                        <div className="doctor-account-dropdown">

                            <div className="doctor-dropdown-header">
                                <h6>My Account</h6>
                                <span>Manage your account</span>
                            </div>

                            <button
                                onClick={() => {
                                    navigate("/doctor-dashboard/profile");
                                    setShowAccountMenu(false);
                                }}
                            >
                                <i className="bi bi-person-circle"></i>
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    navigate("/doctor-dashboard/schedule");
                                    setShowAccountMenu(false);
                                }}
                            >
                                <i className="bi bi-calendar-week"></i>
                                My Schedule
                            </button>

                            <div className="doctor-dropdown-divider"></div>

                            <button
                                className="doctor-logout-option"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-box-arrow-right"></i>
                                Logout
                            </button>

                        </div>
                    )}

                </div>

            </div>

        </header>
    )
}

export default DoctorTopbar;
