import React, { useState } from 'react'
import "./StaffSchedules.css"

function StaffSchedules() {
    const [schedules, setSchedules] = useState([
        {
            id: 'SCH1001',
            doctorId: 'DOC1001',
            doctorName: 'Dr. James Mathew',
            department: 'Cardiology',
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            startTime: '09:00 AM',
            endTime: '02:00 PM',
            breakTime: '12:00 PM - 12:30 PM',
            slotDuration: '30 Minutes',
            totalSlots: 10,
            bookedSlots: 7,
            status: 'Active'
        },
        {
            id: 'SCH1002',
            doctorId: 'DOC1002',
            doctorName: 'Dr. Sarah Thomas',
            department: 'Neurology',
            days: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
            startTime: '10:00 AM',
            endTime: '04:00 PM',
            breakTime: '01:00 PM - 02:00 PM',
            slotDuration: '30 Minutes',
            totalSlots: 10,
            bookedSlots: 6,
            status: 'Active'
        },
        {
            id: 'SCH1003',
            doctorId: 'DOC1003',
            doctorName: 'Dr. John Varghese',
            department: 'Orthopedics',
            days: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
            startTime: '09:00 AM',
            endTime: '01:00 PM',
            breakTime: '11:00 AM - 11:30 AM',
            slotDuration: '20 Minutes',
            totalSlots: 10,
            bookedSlots: 10,
            status: 'Active'
        },
        {
            id: 'SCH1004',
            doctorId: 'DOC1004',
            doctorName: 'Dr. Anitha Raj',
            department: 'Dermatology',
            days: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
            startTime: '11:00 AM',
            endTime: '05:00 PM',
            breakTime: '02:00 PM - 02:30 PM',
            slotDuration: '30 Minutes',
            totalSlots: 10,
            bookedSlots: 4,
            status: 'Active'
        },
        {
            id: 'SCH1005',
            doctorId: 'DOC1005',
            doctorName: 'Dr. Michael Joseph',
            department: 'Pediatrics',
            days: ['Monday', 'Wednesday', 'Friday'],
            startTime: '09:00 AM',
            endTime: '03:00 PM',
            breakTime: '12:30 PM - 01:00 PM',
            slotDuration: '30 Minutes',
            totalSlots: 10,
            bookedSlots: 0,
            status: 'Inactive'
        },
        {
            id: 'SCH1006',
            doctorId: 'DOC1006',
            doctorName: 'Dr. Priya Menon',
            department: 'Gynecology',
            days: ['Tuesday', 'Thursday', 'Friday', 'Saturday'],
            startTime: '10:00 AM',
            endTime: '04:00 PM',
            breakTime: '01:00 PM - 01:30 PM',
            slotDuration: '30 Minutes',
            totalSlots: 10,
            bookedSlots: 8,
            status: 'Active'
        }
    ]);
    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [dayFilter, setDayFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const departments = [
        "All",
        ...new Set(schedules.map(schedule => schedule.department))
    ];

    const days = [
        'All',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
    ];
    const activeCount = schedules.filter(schedule => schedule.status === "Active").length;
    const inactiveCount = schedules.filter(schedule => schedule.status === "Inactive").length;

    const totalSlots = schedules.filter(schedule => schedule.status === "Active").reduce((total, schedule) => total + schedule.totalSlots, 0);

    const bookedSlots = schedules.filter(schedule => schedule.status === "Active").reduce((total, schedule) => total + schedule.bookedSlots, 0);

    const filteredSchedules = schedules.filter(schedule => {
        const searchMatch =
            schedule.doctorName.toLowerCase().includes(search.toLowerCase()) ||
            schedule.doctorId.toLowerCase().includes(search.toLowerCase()) ||
            schedule.id.toLowerCase().includes(search.toLowerCase()) ||
            schedule.department.toLowerCase().includes(search.toLowerCase());

        const departmentMatch =
            departmentFilter === "All" || schedule.department === departmentFilter;

        const dayMatch =
            dayFilter === "All" || schedule.days.includes(dayFilter);

        const statusMatch =
            statusFilter === "All" || schedule.status === statusFilter;

        return searchMatch && departmentMatch && dayMatch && statusMatch;
    });
    const handleView = (schedule) => {
        setSelectedSchedule(schedule);
        setShowModal(true);
    };
    const handleReset = () => {
        setSearch("");
        setDepartmentFilter("All");
        setDayFilter("All");
        setStatusFilter("All");
    };
    const closeModal = () => {
        setShowModal(false);
        setSelectedSchedule(null);
    };
    const getAvailableSlots = (schedule) => {
        return schedule.totalSlots - schedule.bookedSlots;
    };
    return (
        <div className="staff-schedule">

            {/* Page Header */}
            <div className="staff-schedule-header">
                <div>
                    <span className="staff-schedule-label">
                        HOSPITAL OPERATIONS
                    </span>
                    <h2>Doctor Schedules</h2>
                    <p>
                        View doctors' working days, consultation hours
                        and appointment slot availability.
                    </p>
                </div>

                <div className="staff-schedule-header-icon">
                    <i className="bi bi-calendar-week-fill"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="staff-schedule-stats">

                <div className="staff-schedule-stat-card">
                    <div className="staff-schedule-stat-icon total">
                        <i className="bi bi-calendar-check-fill"></i>
                    </div>
                    <div>
                        <p>Total Schedules</p>
                        <h3>{schedules.length}</h3>
                    </div>
                </div>

                <div className="staff-schedule-stat-card">
                    <div className="staff-schedule-stat-icon active">
                        <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div>
                        <p>Active Schedules</p>
                        <h3>{activeCount}</h3>
                    </div>
                </div>

                <div className="staff-schedule-stat-card">
                    <div className="staff-schedule-stat-icon inactive">
                        <i className="bi bi-calendar-x-fill"></i>
                    </div>
                    <div>
                        <p>Inactive Schedules</p>
                        <h3>{inactiveCount}</h3>
                    </div>
                </div>

                <div className="staff-schedule-stat-card">
                    <div className="staff-schedule-stat-icon slots">
                        <i className="bi bi-clock-fill"></i>
                    </div>
                    <div>
                        <p>Available Slots</p>
                        <h3>{totalSlots - bookedSlots}</h3>
                    </div>
                </div>

            </div>

            {/* Filters */}
            <div className="staff-schedule-filter-card">

                <div className="staff-schedule-filter-heading">
                    <h5>
                        <i className="bi bi-funnel-fill"></i>
                        Find Doctor Schedules
                    </h5>

                    <button
                        type="button"
                        onClick={handleReset}
                        className="staff-schedule-reset-btn"
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>
                </div>

                <div className="staff-schedule-filter-grid">

                    <div className="staff-schedule-search">
                        <label>Search Doctor</label>
                        <div className="staff-schedule-input-wrapper">
                            <i className="bi bi-search"></i>
                            <input
                                type="text"
                                placeholder="Search doctor, ID or department..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label>Department</label>
                        <select
                            value={departmentFilter}
                            onChange={(e) => setDepartmentFilter(e.target.value)}
                        >
                            {departments.map(department => (
                                <option key={department} value={department}>
                                    {department === 'All'
                                        ? 'All Departments'
                                        : department}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Working Day</label>
                        <select
                            value={dayFilter}
                            onChange={(e) => setDayFilter(e.target.value)}
                        >
                            {days.map(day => (
                                <option key={day} value={day}>
                                    {day === 'All' ? 'All Days' : day}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Schedule Status</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>

                </div>
            </div>

            {/* Schedule List */}
            <div className="staff-schedule-list-header">
                <div>
                    <h4>Doctor Working Schedules</h4>
                    <p>Registered doctors' consultation schedules</p>
                </div>

                <span className="staff-schedule-result-count">
                    {filteredSchedules.length} Schedules Found
                </span>
            </div>

            <div className="staff-schedule-table-card">
                <div className="staff-schedule-table-responsive">
                    <table className="staff-schedule-table">
                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Working Days</th>
                                <th>Consultation Hours</th>
                                <th>Slots</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredSchedules.length > 0 ? (
                                filteredSchedules.map(schedule => (
                                    <tr key={schedule.id}>

                                        <td>
                                            <div className="staff-schedule-doctor">
                                                <div className="staff-schedule-avatar">
                                                    <i className="bi bi-person-fill"></i>
                                                </div>
                                                <div>
                                                    <strong>{schedule.doctorName}</strong>
                                                    <span>{schedule.doctorId}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="staff-schedule-department">
                                                {schedule.department}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="staff-schedule-days">
                                                {schedule.days.map(day => (
                                                    <span key={day}>
                                                        {day.slice(0, 3)}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="staff-schedule-time">
                                                <i className="bi bi-clock"></i>
                                                {schedule.startTime} - {schedule.endTime}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="staff-schedule-slot-info">
                                                <strong>
                                                    {schedule.bookedSlots}/{schedule.totalSlots}
                                                </strong>
                                                <span>
                                                    {getAvailableSlots(schedule)} Available
                                                </span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className={`staff-schedule-status ${schedule.status === 'Active'
                                                ? 'active'
                                                : 'inactive'
                                                }`}>
                                                {schedule.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="staff-schedule-view-btn"
                                                onClick={() => handleView(schedule)}
                                            >
                                                <i className="bi bi-eye"></i>
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">
                                        <div className="staff-schedule-empty">
                                            <i className="bi bi-calendar-x"></i>
                                            <h5>No Schedules Found</h5>
                                            <p>
                                                Try changing your search or filter criteria.
                                            </p>
                                            <button onClick={handleReset}>
                                                Clear Filters
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="staff-schedule-table-footer">
                    Showing {filteredSchedules.length} of {schedules.length} schedules
                </div>
            </div>

            {/* Schedule Details Modal */}
            {showModal && selectedSchedule && (
                <div
                    className="staff-schedule-modal-overlay"
                    onClick={closeModal}
                >
                    <div
                        className="staff-schedule-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="staff-schedule-modal-header">
                            <div>
                                <h5>Schedule Details</h5>
                                <p>Doctor consultation schedule information</p>
                            </div>

                            <button
                                type="button"
                                className="staff-schedule-modal-close"
                                onClick={closeModal}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="staff-schedule-modal-profile">
                            <div className="staff-schedule-modal-avatar">
                                <i className="bi bi-person-fill"></i>
                            </div>

                            <div>
                                <h4>{selectedSchedule.doctorName}</h4>
                                <p>{selectedSchedule.department}</p>
                                <span>{selectedSchedule.doctorId}</span>
                            </div>
                        </div>

                        <div className="staff-schedule-modal-details">

                            <div>
                                <label>Schedule ID</label>
                                <p>{selectedSchedule.id}</p>
                            </div>

                            <div>
                                <label>Consultation Hours</label>
                                <p>
                                    {selectedSchedule.startTime} - {selectedSchedule.endTime}
                                </p>
                            </div>

                            <div>
                                <label>Break Time</label>
                                <p>{selectedSchedule.breakTime}</p>
                            </div>

                            <div>
                                <label>Appointment Duration</label>
                                <p>{selectedSchedule.slotDuration}</p>
                            </div>

                            <div>
                                <label>Total Slots</label>
                                <p>{selectedSchedule.totalSlots}</p>
                            </div>

                            <div>
                                <label>Booked Slots</label>
                                <p>{selectedSchedule.bookedSlots}</p>
                            </div>

                            <div>
                                <label>Available Slots</label>
                                <p>{getAvailableSlots(selectedSchedule)}</p>
                            </div>

                            <div>
                                <label>Schedule Status</label>
                                <p>{selectedSchedule.status}</p>
                            </div>

                        </div>

                        <div className="staff-schedule-modal-days">
                            <label>Working Days</label>
                            <div>
                                {selectedSchedule.days.map(day => (
                                    <span key={day}>{day}</span>
                                ))}
                            </div>
                        </div>

                        <div className="staff-schedule-modal-footer">
                            <button type="button" onClick={closeModal}>
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default StaffSchedules
