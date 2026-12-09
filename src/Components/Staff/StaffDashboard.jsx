import React, { useState } from 'react'
import "./StaffDashboard.css"

function StaffDashboard() {
    const [stats, setStats] = useState([
        {
            title: "Total Patients",
            value: "1,248",
            change: "+12.5%",
            icon: "bi-people-fill",
            color: "red",
            description: "Registered patients"
        },
        {
            title: "Today's Registrations",
            value: "24",
            change: "+8.2%",
            icon: "bi-person-plus-fill",
            color: "blue",
            description: "New patient entries"
        },
        {
            title: "Today's Appointments",
            value: "36",
            change: "+5.4%",
            icon: "bi-calendar-check-fill",
            color: "green",
            description: "Scheduled appointments"
        },
        {
            title: "Pending Tasks",
            value: "08",
            change: "Needs attention",
            icon: "bi-clipboard2-check-fill",
            color: "orange",
            description: "Tasks to complete"
        }
    ]);
    const [recentRegistrations, setRecentRegistrations] = useState([
        {
            id: "PAT1025",
            name: "Arun Kumar",
            gender: "Male",
            age: 32,
            phone: "9876543210",
            date: "09 Dec 2026",
            status: "Completed"
        },
        {
            id: "PAT1024",
            name: "Meera Nair",
            gender: "Female",
            age: 28,
            phone: "9876543211",
            date: "09 Dec 2026",
            status: "Completed"
        },
        {
            id: "PAT1023",
            name: "Rahul Menon",
            gender: "Male",
            age: 45,
            phone: "9876543212",
            date: "09 Dec 2026",
            status: "Pending"
        },
        {
            id: "PAT1022",
            name: "Anjali S",
            gender: "Female",
            age: 36,
            phone: "9876543213",
            date: "08 Dec 2026",
            status: "Completed"
        }
    ]);
    const [todayAppointments, setTodayAppointments] = useState([
        {
            id: "APT201",
            patient: "Vishnu Raj",
            doctor: "Dr. James Mathew",
            department: "Cardiology",
            time: "10:00 AM",
            status: "Confirmed"
        },
        {
            id: "APT202",
            patient: "Divya Mohan",
            doctor: "Dr. Sarah Thomas",
            department: "Neurology",
            time: "11:30 AM",
            status: "Pending"
        },
        {
            id: "APT203",
            patient: "Rahul Menon",
            doctor: "Dr. Arun Kumar",
            department: "Orthopedics",
            time: "02:00 PM",
            status: "Confirmed"
        }
    ]);
    const [activities, setActivities] = useState([
        {
            icon: "bi-person-plus-fill",
            title: "New patient registered",
            description: "Patient PAT1025 was registered successfully.",
            time: "10 minutes ago",
            color: "red"
        },
        {
            icon: "bi-calendar-check-fill",
            title: "Appointment confirmed",
            description: "Appointment APT201 has been confirmed.",
            time: "35 minutes ago",
            color: "green"
        },
        {
            icon: "bi-pencil-square",
            title: "Patient information updated",
            description: "Patient PAT1024 details were updated.",
            time: "1 hour ago",
            color: "blue"
        },
        {
            icon: "bi-bell-fill",
            title: "New hospital notification",
            description: "Please check the latest hospital announcement.",
            time: "2 hours ago",
            color: "orange"
        }
    ]);
    return (
        <div className="staff-dashboard-page">

            {/* Page Header */}
            <div className="staff-dashboard-header">
                <div>
                    <span className="staff-dashboard-subtitle">
                        STAFF WORKSPACE
                    </span>

                    <h2>Staff Dashboard</h2>

                    <p>
                        Welcome back! Here's your hospital activity overview.
                    </p>
                </div>

                <div className="staff-dashboard-date">
                    <i className="bi bi-calendar3"></i>
                    <span>09 December 2026</span>
                </div>
            </div>

            {/* Statistics */}
            <div className="staff-dashboard-stats">

                {stats.map((item, index) => (
                    <div
                        className="staff-dashboard-stat-card"
                        key={index}
                    >
                        <div className="staff-dashboard-stat-top">
                            <div className={`staff-dashboard-stat-icon ${item.color}`}>
                                <i className={`bi ${item.icon}`}></i>
                            </div>

                            <span className={`staff-dashboard-stat-change ${item.color}`}>
                                {item.change}
                            </span>
                        </div>

                        <h3>{item.value}</h3>
                        <h5>{item.title}</h5>
                        <p>{item.description}</p>
                    </div>
                ))}

            </div>

            {/* Main Dashboard Content */}
            <div className="staff-dashboard-main-grid">

                {/* Recent Patient Registrations */}
                <section className="staff-dashboard-card staff-dashboard-registrations">

                    <div className="staff-dashboard-card-header">
                        <div>
                            <h4>Recent Patient Registrations</h4>
                            <p>Latest registered patients</p>
                        </div>

                        <button type="button" className="staff-dashboard-view-btn">
                            View All
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    <div className="staff-dashboard-table-wrapper">
                        <table className="staff-dashboard-table">
                            <thead>
                                <tr>
                                    <th>Patient</th>
                                    <th>Patient ID</th>
                                    <th>Age</th>
                                    <th>Registration Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentRegistrations.map((patient) => (
                                    <tr key={patient.id}>
                                        <td>
                                            <div className="staff-dashboard-patient">
                                                <div className="staff-dashboard-patient-avatar">
                                                    {patient.name.charAt(0)}
                                                </div>

                                                <div>
                                                    <strong>{patient.name}</strong>
                                                    <span>{patient.phone}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{patient.id}</td>
                                        <td>{patient.age}</td>
                                        <td>{patient.date}</td>

                                        <td>
                                            <span className={`staff-dashboard-status ${patient.status.toLowerCase()}`}>
                                                {patient.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </section>

                {/* Today's Appointments */}
                <section className="staff-dashboard-card staff-dashboard-appointments">

                    <div className="staff-dashboard-card-header">
                        <div>
                            <h4>Today's Appointments</h4>
                            <p>Upcoming patient appointments</p>
                        </div>

                        <span className="staff-dashboard-count">
                            {todayAppointments.length}
                        </span>
                    </div>

                    <div className="staff-dashboard-appointment-list">

                        {todayAppointments.map((appointment) => (
                            <div
                                className="staff-dashboard-appointment-item"
                                key={appointment.id}
                            >
                                <div className="staff-dashboard-appointment-time">
                                    <i className="bi bi-clock"></i>
                                    <span>{appointment.time}</span>
                                </div>

                                <div className="staff-dashboard-appointment-info">
                                    <h5>{appointment.patient}</h5>
                                    <p>{appointment.doctor}</p>
                                    <span>{appointment.department}</span>
                                </div>

                                <span className={`staff-dashboard-status ${appointment.status.toLowerCase()}`}>
                                    {appointment.status}
                                </span>
                            </div>
                        ))}

                    </div>

                </section>

            </div>

            {/* Bottom Dashboard Content */}
            <div className="staff-dashboard-bottom-grid">

                {/* Recent Activities */}
                <section className="staff-dashboard-card staff-dashboard-activities">

                    <div className="staff-dashboard-card-header">
                        <div>
                            <h4>Recent Activities</h4>
                            <p>Your latest hospital activities</p>
                        </div>

                        <i className="bi bi-activity staff-dashboard-heading-icon"></i>
                    </div>

                    <div className="staff-dashboard-activity-list">

                        {activities.map((activity, index) => (
                            <div
                                className="staff-dashboard-activity-item"
                                key={index}
                            >
                                <div className={`staff-dashboard-activity-icon ${activity.color}`}>
                                    <i className={`bi ${activity.icon}`}></i>
                                </div>

                                <div className="staff-dashboard-activity-info">
                                    <h5>{activity.title}</h5>
                                    <p>{activity.description}</p>
                                    <span>{activity.time}</span>
                                </div>
                            </div>
                        ))}

                    </div>

                </section>

                {/* Quick Actions */}
                <section className="staff-dashboard-card staff-dashboard-quick-actions">

                    <div className="staff-dashboard-card-header">
                        <div>
                            <h4>Quick Actions</h4>
                            <p>Frequently used staff operations</p>
                        </div>

                        <i className="bi bi-lightning-charge staff-dashboard-heading-icon"></i>
                    </div>

                    <div className="staff-dashboard-action-list">

                        <button type="button" className="staff-dashboard-action">
                            <span className="red">
                                <i className="bi bi-person-plus-fill"></i>
                            </span>
                            <div>
                                <strong>Register Patient</strong>
                                <small>Add a new patient</small>
                            </div>
                            <i className="bi bi-chevron-right"></i>
                        </button>

                        <button type="button" className="staff-dashboard-action">
                            <span className="blue">
                                <i className="bi bi-people-fill"></i>
                            </span>
                            <div>
                                <strong>Manage Patients</strong>
                                <small>View patient information</small>
                            </div>
                            <i className="bi bi-chevron-right"></i>
                        </button>

                        <button type="button" className="staff-dashboard-action">
                            <span className="green">
                                <i className="bi bi-calendar-check-fill"></i>
                            </span>
                            <div>
                                <strong>Appointments</strong>
                                <small>Check appointment details</small>
                            </div>
                            <i className="bi bi-chevron-right"></i>
                        </button>

                        <button type="button" className="staff-dashboard-action">
                            <span className="orange">
                                <i className="bi bi-person-badge-fill"></i>
                            </span>
                            <div>
                                <strong>Doctor Directory</strong>
                                <small>View hospital doctors</small>
                            </div>
                            <i className="bi bi-chevron-right"></i>
                        </button>

                    </div>

                </section>

            </div>

        </div>
    )
}

export default StaffDashboard
