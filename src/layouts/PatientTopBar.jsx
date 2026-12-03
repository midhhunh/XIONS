import React from 'react'
import "./PatientTopBar.css"

function PatientTopBar() {
    return (
        <div>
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
        </div>
    )
}

export default PatientTopBar
