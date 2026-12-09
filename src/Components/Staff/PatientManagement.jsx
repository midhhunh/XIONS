import React, { useState } from 'react'
import "./PatientManagement.css"

function PatientManagement() {
    const [patients, setPatients] = useState([
        {
            id: "PAT1001",
            name: "Arun Kumar",
            age: 32,
            gender: "Male",
            mobile: "9876543210",
            email: "arun@gmail.com",
            bloodGroup: "O+",
            city: "Kochi",
            registeredDate: "2026-12-01",
            status: "Active"
        },
        {
            id: "PAT1002",
            name: "Meera Nair",
            age: 27,
            gender: "Female",
            mobile: "9876543211",
            email: "meera@gmail.com",
            bloodGroup: "A+",
            city: "Thrissur",
            registeredDate: "2026-12-02",
            status: "Active"
        },
        {
            id: "PAT1003",
            name: "Rahul Menon",
            age: 45,
            gender: "Male",
            mobile: "9876543212",
            email: "rahul@gmail.com",
            bloodGroup: "B+",
            city: "Kochi",
            registeredDate: "2026-12-03",
            status: "Inactive"
        },
        {
            id: "PAT1004",
            name: "Anjali S",
            age: 36,
            gender: "Female",
            mobile: "9876543213",
            email: "anjali@gmail.com",
            bloodGroup: "AB+",
            city: "Aluva",
            registeredDate: "2026-12-04",
            status: "Active"
        },
        {
            id: "PAT1005",
            name: "Vishnu Raj",
            age: 51,
            gender: "Male",
            mobile: "9876543214",
            email: "vishnu@gmail.com",
            bloodGroup: "O-",
            city: "Kottayam",
            registeredDate: "2026-12-05",
            status: "Active"
        },
        {
            id: "PAT1006",
            name: "Divya Mohan",
            age: 29,
            gender: "Female",
            mobile: "9876543215",
            email: "divya@gmail.com",
            bloodGroup: "B-",
            city: "Kochi",
            registeredDate: "2026-12-06",
            status: "Inactive"
        }
    ]);

    const [search, setSearch] = useState("");
    const [genderFilter, setGenderFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const filteredPatients = patients.filter((patient) => {
        const searchMatch =
            patient.name.toLowerCase().includes(search.toLowerCase()) ||
            patient.id.toLowerCase().includes(search.toLowerCase()) ||
            patient.mobile.includes(search);

        const genderMatch =
            genderFilter === "All" || patient.gender === genderFilter;

        const statusMatch =
            statusFilter === "All" || patient.status === statusFilter;

        return searchMatch && genderMatch && statusMatch;
    });
    const activeCount = patients.filter((patient) => patient.status === "Active").length;
    const inactiveCount = patients.filter((patient) => patient.status === "Inactive").length;

    const handleView = (patient) => {
        setSelectedPatient(patient);
        setShowModal(true);
    };

    const handleStatusChange = (id) => {
        setPatients((prev) => prev.map((patient) => patient.id === id ? { ...patient, status: patient.status === "Active" ? "Inactive" : "Active" } : patient));
        setShowModal(false);
    };
    const handleReset = () => {
        setSearch("");
        setGenderFilter("All");
        setStatusFilter("All");
    };
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    return (
        <div className="staff-patient-management">

            {/* PAGE HEADER */}

            <div className="staff-patient-page-header">
                <div>
                    <span className="staff-patient-subtitle">
                        PATIENT MANAGEMENT
                    </span>
                    <h2>Patient Management</h2>
                    <p>View and manage registered hospital patients.</p>
                </div>

                <div className="staff-patient-header-icon">
                    <i className="bi bi-people-fill"></i>
                </div>
            </div>

            {/* STATISTICS */}

            <div className="staff-patient-stats">

                <div className="staff-patient-stat-card">
                    <div className="staff-patient-stat-icon total">
                        <i className="bi bi-people"></i>
                    </div>
                    <div>
                        <span>Total Patients</span>
                        <h3>{patients.length}</h3>
                    </div>
                </div>

                <div className="staff-patient-stat-card">
                    <div className="staff-patient-stat-icon active">
                        <i className="bi bi-person-check"></i>
                    </div>
                    <div>
                        <span>Active Patients</span>
                        <h3>{activeCount}</h3>
                    </div>
                </div>

                <div className="staff-patient-stat-card">
                    <div className="staff-patient-stat-icon inactive">
                        <i className="bi bi-person-x"></i>
                    </div>
                    <div>
                        <span>Inactive Patients</span>
                        <h3>{inactiveCount}</h3>
                    </div>
                </div>

            </div>

            {/* FILTER SECTION */}

            <div className="staff-patient-filter-card">

                <div className="staff-patient-filter-heading">
                    <h5><i className="bi bi-funnel"></i> Search & Filter Patients</h5>
                    <button onClick={handleReset}>
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>
                </div>

                <div className="staff-patient-filter-grid">

                    <div className="staff-patient-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search by patient name, ID or mobile..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={genderFilter}
                        onChange={(e) => setGenderFilter(e.target.value)}
                    >
                        <option value="All">All Genders</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>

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

            {/* PATIENT TABLE */}

            <div className="staff-patient-table-card">

                <div className="staff-patient-table-heading">
                    <div>
                        <h5>Registered Patients</h5>
                        <p>Patient information and account status</p>
                    </div>

                    <span className="staff-patient-result-count">
                        {filteredPatients.length} Patients
                    </span>
                </div>

                <div className="staff-patient-table-responsive">

                    <table className="staff-patient-table">

                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Patient ID</th>
                                <th>Mobile Number</th>
                                <th>Gender</th>
                                <th>Blood Group</th>
                                <th>Registered Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredPatients.length > 0 ? (

                                filteredPatients.map((patient) => (

                                    <tr key={patient.id}>

                                        <td>
                                            <div className="staff-patient-name-cell">
                                                <div className="staff-patient-avatar">
                                                    {patient.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <strong>{patient.name}</strong>
                                                    <span>{patient.email}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="staff-patient-id">
                                                {patient.id}
                                            </span>
                                        </td>

                                        <td>{patient.mobile}</td>

                                        <td>{patient.gender}</td>

                                        <td>
                                            <span className="staff-patient-blood">
                                                {patient.bloodGroup}
                                            </span>
                                        </td>

                                        <td>{formatDate(patient.registeredDate)}</td>

                                        <td>
                                            <span className={`staff-patient-status ${patient.status.toLowerCase()}`}>
                                                {patient.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="staff-patient-view-btn"
                                                onClick={() => handleView(patient)}
                                                title="View Patient"
                                            >
                                                <i className="bi bi-eye"></i>
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="8">
                                        <div className="staff-patient-empty">
                                            <i className="bi bi-person-x"></i>
                                            <h5>No patients found</h5>
                                            <p>Try changing your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>
            </div>

            {/* PATIENT DETAILS MODAL */}

            {showModal && selectedPatient && (

                <div
                    className="staff-patient-modal-overlay"
                    onClick={() => setShowModal(false)}
                >

                    <div
                        className="staff-patient-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="staff-patient-modal-header">
                            <div>
                                <h5>Patient Details</h5>
                                <p>Complete patient information</p>
                            </div>

                            <button onClick={() => setShowModal(false)}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="staff-patient-modal-profile">
                            <div className="staff-patient-modal-avatar">
                                {selectedPatient.name.charAt(0)}
                            </div>
                            <h5>{selectedPatient.name}</h5>
                            <span>{selectedPatient.id}</span>
                        </div>

                        <div className="staff-patient-modal-details">

                            <div>
                                <span>Age</span>
                                <strong>{selectedPatient.age} Years</strong>
                            </div>

                            <div>
                                <span>Gender</span>
                                <strong>{selectedPatient.gender}</strong>
                            </div>

                            <div>
                                <span>Mobile Number</span>
                                <strong>{selectedPatient.mobile}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedPatient.email}</strong>
                            </div>

                            <div>
                                <span>Blood Group</span>
                                <strong>{selectedPatient.bloodGroup}</strong>
                            </div>

                            <div>
                                <span>City</span>
                                <strong>{selectedPatient.city}</strong>
                            </div>

                            <div>
                                <span>Registered Date</span>
                                <strong>{formatDate(selectedPatient.registeredDate)}</strong>
                            </div>

                            <div>
                                <span>Account Status</span>
                                <strong>{selectedPatient.status}</strong>
                            </div>

                        </div>

                        <div className="staff-patient-modal-actions">

                            <button
                                className="staff-patient-modal-close"
                                onClick={() => setShowModal(false)}
                            >
                                Close
                            </button>

                            <button
                                className="staff-patient-modal-status"
                                onClick={() => handleStatusChange(selectedPatient.id)}
                            >
                                {selectedPatient.status === "Active"
                                    ? "Deactivate Patient"
                                    : "Activate Patient"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    )
}

export default PatientManagement
