import React, { useMemo, useState } from 'react'
import "./HPatients.css"

function HPatients() {
    const [patients, setPatients] = useState([
        {
            id: "PAT001",
            name: "Arun Kumar",
            email: "arun@gmail.com",
            phone: "9876543210",
            age: 28,
            gender: "Male",
            bloodGroup: "O+",
            address: "Kochi, Kerala",
            registeredDate: "2026-11-10",
            status: "Active"
        },
        {
            id: "PAT002",
            name: "Meera Nair",
            email: "meera@gmail.com",
            phone: "9876543211",
            age: 35,
            gender: "Female",
            bloodGroup: "A+",
            address: "Thrissur, Kerala",
            registeredDate: "2026-11-12",
            status: "Active"
        },
        {
            id: "PAT003",
            name: "Rahul Menon",
            email: "rahul@gmail.com",
            phone: "9876543212",
            age: 42,
            gender: "Male",
            bloodGroup: "B+",
            address: "Kozhikode, Kerala",
            registeredDate: "2026-11-14",
            status: "Inactive"
        },
        {
            id: "PAT004",
            name: "Anjali S",
            email: "anjali@gmail.com",
            phone: "9876543213",
            age: 24,
            gender: "Female",
            bloodGroup: "AB+",
            address: "Kottayam, Kerala",
            registeredDate: "2026-11-15",
            status: "Active"
        },
        {
            id: "PAT005",
            name: "Vishnu Raj",
            email: "vishnu@gmail.com",
            phone: "9876543214",
            age: 51,
            gender: "Male",
            bloodGroup: "O-",
            address: "Kannur, Kerala",
            registeredDate: "2026-11-16",
            status: "Active"
        },
        {
            id: "PAT006",
            name: "Divya Mohan",
            email: "divya@gmail.com",
            phone: "9876543215",
            age: 31,
            gender: "Female",
            bloodGroup: "B-",
            address: "Palakkad, Kerala",
            registeredDate: "2026-11-17",
            status: "Inactive"
        }
    ]);
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [genderFilter, setGenderFilter] = useState("All");
    const [selectedPatient, setSelectedPatient] = useState(null);

    const totalPatients = patients.length;
    const activePatients = patients.filter(item => item.status === "Active").length;
    const inactivePatients = patients.filter(item => item.status === "Inactive").length;
    const malePatients = patients.filter(item => item.gender === "Male").length;

    const filteredPatients = useMemo(() => {
        const search = searchText.toLowerCase().trim();
        return patients.filter(patient => {
            const matchesSearch =
                patient.name.toLowerCase().includes(search) ||
                patient.id.toLowerCase().includes(search) ||
                patient.email.toLowerCase().includes(search) ||
                patient.phone.includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                patient.status === statusFilter;

            const matchesGender =
                genderFilter === "All" ||
                patient.gender === genderFilter;

            return matchesSearch && matchesStatus && matchesGender;
        });
    }, [patients, searchText, statusFilter, genderFilter]);

    const handleReset = () => {
        setSearchText("");
        setStatusFilter("All");
        setGenderFilter("All");
    };

    // Update patient status
    const handleStatusChange = (id, newStatus) => {
        setPatients(prev => prev.map(patient => patient.id === id ? { ...patient, status: newStatus } : patient));

        setSelectedPatient(prev => prev && prev.id === id ? { ...prev, status: newStatus } : prev);
    };
    return (
        <div className="hospital-patients">

            {/* Page Header */}
            <div className="hospital-patients-header">
                <div>
                    <span className="hospital-page-eyebrow">
                        PATIENT MANAGEMENT
                    </span>

                    <h2>Patients Management</h2>

                    <p>
                        View and manage all registered hospital patients.
                    </p>
                </div>

                <div className="hospital-patients-header-icon">
                    <i className="bi bi-people-fill"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="hospital-patient-stats">

                <div className="hospital-patient-stat-card">
                    <div className="hospital-patient-stat-icon red">
                        <i className="bi bi-people-fill"></i>
                    </div>
                    <div>
                        <span>Total Patients</span>
                        <h3>{totalPatients}</h3>
                    </div>
                </div>

                <div className="hospital-patient-stat-card">
                    <div className="hospital-patient-stat-icon green">
                        <i className="bi bi-person-check-fill"></i>
                    </div>
                    <div>
                        <span>Active Patients</span>
                        <h3>{activePatients}</h3>
                    </div>
                </div>

                <div className="hospital-patient-stat-card">
                    <div className="hospital-patient-stat-icon orange">
                        <i className="bi bi-person-x-fill"></i>
                    </div>
                    <div>
                        <span>Inactive Patients</span>
                        <h3>{inactivePatients}</h3>
                    </div>
                </div>

                <div className="hospital-patient-stat-card">
                    <div className="hospital-patient-stat-icon purple">
                        <i className="bi bi-gender-male"></i>
                    </div>
                    <div>
                        <span>Male Patients</span>
                        <h3>{malePatients}</h3>
                    </div>
                </div>

            </div>

            {/* Patient Table */}
            <div className="hospital-patient-table-panel">

                <div className="hospital-patient-table-heading">
                    <div>
                        <h4>Registered Patients</h4>
                        <p>Patient information and account status</p>
                    </div>

                    <span className="hospital-patient-count">
                        {filteredPatients.length} Patients
                    </span>
                </div>

                {/* Filters */}
                <div className="hospital-patient-filters">

                    <div className="hospital-patient-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search name, ID, email or phone..."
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
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <select
                        value={genderFilter}
                        onChange={(e) => setGenderFilter(e.target.value)}
                    >
                        <option value="All">All Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-patient-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-patient-table-wrapper">

                    <table className="hospital-patient-table">

                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Contact Details</th>
                                <th>Age / Gender</th>
                                <th>Blood Group</th>
                                <th>Registered Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredPatients.length > 0 ? (

                                filteredPatients.map(patient => (

                                    <tr key={patient.id}>

                                        <td>
                                            <div className="hospital-patient-person">
                                                <div className="hospital-patient-avatar">
                                                    {patient.name.charAt(0)}
                                                </div>

                                                <div>
                                                    <strong>{patient.name}</strong>
                                                    <span>{patient.id}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-patient-contact">
                                                <span>
                                                    <i className="bi bi-envelope"></i>
                                                    {patient.email}
                                                </span>

                                                <span>
                                                    <i className="bi bi-telephone"></i>
                                                    {patient.phone}
                                                </span>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="hospital-patient-age">
                                                <strong>{patient.age} Years</strong>
                                                <span>{patient.gender}</span>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-patient-blood">
                                                {patient.bloodGroup}
                                            </span>
                                        </td>

                                        <td>{patient.registeredDate}</td>

                                        <td>
                                            <span
                                                className={`hospital-patient-status ${patient.status === "Active"
                                                        ? "active"
                                                        : "inactive"
                                                    }`}
                                            >
                                                {patient.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-patient-actions">

                                                <button
                                                    type="button"
                                                    title="View Details"
                                                    onClick={() => setSelectedPatient(patient)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                {patient.status === "Active" ? (
                                                    <button
                                                        type="button"
                                                        title="Deactivate Patient"
                                                        onClick={() => handleStatusChange(patient.id, "Inactive")}
                                                    >
                                                        <i className="bi bi-person-x"></i>
                                                    </button>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        title="Activate Patient"
                                                        onClick={() => handleStatusChange(patient.id, "Active")}
                                                    >
                                                        <i className="bi bi-person-check"></i>
                                                    </button>
                                                )}

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="7">
                                        <div className="hospital-patient-empty">
                                            <i className="bi bi-person-exclamation"></i>
                                            <h5>No patients found</h5>
                                            <p>Try changing your search or filter.</p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Patient Details Modal */}
            {selectedPatient && (

                <div
                    className="hospital-patient-modal-overlay"
                    onClick={() => setSelectedPatient(null)}
                >

                    <div
                        className="hospital-patient-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-patient-modal-header">
                            <div>
                                <span>PATIENT INFORMATION</span>
                                <h4>Patient Details</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedPatient(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-patient-detail-banner">

                            <div className="hospital-patient-detail-avatar">
                                {selectedPatient.name.charAt(0)}
                            </div>

                            <div>
                                <h4>{selectedPatient.name}</h4>
                                <span>{selectedPatient.id}</span>
                            </div>

                            <span
                                className={`hospital-patient-status ${selectedPatient.status === "Active"
                                        ? "active"
                                        : "inactive"
                                    }`}
                            >
                                {selectedPatient.status}
                            </span>

                        </div>

                        <div className="hospital-patient-detail-grid">

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedPatient.email}</strong>
                            </div>

                            <div>
                                <span>Phone Number</span>
                                <strong>{selectedPatient.phone}</strong>
                            </div>

                            <div>
                                <span>Age</span>
                                <strong>{selectedPatient.age} Years</strong>
                            </div>

                            <div>
                                <span>Gender</span>
                                <strong>{selectedPatient.gender}</strong>
                            </div>

                            <div>
                                <span>Blood Group</span>
                                <strong>{selectedPatient.bloodGroup}</strong>
                            </div>

                            <div>
                                <span>Registration Date</span>
                                <strong>{selectedPatient.registeredDate}</strong>
                            </div>

                            <div className="full-width">
                                <span>Address</span>
                                <strong>{selectedPatient.address}</strong>
                            </div>

                        </div>

                        <div className="hospital-patient-modal-footer">
                            <button
                                type="button"
                                onClick={() => setSelectedPatient(null)}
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

export default HPatients
