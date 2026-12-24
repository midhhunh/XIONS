import React, { useMemo, useState } from 'react'
import "./DMyAppointments.css"

function DMyAppointments() {
    const [appointments, setAppointments] = useState([
        {
            id: 1,
            patientId: "PAT-1024",
            name: "Arun Kumar",
            age: 32,
            gender: "Male",
            phone: "9876543210",
            date: "2026-12-05",
            time: "09:00 AM",
            type: "General Consultation",
            status: "Confirmed",
            initials: "AK"
        },
        {
            id: 2,
            patientId: "PAT-1025",
            name: "Meera Nair",
            age: 28,
            gender: "Female",
            phone: "9876543211",
            date: "2026-12-05",
            time: "10:30 AM",
            type: "Follow-up",
            status: "Pending",
            initials: "MN"
        },
        {
            id: 3,
            patientId: "PAT-1026",
            name: "Rahul Menon",
            age: 45,
            gender: "Male",
            phone: "9876543212",
            date: "2026-12-05",
            time: "11:30 AM",
            type: "Regular Checkup",
            status: "Confirmed",
            initials: "RM"
        },
        {
            id: 4,
            patientId: "PAT-1027",
            name: "Anjali S",
            age: 25,
            gender: "Female",
            phone: "9876543213",
            date: "2026-12-06",
            time: "02:00 PM",
            type: "General Consultation",
            status: "Cancelled",
            initials: "AS"
        },
        {
            id: 5,
            patientId: "PAT-1028",
            name: "Vishnu Raj",
            age: 38,
            gender: "Male",
            phone: "9876543214",
            date: "2026-12-06",
            time: "03:30 PM",
            type: "Follow-up",
            status: "Pending",
            initials: "VR"
        },
        {
            id: 6,
            patientId: "PAT-1029",
            name: "Divya Mohan",
            age: 30,
            gender: "Female",
            phone: "9876543215",
            date: "2026-12-07",
            time: "10:00 AM",
            type: "General Consultation",
            status: "Completed",
            initials: "DM"
        }
    ]);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const total = appointments.length;
    const confirmed = appointments.filter(item => item.status === "confirmed").length;
    const pending = appointments.filter(item => item.status === "pending").length;
    const completed = appointments.filter(item => item.status === "completed").length;
    const cancelled = appointments.filter(item => item.status === "cancelled").length;

    const filteredAppointments = useMemo(() => {
        return appointments.filter(item => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.patientId.toLowerCase().includes(search.toLowerCase()) ||
                item.phone.toLowerCase().includes(search);

            const matchesStatus =
                activeFilter === "All" ||
                item.status === activeFilter;

            const matchesDate =
                !selectedDate || item.date === selectedDate;

            return matchesSearch && matchesStatus && matchesDate;
        });
    }, [appointments, search, activeFilter, selectedDate]);

    const updateStatus = (id, status) => {
        setAppointments(prev => prev.map(item => item.id === id ? { ...item, status } : item));
        setSelectedAppointment(null);
    };
    const filters = [
        "All",
        "Confirmed",
        "Pending",
        "Completed",
        "Cancelled"
    ];

    const getStatusClass = (status) => {
        return status.toLowerCase();
    };

    return (
        <div className="doctor-appointments-page">

            {/* PAGE HEADING */}
            <div className="appointments-page-header">

                <div>
                    <span className="appointments-eyebrow">
                        <i className="bi bi-calendar2-check"></i>
                        APPOINTMENT MANAGEMENT
                    </span>

                    <h2>My Appointments</h2>

                    <p>
                        Manage your patient appointments and consultation
                        schedules.
                    </p>
                </div>

                <div className="appointments-date-display">
                    <i className="bi bi-calendar3"></i>
                    <span>Appointment Overview</span>
                </div>

            </div>

            {/* STATISTICS */}
            <div className="appointment-stats-grid">

                <div className="appointment-stat-card">
                    <div className="appointment-stat-icon total-icon">
                        <i className="bi bi-calendar2-week"></i>
                    </div>
                    <div>
                        <span>Total Appointments</span>
                        <h3>{total}</h3>
                    </div>
                    <i className="bi bi-arrow-up-right stat-decoration"></i>
                </div>

                <div className="appointment-stat-card">
                    <div className="appointment-stat-icon confirmed-icon">
                        <i className="bi bi-check-circle"></i>
                    </div>
                    <div>
                        <span>Confirmed</span>
                        <h3>{confirmed}</h3>
                    </div>
                    <i className="bi bi-check2 stat-decoration"></i>
                </div>

                <div className="appointment-stat-card">
                    <div className="appointment-stat-icon pending-icon">
                        <i className="bi bi-clock-history"></i>
                    </div>
                    <div>
                        <span>Pending Requests</span>
                        <h3>{pending}</h3>
                    </div>
                    <i className="bi bi-hourglass-split stat-decoration"></i>
                </div>

                <div className="appointment-stat-card">
                    <div className="appointment-stat-icon completed-icon">
                        <i className="bi bi-clipboard2-check"></i>
                    </div>
                    <div>
                        <span>Completed</span>
                        <h3>{completed}</h3>
                    </div>
                    <i className="bi bi-check-all stat-decoration"></i>
                </div>

            </div>

            {/* APPOINTMENT TABLE SECTION */}
            <section className="appointments-table-section">

                <div className="appointments-section-heading">
                    <div>
                        <h4>Appointment List</h4>
                        <p>View and manage your patient bookings</p>
                    </div>

                    <span className="appointment-count">
                        {filteredAppointments.length} Appointments
                    </span>
                </div>

                {/* SEARCH AND FILTERS */}
                <div className="appointments-toolbar">

                    <div className="appointments-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search patient name, ID or phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="appointments-date-filter">
                        <i className="bi bi-calendar3"></i>

                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                    </div>

                    <button
                        className="appointment-reset-btn"
                        onClick={() => {
                            setSearch("");
                            setSelectedDate("");
                            setActiveFilter("All");
                        }}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* STATUS FILTERS */}
                <div className="appointment-status-filters">

                    {filters.map(filter => (

                        <button
                            key={filter}
                            className={
                                activeFilter === filter
                                    ? "appointment-filter-btn active"
                                    : "appointment-filter-btn"
                            }
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}

                            {filter === "All" && (
                                <span>{total}</span>
                            )}

                            {filter === "Pending" && (
                                <span>{pending}</span>
                            )}

                            {filter === "Confirmed" && (
                                <span>{confirmed}</span>
                            )}

                            {filter === "Completed" && (
                                <span>{completed}</span>
                            )}

                            {filter === "Cancelled" && (
                                <span>{cancelled}</span>
                            )}
                        </button>

                    ))}

                </div>

                {/* TABLE */}
                <div className="appointments-table-wrapper">

                    <table className="appointments-table">

                        <thead>
                            <tr>
                                <th>Patient Details</th>
                                <th>Appointment Date</th>
                                <th>Consultation</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredAppointments.length > 0 ? (

                                filteredAppointments.map(item => (

                                    <tr key={item.id}>

                                        <td>
                                            <div className="appointment-patient-info">

                                                <div className="appointment-patient-avatar">
                                                    {item.initials}
                                                </div>

                                                <div>
                                                    <h6>{item.name}</h6>
                                                    <span>{item.patientId}</span>
                                                </div>

                                            </div>
                                        </td>

                                        <td>
                                            <div className="appointment-date-info">
                                                <strong>
                                                    {new Date(
                                                        item.date + "T00:00:00"
                                                    ).toLocaleDateString("en-IN", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </strong>
                                                <span>
                                                    <i className="bi bi-clock"></i>
                                                    {item.time}
                                                </span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="appointment-type">
                                                {item.type}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`appointment-status-badge ${getStatusClass(item.status)}`}>
                                                <span></span>
                                                {item.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="appointment-action-buttons">

                                                <button
                                                    className="appointment-view-btn"
                                                    title="View Details"
                                                    onClick={() => setSelectedAppointment(item)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {item.status === "Pending" && (
                                                    <>
                                                        <button
                                                            className="appointment-accept-btn"
                                                            title="Confirm"
                                                            onClick={() => updateStatus(item.id, "Confirmed")}
                                                        >
                                                            <i className="bi bi-check-lg"></i>
                                                        </button>

                                                        <button
                                                            className="appointment-reject-btn"
                                                            title="Reject"
                                                            onClick={() => updateStatus(item.id, "Cancelled")}
                                                        >
                                                            <i className="bi bi-x-lg"></i>
                                                        </button>
                                                    </>
                                                )}

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="5">
                                        <div className="appointments-empty-state">
                                            <i className="bi bi-calendar-x"></i>
                                            <h5>No Appointments Found</h5>
                                            <p>
                                                Try changing your search or
                                                filter criteria.
                                            </p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* APPOINTMENT DETAILS MODAL */}
            {selectedAppointment && (

                <div
                    className="appointment-modal-overlay"
                    onClick={() => setSelectedAppointment(null)}
                >

                    <div
                        className="appointment-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="appointment-modal-header">
                            <div>
                                <span>APPOINTMENT DETAILS</span>
                                <h4>Patient Information</h4>
                            </div>

                            <button
                                onClick={() => setSelectedAppointment(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="appointment-modal-patient">
                            <div className="appointment-patient-avatar">
                                {selectedAppointment.initials}
                            </div>

                            <div>
                                <h5>{selectedAppointment.name}</h5>
                                <span>{selectedAppointment.patientId}</span>
                            </div>
                        </div>

                        <div className="appointment-modal-details-grid">

                            <div>
                                <span>Age / Gender</span>
                                <strong>
                                    {selectedAppointment.age} Years / {selectedAppointment.gender}
                                </strong>
                            </div>

                            <div>
                                <span>Phone Number</span>
                                <strong>{selectedAppointment.phone}</strong>
                            </div>

                            <div>
                                <span>Appointment Date</span>
                                <strong>{selectedAppointment.date}</strong>
                            </div>

                            <div>
                                <span>Appointment Time</span>
                                <strong>{selectedAppointment.time}</strong>
                            </div>

                            <div>
                                <span>Consultation Type</span>
                                <strong>{selectedAppointment.type}</strong>
                            </div>

                            <div>
                                <span>Current Status</span>
                                <strong>{selectedAppointment.status}</strong>
                            </div>

                        </div>

                        {selectedAppointment.status === "Pending" && (

                            <div className="appointment-modal-actions">

                                <button
                                    className="appointment-modal-confirm"
                                    onClick={() => updateStatus(selectedAppointment.id, "Confirmed")}
                                >
                                    <i className="bi bi-check-circle"></i>
                                    Confirm Appointment
                                </button>

                                <button
                                    className="appointment-modal-cancel"
                                    onClick={() => updateStatus(selectedAppointment.id, "Cancelled")}
                                >
                                    Reject Request
                                </button>

                            </div>

                        )}

                    </div>

                </div>

            )}

        </div>
    )
}

export default DMyAppointments
