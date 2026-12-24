import React, { useState } from 'react'
import "./StaffAppointments.css"

function StaffAppointments() {
    const [appointments, setAppointments] = useState([
        {
            id: "APT2001",
            patient: "Arun Kumar",
            patientId: "PAT1001",
            doctor: "Dr. James Mathew",
            department: "Cardiology",
            date: "2026-12-09",
            time: "09:30 AM",
            type: "Offline",
            status: "Confirmed"
        },
        {
            id: "APT2002",
            patient: "Meera Nair",
            patientId: "PAT1002",
            doctor: "Dr. Sarah Thomas",
            department: "Neurology",
            date: "2026-12-09",
            time: "10:30 AM",
            type: "Offline",
            status: "Pending"
        },
        {
            id: "APT2003",
            patient: "Rahul Menon",
            patientId: "PAT1003",
            doctor: "Dr. John Varghese",
            department: "Orthopedics",
            date: "2026-12-10",
            time: "11:00 AM",
            type: "Offline",
            status: "Confirmed"
        },
        {
            id: "APT2004",
            patient: "Anjali S",
            patientId: "PAT1004",
            doctor: "Dr. James Mathew",
            department: "Cardiology",
            date: "2026-12-10",
            time: "12:00 PM",
            type: "Offline",
            status: "Completed"
        },
        {
            id: "APT2005",
            patient: "Vishnu Raj",
            patientId: "PAT1005",
            doctor: "Dr. Sarah Thomas",
            department: "Neurology",
            date: "2026-12-11",
            time: "02:00 PM",
            type: "Offline",
            status: "Cancelled"
        },
        {
            id: "APT2006",
            patient: "Divya Mohan",
            patientId: "PAT1006",
            doctor: "Dr. John Varghese",
            department: "Orthopedics",
            date: "2026-12-11",
            time: "03:30 PM",
            type: "Offline",
            status: "Pending"
        }
    ]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [dateFilter, setDateFilter] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const filteredAppointments = appointments.filter((appointment) => {
        const searchValue = search.toLowerCase();

        const searchMatch =
            appointment.patient.toLowerCase().includes(searchValue) ||
            appointment.patientId.toLowerCase().includes(searchValue) ||
            appointment.id.toLowerCase().includes(searchValue) ||
            appointment.doctor.toLowerCase().includes(searchValue) ||
            appointment.department.toLowerCase().includes(searchValue);

        const statusMatch =
            statusFilter === "All" || appointment.status === statusFilter;
        const dateMatch =
            !dateFilter || appointment.date === dateFilter;

        return searchMatch && statusMatch && dateMatch;
    });

    const totalAppointments = appointments.length;
    const confirmedCount = appointments.filter((appointment) => appointment.status === "Confirmed").length;
    const pendingCount = appointments.filter((appointment) => appointment.status === "Pending").length;
    const completedCount = appointments.filter((appointment) => appointment.status === "Completed").length;

    const handleView = (appointment) => {
        setSelectedAppointment(appointment);
        setShowModal(true);
    };

    const handleStatusChange = (id, status) => {
        setAppointments((prev) => prev.map((appointment) => appointment.id === id ? { ...appointment, status } : appointment));
        setSelectedAppointment((prev) => prev && prev.id === id ? { ...prev, status } : prev);
        setShowModal(false);
    };

    const handleReset = () => {
        setSearch("");
        setStatusFilter("All");
        setDateFilter("");
    };

    const formatDate = (date) => {
        return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="staff-appointments">

            {/* PAGE HEADER */}

            <div className="staff-appointments-header">
                <div>
                    <span className="staff-appointments-subtitle">
                        APPOINTMENT MANAGEMENT
                    </span>
                    <h2>Appointments</h2>
                    <p>View and manage hospital patient appointments.</p>
                </div>

                <div className="staff-appointments-header-icon">
                    <i className="bi bi-calendar-check-fill"></i>
                </div>
            </div>

            {/* STATISTICS */}

            <div className="staff-appointments-stats">

                <div className="staff-appointment-stat-card">
                    <div className="staff-appointment-stat-icon total">
                        <i className="bi bi-calendar2-week"></i>
                    </div>
                    <div>
                        <span>Total Appointments</span>
                        <h3>{totalAppointments}</h3>
                    </div>
                </div>

                <div className="staff-appointment-stat-card">
                    <div className="staff-appointment-stat-icon confirmed">
                        <i className="bi bi-calendar-check"></i>
                    </div>
                    <div>
                        <span>Confirmed</span>
                        <h3>{confirmedCount}</h3>
                    </div>
                </div>

                <div className="staff-appointment-stat-card">
                    <div className="staff-appointment-stat-icon pending">
                        <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                        <span>Pending</span>
                        <h3>{pendingCount}</h3>
                    </div>
                </div>

                <div className="staff-appointment-stat-card">
                    <div className="staff-appointment-stat-icon completed">
                        <i className="bi bi-check2-circle"></i>
                    </div>
                    <div>
                        <span>Completed</span>
                        <h3>{completedCount}</h3>
                    </div>
                </div>

            </div>

            {/* FILTER SECTION */}

            <div className="staff-appointments-filter-card">

                <div className="staff-appointments-filter-heading">
                    <h5>
                        <i className="bi bi-funnel"></i>
                        Search & Filter Appointments
                    </h5>

                    <button onClick={handleReset}>
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>
                </div>

                <div className="staff-appointments-filter-grid">

                    <div className="staff-appointments-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search patient, ID, doctor or department..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        aria-label="Filter by appointment date"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>

                </div>
            </div>

            {/* APPOINTMENT TABLE */}

            <div className="staff-appointments-table-card">

                <div className="staff-appointments-table-heading">
                    <div>
                        <h5>Appointment Records</h5>
                        <p>Patient appointments and booking information</p>
                    </div>

                    <span className="staff-appointments-result-count">
                        {filteredAppointments.length} Appointments
                    </span>
                </div>

                <div className="staff-appointments-table-responsive">

                    <table className="staff-appointments-table">

                        <thead>
                            <tr>
                                <th>Appointment ID</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Date & Time</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredAppointments.length > 0 ? (

                                filteredAppointments.map((appointment) => (

                                    <tr key={appointment.id}>

                                        <td>
                                            <span className="staff-appointment-id">
                                                {appointment.id}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="staff-appointment-person">
                                                <div className="staff-appointment-avatar">
                                                    {appointment.patient.charAt(0)}
                                                </div>
                                                <div>
                                                    <strong>{appointment.patient}</strong>
                                                    <span>{appointment.patientId}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{appointment.doctor}</td>

                                        <td>{appointment.department}</td>

                                        <td>
                                            <div className="staff-appointment-date">
                                                <strong>{formatDate(appointment.date)}</strong>
                                                <span>{appointment.time}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="staff-appointment-type offline">
                                                Offline
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`staff-appointment-status ${appointment.status.toLowerCase()}`}>
                                                {appointment.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="staff-appointment-view-btn"
                                                onClick={() => handleView(appointment)}
                                                title="View Appointment"
                                            >
                                                <i className="bi bi-eye"></i>
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="8">
                                        <div className="staff-appointments-empty">
                                            <i className="bi bi-calendar-x"></i>
                                            <h5>No appointments found</h5>
                                            <p>Try changing your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>
            </div>

            {/* APPOINTMENT DETAILS MODAL */}

            {showModal && selectedAppointment && (

                <div
                    className="staff-appointment-modal-overlay"
                    onClick={() => setShowModal(false)}
                >

                    <div
                        className="staff-appointment-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="staff-appointment-modal-header">
                            <div>
                                <h5>Appointment Details</h5>
                                <p>Complete appointment information</p>
                            </div>

                            <button onClick={() => setShowModal(false)}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="staff-appointment-modal-profile">
                            <div className="staff-appointment-modal-avatar">
                                <i className="bi bi-calendar-check-fill"></i>
                            </div>
                            <h5>{selectedAppointment.patient}</h5>
                            <span>{selectedAppointment.id}</span>
                        </div>

                        <div className="staff-appointment-modal-details">

                            <div>
                                <span>Patient ID</span>
                                <strong>{selectedAppointment.patientId}</strong>
                            </div>

                            <div>
                                <span>Doctor</span>
                                <strong>{selectedAppointment.doctor}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedAppointment.department}</strong>
                            </div>

                            <div>
                                <span>Appointment Date</span>
                                <strong>{formatDate(selectedAppointment.date)}</strong>
                            </div>

                            <div>
                                <span>Appointment Time</span>
                                <strong>{selectedAppointment.time}</strong>
                            </div>

                            <div>
                                <span>Appointment Type</span>
                                <strong>Offline</strong>
                            </div>

                            <div>
                                <span>Appointment Status</span>
                                <strong>{selectedAppointment.status}</strong>
                            </div>

                        </div>

                        <div className="staff-appointment-modal-actions">

                            <button
                                className="staff-appointment-modal-close"
                                onClick={() => setShowModal(false)}
                            >
                                Close
                            </button>

                            {selectedAppointment.status === "Pending" && (
                                <>
                                    <button
                                        className="staff-appointment-reject"
                                        onClick={() => handleStatusChange(selectedAppointment.id, "Cancelled")}
                                    >
                                        Cancel Appointment
                                    </button>

                                    <button
                                        className="staff-appointment-confirm"
                                        onClick={() => handleStatusChange(selectedAppointment.id, "Confirmed")}
                                    >
                                        Confirm Appointment
                                    </button>
                                </>
                            )}

                        </div>

                    </div>

                </div>

            )}

        </div>
    )
}

export default StaffAppointments
