import React, { useState } from 'react'
import "./MyAppointments.css"
import { useNavigate } from 'react-router-dom';

const appointments = [
    {
        id: 1,
        doctor: "Dr. Arun Kumar",
        specialization: "Cardiologist",
        department: "Cardiology",
        date: "12 December 2026",
        time: "10:30 AM",
        type: "Offline",
        status: "Upcoming",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        bookingId: "XNS-2026-001"
    },
    {
        id: 2,
        doctor: "Dr. Priya Menon",
        specialization: "Dermatologist",
        department: "Dermatology",
        date: "15 December 2026",
        time: "11:00 AM",
        type: "Offline",
        status: "Upcoming",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        bookingId: "XNS-2026-002"
    },
    {
        id: 3,
        doctor: "Dr. Rahul Sharma",
        specialization: "Neurologist",
        department: "Neurology",
        date: "20 November 2026",
        time: "09:30 AM",
        type: "Offline",
        status: "Completed",
        image: "https://randomuser.me/api/portraits/men/46.jpg",
        bookingId: "XNS-2026-003"
    },
    {
        id: 4,
        doctor: "Dr. Anjali Nair",
        specialization: "Pediatrician",
        department: "Pediatrics",
        date: "18 November 2026",
        time: "02:00 PM",
        type: "Offline",
        status: "Cancelled",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        bookingId: "XNS-2026-004"
    }
];

function MyAppointments() {

    const navigate = useNavigate();

    const [active, setActive] = useState("Upcoming");

    const filteredAppointments = appointments.filter((appointment) => appointment.status === active);

    const upcomingCount = appointments.filter((appointment) => appointment.status === "Upcoming").length;

    const completedCount = appointments.filter((appointment) => appointment.status === "Completed").length;

    const cancelledCount = appointments.filter((appointment) => appointment.status === "Cancelled").length;

    return (

        <div className="my-appointments-page">

            {/* Page Heading */}
            <div className="appointments-heading">
                <div>
                    <span className="appointments-subtitle">
                        PATIENT DASHBOARD
                    </span>

                    <h2>My Appointments</h2>

                    <p>
                        Manage your appointments and keep track of your
                        healthcare visits.
                    </p>
                </div>


                <button className="book-appointment-btn" onClick={()=>navigate("/patient-dashboard/book-appointment")}>
                    <i className="bi bi-plus-lg"></i>
                    Book Appointment
                </button>
            </div>

            

            {/* Appointment Statistics */}
            <div className="appointment-stats">

                <div className="appointment-stat-card upcoming-stat">
                    <div className="appointment-stat-icon">
                        <i className="bi bi-calendar-check"></i>
                    </div>

                    <div>
                        <h3>{upcomingCount}</h3>
                        <p>Upcoming Appointments</p>
                    </div>
                </div>

                <div className="appointment-stat-card completed-stat">
                    <div className="appointment-stat-icon">
                        <i className="bi bi-check-circle"></i>
                    </div>

                    <div>
                        <h3>{completedCount}</h3>
                        <p>Completed Appointments</p>
                    </div>
                </div>

                <div className="appointment-stat-card cancelled-stat">
                    <div className="appointment-stat-icon">
                        <i className="bi bi-calendar-x"></i>
                    </div>

                    <div>
                        <h3>{cancelledCount}</h3>
                        <p>Cancelled Appointments</p>
                    </div>
                </div>

            </div>

            {/* Appointment Filters */}
            <div className="appointment-content">

                <div className="appointment-filter-header">

                    <div>
                        <h4>Appointment History</h4>
                        <p>View and manage your appointments</p>
                    </div>

                    <div className="appointment-tabs">

                        <button
                            className={active === "Upcoming" ? "active" : ""}
                            onClick={() => setActive("Upcoming")}
                        >
                            Upcoming
                        </button>

                        <button
                            className={active === "Completed" ? "active" : ""}
                            onClick={() => setActive("Completed")}
                        >
                            Completed
                        </button>

                        <button
                            className={active === "Cancelled" ? "active" : ""}
                            onClick={() => setActive("Cancelled")}
                        >
                            Cancelled
                        </button>

                    </div>

                </div>

                {/* Appointment Cards */}
                <div className="appointment-list">

                    {filteredAppointments.length > 0 ? (

                        filteredAppointments.map((appointment) => (

                            <div
                                className="appointment-card"
                                key={appointment.id}
                            >

                                <div className="appointment-card-top">

                                    <div className="appointment-doctor">

                                        <img
                                            src={appointment.image}
                                            alt={appointment.doctor}
                                        />

                                        <div>
                                            <h5>{appointment.doctor}</h5>

                                            <p>{appointment.specialization}</p>

                                            <span>
                                                <i className="bi bi-hospital"></i>
                                                {appointment.department}
                                            </span>
                                        </div>

                                    </div>

                                    <span
                                        className={`appointment-status ${appointment.status.toLowerCase()}`}
                                    >
                                        {appointment.status}
                                    </span>

                                </div>

                                <div className="appointment-divider"></div>

                                <div className="appointment-information">

                                    <div>
                                        <i className="bi bi-calendar3"></i>
                                        <div>
                                            <small>Appointment Date</small>
                                            <p>{appointment.date}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <i className="bi bi-clock"></i>
                                        <div>
                                            <small>Appointment Time</small>
                                            <p>{appointment.time}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <i className="bi bi-geo-alt"></i>
                                        <div>
                                            <small>Appointment Type</small>
                                            <p>{appointment.type}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <i className="bi bi-ticket-perforated"></i>
                                        <div>
                                            <small>Booking ID</small>
                                            <p>{appointment.bookingId}</p>
                                        </div>
                                    </div>

                                </div>

                                <div className="appointment-card-footer">

                                    <span>
                                        <i className="bi bi-shield-check"></i>
                                        XIONS Healthcare
                                    </span>

                                    <div className="appointment-actions">

                                        <button className="view-appointment-btn">
                                            View Details
                                        </button>

                                        {appointment.status === "Upcoming" && (
                                            <button className="cancel-appointment-btn">
                                                Cancel Appointment
                                            </button>
                                        )}

                                    </div>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="appointment-empty">
                            <i className="bi bi-calendar2-x"></i>
                            <h5>No {active} Appointments</h5>
                            <p>
                                You currently have no {active.toLowerCase()}
                                appointments.
                            </p>
                        </div>

                    )}

                </div>

            </div>

        </div>

    )
}

export default MyAppointments
