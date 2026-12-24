import React, { useState } from 'react'
import "./PatientTopBar.css"
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PatientTopBar({ onToggleSidebar }) {
    const navigate = useNavigate();
    const [showAccountMenu, setShowAccountMenu] = useState(false);

    const handleLogout = async () => {
        // localStorage.removeItem("token");
        // sessionStorage.removeItem("token");

        try{
            axios.post(
                "http://localhost:1001/api/auth/logout",
                {},
                {
                    withCredentials:true
                }
            );
            navigate("/login", { replace: true });
        }catch(error){
            console.error("Logout failed:",error);
        }
    }
    return (
        <div>
            {/* Top Navbar */}
            <header className="patient-topbar">

                <div className="patient-topbar-left">

                    <button
                        className="patient-mobile-menu"
                        type="button"
                        onClick={onToggleSidebar}
                        aria-label="Toggle sidebar"
                    >
                        <i className="bi bi-list"></i>
                    </button>

                    <div>
                        <h5>Patient Portal</h5>
                        <p>Manage your healthcare journey</p>
                    </div>

                </div>
                <div className="patient-top-actions">

                    <button className="patient-notification-btn" type="button" onClick={() => navigate("/patient-dashboard/notifications")}>
                        <i className="bi bi-bell"></i>
                        <span></span>
                    </button>

                    {/* <div className="patient-user-info"
                            onClick={()=>navigate("/patient-dashboard/my-profile")}
                            role="button"
                        >
                        <div className="patient-avatar">P</div>
                        <div>
                            <h6>Patient Name</h6>
                            <span>Patient Account</span>
                        </div>
                        <i className="bi bi-chevron-down"></i>
                    </div> */}

                    <div className="patient-account-wrapper">
                        <div className="patient-user-info" onClick={() => setShowAccountMenu(!showAccountMenu)} role="button">
                            <div className="patient-avatar">P</div>
                            <div>
                                <h6>Patient Name</h6>
                                <span>Patient Account</span>
                            </div>
                            <i className={`bi bi-chevron-${showAccountMenu ? "up" : "down"}`}></i>
                        </div>
                        {showAccountMenu && (
                            <div className="patient-account-dropdown">
                                <button onClick={() => {
                                    navigate("/patient-dashboard/my-profile");
                                    setShowAccountMenu(false);
                                }}>
                                    <i className="bi bi-person"></i>
                                    My Profile
                                </button>
                                <div className="account-dropdown-divider"></div>
                                <button className="logout-option" onClick={handleLogout}>Logout</button>
                            </div>
                        )}
                    </div>

                </div>

            </header>
        </div>
    )
}

export default PatientTopBar
