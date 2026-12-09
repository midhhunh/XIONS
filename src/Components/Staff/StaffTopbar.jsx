import React, { useState } from 'react'
import "./StaffTopbar.css"
import { useNavigate } from 'react-router-dom';

function StaffTopbar() {
    const [showProfile, setShowProfile] = useState(false);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const value = search.trim().toLowerCase();

        if (!value) return; 

        if (value.includes('register')) {
            navigate('/staff-dashboard/register-patient');
        } else if (value.includes('patient')) {
            navigate('/staff-dashboard/patients')
        } else if (value.includes('appointment')) {
            navigate('/staff-dashboard/appointments')
        } else if (value.includes('doctor')) {
            navigate('/staff-dashboard/doctors')
        } else if (value.includes('schedule')) {
            navigate('/staff-dashboard/schedules')
        } else if (value.includes('notification')) {
            navigate('/staff-dashboard/notifications')
        } else if (value.includes('profile')) {
            navigate('/staff-dashboard/profile')
        }
        setSearch('');
    };
    const handleLogout = () => {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <header className="staff-topbar">

            {/* Left Section */}
            <div className="staff-topbar-left">
                <div className="staff-topbar-heading">
                    <h4>Staff Dashboard</h4>
                    <p>Welcome back! Manage your hospital activities.</p>
                </div>
            </div>

            {/* Right Section */}
            <div className="staff-topbar-right">

                {/* Search */}
                <form className="staff-topbar-search" onSubmit={handleSearch}>
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search patients, appointments..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>

                {/* Notifications */}
                <button
                    className="staff-topbar-icon-btn"
                    onClick={() => navigate('/staff-dashboard/notifications')}
                    title="Notifications"
                >
                    <i className="bi bi-bell"></i>
                    <span className="staff-notification-dot"></span>
                </button>

                {/* Profile */}
                <div className="staff-topbar-profile-wrapper">

                    <button
                        className="staff-topbar-profile"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <div className="staff-topbar-avatar">
                            <i className="bi bi-person-fill"></i>
                        </div>

                        <div className="staff-topbar-profile-info">
                            <h6>Hospital Staff</h6>
                            <span>Staff Member</span>
                        </div>

                        <i className={`bi bi-chevron-down staff-profile-arrow ${showProfile ? 'rotate' : ''}`}></i>
                    </button>

                    {showProfile && (
                        <div className="staff-profile-dropdown">

                            <div className="staff-dropdown-header">
                                <div className="staff-dropdown-avatar">
                                    <i className="bi bi-person-fill"></i>
                                </div>

                                <div>
                                    <h6>Hospital Staff</h6>
                                    <span>Staff Member</span>
                                </div>
                            </div>

                            <div className="staff-dropdown-divider"></div>

                            <button
                                onClick={() => {
                                    navigate('/staff-dashboard/profile');
                                    setShowProfile(false);
                                }}
                            >
                                <i className="bi bi-person-circle"></i>
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    navigate('/staff-dashboard/notifications');
                                    setShowProfile(false);
                                }}
                            >
                                <i className="bi bi-bell"></i>
                                Notifications
                            </button>

                            <div className="staff-dropdown-divider"></div>

                            <button className="staff-logout-btn" onClick={handleLogout}>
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

export default StaffTopbar
