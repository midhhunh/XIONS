import React, { useMemo, useState } from 'react'
import "./HLeaves.css"

function HLeaves() {
    const [leaves, setLeaves] = useState([
        {
            id: "LV001",
            employeeId: "DOC001",
            name: "Dr. James Mathew",
            role: "Doctor",
            department: "Cardiology",
            leaveType: "Sick Leave",
            fromDate: "2026-12-10",
            toDate: "2026-12-12",
            reason: "Medical rest advised by physician.",
            status: "Pending",
            appliedOn: "2026-12-05"
        },
        {
            id: "LV002",
            employeeId: "DOC002",
            name: "Dr. Sarah Thomas",
            role: "Doctor",
            department: "Neurology",
            leaveType: "Casual Leave",
            fromDate: "2026-12-15",
            toDate: "2026-12-16",
            reason: "Personal commitments.",
            status: "Approved",
            appliedOn: "2026-12-03"
        },
        {
            id: "LV003",
            employeeId: "STF001",
            name: "Anitha Joseph",
            role: "Hospital Staff",
            department: "Reception",
            leaveType: "Earned Leave",
            fromDate: "2026-12-18",
            toDate: "2026-12-20",
            reason: "Family function.",
            status: "Pending",
            appliedOn: "2026-12-06"
        },
        {
            id: "LV004",
            employeeId: "DOC003",
            name: "Dr. Rahul Menon",
            role: "Doctor",
            department: "Orthopedics",
            leaveType: "Emergency Leave",
            fromDate: "2026-12-08",
            toDate: "2026-12-08",
            reason: "Urgent personal situation.",
            status: "Rejected",
            appliedOn: "2026-12-07"
        },
        {
            id: "LV005",
            employeeId: "STF002",
            name: "Meera Das",
            role: "Hospital Staff",
            department: "Patient Care",
            leaveType: "Sick Leave",
            fromDate: "2026-12-22",
            toDate: "2026-12-23",
            reason: "Health-related leave.",
            status: "Pending",
            appliedOn: "2026-12-07"
        },
        {
            id: "LV006",
            employeeId: "DOC004",
            name: "Dr. Meera Nair",
            role: "Doctor",
            department: "Pediatrics",
            leaveType: "Casual Leave",
            fromDate: "2026-12-25",
            toDate: "2026-12-26",
            reason: "Personal work.",
            status: "Approved",
            appliedOn: "2026-12-04"
        }
    ]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [roleFilter, setRoleFilter] = useState("All");
    const [selectedLeave, setSelectedLeave] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const filteredLeaves = useMemo(() => {
        return leaves.filter((leave) => {
            const searchMatch =
                leave.name.toLowerCase().includes(search.toLowerCase()) ||
                leave.id.toLowerCase().includes(search.toLowerCase()) ||
                leave.employeeId.toLowerCase().includes(search.toLowerCase()) ||
                leave.department.toLowerCase().includes(search.toLowerCase());

            const statusMatch = statusFilter === "All" || leave.status === statusFilter;
            const roleMatch = roleFilter === "All" || leave.role === roleFilter;
            return searchMatch && statusMatch && roleMatch;
        });
    }, [leaves, search, statusFilter, roleFilter]);

    const totalLeaves = leaves.length;
    const pendingLeaves = leaves.filter(leave => leave.status === "Pending").length;
    const approvedLeaves = leaves.filter(leave => leave.status === "Approved").length;
    const rejectedLeaves = leaves.filter(leave => leave.status === "Rejected").length;

    const updateLeaveStatus = (id, newStatus) => {
        setLeaves((prev) => prev.map((leave) => leave.id === id ? { ...leave, status: newStatus } : leave));
        setSelectedLeave((prev) => prev && prev.id === id ? { ...prev, status: newStatus } : prev);
    };

    const handleView = (leave) => {
        setSelectedLeave(leave);
        setShowModal(true);
    };

    const handleReset = () => {
        setSearch("");
        setStatusFilter("All");
        setRoleFilter("All");
    };

    const calculateDays = (fromDate, toDate) => {
        const start = new Date(`${fromDate}T00:00:00`);
        const end = new Date(`${toDate}T00:00:00`);
        const difference = Math.round((end - start) / (1000 * 60 * 60 * 24));

        return difference >= 0 ? difference + 1 : 0;
    };

    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="hospital-leaves">

            {/* Page Header */}
            <div className="hospital-leaves-header">
                <div>
                    <span className="hospital-leaves-eyebrow">
                        STAFF MANAGEMENT
                    </span>
                    <h2>Leave Management</h2>
                    <p>
                        Review and manage leave requests submitted by doctors
                        and hospital staff.
                    </p>
                </div>

                <div className="hospital-leaves-header-icon">
                    <i className="bi bi-calendar2-check"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="hospital-leaves-stats">

                <div className="hospital-leaves-stat-card">
                    <div className="hospital-leaves-stat-icon total">
                        <i className="bi bi-calendar3"></i>
                    </div>
                    <div>
                        <span>Total Requests</span>
                        <h3>{totalLeaves}</h3>
                    </div>
                </div>

                <div className="hospital-leaves-stat-card">
                    <div className="hospital-leaves-stat-icon pending">
                        <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                        <span>Pending Requests</span>
                        <h3>{pendingLeaves}</h3>
                    </div>
                </div>

                <div className="hospital-leaves-stat-card">
                    <div className="hospital-leaves-stat-icon approved">
                        <i className="bi bi-check-circle"></i>
                    </div>
                    <div>
                        <span>Approved Leaves</span>
                        <h3>{approvedLeaves}</h3>
                    </div>
                </div>

                <div className="hospital-leaves-stat-card">
                    <div className="hospital-leaves-stat-icon rejected">
                        <i className="bi bi-x-circle"></i>
                    </div>
                    <div>
                        <span>Rejected Leaves</span>
                        <h3>{rejectedLeaves}</h3>
                    </div>
                </div>

            </div>

            {/* Leave Requests */}
            <div className="hospital-leaves-content">

                <div className="hospital-leaves-content-header">
                    <div>
                        <h4>Leave Requests</h4>
                        <p>Manage employee leave applications.</p>
                    </div>

                    <span className="hospital-leaves-count">
                        {filteredLeaves.length} Requests
                    </span>
                </div>

                {/* Filters */}
                <div className="hospital-leaves-filters">

                    <div className="hospital-leaves-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search name, ID or department..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                    >
                        <option value="All">All Employees</option>
                        <option value="Doctor">Doctors</option>
                        <option value="Hospital Staff">Hospital Staff</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-leaves-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-leaves-table-wrapper">
                    <table className="hospital-leaves-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Leave Type</th>
                                <th>Leave Period</th>
                                <th>Days</th>
                                <th>Applied On</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLeaves.length > 0 ? (
                                filteredLeaves.map((leave) => (
                                    <tr key={leave.id}>
                                        <td>
                                            <div className="hospital-leaves-employee">
                                                <div className="hospital-leaves-avatar">
                                                    {leave.name
                                                        .replace("Dr. ", "")
                                                        .charAt(0)}
                                                </div>
                                                <div>
                                                    <strong>{leave.name}</strong>
                                                    <span>
                                                        {leave.employeeId} · {leave.role}
                                                    </span>
                                                    <small>{leave.department}</small>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-leaves-type">
                                                {leave.leaveType}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-leaves-period">
                                                <span>{formatDate(leave.fromDate)}</span>
                                                <i className="bi bi-arrow-right"></i>
                                                <span>{formatDate(leave.toDate)}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <strong>
                                                {calculateDays(leave.fromDate, leave.toDate)}
                                            </strong>
                                        </td>

                                        <td>{formatDate(leave.appliedOn)}</td>

                                        <td>
                                            <span
                                                className={`hospital-leaves-status ${leave.status.toLowerCase()}`}
                                            >
                                                {leave.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-leaves-actions">
                                                <button
                                                    type="button"
                                                    title="View details"
                                                    onClick={() => handleView(leave)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {leave.status === "Pending" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="approve"
                                                            title="Approve"
                                                            onClick={() =>
                                                                updateLeaveStatus(
                                                                    leave.id,
                                                                    "Approved"
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-check-lg"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="reject"
                                                            title="Reject"
                                                            onClick={() =>
                                                                updateLeaveStatus(
                                                                    leave.id,
                                                                    "Rejected"
                                                                )
                                                            }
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
                                        <div className="hospital-leaves-empty">
                                            <i className="bi bi-calendar-x"></i>
                                            <h5>No leave requests found</h5>
                                            <p>Try changing your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

            {/* View Leave Modal */}
            {showModal && selectedLeave && (
                <div
                    className="hospital-leaves-modal-overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="hospital-leaves-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="hospital-leaves-modal-header">
                            <div>
                                <span>LEAVE APPLICATION</span>
                                <h4>Leave Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-leaves-modal-body">

                            <div className="hospital-leaves-modal-employee">
                                <div className="hospital-leaves-avatar large">
                                    {selectedLeave.name
                                        .replace("Dr. ", "")
                                        .charAt(0)}
                                </div>
                                <div>
                                    <h5>{selectedLeave.name}</h5>
                                    <p>
                                        {selectedLeave.employeeId} · {selectedLeave.role}
                                    </p>
                                </div>
                            </div>

                            <div className="hospital-leaves-details-grid">
                                <div>
                                    <span>Department</span>
                                    <strong>{selectedLeave.department}</strong>
                                </div>

                                <div>
                                    <span>Leave Type</span>
                                    <strong>{selectedLeave.leaveType}</strong>
                                </div>

                                <div>
                                    <span>From Date</span>
                                    <strong>{formatDate(selectedLeave.fromDate)}</strong>
                                </div>

                                <div>
                                    <span>To Date</span>
                                    <strong>{formatDate(selectedLeave.toDate)}</strong>
                                </div>

                                <div>
                                    <span>Total Days</span>
                                    <strong>
                                        {calculateDays(
                                            selectedLeave.fromDate,
                                            selectedLeave.toDate
                                        )} Days
                                    </strong>
                                </div>

                                <div>
                                    <span>Applied On</span>
                                    <strong>{formatDate(selectedLeave.appliedOn)}</strong>
                                </div>
                            </div>

                            <div className="hospital-leaves-reason">
                                <span>Reason for Leave</span>
                                <p>{selectedLeave.reason}</p>
                            </div>

                            <div className="hospital-leaves-modal-status">
                                <span>Current Status</span>
                                <span
                                    className={`hospital-leaves-status ${selectedLeave.status.toLowerCase()}`}
                                >
                                    {selectedLeave.status}
                                </span>
                            </div>

                        </div>

                        {selectedLeave.status === "Pending" && (
                            <div className="hospital-leaves-modal-footer">
                                <button
                                    type="button"
                                    className="hospital-leaves-reject-btn"
                                    onClick={() =>
                                        updateLeaveStatus(
                                            selectedLeave.id,
                                            "Rejected"
                                        )
                                    }
                                >
                                    Reject Request
                                </button>

                                <button
                                    type="button"
                                    className="hospital-leaves-approve-btn"
                                    onClick={() =>
                                        updateLeaveStatus(
                                            selectedLeave.id,
                                            "Approved"
                                        )
                                    }
                                >
                                    <i className="bi bi-check-circle"></i>
                                    Approve Request
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            )}

        </div>
    )
}

export default HLeaves
