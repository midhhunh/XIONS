import React, { useMemo, useState } from 'react'
import "./HSchedules.css"

function HSchedules() {
    const [schedules, setSchedules] = useState([
        {
            id: "DOC001",
            name: "Dr. James Mathew",
            department: "Cardiology",
            days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            startTime: "09:00 AM",
            endTime: "05:00 PM",
            breakStart: "01:00 PM",
            breakEnd: "02:00 PM",
            status: "Working"
        },
        {
            id: "DOC002",
            name: "Dr. Sarah Thomas",
            department: "Neurology",
            days: ["Monday", "Tuesday", "Wednesday", "Friday"],
            startTime: "10:00 AM",
            endTime: "06:00 PM",
            breakStart: "01:30 PM",
            breakEnd: "02:30 PM",
            status: "Working"
        },
        {
            id: "DOC003",
            name: "Dr. Rahul Menon",
            department: "Orthopedics",
            days: ["Monday", "Wednesday", "Thursday", "Saturday"],
            startTime: "08:00 AM",
            endTime: "04:00 PM",
            breakStart: "12:00 PM",
            breakEnd: "01:00 PM",
            status: "Working"
        },
        {
            id: "DOC004",
            name: "Dr. Meera Nair",
            department: "Pediatrics",
            days: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
            startTime: "09:30 AM",
            endTime: "05:30 PM",
            breakStart: "01:00 PM",
            breakEnd: "02:00 PM",
            status: "On Leave"
        },
        {
            id: "DOC005",
            name: "Dr. Anjali S",
            department: "Dermatology",
            days: ["Tuesday", "Wednesday", "Thursday", "Friday"],
            startTime: "10:00 AM",
            endTime: "04:00 PM",
            breakStart: "01:00 PM",
            breakEnd: "01:30 PM",
            status: "Inactive"
        },
        {
            id: "DOC006",
            name: "Dr. Vishnu Raj",
            department: "General Medicine",
            days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            startTime: "08:30 AM",
            endTime: "04:30 PM",
            breakStart: "12:30 PM",
            breakEnd: "01:30 PM",
            status: "Working"
        }
    ]);
    const [searchText, setSearchText] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        days: [],
        startTime: "",
        endTime: "",
        breakStart: "",
        breakEnd: "",
        status: "Working"
    });

    const totalDoctors = schedules.length;
    const workingDoctors = schedules.filter(item => item.status === "Working").length;
    const doctorsOnLeave = schedules.filter(item => item.status === "On Leave").length;
    const inactiveDoctors = schedules.filter(item => item.status === "Inactive").length;

    const filteredSchedules = useMemo(() => {
        const search = searchText.toLowerCase().trim();

        return schedules.filter(schedule => {
            const matchesSearch =
                schedule.id.toLowerCase().includes(search) ||
                schedule.name.toLowerCase().includes(search) ||
                schedule.department.toLowerCase().includes(search);

            const matchesDepartment =
                departmentFilter === "All" ||
                schedule.department === departmentFilter;

            const matchesStatus =
                statusFilter === "All" ||
                schedule.status === statusFilter;

            return matchesSearch && matchesDepartment && matchesStatus;
        });
    }, [schedules, searchText, departmentFilter, statusFilter]);

    const handleReset = () => {
        setSearchText("");
        setDepartmentFilter("All");
        setStatusFilter("All");
    };

    const handleEdit = (schedule) => {
        setEditingSchedule(schedule);
        setFormData({
            days: [...schedule.days],
            startTime: schedule.startTime,
            endTime: schedule.endTime,
            breakStart: schedule.breakStart,
            breakEnd: schedule.breakEnd,
            status: schedule.status
        });
        setShowModal(true);
        setSelectedSchedule(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDayChange = (day) => {
        setFormData(prev => {
            const isSelected = prev.days.includes(day);
            return {
                ...prev,
                day: isSelected ? prev.days.filter(item => item !== day) : [...prev.days, day]
            };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!editingSchedule) return;

        if (formData.days.length === 0) {
            alert("Please select at least one working day.");
            return;
        };
        if (
            !formData.startTime ||
            !formData.endTime ||
            !formData.breakStart ||
            !formData.breakEnd
        ) {
            alert("Please fill in all schedule time fields");
            return;
        } 
        if (
            formData.startTime >= formData.endTime ||
            formData.breakStart >= formData.breakEnd ||
            formData.breakStart < formData.startTime ||
            formData.breakEnd > formData.endTime
        ) {
            alert("Please enter valid working days and break times");
            return;
        }
        setSchedules(prev => prev.map(schedule => schedule.id === editingSchedule.id ? { ...schedule, ...formData } : schedule));
        setShowModal(false);
        setEditingSchedule(null);
    };
    const getStatusClass = (status) => {
        return status.toLowerCase().replace(" ", "-");
    };

    const weekDays = [
        "Monday",
        "Tuesday",
        "WednesDay",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];
    return (
        <div className="hospital-schedules">

            {/* Page Header */}
            <div className="hospital-schedules-header">

                <div>
                    <span className="hospital-page-eyebrow">
                        DOCTOR SCHEDULE MANAGEMENT
                    </span>

                    <h2>Doctor Schedules</h2>

                    <p>
                        Monitor and manage doctors' working hours and availability.
                    </p>
                </div>

                <div className="hospital-schedules-header-icon">
                    <i className="bi bi-calendar-week-fill"></i>
                </div>

            </div>

            {/* Statistics */}
            <div className="hospital-schedule-stats">

                <div className="hospital-schedule-stat-card">
                    <div className="hospital-schedule-stat-icon red">
                        <i className="bi bi-people-fill"></i>
                    </div>

                    <div>
                        <span>Total Doctors</span>
                        <h3>{totalDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-schedule-stat-card">
                    <div className="hospital-schedule-stat-icon green">
                        <i className="bi bi-calendar-check-fill"></i>
                    </div>

                    <div>
                        <span>Working Doctors</span>
                        <h3>{workingDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-schedule-stat-card">
                    <div className="hospital-schedule-stat-icon orange">
                        <i className="bi bi-calendar-x-fill"></i>
                    </div>

                    <div>
                        <span>On Leave</span>
                        <h3>{doctorsOnLeave}</h3>
                    </div>
                </div>

                <div className="hospital-schedule-stat-card">
                    <div className="hospital-schedule-stat-icon purple">
                        <i className="bi bi-person-dash-fill"></i>
                    </div>

                    <div>
                        <span>Inactive Doctors</span>
                        <h3>{inactiveDoctors}</h3>
                    </div>
                </div>

            </div>

            {/* Schedule Table */}
            <div className="hospital-schedule-table-panel">

                <div className="hospital-schedule-table-heading">

                    <div>
                        <h4>Doctors' Weekly Schedules</h4>
                        <p>View and manage individual doctor availability</p>
                    </div>

                    <span className="hospital-schedule-count">
                        {filteredSchedules.length} Doctors
                    </span>

                </div>

                {/* Filters */}
                <div className="hospital-schedule-filters">

                    <div className="hospital-schedule-search">

                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search doctor, ID or department..."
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
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                    >
                        <option value="All">All Departments</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="Neurology">Neurology</option>
                        <option value="Orthopedics">Orthopedics</option>
                        <option value="Pediatrics">Pediatrics</option>
                        <option value="Dermatology">Dermatology</option>
                        <option value="General Medicine">General Medicine</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Availability</option>
                        <option value="Working">Working</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-schedule-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-schedule-table-wrapper">

                    <table className="hospital-schedule-table">

                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Department</th>
                                <th>Working Days</th>
                                <th>Working Hours</th>
                                <th>Break Time</th>
                                <th>Availability</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredSchedules.length > 0 ? (

                                filteredSchedules.map(schedule => (

                                    <tr key={schedule.id}>

                                        <td>
                                            <div className="hospital-schedule-doctor">

                                                <div className="hospital-schedule-avatar">
                                                    {schedule.name.charAt(4)}
                                                </div>

                                                <div>
                                                    <strong>{schedule.name}</strong>
                                                    <span>{schedule.id}</span>
                                                </div>

                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-schedule-department">
                                                {schedule.department}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-schedule-days">

                                                {schedule.days.length > 0
                                                    ? schedule.days.map(day => (
                                                        <span key={day}>
                                                            {day.slice(0, 3)}
                                                        </span>
                                                    ))
                                                    : <span className="hospital-schedule-no-days">No days</span>
                                                }

                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-schedule-time">
                                                <strong>
                                                    {schedule.startTime} - {schedule.endTime}
                                                </strong>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-schedule-break">
                                                <i className="bi bi-cup-hot"></i>
                                                {schedule.breakStart} - {schedule.breakEnd}
                                            </div>
                                        </td>

                                        <td>
                                            <span className={`hospital-schedule-status ${getStatusClass(schedule.status)}`}>
                                                {schedule.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-schedule-actions">

                                                <button
                                                    type="button"
                                                    title="View Schedule"
                                                    onClick={() => setSelectedSchedule(schedule)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Edit Schedule"
                                                    onClick={() => handleEdit(schedule)}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="7">

                                        <div className="hospital-schedule-empty">
                                            <i className="bi bi-calendar-x"></i>
                                            <h5>No schedules found</h5>
                                            <p>Try changing your search or filters.</p>
                                        </div>

                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* View Schedule Modal */}
            {selectedSchedule && (

                <div
                    className="hospital-schedule-modal-overlay"
                    onClick={() => setSelectedSchedule(null)}
                >

                    <div
                        className="hospital-schedule-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-schedule-modal-header">

                            <div>
                                <span>DOCTOR SCHEDULE INFORMATION</span>
                                <h4>Schedule Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedSchedule(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <div className="hospital-schedule-detail-banner">

                            <div className="hospital-schedule-detail-icon">
                                <i className="bi bi-person-badge-fill"></i>
                            </div>

                            <div>
                                <h4>{selectedSchedule.name}</h4>
                                <span>
                                    {selectedSchedule.id} · {selectedSchedule.department}
                                </span>
                            </div>

                            <span className={`hospital-schedule-status ${getStatusClass(selectedSchedule.status)}`}>
                                {selectedSchedule.status}
                            </span>

                        </div>

                        <div className="hospital-schedule-detail-grid">

                            <div>
                                <span>Working Days</span>
                                <strong>
                                    {selectedSchedule.days.length > 0
                                        ? selectedSchedule.days.join(", ")
                                        : "No working days"}
                                </strong>
                            </div>

                            <div>
                                <span>Working Hours</span>
                                <strong>
                                    {selectedSchedule.startTime} - {selectedSchedule.endTime}
                                </strong>
                            </div>

                            <div>
                                <span>Break Starts</span>
                                <strong>{selectedSchedule.breakStart}</strong>
                            </div>

                            <div>
                                <span>Break Ends</span>
                                <strong>{selectedSchedule.breakEnd}</strong>
                            </div>

                        </div>

                        <div className="hospital-schedule-modal-footer">

                            <button
                                type="button"
                                className="hospital-schedule-edit-btn"
                                onClick={() => handleEdit(selectedSchedule)}
                            >
                                <i className="bi bi-pencil-square"></i>
                                Edit Schedule
                            </button>

                            <button
                                type="button"
                                className="hospital-schedule-close-btn"
                                onClick={() => setSelectedSchedule(null)}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

            {/* Edit Schedule Modal */}
            {showModal && editingSchedule && (

                <div
                    className="hospital-schedule-modal-overlay"
                    onClick={() => setShowModal(false)}
                >

                    <div
                        className="hospital-schedule-modal hospital-schedule-edit-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-schedule-modal-header">

                            <div>
                                <span>UPDATE DOCTOR AVAILABILITY</span>
                                <h4>Edit Schedule</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="hospital-schedule-edit-doctor">
                                <i className="bi bi-person-badge-fill"></i>

                                <div>
                                    <strong>{editingSchedule.name}</strong>
                                    <span>
                                        {editingSchedule.id} · {editingSchedule.department}
                                    </span>
                                </div>
                            </div>

                            <div className="hospital-schedule-form-body">

                                <label className="hospital-schedule-form-label">
                                    Working Days
                                </label>

                                <div className="hospital-schedule-day-options">

                                    {weekDays.map(day => (

                                        <label
                                            key={day}
                                            className={
                                                formData.days.includes(day)
                                                    ? "hospital-schedule-day-option selected"
                                                    : "hospital-schedule-day-option"
                                            }
                                        >

                                            <input
                                                type="checkbox"
                                                checked={formData.days.includes(day)}
                                                onChange={() => handleDayChange(day)}
                                            />

                                            <span>{day.slice(0, 3)}</span>

                                        </label>

                                    ))}

                                </div>

                                <div className="hospital-schedule-form-grid">

                                    <div>
                                        <label>Start Time</label>
                                        <input
                                            type="time"
                                            name="startTime"
                                            value={formData.startTime}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label>End Time</label>
                                        <input
                                            type="time"
                                            name="endTime"
                                            value={formData.endTime}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label>Break Start</label>
                                        <input
                                            type="time"
                                            name="breakStart"
                                            value={formData.breakStart}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label>Break End</label>
                                        <input
                                            type="time"
                                            name="breakEnd"
                                            value={formData.breakEnd}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                </div>

                                <div className="hospital-schedule-status-field">
                                    <label>Availability Status</label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="Working">Working</option>
                                        <option value="On Leave">On Leave</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>

                            </div>

                            <div className="hospital-schedule-form-actions">

                                <button
                                    type="button"
                                    className="hospital-schedule-close-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="hospital-schedule-save-btn"
                                >
                                    <i className="bi bi-check-circle"></i>
                                    Save Schedule
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    )
}

export default HSchedules
