import React, { useState } from 'react'
import "./Vaccination.css"
import { Link } from 'react-router-dom';

const vaccinationHistory = [
    {
        id: 1,
        vaccine: "Hepatitis B",
        dose: "Dose 3",
        date: "15 Aug 2026",
        hospital: "XIONS Healthcare",
        status: "Completed",
        icon: "bi-shield-check"
    },
    {
        id: 2,
        vaccine: "Influenza",
        dose: "Annual Dose",
        date: "10 Jun 2026",
        hospital: "XIONS Healthcare",
        status: "Completed",
        icon: "bi-virus"
    },
    {
        id: 3,
        vaccine: "Tetanus",
        dose: "Booster Dose",
        date: "20 Mar 2026",
        hospital: "XIONS Healthcare",
        status: "Completed",
        icon: "bi-heart-pulse"
    }
];

const vaccineOptions = [
    "Hepatitis B",
    "Influenza",
    "Tetanus",
    "MMR",
    "HPV",
    "Pneumococcal",
    "Other"
];


function Vaccination() {
    const [booking, setBooking] = useState({
        vaccine: "",
        date: "",
        time: "",
        notes: ""
    });
    const [showBooking, setShowBooking] = useState(false);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [success, setSuccess] = useState(false);

    const today = new Date().toLocaleDateString("en-CA");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBooking((prev) => ({
            ...prev,
            [name]: value
        }));
        setSuccess(false);
    };

    const handleBooking = (e) => {
        e.preventDefault();
        setSuccess(true);
    };

    const closeBooking = () => {
        setShowBooking(false);
        setSuccess(false);
        setBooking({
            vaccine: "",
            date: "",
            time: "",
            notes: ""
        });
    };
    return (
        <div className="vaccination-page">

            {/* PAGE HEADER */}
            <div className="vaccination-page-header">

                <Link
                    to="/patient-dashboard"
                    className="vaccination-back-link"
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to Dashboard
                </Link>

                <div className="vaccination-heading">
                    <div>
                        <span className="vaccination-eyebrow">
                            PATIENT HEALTH SERVICES
                        </span>

                        <h2>My Vaccinations</h2>

                        <p>
                            Manage your vaccination schedule and keep track
                            of your immunization history.
                        </p>
                    </div>

                    <div className="vaccination-header-icon">
                        <i className="bi bi-shield-plus"></i>
                    </div>
                </div>

            </div>

            {/* STATISTICS */}
            <section className="vaccination-stats">

                <div className="vaccination-stat-card">
                    <div className="vaccination-stat-icon red">
                        <i className="bi bi-shield-check"></i>
                    </div>
                    <div>
                        <span>Completed Doses</span>
                        <h3>05</h3>
                        <small>Successfully completed</small>
                    </div>
                </div>

                <div className="vaccination-stat-card">
                    <div className="vaccination-stat-icon orange">
                        <i className="bi bi-calendar-event"></i>
                    </div>
                    <div>
                        <span>Upcoming Doses</span>
                        <h3>01</h3>
                        <small>Pending vaccination</small>
                    </div>
                </div>

                <div className="vaccination-stat-card">
                    <div className="vaccination-stat-icon green">
                        <i className="bi bi-clipboard2-check"></i>
                    </div>
                    <div>
                        <span>Total Vaccinations</span>
                        <h3>06</h3>
                        <small>Recorded in your history</small>
                    </div>
                </div>

            </section>

            {/* UPCOMING VACCINATION */}
            <section className="vaccination-upcoming-card">

                <div className="vaccination-upcoming-icon">
                    <i className="bi bi-bell"></i>
                </div>

                <div className="vaccination-upcoming-info">
                    <span className="upcoming-label">
                        UPCOMING VACCINATION
                    </span>

                    <h4>Influenza Vaccine</h4>

                    <p>
                        Your next annual influenza vaccination is due.
                        Please schedule your visit.
                    </p>

                    <div className="vaccination-due-date">
                        <i className="bi bi-calendar3"></i>
                        Due: 15 December 2026
                    </div>
                </div>

                <button
                    type="button"
                    className="vaccination-schedule-btn"
                    onClick={() => setShowBooking(true)}
                >
                    <i className="bi bi-calendar-plus"></i>
                    Schedule Now
                </button>

            </section>

            {/* VACCINATION HISTORY */}
            <section className="vaccination-history-section">

                <div className="vaccination-section-heading">
                    <div>
                        <h4>Vaccination History</h4>
                        <p>View your previously recorded vaccinations.</p>
                    </div>

                    <span className="vaccination-record-count">
                        {vaccinationHistory.length} Records
                    </span>
                </div>

                <div className="vaccination-history-list">

                    {vaccinationHistory.map((record) => (
                        <div className="vaccination-history-card" key={record.id}>

                            <div className="vaccination-history-icon">
                                <i className={`bi ${record.icon}`}></i>
                            </div>

                            <div className="vaccination-history-info">
                                <h5>{record.vaccine}</h5>
                                <span>{record.dose}</span>
                                <small>
                                    <i className="bi bi-hospital"></i>
                                    {record.hospital}
                                </small>
                            </div>

                            <div className="vaccination-history-date">
                                <span>Vaccination Date</span>
                                <strong>{record.date}</strong>
                            </div>

                            <div className="vaccination-completed-status">
                                <i className="bi bi-check-circle-fill"></i>
                                {record.status}
                            </div>

                            <button
                                type="button"
                                className="vaccination-view-btn"
                                onClick={() => setSelectedRecord(record)}
                                aria-label={`View ${record.vaccine} details`}
                            >
                                <i className="bi bi-eye"></i>
                            </button>

                        </div>
                    ))}

                </div>

            </section>

            {/* HEALTH REMINDER */}
            <section className="vaccination-health-reminder">
                <div className="vaccination-reminder-icon">
                    <i className="bi bi-info-circle"></i>
                </div>

                <div>
                    <h5>Keep Your Vaccination Records Updated</h5>
                    <p>
                        Make sure your vaccination history is accurate.
                        Contact the hospital if any previous dose is missing
                        from your records.
                    </p>
                </div>
            </section>

            {/* BOOKING MODAL */}
            {showBooking && (
                <div
                    className="vaccination-modal-overlay"
                    onClick={closeBooking}
                >
                    <div
                        className="vaccination-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="vaccination-modal-header">
                            <div>
                                <span>VACCINATION SERVICES</span>
                                <h4>Book a Vaccination</h4>
                                <p>Choose your vaccine and preferred date.</p>
                            </div>

                            <button
                                type="button"
                                onClick={closeBooking}
                                aria-label="Close booking form"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        {success ? (
                            <div className="vaccination-booking-success">
                                <i className="bi bi-check-circle-fill"></i>
                                <h4>Request Submitted!</h4>
                                <p>
                                    Your vaccination booking request has been
                                    submitted in this frontend preview.
                                    It has not been saved to the hospital system.
                                </p>
                                <button
                                    type="button"
                                    onClick={closeBooking}
                                >
                                    Done
                                </button>
                            </div>
                        ) : (
                            <form
                                className="vaccination-booking-form"
                                onSubmit={handleBooking}
                            >
                                <div className="vaccination-form-field">
                                    <label>
                                        Select Vaccine <span>*</span>
                                    </label>

                                    <select
                                        name="vaccine"
                                        value={booking.vaccine}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Choose a vaccine
                                        </option>

                                        {vaccineOptions.map((vaccine) => (
                                            <option
                                                value={vaccine}
                                                key={vaccine}
                                            >
                                                {vaccine}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="vaccination-form-grid">
                                    <div className="vaccination-form-field">
                                        <label>
                                            Preferred Date <span>*</span>
                                        </label>

                                        <input
                                            type="date"
                                            name="date"
                                            value={booking.date}
                                            min={today}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="vaccination-form-field">
                                        <label>
                                            Preferred Time <span>*</span>
                                        </label>

                                        <select
                                            name="time"
                                            value={booking.time}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">
                                                Select time
                                            </option>
                                            <option>09:00 AM</option>
                                            <option>10:00 AM</option>
                                            <option>11:00 AM</option>
                                            <option>02:00 PM</option>
                                            <option>03:00 PM</option>
                                            <option>04:00 PM</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="vaccination-form-field">
                                    <label>Additional Notes</label>

                                    <textarea
                                        name="notes"
                                        value={booking.notes}
                                        onChange={handleChange}
                                        rows="3"
                                        maxLength="500"
                                        placeholder="Add any relevant information (optional)"
                                    ></textarea>
                                </div>

                                <div className="vaccination-modal-actions">
                                    <button
                                        type="button"
                                        className="vaccination-modal-cancel"
                                        onClick={closeBooking}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="vaccination-modal-submit"
                                    >
                                        Submit Request
                                        <i className="bi bi-arrow-right"></i>
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}

            {/* RECORD DETAILS MODAL */}
            {selectedRecord && (
                <div
                    className="vaccination-modal-overlay"
                    onClick={() => setSelectedRecord(null)}
                >
                    <div
                        className="vaccination-modal vaccination-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="vaccination-modal-header">
                            <div>
                                <span>VACCINATION RECORD</span>
                                <h4>{selectedRecord.vaccine}</h4>
                                <p>Vaccination details</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedRecord(null)}
                                aria-label="Close details"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="vaccination-record-details">
                            <div>
                                <span>Vaccine</span>
                                <strong>{selectedRecord.vaccine}</strong>
                            </div>

                            <div>
                                <span>Dose</span>
                                <strong>{selectedRecord.dose}</strong>
                            </div>

                            <div>
                                <span>Vaccination Date</span>
                                <strong>{selectedRecord.date}</strong>
                            </div>

                            <div>
                                <span>Hospital</span>
                                <strong>{selectedRecord.hospital}</strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong className="record-status">
                                    <i className="bi bi-check-circle-fill"></i>
                                    {selectedRecord.status}
                                </strong>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="vaccination-details-close"
                            onClick={() => setSelectedRecord(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Vaccination
