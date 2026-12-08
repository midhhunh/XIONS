import React, { useMemo, useState } from 'react'
import "./HDoctors.css"

function HDoctors() {
    const [doctors, setDoctors] = useState([
        {
            id: "DOC001",
            name: "Dr. James Mathew",
            email: "james.mathew@gmail.com",
            phone: "9876543210",
            specialization: "Cardiology",
            department: "Cardiology",
            experience: 12,
            qualification: "MBBS, MD",
            status: "Active",
            joinedDate: "2024-03-12"
        },
        {
            id: "DOC002",
            name: "Dr. Sarah Thomas",
            email: "sarah.thomas@gmail.com",
            phone: "9876543211",
            specialization: "Neurology",
            department: "Neurology",
            experience: 9,
            qualification: "MBBS, DM",
            status: "Active",
            joinedDate: "2024-05-18"
        },
        {
            id: "DOC003",
            name: "Dr. Rahul Menon",
            email: "rahul.menon@gmail.com",
            phone: "9876543212",
            specialization: "Orthopedics",
            department: "Orthopedics",
            experience: 8,
            qualification: "MBBS, MS",
            status: "Pending",
            joinedDate: "2026-11-20"
        },
        {
            id: "DOC004",
            name: "Dr. Meera Nair",
            email: "meera.nair@gmail.com",
            phone: "9876543213",
            specialization: "Pediatrics",
            department: "Pediatrics",
            experience: 7,
            qualification: "MBBS, MD",
            status: "Active",
            joinedDate: "2024-08-10"
        },
        {
            id: "DOC005",
            name: "Dr. Anjali S",
            email: "anjali.s@gmail.com",
            phone: "9876543214",
            specialization: "Dermatology",
            department: "Dermatology",
            experience: 5,
            qualification: "MBBS, MD",
            status: "Inactive",
            joinedDate: "2025-01-15"
        },
        {
            id: "DOC006",
            name: "Dr. Vishnu Raj",
            email: "vishnu.raj@gmail.com",
            phone: "9876543215",
            specialization: "General Medicine",
            department: "General Medicine",
            experience: 10,
            qualification: "MBBS, MD",
            status: "Pending",
            joinedDate: "2026-11-22"
        }
    ]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);

    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(doctor => doctor.status === "Active").length;
    const pendingDoctors = doctors.filter(doctor => doctor.status === "Pending").length;
    const inactiveDoctors = doctors.filter(doctor => doctor.status === "Inactive").length;

    const filteredDoctors = useMemo(() => {
        return doctors.filter(doctor => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                doctor.name.toLowerCase().includes(searchText) ||
                doctor.id.toLowerCase().includes(searchText) ||
                doctor.email.toLowerCase().includes(searchText) ||
                doctor.specialization.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "All" ||
                doctor.status === statusFilter;

            const matchesDepartment =
                departmentFilter === "All" ||
                doctor.department === departmentFilter;

            return matchesSearch && matchesStatus && matchesDepartment;
        });
    }, [doctors, search, statusFilter, departmentFilter]);

    const handleView = (doctor) => {
        setSelectedDoctor(doctor);
        setShowViewModal(true);
    };

    const handleStatusChange = (id, newStatus) => {
        setDoctors(prev => prev.map(doctor => doctor.id === id ? { ...doctor, status: newStatus } : doctor));

        if (selectedDoctor?.id === id) {
            setSelectedDoctor(prev => ({
                ...prev,
                status: newStatus
            }));
        }
    };
    const handleReset = () => {
        setSearch("");
        setStatusFilter("All");
        setDepartmentFilter("All");
    };
    return (
        <div className="hospital-doctors">

            {/* Page Header */}
            <div className="hospital-doctors-header">
                <div>
                    <span className="hospital-page-eyebrow">
                        HOSPITAL MANAGEMENT
                    </span>

                    <h2>Doctors Management</h2>

                    <p>
                        Manage doctor profiles, applications and hospital
                        department assignments.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="hospital-doctor-stats">

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon red">
                        <i className="bi bi-person-badge"></i>
                    </div>
                    <div>
                        <span>Total Doctors</span>
                        <h3>{totalDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon green">
                        <i className="bi bi-person-check"></i>
                    </div>
                    <div>
                        <span>Active Doctors</span>
                        <h3>{activeDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon orange">
                        <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                        <span>Pending Applications</span>
                        <h3>{pendingDoctors}</h3>
                    </div>
                </div>

                <div className="hospital-doctor-stat-card">
                    <div className="hospital-doctor-stat-icon purple">
                        <i className="bi bi-person-x"></i>
                    </div>
                    <div>
                        <span>Inactive Doctors</span>
                        <h3>{inactiveDoctors}</h3>
                    </div>
                </div>

            </div>

            {/* Doctors Table */}
            <div className="hospital-doctor-table-panel">

                <div className="hospital-doctor-table-heading">
                    <div>
                        <h4>Registered Doctors</h4>
                        <p>View and manage doctors in your hospital</p>
                    </div>

                    <span className="hospital-doctor-count">
                        {filteredDoctors.length} Doctors
                    </span>
                </div>

                {/* Filters */}
                <div className="hospital-doctor-filters">

                    <div className="hospital-doctor-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search doctor, ID, email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        )}
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Inactive">Inactive</option>
                    </select>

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

                    <button
                        type="button"
                        className="hospital-doctor-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-doctor-table-wrapper">
                    <table className="hospital-doctor-table">

                        <thead>
                            <tr>
                                <th>DOCTOR</th>
                                <th>DOCTOR ID</th>
                                <th>DEPARTMENT</th>
                                <th>EXPERIENCE</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredDoctors.length > 0 ? (
                                filteredDoctors.map((doctor) => (
                                    <tr key={doctor.id}>

                                        <td>
                                            <div className="hospital-doctor-person">
                                                <div className="hospital-doctor-avatar">
                                                    {doctor.name
                                                        .replace("Dr. ", "")
                                                        .charAt(0)}
                                                </div>

                                                <div>
                                                    <strong>{doctor.name}</strong>
                                                    <span>{doctor.email}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-doctor-id">
                                                {doctor.id}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="hospital-doctor-department">
                                                {doctor.department}
                                            </span>
                                        </td>

                                        <td>{doctor.experience} Years</td>

                                        <td>
                                            <span
                                                className={`hospital-doctor-status ${doctor.status.toLowerCase()}`}
                                            >
                                                {doctor.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-doctor-actions">

                                                <button
                                                    type="button"
                                                    className="view"
                                                    title="View Details"
                                                    onClick={() => handleView(doctor)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {doctor.status === "Pending" && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="approve"
                                                            title="Approve Doctor"
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    doctor.id,
                                                                    "Active"
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-check-lg"></i>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="reject"
                                                            title="Reject Application"
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    doctor.id,
                                                                    "Inactive"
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
                                    <td colSpan="6">
                                        <div className="hospital-doctor-empty">
                                            <i className="bi bi-person-exclamation"></i>
                                            <h5>No Doctors Found</h5>
                                            <p>
                                                Try changing your search or filter criteria.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

            {/* View Doctor Modal */}
            {showViewModal && selectedDoctor && (
                <div
                    className="hospital-doctor-modal-overlay"
                    onClick={() => setShowViewModal(false)}
                >
                    <div
                        className="hospital-doctor-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="hospital-doctor-modal-header">
                            <div>
                                <span>DOCTOR INFORMATION</span>
                                <h4>Doctor Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowViewModal(false)}
                                aria-label="Close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-doctor-detail-banner">
                            <div className="hospital-doctor-avatar large">
                                {selectedDoctor.name
                                    .replace("Dr. ", "")
                                    .charAt(0)}
                            </div>

                            <div>
                                <h4>{selectedDoctor.name}</h4>
                                <p>{selectedDoctor.specialization}</p>
                                <span
                                    className={`hospital-doctor-status ${selectedDoctor.status.toLowerCase()}`}
                                >
                                    {selectedDoctor.status}
                                </span>
                            </div>
                        </div>

                        <div className="hospital-doctor-detail-grid">
                            <div>
                                <span>Doctor ID</span>
                                <strong>{selectedDoctor.id}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedDoctor.department}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedDoctor.email}</strong>
                            </div>

                            <div>
                                <span>Mobile Number</span>
                                <strong>{selectedDoctor.phone}</strong>
                            </div>

                            <div>
                                <span>Qualification</span>
                                <strong>{selectedDoctor.qualification}</strong>
                            </div>

                            <div>
                                <span>Experience</span>
                                <strong>{selectedDoctor.experience} Years</strong>
                            </div>

                            <div>
                                <span>Joined Date</span>
                                <strong>{selectedDoctor.joinedDate}</strong>
                            </div>
                        </div>

                        <div className="hospital-doctor-modal-footer">
                            <button
                                type="button"
                                onClick={() => setShowViewModal(false)}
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

export default HDoctors
