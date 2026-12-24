import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./DoctorTopbar.css"
import axios from 'axios';

function DoctorTopbar({onToggleSidebar}) {
    const navigate = useNavigate();
    const [showAccountMenu, setShowAccountMenu] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [showSearchResults, setShowSearchResults] = useState(false);

    const globalSearchData = [
        {
            id: 1,
            title: "Arun Kumar",
            subtitle: "Patient · PAT1001",
            category: "Patient",
            icon: "bi-person",
            path: "/doctor-dashboard/patients"
        },
        {
            id: 2,
            title: "Meera Nair",
            subtitle: "Patient · PAT1002",
            category: "Patient",
            icon: "bi-person",
            path: "/doctor-dashboard/patients"
        },
        {
            id: 3,
            title: "Rahul Menon",
            subtitle: "Patient · PAT1003",
            category: "Patient",
            icon: "bi-person",
            path: "/doctor-dashboard/patients"
        },
        {
            id: 4,
            title: "Arun Kumar Appointment",
            subtitle: "Appointment · Arun Kumar",
            category: "Appointment",
            icon: "bi-calendar-check",
            path: "/doctor-dashboard/appointments"
        },
        {
            id: 5,
            title: "Meera Nair Appointment",
            subtitle: "Appointment · Meera Nair",
            category: "Appointment",
            icon: "bi-calendar-check",
            path: "/doctor-dashboard/appointments"
        },
        {
            id: 6,
            title: "Prescription RX001",
            subtitle: "Prescription · Arun Kumar",
            category: "Prescription",
            icon: "bi-prescription2",
            path: "/doctor-dashboard/prescriptions"
        },
        {
            id: 7,
            title: "Medical Record MR001",
            subtitle: "Medical Record · Arun Kumar",
            category: "Medical Record",
            icon: "bi-file-earmark-medical",
            path: "/doctor-dashboard/medical-records"
        }
    ];

    const filteredResults = useMemo(() => {
        if (!searchTerm.trim()) {
            return [];
        }
        return globalSearchData.filter(item =>
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const handleSearchResult = (path) => {
        navigate(path);
        setSearchTerm("");
        setShowSearchResults(false);
    };

    const handleLogout = async () => {
        // localStorage.removeItem("token");
        // sessionStorage.removeItem("token");

        try{
            await axios.post(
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
    };
    return (
        <header className="doctor-topbar">

            {/* LEFT SECTION */}

            {/* <div className="doctor-topbar-left">

                <div className="doctor-page-heading">
                    <h4>Doctor Dashboard</h4>
                    <p>Welcome back! Here's your healthcare overview.</p>
                </div>

            </div> */}

            <div className="doctor-topbar-left">

    {/* MOBILE SIDEBAR TOGGLE */}
    <button
        className="doctor-mobile-menu"
        type="button"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
    >
        <i className="bi bi-list"></i>
    </button>

    <div className="doctor-page-heading">
        <h4>Doctor Dashboard</h4>
        <p>Welcome back! Here's your healthcare overview.</p>
    </div>

</div>


            {/* RIGHT SECTION */}

            <div className="doctor-topbar-right">

                {/* GLOBAL SEARCH */}

                <div className="doctor-topbar-search-wrapper">

                    <div className="doctor-topbar-search">

                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search patients, appointments..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowSearchResults(true);
                            }}
                            onFocus={() => setShowSearchResults(true)}
                            onKeyDown={(e) => {
                                if (e.key === "Escape") {
                                    setShowSearchResults(false);
                                }
                            }}
                        />

                        {searchTerm && (
                            <button
                                className="doctor-search-clear"
                                onClick={() => {
                                    setSearchTerm("");
                                    setShowSearchResults(false);
                                }}
                                type="button"
                                aria-label="Clear search"
                            >
                                <i className="bi bi-x-circle-fill"></i>
                            </button>
                        )}

                        {!searchTerm && <span>⌘ K</span>}

                    </div>


                    {/* SEARCH RESULTS */}

                    {showSearchResults && searchTerm.trim() && (

                        <div className="doctor-global-search-results">

                            <div className="doctor-search-results-heading">
                                <span>SEARCH RESULTS</span>
                                <small>{filteredResults.length} found</small>
                            </div>

                            {filteredResults.length > 0 ? (

                                filteredResults.map(item => (

                                    <button
                                        type="button"
                                        key={item.id}
                                        className="doctor-global-search-item"
                                        onClick={() => handleSearchResult(item.path)}
                                    >

                                        <div className="doctor-global-search-icon">
                                            <i className={`bi ${item.icon}`}></i>
                                        </div>

                                        <div className="doctor-global-search-info">
                                            <h6>{item.title}</h6>
                                            <span>{item.subtitle}</span>
                                        </div>

                                        <i className="bi bi-arrow-up-right doctor-search-result-arrow"></i>

                                    </button>

                                ))

                            ) : (

                                <div className="doctor-search-no-results">
                                    <i className="bi bi-search"></i>
                                    <h6>No results found</h6>
                                    <p>Try searching with another name or ID.</p>
                                </div>

                            )}

                        </div>

                    )}

                </div>


                {/* NOTIFICATIONS */}

                <button
                    className="doctor-notification-btn"
                    onClick={() => navigate("/doctor-dashboard/notifications")}
                    aria-label="Notifications"
                >
                    <i className="bi bi-bell"></i>
                    <span className="doctor-notification-dot"></span>
                </button>


                {/* ACCOUNT */}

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
