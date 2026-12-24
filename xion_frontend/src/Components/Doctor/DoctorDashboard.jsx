import React from 'react'
import "./DoctorDashboard.css"

function DoctorDashboard() {
    const stats = [
        {
            title: "Total Patients",
            value: "248",
            change: "+12% this month",
            icon: "bi-people-fill",
            className: "patients"
        },
        {
            title: "Today's Appointments",
            value: "18",
            change: "5 appointments remaining",
            icon: "bi-calendar-check-fill",
            className: "appointments"
        },
        {
            title: "Pending Requests",
            value: "06",
            change: "Needs your attention",
            icon: "bi-hourglass-split",
            className: "pending"
        },
        {
            title: "Completed",
            value: "142",
            change: "This month",
            icon: "bi-check-circle-fill",
            className: "completed"
        }
    ];

    const appointments = [
        {
            name: "Arun Kumar",
            id: "PAT-1024",
            time: "09:00 AM",
            type: "General Consultation",
            status: "Confirmed",
            initials: "AK"
        },
        {
            name: "Meera Nair",
            id: "PAT-1025",
            time: "10:30 AM",
            type: "Follow-up",
            status: "Confirmed",
            initials: "MN"
        },
        {
            name: "Rahul Menon",
            id: "PAT-1026",
            time: "11:30 AM",
            type: "Regular Checkup",
            status: "Pending",
            initials: "RM"
        },
        {
            name: "Anjali S",
            id: "PAT-1027",
            time: "02:00 PM",
            type: "Consultation",
            status: "Confirmed",
            initials: "AS"
        }
    ];

    const activities = [
        {
            icon: "bi-calendar-check",
            title: "Appointment confirmed",
            description: "Appointment with Meera Nair was confirmed.",
            time: "10 minutes ago"
        },
        {
            icon: "bi-file-earmark-medical",
            title: "Medical record updated",
            description: "Patient medical record was updated.",
            time: "35 minutes ago"
        },
        {
            icon: "bi-person-plus",
            title: "New patient registered",
            description: "A new patient has joined XIONS.",
            time: "1 hour ago"
        }
    ];

    const weekDays = [
        { day: "Mon", date: "01", active: false },
        { day: "Tue", date: "02", active: false },
        { day: "Wed", date: "03", active: true },
        { day: "Thu", date: "04", active: false },
        { day: "Fri", date: "05", active: false },
        { day: "Sat", date: "06", active: false },
        { day: "Sun", date: "07", active: false }
    ];
    return (
        <div className="doctor-dashboard">

            {/* Welcome Section */}
            <section className="doctor-welcome-section">
                <div className="doctor-welcome-content">
                    <span className="doctor-welcome-label">
                        <i className="bi bi-heart-pulse-fill"></i>
                        YOUR MEDICAL WORKSPACE
                    </span>

                    <h2>
                        Good Morning, <span>Doctor!</span>
                    </h2>

                    <p>
                        Welcome back. Here's an overview of your patients
                        and appointments for today.
                    </p>

                    <div className="doctor-welcome-date">
                        <i className="bi bi-calendar3"></i>
                        Wednesday, December 03, 2026
                    </div>
                </div>

                <div className="doctor-welcome-art">
                    <div className="welcome-circle">
                        <i className="bi bi-heart-pulse-fill"></i>
                    </div>
                    <div className="welcome-floating-icon">
                        <i className="bi bi-plus-lg"></i>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="doctor-stats-grid">
                {stats.map((item, index) => (
                    <div
                        className={`doctor-stat-card ${item.className}`}
                        key={index}
                    >
                        <div className="doctor-stat-top">
                            <div className="doctor-stat-icon">
                                <i className={`bi ${item.icon}`}></i>
                            </div>
                            <i className="bi bi-three-dots"></i>
                        </div>

                        <h3>{item.value}</h3>
                        <h6>{item.title}</h6>

                        <p>
                            <i className="bi bi-arrow-up-right"></i>
                            {item.change}
                        </p>
                    </div>
                ))}
            </section>

            {/* Main Content */}
            <section className="doctor-dashboard-main">

                {/* Appointments */}
                <div className="doctor-dashboard-panel appointments-panel">
                    <div className="doctor-panel-heading">
                        <div>
                            <span className="doctor-section-label">
                                DAILY OVERVIEW
                            </span>
                            <h4>Today's Appointments</h4>
                        </div>

                        <button className="doctor-view-all-btn">
                            View All <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>

                    <div className="doctor-appointments-list">
                        {appointments.map((appointment, index) => (
                            <div
                                className="doctor-appointment-row"
                                key={index}
                            >
                                <div className="appointment-time">
                                    <i className="bi bi-clock"></i>
                                    <span>{appointment.time}</span>
                                </div>

                                <div className="appointment-patient">
                                    <div className="appointment-avatar">
                                        {appointment.initials}
                                    </div>

                                    <div>
                                        <h6>{appointment.name}</h6>
                                        <span>{appointment.id}</span>
                                    </div>
                                </div>

                                <div className="appointment-type">
                                    {appointment.type}
                                </div>

                                <span
                                    className={`appointment-status ${appointment.status.toLowerCase()
                                        }`}
                                >
                                    {appointment.status}
                                </span>

                                <button
                                    className="appointment-action-btn"
                                    title="View appointment"
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly Schedule */}
                <div className="doctor-dashboard-panel schedule-panel">
                    <div className="doctor-panel-heading">
                        <div>
                            <span className="doctor-section-label">
                                YOUR AVAILABILITY
                            </span>
                            <h4>Weekly Schedule</h4>
                        </div>

                        <i className="bi bi-calendar-week schedule-heading-icon"></i>
                    </div>

                    <div className="doctor-week-calendar">
                        {weekDays.map((item, index) => (
                            <div
                                className={`doctor-week-day ${item.active ? "active" : ""
                                    }`}
                                key={index}
                            >
                                <span>{item.day}</span>
                                <strong>{item.date}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="doctor-schedule-summary">
                        <div className="schedule-summary-icon">
                            <i className="bi bi-clock-history"></i>
                        </div>

                        <div>
                            <span>Today's working hours</span>
                            <h5>09:00 AM – 05:00 PM</h5>
                        </div>
                    </div>

                    <div className="schedule-availability">
                        <span className="availability-dot"></span>
                        Available for consultations
                    </div>

                    <button className="doctor-manage-schedule-btn">
                        Manage Schedule
                        <i className="bi bi-arrow-right"></i>
                    </button>
                </div>
            </section>

            {/* Recent Activities */}
            <section className="doctor-dashboard-panel doctor-activities-panel">
                <div className="doctor-panel-heading">
                    <div>
                        <span className="doctor-section-label">
                            LATEST UPDATES
                        </span>
                        <h4>Recent Activities</h4>
                    </div>

                    <button className="doctor-view-all-btn">
                        View All <i className="bi bi-arrow-right"></i>
                    </button>
                </div>

                <div className="doctor-activities-list">
                    {activities.map((activity, index) => (
                        <div className="doctor-activity-item" key={index}>
                            <div className="doctor-activity-icon">
                                <i className={`bi ${activity.icon}`}></i>
                            </div>

                            <div className="doctor-activity-content">
                                <h6>{activity.title}</h6>
                                <p>{activity.description}</p>
                            </div>

                            <span className="doctor-activity-time">
                                {activity.time}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}

export default DoctorDashboard
