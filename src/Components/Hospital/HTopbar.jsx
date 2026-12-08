import React, { useState } from 'react'
import "./HTopbar.css"
import { replace, useNavigate } from 'react-router-dom';

function HTopbar() {
    const [search, setSearch] = useState("");
    const [showProfile, setShowProfile] = useState(false);

    const navigate = useNavigate();

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    const handleProfile = () => {
        setShowProfile(false);
        navigate("/hospital-dashboard/profile");
    };

    const handleNotifications = () => {
        navigate("/hospital-dashboard/notifications");
    };
    return (
        <header className="hospital-topbar">

            {/* Left Section */}
            <div className="hospital-topbar-left">
                <div className="hospital-topbar-heading">
                    <h5>Hospital Administration</h5>
                    <p>Manage your hospital operations efficiently</p>
                </div>
            </div>

            {/* Right Section */}
            <div className="hospital-topbar-right">

                {/* Search */}
                <div className="hospital-topbar-search">
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search anything..."
                        value={search}
                        onChange={handleSearch}
                    />

                    {search && (
                        <button
                            type="button"
                            className="hospital-search-clear"
                            onClick={() => setSearch("")}
                        >
                            <i className="bi bi-x-circle-fill"></i>
                        </button>
                    )}
                </div>

                {/* Notifications */}
                <button
                    type="button"
                    className="hospital-topbar-icon-btn"
                    onClick={handleNotifications}
                    title="Notifications"
                >
                    <i className="bi bi-bell"></i>
                    <span className="hospital-notification-dot"></span>
                </button>

                {/* Profile Dropdown */}
                <div className="hospital-topbar-profile-wrapper">

                    <button
                        type="button"
                        className="hospital-topbar-profile"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <div className="hospital-admin-avatar">
                            <i className="bi bi-person-fill"></i>
                        </div>

                        <div className="hospital-admin-info">
                            <h6>Hospital Admin</h6>
                            <span>Administrator</span>
                        </div>

                        <i className={`bi bi-chevron-down hospital-profile-arrow ${showProfile ? "rotate" : ""}`}></i>
                    </button>

                    {showProfile && (
                        <div className="hospital-profile-dropdown">

                            <div className="hospital-dropdown-header">
                                <div className="hospital-admin-avatar">
                                    <i className="bi bi-person-fill"></i>
                                </div>

                                <div>
                                    <h6>Hospital Admin</h6>
                                    <span>XIONS Hospital</span>
                                </div>
                            </div>

                            <div className="hospital-dropdown-divider"></div>

                            <button
                                type="button"
                                onClick={handleProfile}
                            >
                                <i className="bi bi-person-circle"></i>
                                My Profile
                            </button>

                            <button
                                type="button"
                                className="hospital-logout-btn"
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

export default HTopbar
