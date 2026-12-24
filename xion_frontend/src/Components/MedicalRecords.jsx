import React, { useState } from 'react'
import "./MedicalRecords.css"
import { useNavigate } from 'react-router-dom';


const recordsData = [
    {
        id: "MR-2026-001",
        title: "General Health Checkup",
        category: "General",
        doctor: "Dr. Arun Kumar",
        department: "Cardiology",
        date: "2026-11-25",
        diagnosis: "Blood pressure monitoring and routine health assessment.",
        treatment: "Regular monitoring and lifestyle recommendations.",
        status: "Completed"
    },
    {
        id: "MR-2026-002",
        title: "Skin Allergy Consultation",
        category: "Consultation",
        doctor: "Dr. Priya Menon",
        department: "Dermatology",
        date: "2026-11-20",
        diagnosis: "Seasonal skin allergy.",
        treatment: "Prescribed medication and skincare advice.",
        status: "Completed"
    },
    {
        id: "MR-2026-003",
        title: "Blood Test Report",
        category: "Lab Report",
        doctor: "Dr. Rahul Sharma",
        department: "Neurology",
        date: "2026-11-15",
        diagnosis: "Routine blood investigation.",
        treatment: "Review laboratory results with the doctor.",
        status: "Available"
    },
    {
        id: "MR-2026-004",
        title: "Chest X-Ray",
        category: "Imaging",
        doctor: "Dr. Arun Kumar",
        department: "Radiology",
        date: "2026-10-28",
        diagnosis: "Chest imaging examination.",
        treatment: "Report reviewed by the concerned doctor.",
        status: "Completed"
    }
];
function MedicalRecords() {

    const navigate = useNavigate();

    const [records, setRecords] = useState(recordsData);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [selectedRecord, setSelectedRecord] = useState(null);

    const filteredRecords = records.filter((record) => {
        const searchMatch =
            record.title.toLowerCase().includes(search.toLowerCase()) ||
            record.doctor.toLowerCase().includes(search.toLowerCase()) ||
            record.id.toLowerCase().includes(search.toLowerCase());

        const categoryMatch = category === "All" || record.category === category;
        return searchMatch && categoryMatch;
    });

    const categories = [
        "All",
        "General",
        "Consultation",
        "Lab Report",
        "Imaging"
    ];
    return (
        <div className="medical-records-page">

            {/* Page Heading */}
            <div className="medical-records-heading">
                <div>
                    <span className="medical-section-label">
                        YOUR HEALTH INFORMATION
                    </span>
                    <h2>Medical Records</h2>
                    <p>
                        Access and review your medical history and healthcare records.
                    </p>
                </div>
            </div>


            {/* Statistics */}
            <div className="medical-record-stats">
                <div className="medical-stat-card">
                    <div className="medical-stat-icon">
                        <i className="bi bi-folder2-open"></i>
                    </div>
                    <div>
                        <h3>{records.length}</h3>
                        <p>Total Records</p>
                    </div>
                </div>

                <div className="medical-stat-card">
                    <div className="medical-stat-icon">
                        <i className="bi bi-file-earmark-medical"></i>
                    </div>
                    <div>
                        <h3>
                            {records.filter(r => r.category === "Lab Report").length}
                        </h3>
                        <p>Lab Reports</p>
                    </div>
                </div>

                <div className="medical-stat-card">
                    <div className="medical-stat-icon">
                        <i className="bi bi-calendar-check"></i>
                    </div>
                    <div>
                        <h3>
                            {records.filter(r => r.status === "Completed").length}
                        </h3>
                        <p>Completed Records</p>
                    </div>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="medical-record-toolbar">
                <div className="medical-search-box">
                    <i className="bi bi-search"></i>
                    <input
                        type="text"
                        placeholder="Search records, doctors or record ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    aria-label="Filter by record category"
                >
                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item === "All" ? "All Categories" : item}
                        </option>
                    ))}
                </select>
            </div>

            {/* Records List */}
            <div className="medical-records-list">
                <div className="medical-records-list-heading">
                    <div>
                        <h4>My Health Records</h4>
                        <p>
                            {filteredRecords.length} records found
                        </p>
                    </div>
                </div>

                {filteredRecords.length > 0 ? (
                    filteredRecords.map((record) => (
                        <div className="medical-record-card" key={record.id}>

                            <div className="medical-record-icon">
                                <i className="bi bi-file-earmark-medical"></i>
                            </div>

                            <div className="medical-record-info">
                                <div className="medical-record-title-row">
                                    <h5>{record.title}</h5>
                                    <span className="medical-record-status">
                                        {record.status}
                                    </span>
                                </div>

                                <span className="medical-record-category">
                                    {record.category}
                                </span>

                                <div className="medical-record-meta">
                                    <span>
                                        <i className="bi bi-person-badge"></i>
                                        {record.doctor}
                                    </span>
                                    <span>
                                        <i className="bi bi-hospital"></i>
                                        {record.department}
                                    </span>
                                    <span>
                                        <i className="bi bi-calendar3"></i>
                                        {new Date(record.date).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            }
                                        )}
                                    </span>
                                </div>

                                <small>Record ID: {record.id}</small>
                            </div>

                            <div className="medical-record-actions">
                                <button
                                    type="button"
                                    onClick={() => setSelectedRecord(record)}
                                >
                                    <i className="bi bi-eye"></i>
                                    View Details
                                </button>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="medical-record-empty">
                        <i className="bi bi-folder-x"></i>
                        <h4>No Medical Records Found</h4>
                        <p>Try changing your search or category filter.</p>
                    </div>
                )}
            </div>

            {/* Record Details Modal */}
            {selectedRecord && (
                <div
                    className="medical-modal-overlay"
                    onClick={() => setSelectedRecord(null)}
                >
                    <div
                        className="medical-record-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="medical-modal-header">
                            <div>
                                <span>MEDICAL RECORD DETAILS</span>
                                <h4>{selectedRecord.title}</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedRecord(null)}
                                aria-label="Close details"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="medical-modal-body">
                            <div>
                                <label>Record ID</label>
                                <p>{selectedRecord.id}</p>
                            </div>

                            <div>
                                <label>Category</label>
                                <p>{selectedRecord.category}</p>
                            </div>

                            <div>
                                <label>Doctor</label>
                                <p>{selectedRecord.doctor}</p>
                            </div>

                            <div>
                                <label>Department</label>
                                <p>{selectedRecord.department}</p>
                            </div>

                            <div>
                                <label>Record Date</label>
                                <p>{selectedRecord.date}</p>
                            </div>

                            <div>
                                <label>Diagnosis / Notes</label>
                                <p>{selectedRecord.diagnosis}</p>
                            </div>

                            <div>
                                <label>Treatment / Recommendations</label>
                                <p>{selectedRecord.treatment}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="medical-modal-close"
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

export default MedicalRecords
