import React, { useMemo, useState } from 'react'
import "./HAppointments.css"

function HAppointments() {
    const [appointments, setAppointments] = useState([
        {
            id: "APT001",
            patient: "Arun Kumar",
            patientId: "PAT001",
            doctor: "Dr. James Mathew",
            doctorId: "DOC001",
            department: "Cardiology",
            date: "2026-12-08",
            time: "09:30 AM",
            type: "Offline",
            reason: "Chest pain consultation",
            status: "Confirmed"
        },
        {
            id: "APT002",
            patient: "Meera Nair",
            patientId: "PAT002",
            doctor: "Dr. Sarah Thomas",
            doctorId: "DOC002",
            department: "Neurology",
            date: "2026-12-08",
            time: "10:30 AM",
            type: "Online",
            reason: "Frequent headaches",
            status: "Pending"
        },
        {
            id: "APT003",
            patient: "Rahul Menon",
            patientId: "PAT003",
            doctor: "Dr. Rahul Menon",
            doctorId: "DOC003",
            department: "Orthopedics",
            date: "2026-12-09",
            time: "11:00 AM",
            type: "Offline",
            reason: "Knee pain",
            status: "Completed"
        },
        {
            id: "APT004",
            patient: "Anjali S",
            patientId: "PAT004",
            doctor: "Dr. Meera Nair",
            doctorId: "DOC004",
            department: "Pediatrics",
            date: "2026-12-09",
            time: "02:00 PM",
            type: "Online",
            reason: "General consultation",
            status: "Confirmed"
        },
        {
            id: "APT005",
            patient: "Vishnu Raj",
            patientId: "PAT005",
            doctor: "Dr. James Mathew",
            doctorId: "DOC001",
            department: "Cardiology",
            date: "2026-12-10",
            time: "09:00 AM",
            type: "Offline",
            reason: "Heart checkup",
            status: "Cancelled"
        },
        {
            id: "APT006",
            patient: "Divya Mohan",
            patientId: "PAT006",
            doctor: "Dr. Anjali S",
            doctorId: "DOC005",
            department: "Dermatology",
            date: "2026-12-10",
            time: "03:30 PM",
            type: "Online",
            reason: "Skin allergy consultation",
            status: "Pending"
        }
    ]);
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const totalAppointments = appointments.length;
    const confirmedAppointments = appointments.filter(item => item.status === "Confirmed").length;
    const pendingAppointments = appointments.filter(item => item.status === "Pending").length;
    const completedAppointments = appointments.filter(item => item.status === "Completed").length;

    const filteredAppointments = useMemo(() => {
        const search = searchText.toLowerCase().trim();

        return appointments.filter(appointment => {
            const matchesSearch =
                appointment.id.toLowerCase().includes(search) ||
                appointment.patient.toLowerCase().includes(search) ||
                appointment.patientId.toLowerCase().includes(search) ||
                appointment.doctor.toLowerCase().includes(search) ||
                appointment.doctorId.toLowerCase().includes(search) ||
                appointment.department.toLowerCase().includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                appointment.status === statusFilter;

            const matchesType =
                typeFilter === "All" ||
                appointment.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [appointments, searchText, statusFilter, typeFilter]);
    const handleReset = () => {
        setSearchText("");
        setStatusFilter("All");
        setTypeFilter("All");
    };

    // Update appointment status
    const handleStatusChange = (id, newStatus) => {
        setAppointments(prev => prev.map(appointment => appointment.id === id ? { ...appointment, status: newStatus } : appointment));
        setSelectedAppointment(prev => prev && prev.id === id ? { ...prev, status: newStatus } : prev);
    };

    const getStatusClass = (status) => {
        return status.toLowerCase();
    };
    return (
        <div className="hospital-appointments">

            {/* Page Header */}
            <div className="hospital-appointments-header">
                <div>
                    <span className="hospital-page-eyebrow">
                        APPOINTMENT MANAGEMENT
                    </span>

                    <h2>Appointments Management</h2>

                    <p>
                        Monitor and manage all hospital appointments.
                    </p>
                </div>

                <div className="hospital-appointments-header-icon">
                    <i className="bi bi-calendar2-check-fill"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="hospital-appointment-stats">

                <div className="hospital-appointment-stat-card">
                    <div className="hospital-appointment-stat-icon red">
                        <i className="bi bi-calendar-check-fill"></i>
                    </div>
                    <div>
                        <span>Total Appointments</span>
                        <h3>{totalAppointments}</h3>
                    </div>
                </div>

                <div className="hospital-appointment-stat-card">
                    <div className="hospital-appointment-stat-icon green">
                        <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div>
                        <span>Confirmed</span>
                        <h3>{confirmedAppointments}</h3>
                    </div>
                </div>

                <div className="hospital-appointment-stat-card">
                    <div className="hospital-appointment-stat-icon orange">
                        <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                        <span>Pending</span>
                        <h3>{pendingAppointments}</h3>
                    </div>
                </div>

                <div className="hospital-appointment-stat-card">
                    <div className="hospital-appointment-stat-icon purple">
                        <i className="bi bi-clipboard2-check-fill"></i>
                    </div>
                    <div>
                        <span>Completed</span>
                        <h3>{completedAppointments}</h3>
                    </div>
                </div>

            </div>

            {/* Appointment Table */}
            <div className="hospital-appointment-table-panel">

                <div className="hospital-appointment-table-heading">
                    <div>
                        <h4>All Appointments</h4>
                        <p>View and monitor patient bookings</p>
                    </div>

                    <span className="hospital-appointment-count">
                        {filteredAppointments.length} Appointments
                    </span>
                </div>

                {/* Filters */}
                <div className="hospital-appointment-filters">

                    <div className="hospital-appointment-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search patient, doctor, ID or department..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />

                        {searchText && (
                            <button
                                type="button"
                                onClick={() => setSearchText("")}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        )}
                    </div>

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

                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-appointment-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-appointment-table-wrapper">

                    <table className="hospital-appointment-table">

                        <thead>
                            <tr>
                                <th>Appointment ID</th>
                                <th>Patient</th>
                                <th>Doctor / Department</th>
                                <th>Date & Time</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredAppointments.length > 0 ? (

                                filteredAppointments.map(appointment => (

                                    <tr key={appointment.id}>

                                        <td>
                                            <span className="hospital-appointment-id">
                                                {appointment.id}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-appointment-person">
                                                <div className="hospital-appointment-avatar">
                                                    {appointment.patient.charAt(0)}
                                                </div>

                                                <div>
                                                    <strong>{appointment.patient}</strong>
                                                    <span>{appointment.patientId}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-appointment-doctor">
                                                <strong>{appointment.doctor}</strong>
                                                <span>{appointment.department}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-appointment-date">
                                                <strong>{appointment.date}</strong>
                                                <span>
                                                    <i className="bi bi-clock"></i>
                                                    {appointment.time}
                                                </span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className={`hospital-appointment-type ${appointment.type.toLowerCase()}`}>
                                                <i className={`bi ${appointment.type === "Online" ? "bi-camera-video" : "bi-hospital"}`}></i>
                                                {appointment.type}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`hospital-appointment-status ${getStatusClass(appointment.status)}`}>
                                                {appointment.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-appointment-actions">

                                                <button
                                                    type="button"
                                                    title="View Details"
                                                    onClick={() => setSelectedAppointment(appointment)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {appointment.status === "Pending" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            title="Confirm Appointment"
                                                            onClick={() => handleStatusChange(appointment.id, "Confirmed")}
                                                        >
                                                            <i className="bi bi-check-lg"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            title="Cancel Appointment"
                                                            onClick={() => handleStatusChange(appointment.id, "Cancelled")}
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
                                    <td colSpan="7">
                                        <div className="hospital-appointment-empty">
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

            {/* Appointment Details Modal */}
            {selectedAppointment && (

                <div
                    className="hospital-appointment-modal-overlay"
                    onClick={() => setSelectedAppointment(null)}
                >

                    <div
                        className="hospital-appointment-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-appointment-modal-header">
                            <div>
                                <span>APPOINTMENT INFORMATION</span>
                                <h4>Appointment Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedAppointment(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-appointment-detail-banner">

                            <div className="hospital-appointment-detail-icon">
                                <i className="bi bi-calendar2-check-fill"></i>
                            </div>

                            <div>
                                <h4>{selectedAppointment.patient}</h4>
                                <span>
                                    {selectedAppointment.id} · {selectedAppointment.patientId}
                                </span>
                            </div>

                            <span className={`hospital-appointment-status ${getStatusClass(selectedAppointment.status)}`}>
                                {selectedAppointment.status}
                            </span>

                        </div>

                        <div className="hospital-appointment-detail-grid">

                            <div>
                                <span>Doctor</span>
                                <strong>{selectedAppointment.doctor}</strong>
                            </div>

                            <div>
                                <span>Doctor ID</span>
                                <strong>{selectedAppointment.doctorId}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedAppointment.department}</strong>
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
                                <span>Appointment Type</span>
                                <strong>{selectedAppointment.type}</strong>
                            </div>

                            <div className="full-width">
                                <span>Reason for Appointment</span>
                                <strong>{selectedAppointment.reason}</strong>
                            </div>

                        </div>

                        {selectedAppointment.status === "Pending" && (
                            <div className="hospital-appointment-modal-actions">

                                <button
                                    type="button"
                                    className="hospital-appointment-confirm-btn"
                                    onClick={() => handleStatusChange(selectedAppointment.id, "Confirmed")}
                                >
                                    <i className="bi bi-check-circle"></i>
                                    Confirm
                                </button>

                                <button
                                    type="button"
                                    className="hospital-appointment-cancel-btn"
                                    onClick={() => handleStatusChange(selectedAppointment.id, "Cancelled")}
                                >
                                    <i className="bi bi-x-circle"></i>
                                    Cancel Appointment
                                </button>

                            </div>
                        )}

                        <div className="hospital-appointment-modal-footer">
                            <button
                                type="button"
                                onClick={() => setSelectedAppointment(null)}
                            >
                                Close
                            </button>
                        </div>

                    </div>

                </div>

            )}

        </div>
    )
}

export default HAppointments
