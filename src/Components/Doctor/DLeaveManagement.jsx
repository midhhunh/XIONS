import React, { useState } from 'react'
import "./DLeaveManagement.css"


function DLeaveManagement() {
    const [leaveRequests, setLeaveRequests] = useState([
        {
            id: 1,
            leaveType: "Casual Leave",
            fromDate: "2026-12-10",
            toDate: "2026-12-11",
            days: 2,
            reason: "Personal commitments",
            status: "Approved",
            appliedOn: "2026-12-01"
        },
        {
            id: 2,
            leaveType: "Medical Leave",
            fromDate: "2026-12-18",
            toDate: "2026-12-19",
            days: 2,
            reason: "Medical checkup",
            status: "Pending",
            appliedOn: "2026-12-04"
        },
        {
            id: 3,
            leaveType: "Casual Leave",
            fromDate: "2026-11-15",
            toDate: "2026-11-15",
            days: 1,
            reason: "Family function",
            status: "Rejected",
            appliedOn: "2026-11-10"
        }
    ]);
    const [showModal, setShowModal] = useState(false);
    const [leaveForm, setLeaveForm] = useState({
        leaveType: "Casual Leave",
        fromDate: "",
        toDate: "",
        reason: ""
    });

    const [activeFilter, setActiveFilter] = useState("All");
    const totalLeaves = leaveRequests.length;
    const approvedLeaves = leaveRequests.filter(item => item.status === "Approved").length;
    const pendingLeaves = leaveRequests.filter(item => item.status === "Pending").length;
    const rejectedLeaves = leaveRequests.filter(item => item.status === "Rejected").length;
    const filteredLeaves = leaveRequests.filter(item => { return activeFilter === "All" || item.status === activeFilter; });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLeaveForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (leaveForm.toDate < leaveForm.fromDate) {
            alert("To date cannot be earlier than From date");
            return;
        }

        const startDate = new Date(leaveForm.fromDate + "T00:00:00");
        const endDate = new Date(leaveForm.toDate + "T00:00:00");

        const days = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

        const newRequest = {
            id: Date.now(),
            ...leaveForm,
            days,
            status: "Pending",
            appliedOn: new Date().toISOString().split("T")[0]
        };
        setLeaveRequests(prev => [newRequest, ...prev]);

        setLeaveForm({
            leaveType: "Casual Leave",
            fromDate: "",
            toDate: "",
            reason: ""
        });
        setShowModal(false);
    };
    const getStatusClass = (status) => {
        return status.toLowerCase();
    }

    const formatDate = (date) => {
        return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="doctor-leave-page">

            {/* PAGE HEADER */}
            <div className="leave-page-header">

                <div>
                    <span className="leave-eyebrow">
                        <i className="bi bi-calendar-x"></i>
                        LEAVE MANAGEMENT
                    </span>

                    <h2>My Leave Requests</h2>

                    <p>
                        Apply for leave and monitor your leave
                        application status.
                    </p>
                </div>

                <button
                    className="apply-leave-btn"
                    onClick={() => setShowModal(true)}
                >
                    <i className="bi bi-plus-lg"></i>
                    Apply for Leave
                </button>

            </div>

            {/* STATISTICS */}
            <div className="leave-stats-grid">

                <div className="leave-stat-card">
                    <div className="leave-stat-icon total-leave-icon">
                        <i className="bi bi-calendar3"></i>
                    </div>

                    <div>
                        <span>Total Requests</span>
                        <h3>{totalLeaves}</h3>
                    </div>
                </div>

                <div className="leave-stat-card">
                    <div className="leave-stat-icon approved-leave-icon">
                        <i className="bi bi-calendar-check"></i>
                    </div>

                    <div>
                        <span>Approved</span>
                        <h3>{approvedLeaves}</h3>
                    </div>
                </div>

                <div className="leave-stat-card">
                    <div className="leave-stat-icon pending-leave-icon">
                        <i className="bi bi-clock-history"></i>
                    </div>

                    <div>
                        <span>Pending</span>
                        <h3>{pendingLeaves}</h3>
                    </div>
                </div>

                <div className="leave-stat-card">
                    <div className="leave-stat-icon rejected-leave-icon">
                        <i className="bi bi-calendar-x"></i>
                    </div>

                    <div>
                        <span>Rejected</span>
                        <h3>{rejectedLeaves}</h3>
                    </div>
                </div>

            </div>

            {/* LEAVE REQUESTS */}
            <section className="leave-requests-section">

                <div className="leave-section-heading">

                    <div>
                        <h4>Leave History</h4>
                        <p>View all your submitted leave applications</p>
                    </div>

                    <span className="leave-total-badge">
                        {filteredLeaves.length} Requests
                    </span>

                </div>

                {/* FILTERS */}
                <div className="leave-filter-tabs">

                    {["All", "Pending", "Approved", "Rejected"].map(filter => (

                        <button
                            key={filter}
                            className={activeFilter === filter ? "active" : ""}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>

                    ))}

                </div>

                {/* TABLE */}
                <div className="leave-table-wrapper">

                    <table className="leave-table">

                        <thead>
                            <tr>
                                <th>Leave Type</th>
                                <th>Leave Period</th>
                                <th>Days</th>
                                <th>Reason</th>
                                <th>Applied On</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredLeaves.length > 0 ? (

                                filteredLeaves.map(item => (

                                    <tr key={item.id}>

                                        <td>
                                            <div className="leave-type-cell">
                                                <div className="leave-type-icon">
                                                    <i className="bi bi-calendar-event"></i>
                                                </div>

                                                <strong>{item.leaveType}</strong>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="leave-period-cell">
                                                <strong>{formatDate(item.fromDate)}</strong>
                                                <span>to {formatDate(item.toDate)}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="leave-days-badge">
                                                {item.days} {item.days === 1 ? "Day" : "Days"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="leave-reason">
                                                {item.reason}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="leave-applied-date">
                                                {formatDate(item.appliedOn)}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`leave-status-badge ${getStatusClass(item.status)}`}>
                                                <span></span>
                                                {item.status}
                                            </span>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6">
                                        <div className="leave-empty-state">
                                            <i className="bi bi-calendar2-x"></i>
                                            <h5>No Leave Requests Found</h5>
                                            <p>
                                                There are no leave applications
                                                under this status.
                                            </p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* APPLY LEAVE MODAL */}
            {showModal && (

                <div
                    className="leave-modal-overlay"
                    onClick={() => setShowModal(false)}
                >

                    <div
                        className="leave-application-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="leave-modal-header">

                            <div>
                                <span>LEAVE APPLICATION</span>
                                <h4>Apply for Leave</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="leave-modal-body">

                                <div className="leave-form-group">

                                    <label htmlFor="leaveType">
                                        Leave Type
                                    </label>

                                    <select
                                        id="leaveType"
                                        name="leaveType"
                                        value={leaveForm.leaveType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="Casual Leave">
                                            Casual Leave
                                        </option>

                                        <option value="Medical Leave">
                                            Medical Leave
                                        </option>

                                        <option value="Emergency Leave">
                                            Emergency Leave
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>

                                </div>

                                <div className="leave-date-grid">

                                    <div className="leave-form-group">
                                        <label htmlFor="fromDate">
                                            From Date
                                        </label>

                                        <input
                                            type="date"
                                            id="fromDate"
                                            name="fromDate"
                                            value={leaveForm.fromDate}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="leave-form-group">
                                        <label htmlFor="toDate">
                                            To Date
                                        </label>

                                        <input
                                            type="date"
                                            id="toDate"
                                            name="toDate"
                                            value={leaveForm.toDate}
                                            min={leaveForm.fromDate || undefined}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                </div>

                                <div className="leave-form-group">

                                    <label htmlFor="reason">
                                        Reason for Leave
                                    </label>

                                    <textarea
                                        id="reason"
                                        name="reason"
                                        rows="4"
                                        placeholder="Enter your reason for requesting leave..."
                                        value={leaveForm.reason}
                                        onChange={handleChange}
                                        required
                                    ></textarea>

                                </div>

                                <div className="leave-approval-note">
                                    <i className="bi bi-info-circle"></i>
                                    Your leave request will be sent to the
                                    hospital administrator for approval.
                                </div>

                            </div>

                            <div className="leave-modal-footer">

                                <button
                                    type="button"
                                    className="leave-cancel-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="leave-submit-btn"
                                >
                                    <i className="bi bi-send"></i>
                                    Submit Request
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    )
}

export default DLeaveManagement
