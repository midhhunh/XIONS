import React, { useMemo, useState } from 'react'
import "./DMedicalRecords.css"

function DMedicalRecords() {
    const [records, setRecords] = useState([
        {
            id: "MR001",
            patientId: "PT1001",
            patientName: "Arun Kumar",
            age: 32,
            gender: "Male",
            date: "2026-12-02",
            diagnosis: "Viral Fever",
            treatment: "Medication and rest",
            testResults: "Blood test - Normal",
            notes: "Patient recovering well.",
            status: "Stable"
        },
        {
            id: "MR002",
            patientId: "PT1002",
            patientName: "Meera Nair",
            age: 28,
            gender: "Female",
            date: "2026-12-03",
            diagnosis: "Migraine",
            treatment: "Prescribed migraine medication",
            testResults: "No abnormal findings",
            notes: "Follow-up recommended after two weeks.",
            status: "Follow-up"
        },
        {
            id: "MR003",
            patientId: "PT1003",
            patientName: "Rahul Menon",
            age: 45,
            gender: "Male",
            date: "2026-12-04",
            diagnosis: "Hypertension",
            treatment: "Blood pressure management",
            testResults: "BP: 150/95 mmHg",
            notes: "Regular BP monitoring required.",
            status: "Under Treatment"
        },
        {
            id: "MR004",
            patientId: "PT1004",
            patientName: "Anjali S",
            age: 36,
            gender: "Female",
            date: "2026-12-05",
            diagnosis: "Respiratory Infection",
            treatment: "Prescribed medication",
            testResults: "Chest examination completed",
            notes: "Review if symptoms persist.",
            status: "Stable"
        }
    ]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const filteredRecords = useMemo(() => {
        return records.filter(record => {
            const matchesSearch =
                record.patientName.toLowerCase().includes(search.toLowerCase()) ||
                record.patientId.toLowerCase().includes(search.toLowerCase()) ||
                record.id.toLowerCase().includes(search.toLowerCase()) ||
                record.diagnosis.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" || record.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [records, search, statusFilter]);

    const stableCount = records.filter(
        record => record.status === "Stable"
    ).length;
    const followUpCount = records.filter(record => record.status === "Follow-up").length;
    const treatmentCount = records.filter(record => record.status === "Under Treatment").length;

    const handleViewRecord = (record) => {
        setSelectedRecord(record);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedRecord(null);
    };

    const handleStatusChange = (id, newStatus) => {
        setRecords(prev => prev.map(record => record.id === id ? { ...record, status: newStatus } : record));

        setSelectedRecord(prev => prev & prev.id === id ? { ...prev, status: newStatus } : prev);
    };
    return (
        <div className="doctor-medical-records-page">

            {/* Page Header */}
            <div className="medical-records-header">
                <div>
                    <span className="medical-records-eyebrow">
                        PATIENT HEALTH INFORMATION
                    </span>
                    <h2>Medical Records</h2>
                    <p>Review patient diagnoses, treatments and medical history.</p>
                </div>

                <div className="medical-records-header-icon">
                    <i className="bi bi-file-earmark-medical"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="medical-records-stats">

                <div className="medical-record-stat-card">
                    <div className="medical-record-stat-icon total-record-icon">
                        <i className="bi bi-folder2-open"></i>
                    </div>
                    <div>
                        <span>Total Records</span>
                        <h3>{records.length}</h3>
                    </div>
                </div>

                <div className="medical-record-stat-card">
                    <div className="medical-record-stat-icon stable-record-icon">
                        <i className="bi bi-heart-pulse"></i>
                    </div>
                    <div>
                        <span>Stable</span>
                        <h3>{stableCount}</h3>
                    </div>
                </div>

                <div className="medical-record-stat-card">
                    <div className="medical-record-stat-icon followup-record-icon">
                        <i className="bi bi-calendar-check"></i>
                    </div>
                    <div>
                        <span>Follow-up</span>
                        <h3>{followUpCount}</h3>
                    </div>
                </div>

                <div className="medical-record-stat-card">
                    <div className="medical-record-stat-icon treatment-record-icon">
                        <i className="bi bi-clipboard2-pulse"></i>
                    </div>
                    <div>
                        <span>Under Treatment</span>
                        <h3>{treatmentCount}</h3>
                    </div>
                </div>

            </div>

            {/* Records Section */}
            <div className="medical-records-list-section">

                <div className="medical-records-section-heading">
                    <div>
                        <h4>Patient Medical History</h4>
                        <p>Access and review patient health records</p>
                    </div>

                    <span className="medical-records-count">
                        {filteredRecords.length} Records
                    </span>
                </div>

                {/* Search and Filter */}
                <div className="medical-records-controls">

                    <div className="medical-records-search">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search patient, record ID or diagnosis..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Stable">Stable</option>
                        <option value="Follow-up">Follow-up</option>
                        <option value="Under Treatment">Under Treatment</option>
                    </select>

                </div>

                {/* Records Table */}
                <div className="medical-records-table-wrapper">
                    <table className="medical-records-table">
                        <thead>
                            <tr>
                                <th>Record ID</th>
                                <th>Patient</th>
                                <th>Diagnosis</th>
                                <th>Visit Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredRecords.length > 0 ? (
                                filteredRecords.map(record => (
                                    <tr key={record.id}>
                                        <td>
                                            <span className="medical-record-id">
                                                {record.id}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="medical-record-patient">
                                                <div className="medical-record-avatar">
                                                    {record.patientName.charAt(0)}
                                                </div>
                                                <div>
                                                    <strong>{record.patientName}</strong>
                                                    <small>{record.patientId}</small>
                                                </div>
                                            </div>
                                        </td>

                                        <td>{record.diagnosis}</td>
                                        <td>{record.date}</td>

                                        <td>
                                            <span className={`medical-record-status ${record.status.toLowerCase().replaceAll(" ", "-")}`}>
                                                {record.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="medical-record-view-btn"
                                                onClick={() => handleViewRecord(record)}
                                            >
                                                <i className="bi bi-eye"></i>
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="medical-records-empty">
                                            <i className="bi bi-folder-x"></i>
                                            <h5>No medical records found</h5>
                                            <p>Try changing your search or filter.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>

            {/* Record Details Modal */}
            {showModal && selectedRecord && (
                <div
                    className="medical-record-modal-overlay"
                    onClick={handleCloseModal}
                >
                    <div
                        className="medical-record-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="medical-record-modal-header">
                            <div>
                                <span>MEDICAL RECORD</span>
                                <h4>{selectedRecord.id}</h4>
                            </div>

                            <button onClick={handleCloseModal}>
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="medical-record-modal-body">

                            <div className="medical-record-patient-summary">
                                <div className="medical-record-avatar large">
                                    {selectedRecord.patientName.charAt(0)}
                                </div>
                                <div>
                                    <h5>{selectedRecord.patientName}</h5>
                                    <p>
                                        {selectedRecord.patientId} ·{" "}
                                        {selectedRecord.age} years ·{" "}
                                        {selectedRecord.gender}
                                    </p>
                                </div>
                            </div>

                            <div className="medical-record-detail-grid">
                                <div>
                                    <span>Visit Date</span>
                                    <strong>{selectedRecord.date}</strong>
                                </div>
                                <div>
                                    <span>Diagnosis</span>
                                    <strong>{selectedRecord.diagnosis}</strong>
                                </div>
                                <div>
                                    <span>Treatment</span>
                                    <strong>{selectedRecord.treatment}</strong>
                                </div>
                                <div>
                                    <span>Test Results</span>
                                    <strong>{selectedRecord.testResults}</strong>
                                </div>
                            </div>

                            <div className="medical-record-notes">
                                <h6>Doctor's Notes</h6>
                                <p>{selectedRecord.notes}</p>
                            </div>

                            <div className="medical-record-status-update">
                                <label>Update Record Status</label>
                                <select
                                    value={selectedRecord.status}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            selectedRecord.id,
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="Stable">Stable</option>
                                    <option value="Follow-up">Follow-up</option>
                                    <option value="Under Treatment">Under Treatment</option>
                                </select>
                            </div>

                        </div>

                        <div className="medical-record-modal-footer">
                            <button
                                className="medical-record-close-btn"
                                onClick={handleCloseModal}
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

export default DMedicalRecords
