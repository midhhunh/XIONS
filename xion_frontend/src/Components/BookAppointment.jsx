import React, { useState } from 'react'
import "./BookAppointment.css"
import { Link } from 'react-router-dom';

const doctors = [
    {
        id: 1,
        name: "Dr. Ananya Sharma",
        department: "Cardiology",
        qualification: "MBBS, MD - Cardiology"
    },
    {
        id: 2,
        name: "Dr. Rahul Menon",
        department: "Neurology",
        qualification: "MBBS, DM - Neurology"
    },
    {
        id: 3,
        name: "Dr. Priya Nair",
        department: "Dermatology",
        qualification: "MBBS, MD - Dermatology"
    },
    {
        id: 4,
        name: "Dr. Arjun Kumar",
        department: "Orthopedics",
        qualification: "MBBS, MS - Orthopedics"
    },
    {
        id: 5,
        name: "Dr. Meera Thomas",
        department: "Pediatrics",
        qualification: "MBBS, MD - Pediatrics"
    }
];

const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM"
];
function BookAppointment() {

    const [appointment, setAppointment] = useState({
        department: "",
        doctor: "",
        date: "",
        time: "",
        appointmentType: "offline",
        reason: "",
        notes: ""
    });
    const [success, setSuccess] = useState(false);

    const today = new Date().toLocaleDateString("en-CA");

    const filteredDoctors = doctors.filter((doctor) => doctor.department === appointment.department);

    const selectedDoctor = doctors.find((doctor) => doctor.id === Number(appointment.doctor));

    const handleChange = (e) => {
        const { name, value } = e.target;

        setAppointment((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "department" ? { doctor: "" } : {}),
            ...(name === "date" ? { time: "" } : {})
        }));
        setSuccess(false);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(true);
    }


    return (
        <div className="book-appointment-page">

            {/* Page Header */}
            <div className="booking-page-header">

                <Link
                    to="/patient-dashboard"
                    className="booking-back-link"
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Dashboard
                </Link>

                <div className="booking-heading">
                    <div>
                        <span className="booking-eyebrow">
                            PATIENT SERVICES
                        </span>

                        <h2>Book an Appointment</h2>

                        <p>
                            Schedule your consultation with our experienced
                            medical professionals.
                        </p>
                    </div>

                    <div className="booking-header-icon">
                        <i className="bi bi-calendar2-check"></i>
                    </div>
                </div>

            </div>

            <div className="booking-layout">

                {/* Booking Form */}
                <div className="booking-form-card">

                    <div className="booking-card-heading">
                        <div className="booking-heading-icon">
                            <i className="bi bi-calendar-plus"></i>
                        </div>

                        <div>
                            <h4>Appointment Details</h4>
                            <p>Enter your appointment information below.</p>
                        </div>
                    </div>

                    {success && (
                        <div className="booking-success-message">
                            <i className="bi bi-check-circle-fill"></i>
                            <div>
                                <strong>Appointment details submitted!</strong>
                                <p>
                                    This is a frontend preview. Your appointment
                                    has not been saved to the hospital system.
                                </p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* Department */}
                        <div className="booking-section-title">
                            <span>01</span>
                            <h5>Choose Your Specialist</h5>
                        </div>

                        <div className="booking-form-grid">

                            <div className="booking-field">
                                <label>
                                    Department <span>*</span>
                                </label>

                                <select
                                    name="department"
                                    value={appointment.department}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Department</option>
                                    <option value="Cardiology">Cardiology</option>
                                    <option value="Neurology">Neurology</option>
                                    <option value="Dermatology">Dermatology</option>
                                    <option value="Orthopedics">Orthopedics</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                </select>
                            </div>

                            <div className="booking-field">
                                <label>
                                    Select Doctor <span>*</span>
                                </label>

                                <select
                                    name="doctor"
                                    value={appointment.doctor}
                                    onChange={handleChange}
                                    required
                                    disabled={!appointment.department}
                                >
                                    <option value="">
                                        {appointment.department
                                            ? "Select Doctor"
                                            : "Choose department first"}
                                    </option>

                                    {filteredDoctors.map((doctor) => (
                                        <option
                                            key={doctor.id}
                                            value={doctor.id}
                                        >
                                            {doctor.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {selectedDoctor && (
                            <div className="selected-doctor-info">
                                <div className="selected-doctor-avatar">
                                    <i className="bi bi-person-fill"></i>
                                </div>

                                <div>
                                    <strong>{selectedDoctor.name}</strong>
                                    <span>{selectedDoctor.qualification}</span>
                                    <small>{selectedDoctor.department}</small>
                                </div>

                                <i className="bi bi-patch-check-fill"></i>
                            </div>
                        )}

                        {/* Date and Time */}
                        <div className="booking-section-title">
                            <span>02</span>
                            <h5>Select Date & Time</h5>
                        </div>

                        <div className="booking-form-grid">

                            <div className="booking-field">
                                <label>
                                    Appointment Date <span>*</span>
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    value={appointment.date}
                                    min={today}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="booking-field">
                                <label>
                                    Available Time Slot <span>*</span>
                                </label>

                                <select
                                    name="time"
                                    value={appointment.time}
                                    onChange={handleChange}
                                    disabled={!appointment.date}
                                    required
                                >
                                    <option value="">
                                        {appointment.date
                                            ? "Select Time Slot"
                                            : "Choose date first"}
                                    </option>

                                    {timeSlots.map((slot) => (
                                        <option key={slot} value={slot}>
                                            {slot}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        <p className="booking-field-hint">
                            <i className="bi bi-info-circle"></i>
                            Time slots are temporary sample data.
                        </p>

                        {/* Appointment Type */}
                        <div className="booking-section-title">
                            <span>03</span>
                            <h5>Appointment Type</h5>
                        </div>

                        <div className="appointment-type-options">

                            <label className="appointment-type-card selected">
                                <input
                                    type="radio"
                                    name="appointmentType"
                                    value="Offline"
                                    checked={appointment.appointmentType === "Offline"}
                                    onChange={handleChange}
                                />

                                <i className="bi bi-hospital"></i>

                                <div>
                                    <strong>Offline Visit</strong>
                                    <span>Visit the hospital</span>
                                </div>

                                <i className="bi bi-check-circle-fill type-check"></i>
                            </label>

                        </div>

                        {/* Reason */}
                        <div className="booking-section-title">
                            <span>04</span>
                            <h5>Additional Information</h5>
                        </div>

                        <div className="booking-field booking-full-field">
                            <label>
                                Reason for Visit <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="reason"
                                value={appointment.reason}
                                onChange={handleChange}
                                placeholder="Briefly describe your reason for visiting"
                                required
                                maxLength={150}
                            />
                        </div>

                        <div className="booking-field booking-full-field">
                            <label>Additional Notes</label>

                            <textarea
                                name="notes"
                                value={appointment.notes}
                                onChange={handleChange}
                                placeholder="Mention any additional information (optional)"
                                rows="4"
                                maxLength={500}
                            ></textarea>
                        </div>

                        <div className="booking-form-actions">
                            <button
                                type="button"
                                className="booking-cancel-btn"
                                onClick={() => {
                                    setAppointment({
                                        department: "",
                                        doctor: "",
                                        date: "",
                                        time: "",
                                        appointmentType: "Offline",
                                        reason: "",
                                        notes: ""
                                    });
                                    setSuccess(false);
                                }}
                            >
                                Clear Form
                            </button>

                            <button
                                type="submit"
                                className="booking-submit-btn"
                            >
                                Confirm Appointment
                                <i className="bi bi-arrow-right"></i>
                            </button>
                        </div>

                    </form>
                </div>

                {/* Appointment Summary */}
                <aside className="booking-summary-card">

                    <div className="booking-summary-top">
                        <div className="booking-summary-icon">
                            <i className="bi bi-clipboard2-check"></i>
                        </div>

                        <h4>Booking Summary</h4>
                        <p>Review your appointment details.</p>
                    </div>

                    <div className="booking-summary-content">

                        <div className="summary-item">
                            <span>Department</span>
                            <strong>
                                {appointment.department || "Not selected"}
                            </strong>
                        </div>

                        <div className="summary-item">
                            <span>Doctor</span>
                            <strong>
                                {selectedDoctor?.name || "Not selected"}
                            </strong>
                        </div>

                        <div className="summary-item">
                            <span>Date</span>
                            <strong>
                                {appointment.date || "Not selected"}
                            </strong>
                        </div>

                        <div className="summary-item">
                            <span>Time</span>
                            <strong>
                                {appointment.time || "Not selected"}
                            </strong>
                        </div>

                        <div className="summary-item">
                            <span>Appointment Type</span>
                            <strong>{appointment.appointmentType}</strong>
                        </div>

                    </div>

                    <div className="booking-summary-note">
                        <i className="bi bi-shield-check"></i>
                        <div>
                            <strong>Your health matters</strong>
                            <p>
                                Please arrive a little early for your
                                scheduled hospital visit.
                            </p>
                        </div>
                    </div>

                    <div className="booking-help">
                        <i className="bi bi-headset"></i>
                        <div>
                            <strong>Need assistance?</strong>
                            <p>Contact our patient support team.</p>
                        </div>
                    </div>

                </aside>

            </div>

        </div>
    )
}

export default BookAppointment
