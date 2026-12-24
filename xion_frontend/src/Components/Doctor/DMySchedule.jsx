import React, { useState } from 'react'
import "./DMySchedule.css"

function DMySchedule() {
    const [selectedDay, setSelectedDay] = useState("Monday");
    const [schedule, setSchedule] = useState([
        {
            day: "Monday",
            startTime: "09:00 AM",
            endTime: "05:00 PM",
            breakTime: "01:00 PM - 02:00 PM",
            slots: 12,
            booked: 8,
            status: "Available"
        },
        {
            day: "Tuesday",
            startTime: "09:00 AM",
            endTime: "05:00 PM",
            breakTime: "01:00 PM - 02:00 PM",
            slots: 12,
            booked: 10,
            status: "Available"
        },
        {
            day: "Wednesday",
            startTime: "10:00 AM",
            endTime: "04:00 PM",
            breakTime: "01:00 PM - 02:00 PM",
            slots: 10,
            booked: 6,
            status: "Available"
        },
        {
            day: "Thursday",
            startTime: "09:00 AM",
            endTime: "05:00 PM",
            breakTime: "01:00 PM - 02:00 PM",
            slots: 12,
            booked: 9,
            status: "Available"
        },
        {
            day: "Friday",
            startTime: "09:00 AM",
            endTime: "03:00 PM",
            breakTime: "12:30 PM - 01:30 PM",
            slots: 8,
            booked: 5,
            status: "Available"
        },
        {
            day: "Saturday",
            startTime: "09:00 AM",
            endTime: "01:00 PM",
            breakTime: "No Break",
            slots: 6,
            booked: 3,
            status: "Available"
        },
        {
            day: "Sunday",
            startTime: "--",
            endTime: "--",
            breakTime: "--",
            slots: 0,
            booked: 0,
            status: "Day Off"
        }
    ]);

    const selectedSchedule = schedule.find(item => item.day === selectedDay);
    const totalSlots = schedule.reduce((total, item) => total + item.slots, 0);
    const bookedSlots = schedule.reduce((total, item) => total + item.booked, 0);
    const availableSlots = totalSlots - bookedSlots;
    const workingDays = schedule.filter(item => item.status === "Available").length;
    return (
        <div className="doctor-schedule-page">

            {/* PAGE HEADER */}
            <div className="schedule-page-header">

                <div>
                    <span className="schedule-eyebrow">
                        <i className="bi bi-calendar-week"></i>
                        SCHEDULE MANAGEMENT
                    </span>

                    <h2>My Schedule</h2>

                    <p>
                        Manage your weekly working hours and
                        monitor your consultation availability.
                    </p>
                </div>

                <div className="schedule-header-badge">
                    <i className="bi bi-clock-history"></i>
                    Weekly Schedule
                </div>

            </div>

            {/* STATISTICS */}
            <div className="schedule-stats-grid">

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon working-icon">
                        <i className="bi bi-calendar-check"></i>
                    </div>

                    <div>
                        <span>Working Days</span>
                        <h3>{workingDays}</h3>
                    </div>
                </div>

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon total-slots-icon">
                        <i className="bi bi-grid"></i>
                    </div>

                    <div>
                        <span>Total Slots</span>
                        <h3>{totalSlots}</h3>
                    </div>
                </div>

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon booked-slots-icon">
                        <i className="bi bi-person-check"></i>
                    </div>

                    <div>
                        <span>Booked Slots</span>
                        <h3>{bookedSlots}</h3>
                    </div>
                </div>

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon available-slots-icon">
                        <i className="bi bi-clock"></i>
                    </div>

                    <div>
                        <span>Available Slots</span>
                        <h3>{availableSlots}</h3>
                    </div>
                </div>

            </div>

            {/* WEEKLY SCHEDULE */}
            <section className="weekly-schedule-section">

                <div className="schedule-section-heading">
                    <div>
                        <h4>Weekly Working Schedule</h4>
                        <p>Select a day to view your working hours</p>
                    </div>

                    <span className="schedule-week-badge">
                        <i className="bi bi-calendar3"></i>
                        Weekly Overview
                    </span>
                </div>

                <div className="schedule-days-grid">

                    {schedule.map(item => (

                        <button
                            key={item.day}
                            className={`schedule-day-card ${selectedDay === item.day ? "selected" : ""
                                } ${item.status === "Day Off" ? "day-off" : ""}`}
                            onClick={() => setSelectedDay(item.day)}
                        >

                            <span className="schedule-day-name">
                                {item.day}
                            </span>

                            <strong>
                                {item.status === "Day Off"
                                    ? "OFF"
                                    : `${item.startTime} - ${item.endTime}`}
                            </strong>

                            <span className={`schedule-day-status ${item.status === "Day Off" ? "off" : "on"
                                }`}>
                                {item.status}
                            </span>

                        </button>

                    ))}

                </div>

            </section>

            {/* SELECTED DAY DETAILS */}
            {selectedSchedule && (

                <section className="selected-schedule-section">

                    <div className="schedule-section-heading">
                        <div>
                            <h4>{selectedSchedule.day} Schedule</h4>
                            <p>Your working hours and appointment availability</p>
                        </div>

                        <span className={`schedule-status-label ${selectedSchedule.status === "Day Off"
                                ? "off"
                                : "available"
                            }`}>
                            {selectedSchedule.status}
                        </span>
                    </div>

                    {selectedSchedule.status === "Day Off" ? (

                        <div className="schedule-day-off-message">
                            <i className="bi bi-calendar-x"></i>
                            <h5>Day Off</h5>
                            <p>You have no scheduled consultations on this day.</p>
                        </div>

                    ) : (

                        <>

                            <div className="schedule-details-grid">

                                <div className="schedule-detail-card">
                                    <div className="schedule-detail-icon">
                                        <i className="bi bi-clock"></i>
                                    </div>

                                    <div>
                                        <span>Starting Time</span>
                                        <strong>{selectedSchedule.startTime}</strong>
                                    </div>
                                </div>

                                <div className="schedule-detail-card">
                                    <div className="schedule-detail-icon">
                                        <i className="bi bi-clock-fill"></i>
                                    </div>

                                    <div>
                                        <span>Ending Time</span>
                                        <strong>{selectedSchedule.endTime}</strong>
                                    </div>
                                </div>

                                <div className="schedule-detail-card">
                                    <div className="schedule-detail-icon">
                                        <i className="bi bi-cup-hot"></i>
                                    </div>

                                    <div>
                                        <span>Break Time</span>
                                        <strong>{selectedSchedule.breakTime}</strong>
                                    </div>
                                </div>

                            </div>

                            {/* SLOT AVAILABILITY */}
                            <div className="schedule-slot-section">

                                <div className="schedule-slot-heading">
                                    <div>
                                        <h5>Appointment Slot Availability</h5>
                                        <p>Daily consultation slot overview</p>
                                    </div>

                                    <strong>
                                        {selectedSchedule.booked} / {selectedSchedule.slots}
                                    </strong>
                                </div>

                                <div className="schedule-progress-track">
                                    <div
                                        className="schedule-progress-fill"
                                        style={{
                                            width: `${selectedSchedule.slots
                                                    ? (selectedSchedule.booked /
                                                        selectedSchedule.slots) * 100
                                                    : 0
                                                }%`
                                        }}
                                    ></div>
                                </div>

                                <div className="schedule-slot-summary">

                                    <span>
                                        <i className="bi bi-circle-fill booked-dot"></i>
                                        Booked: {selectedSchedule.booked}
                                    </span>

                                    <span>
                                        <i className="bi bi-circle-fill free-dot"></i>
                                        Available: {selectedSchedule.slots - selectedSchedule.booked}
                                    </span>

                                </div>

                            </div>

                        </>

                    )}

                </section>

            )}

            {/* SCHEDULE INFORMATION */}
            <div className="schedule-information-card">

                <div className="schedule-information-icon">
                    <i className="bi bi-info-circle"></i>
                </div>

                <div>
                    <h5>Schedule Information</h5>
                    <p>
                        Your working hours are managed according to the
                        hospital's approved schedule. Contact the hospital
                        administrator if you need to change your working hours.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default DMySchedule
