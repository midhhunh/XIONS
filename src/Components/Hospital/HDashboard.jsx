import React, { useState } from 'react'
import "./HDashboard.css"
import { useNavigate } from 'react-router-dom';

function HDashboard() {
    const navigate = useNavigate();

    const hospital = {
        name: "XIONS Multispeciality Hospital",
        hospitalId: "XNS-H001",
        location: "Kerala, India"
    }

    const [stats, setStats] = useState([
        {
            title: "Total Doctors",
            count: "24",
            description: "Registered doctors",
            icon: "bi-person-badge",
            color: "red"
        },
        {
            title: "Hospital Staff",
            count: "08",
            description: "Registered staff",
            icon: "bi-people",
            color: "blue"
        },
        {
            title: "Total Patients",
            count: "248",
            description: "Registered patients",
            icon: "bi-person-heart",
            color: "green"
        },
        {
            title: "Today's Appointments",
            count: "32",
            description: "Scheduled appointments",
            icon: "bi-calendar-check",
            color: "orange"
        }
    ]);

    const [activities, setActivities] = useState([
        {
            id: 1,
            title: "New Patient Registered",
            description: "A new patient was registered at the hospital.",
            time: "10 minutes ago",
            icon: "bi-person-plus",
            color: "green"
        },
        {
            id: 2,
            title: "Doctor Registration",
            description: "A new doctor registration requires approval.",
            time: "30 minutes ago",
            icon: "bi-person-badge",
            color: "blue"
        },
        {
            id: 3,
            title: "Staff Registration",
            description: "A new hospital staff application was received.",
            time: "1 hour ago",
            icon: "bi-people",
            color: "orange"
        },
        {
            id: 4,
            title: "Appointment Booked",
            description: "A new patient appointment was scheduled.",
            time: "2 hours ago",
            icon: "bi-calendar-check",
            color: "red"
        }
    ]);

    const [departments, setDepartments] = useState([
        { id: 1, name: "Cardiology", doctors: 5, patients: 48 },
        { id: 2, name: "Neurology", doctors: 4, patients: 36 },
        { id: 3, name: "Orthopedics", doctors: 6, patients: 52 },
        { id: 4, name: "General Medicine", doctors: 5, patients: 64 },
        { id: 5, name: "Pediatrics", doctors: 4, patients: 48 }
    ]);
    return (
        <div className="hospital-dashboard">

            {/* Welcome Section */}
            <section className="hospital-welcome">
                <div className="hospital-welcome-content">
                    <span className="hospital-welcome-label">
                        HOSPITAL ADMINISTRATION
                    </span>

                    <h1>
                        Welcome Back, <span>Administrator!</span>
                    </h1>

                    <p>
                        Manage your hospital operations, healthcare professionals
                        and patient services from one place.
                    </p>

                    <div className="hospital-details">
                        <span>
                            <i className="bi bi-hospital"></i>
                            {hospital.name}
                        </span>

                        <span>
                            <i className="bi bi-geo-alt"></i>
                            {hospital.location}
                        </span>
                    </div>
                </div>

                <div className="hospital-welcome-icon">
                    <i className="bi bi-hospital"></i>
                    <span className="hospital-welcome-plus">+</span>
                </div>
            </section>

            {/* Hospital Information */}
            <section className="hospital-info">
                <div>
                    <span>HOSPITAL ID</span>
                    <h6>{hospital.hospitalId}</h6>
                </div>

                <div>
                    <span>HOSPITAL STATUS</span>
                    <h6 className="hospital-status">
                        <i className="bi bi-check-circle-fill"></i>
                        Active
                    </h6>
                </div>

                <div>
                    <span>REGISTERED HOSPITAL</span>
                    <h6>{hospital.name}</h6>
                </div>
            </section>

            {/* Statistics */}
            <section className="hospital-stats-grid">
                {stats.map((item, index) => (
                    <div className="hospital-stat-card" key={index}>
                        <div className={`hospital-stat-icon ${item.color}`}>
                            <i className={`bi ${item.icon}`}></i>
                        </div>

                        <div className="hospital-stat-info">
                            <span>{item.title}</span>
                            <h3>{item.count}</h3>
                            <small>{item.description}</small>
                        </div>
                    </div>
                ))}
            </section>

            {/* Main Dashboard Grid */}
            <section className="hospital-dashboard-grid">

                {/* Department Overview */}
                <div className="hospital-panel department-panel">
                    <div className="hospital-panel-heading">
                        <div>
                            <h4>Department Overview</h4>
                            <p>Overview of your hospital departments</p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/hospital-dashboard/departments")}
                        >
                            View All
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    <div className="department-table-wrapper">
                        <table className="hospital-department-table">
                            <thead>
                                <tr>
                                    <th>Department</th>
                                    <th>Doctors</th>
                                    <th>Patients</th>
                                </tr>
                            </thead>

                            <tbody>
                                {departments.map((department) => (
                                    <tr key={department.id}>
                                        <td>
                                            <div className="department-name">
                                                <span className="department-dot"></span>
                                                {department.name}
                                            </div>
                                        </td>

                                        <td>{department.doctors}</td>
                                        <td>{department.patients}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="hospital-panel activity-panel">
                    <div className="hospital-panel-heading">
                        <div>
                            <h4>Recent Activities</h4>
                            <p>Latest hospital updates</p>
                        </div>

                        <i className="bi bi-three-dots"></i>
                    </div>

                    <div className="hospital-activity-list">
                        {activities.map((activity) => (
                            <div className="hospital-activity-item" key={activity.id}>
                                <div className={`hospital-activity-icon ${activity.color}`}>
                                    <i className={`bi ${activity.icon}`}></i>
                                </div>

                                <div className="hospital-activity-info">
                                    <h6>{activity.title}</h6>
                                    <p>{activity.description}</p>
                                    <small>{activity.time}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom Dashboard Grid */}
            <section className="hospital-dashboard-grid hospital-bottom-grid">

                {/* Pending Registrations */}
                <div className="hospital-panel registration-panel">
                    <div className="hospital-panel-heading">
                        <div>
                            <h4>Pending Registrations</h4>
                            <p>Review new hospital applications</p>
                        </div>
                    </div>

                    <div className="hospital-registration-list">

                        <div className="hospital-registration-item">
                            <div className="registration-icon doctor">
                                <i className="bi bi-person-badge"></i>
                            </div>

                            <div className="registration-info">
                                <h6>Doctor Registration</h6>
                                <span>Applications awaiting approval</span>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate("/hospital-dashboard/doctors")}
                            >
                                Review
                            </button>
                        </div>

                        <div className="hospital-registration-item">
                            <div className="registration-icon staff">
                                <i className="bi bi-people"></i>
                            </div>

                            <div className="registration-info">
                                <h6>Hospital Staff Registration</h6>
                                <span>Applications awaiting approval</span>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate("/hospital-dashboard/staff")}
                            >
                                Review
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="hospital-panel quick-actions-panel">
                    <div className="hospital-panel-heading">
                        <div>
                            <h4>Quick Actions</h4>
                            <p>Manage your hospital easily</p>
                        </div>
                    </div>

                    <div className="hospital-quick-actions">
                        <button type="button" onClick={() => navigate("/hospital-dashboard/doctors")}>
                            <i className="bi bi-person-badge"></i>
                            <span>Manage Doctors</span>
                            <i className="bi bi-arrow-up-right"></i>
                        </button>

                        <button type="button" onClick={() => navigate("/hospital-dashboard/staff")}>
                            <i className="bi bi-people"></i>
                            <span>Manage Staff</span>
                            <i className="bi bi-arrow-up-right"></i>
                        </button>

                        <button type="button" onClick={() => navigate("/hospital-dashboard/patients")}>
                            <i className="bi bi-person-heart"></i>
                            <span>Manage Patients</span>
                            <i className="bi bi-arrow-up-right"></i>
                        </button>

                        <button type="button" onClick={() => navigate("/hospital-dashboard/appointments")}>
                            <i className="bi bi-calendar-check"></i>
                            <span>Manage Appointments</span>
                            <i className="bi bi-arrow-up-right"></i>
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="hospital-dashboard-footer">
                © 2026 XIONS Healthcare & Wellness. All rights reserved.
            </footer>

        </div>
    )
}

export default HDashboard
