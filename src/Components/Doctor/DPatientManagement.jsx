import React, { useMemo, useState } from 'react'
import "./DPatientManagement.css"

function DPatientManagement() {
    const [patients] = useState([
        {
            id: 1,
            patientId: "PAT-1024",
            name: "Arun Kumar",
            age: 32,
            gender: "Male",
            phone: "9876543210",
            email: "arunkumar@gmail.com",
            bloodGroup: "O+",
            lastVisit: "2026-12-03",
            status: "Active",
            initials: "AK"
        },
        {
            id: 2,
            patientId: "PAT-1025",
            name: "Meera Nair",
            age: 28,
            gender: "Female",
            phone: "9876543211",
            email: "meeranair@gmail.com",
            bloodGroup: "A+",
            lastVisit: "2026-12-02",
            status: "Active",
            initials: "MN"
        },
        {
            id: 3,
            patientId: "PAT-1026",
            name: "Rahul Menon",
            age: 45,
            gender: "Male",
            phone: "9876543212",
            email: "rahulmenon@gmail.com",
            bloodGroup: "B+",
            lastVisit: "2026-11-28",
            status: "Follow-up",
            initials: "RM"
        },
        {
            id: 4,
            patientId: "PAT-1027",
            name: "Anjali S",
            age: 25,
            gender: "Female",
            phone: "9876543213",
            email: "anjalis@gmail.com",
            bloodGroup: "AB+",
            lastVisit: "2026-11-25",
            status: "Active",
            initials: "AS"
        },
        {
            id: 5,
            patientId: "PAT-1028",
            name: "Vishnu Raj",
            age: 38,
            gender: "Male",
            phone: "9876543214",
            email: "vishnuraj@gmail.com",
            bloodGroup: "O-",
            lastVisit: "2026-11-20",
            status: "Inactive",
            initials: "VR"
        },
        {
            id: 6,
            patientId: "PAT-1029",
            name: "Divya Mohan",
            age: 30,
            gender: "Female",
            phone: "9876543215",
            email: "divyamohan@gmail.com",
            bloodGroup: "B-",
            lastVisit: "2026-12-04",
            status: "Follow-up",
            initials: "DM"
        }
    ]);
    const [search, setSearch] = useState("");
    const [genderFilter, setGenderFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedPatient, setSelectedPatient] = useState(null);

    const totalPatients = patients.length;

    const activePatients = patients.filter(item => item.status === "Active").length;
    const followUpPatients = patients.filter(item => item.status === "Follow-up").length;
    const inactivePatients = patients.filter(item => item.status === "Inactive").length;

    const filteredPatients = useMemo(() => {
        return patients.filter(patient => {
            const searchValue = search.toLowerCase();
            const matchesSearch =
                patient.name.toLowerCase().includes(searchValue) ||
                patient.patientId.toLowerCase().includes(searchValue) ||
                patient.phone.includes(search);

            const matchesGender = genderFilter === "All" ||
                patient.gender === genderFilter;

            const matchesStatus = statusFilter === "All" ||
                patient.status === statusFilter;

            return matchesSearch && matchesGender && matchesStatus;
        });
    }, [patients, search, genderFilter, statusFilter]);

    const resetFilters = () => {
        setSearch("");
        setGenderFilter("All");
        setStatusFilter("All");
    };

    const getStatusClass = (status) => {
        return status.toLowerCase().replace("-", "");
    };
    return (
        <div className="doctor-patients-page">

            {/* PAGE HEADER */}
            <div className="patients-page-header">

                <div>
                    <span className="patients-eyebrow">
                        <i className="bi bi-people-fill"></i>
                        PATIENT MANAGEMENT
                    </span>

                    <h2>My Patients</h2>

                    <p>
                        View patient information and manage your
                        patient records.
                    </p>
                </div>

                <div className="patients-header-badge">
                    <i className="bi bi-shield-check"></i>
                    <span>Patient Overview</span>
                </div>

            </div>

            {/* PATIENT STATISTICS */}
            <div className="patients-stats-grid">

                <div className="patient-stat-card">
                    <div className="patient-stat-icon total-patients-icon">
                        <i className="bi bi-people"></i>
                    </div>

                    <div>
                        <span>Total Patients</span>
                        <h3>{totalPatients}</h3>
                    </div>

                    <i className="bi bi-people stat-decoration"></i>
                </div>

                <div className="patient-stat-card">
                    <div className="patient-stat-icon active-patients-icon">
                        <i className="bi bi-person-check"></i>
                    </div>

                    <div>
                        <span>Active Patients</span>
                        <h3>{activePatients}</h3>
                    </div>

                    <i className="bi bi-check-circle stat-decoration"></i>
                </div>

                <div className="patient-stat-card">
                    <div className="patient-stat-icon followup-patients-icon">
                        <i className="bi bi-arrow-repeat"></i>
                    </div>

                    <div>
                        <span>Follow-ups</span>
                        <h3>{followUpPatients}</h3>
                    </div>

                    <i className="bi bi-clock-history stat-decoration"></i>
                </div>

                <div className="patient-stat-card">
                    <div className="patient-stat-icon inactive-patients-icon">
                        <i className="bi bi-person-dash"></i>
                    </div>

                    <div>
                        <span>Inactive Patients</span>
                        <h3>{inactivePatients}</h3>
                    </div>

                    <i className="bi bi-person-x stat-decoration"></i>
                </div>

            </div>

            {/* PATIENT LIST SECTION */}
            <section className="patients-table-section">

                <div className="patients-section-heading">

                    <div>
                        <h4>Patient Directory</h4>
                        <p>Search and view your registered patients</p>
                    </div>

                    <span className="patients-count">
                        {filteredPatients.length} Patients
                    </span>

                </div>

                {/* SEARCH AND FILTERS */}
                <div className="patients-toolbar">

                    <div className="patients-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search patient name, ID or phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="patients-filter-group">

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
                            <option value="Follow-up">Follow-up</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                    </div>

                    <button
                        className="patients-reset-btn"
                        onClick={resetFilters}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* PATIENT TABLE */}
                <div className="patients-table-wrapper">

                    <table className="patients-table">

                        <thead>
                            <tr>
                                <th>Patient Details</th>
                                <th>Age / Gender</th>
                                <th>Contact Information</th>
                                <th>Blood Group</th>
                                <th>Last Visit</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredPatients.length > 0 ? (

                                filteredPatients.map(patient => (

                                    <tr key={patient.id}>

                                        {/* PATIENT DETAILS */}
                                        <td>
                                            <div className="patient-info">

                                                <div className="patient-avatar">
                                                    {patient.initials}
                                                </div>

                                                <div>
                                                    <h6>{patient.name}</h6>
                                                    <span>{patient.patientId}</span>
                                                </div>

                                            </div>
                                        </td>

                                        {/* AGE / GENDER */}
                                        <td>
                                            <div className="patient-age-gender">
                                                <strong>{patient.age} Years</strong>
                                                <span>{patient.gender}</span>
                                            </div>
                                        </td>

                                        {/* CONTACT */}
                                        <td>
                                            <div className="patient-contact">
                                                <span>
                                                    <i className="bi bi-telephone"></i>
                                                    {patient.phone}
                                                </span>

                                                <span>
                                                    <i className="bi bi-envelope"></i>
                                                    {patient.email}
                                                </span>
                                            </div>
                                        </td>

                                        {/* BLOOD GROUP */}
                                        <td>
                                            <span className="patient-blood-group">
                                                <i className="bi bi-droplet-fill"></i>
                                                {patient.bloodGroup}
                                            </span>
                                        </td>

                                        {/* LAST VISIT */}
                                        <td>
                                            <div className="patient-last-visit">
                                                {new Date(
                                                    patient.lastVisit + "T00:00:00"
                                                ).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </div>
                                        </td>

                                        {/* STATUS */}
                                        <td>
                                            <span className={`patient-status-badge ${getStatusClass(patient.status)}`}>
                                                <span></span>
                                                {patient.status}
                                            </span>
                                        </td>

                                        {/* ACTIONS */}
                                        <td>
                                            <div className="patient-action-buttons">

                                                <button
                                                    className="patient-view-btn"
                                                    title="View Patient Details"
                                                    onClick={() => setSelectedPatient(patient)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="7">

                                        <div className="patients-empty-state">
                                            <i className="bi bi-person-exclamation"></i>

                                            <h5>No Patients Found</h5>

                                            <p>
                                                Try changing your search
                                                or filter criteria.
                                            </p>
                                        </div>

                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* PATIENT DETAILS MODAL */}
            {selectedPatient && (

                <div
                    className="patient-modal-overlay"
                    onClick={() => setSelectedPatient(null)}
                >

                    <div
                        className="patient-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}
                        <div className="patient-modal-header">

                            <div>
                                <span>PATIENT INFORMATION</span>
                                <h4>Patient Details</h4>
                            </div>

                            <button
                                onClick={() => setSelectedPatient(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>

                        </div>

                        {/* PATIENT PROFILE */}
                        <div className="patient-modal-profile">

                            <div className="patient-avatar">
                                {selectedPatient.initials}
                            </div>

                            <div>
                                <h5>{selectedPatient.name}</h5>
                                <span>{selectedPatient.patientId}</span>
                            </div>

                        </div>

                        {/* PATIENT DETAILS */}
                        <div className="patient-modal-details-grid">

                            <div>
                                <span>Age</span>
                                <strong>{selectedPatient.age} Years</strong>
                            </div>

                            <div>
                                <span>Gender</span>
                                <strong>{selectedPatient.gender}</strong>
                            </div>

                            <div>
                                <span>Phone Number</span>
                                <strong>{selectedPatient.phone}</strong>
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
                                <span>Last Visit</span>
                                <strong>
                                    {new Date(
                                        selectedPatient.lastVisit + "T00:00:00"
                                    ).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric"
                                    })}
                                </strong>
                            </div>

                            <div>
                                <span>Patient Status</span>
                                <strong>{selectedPatient.status}</strong>
                            </div>

                        </div>

                        {/* MODAL FOOTER */}
                        <div className="patient-modal-footer">

                            <button
                                onClick={() => setSelectedPatient(null)}
                            >
                                Close Details
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    )
}

export default DPatientManagement
