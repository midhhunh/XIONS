import React, { useState } from 'react'
import "./HTopbar.css"
import { replace, useNavigate } from 'react-router-dom';
import axios from 'axios';

function HTopbar() {
    const [search, setSearch] = useState("");
    const [showProfile, setShowProfile] = useState(false);

    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const value = search.trim().toLowerCase();

        if (!value) return;

        if (value.includes(("doctor"))) {
            navigate("/hospital-dashboard/doctors");
        }
        else if (value.includes(("patient"))) {
            navigate("/hospital-dashboard/patients");
        }
        else if (value.includes(("staff"))) {
            navigate("/hospital-dashboard/staff");
        }
        else if (value.includes(("appointment"))) {
            navigate("/hospital-dashboard/appointments");
        }
        else if (value.includes(("department"))) {
            navigate("/hospital-dashboard/departments");
        }
        else if (value.includes(("schedule"))) {
            navigate("/hospital-dashboard/schedules");
        }
        else if (value.includes(("leave"))) {
            navigate("/hospital-dashboard/leaves");
        }
        else if (value.includes(("report"))) {
            navigate("/hospital-dashboard/reports");
        }
        else if (value.includes(("notification"))) {
            navigate("/hospital-dashboard/notifications");
        }
        else if (value.includes(("profile"))) {
            navigate("/hospital-dashboard/profile");
        }
        setSearch("");
    };

    const handleLogout = async () => {
        try{
            const response=await axios.post(
                "http://localhost:1001/api/hospital/logout",
                {},
                {
                    withCredentials:true
                }
            );
            if(response.data.success){
                // Remove locally stored hospital details
                localStorage.removeItem("hospitalDetails");

                // Close profile dropdown
                setShowProfile(false);

                alert(response.data.message);

                // Redirect to login
                navigate("/hospital-login", { replace: true });
            }
        }catch(error){
            console.error("Hospital Logout Error:",error);

            alert(
                error.response?.data?.message || "Unable to logout. Please try again."
            );
        }
    };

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
                {/* <div className="hospital-topbar-search">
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
                </div> */}
                <form
                    className="hospital-topbar-search"
                    onSubmit={handleSearch}
                >
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search doctors, patients, staff..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
                </form>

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
