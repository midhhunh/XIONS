import React, { useState } from 'react'
import "./DPrescriptions.css"

function DPrescriptions() {
    const [prescriptions, setPrescriptions] = useState([
        {
            id: "RX001",
            patientName: "Arun Kumar",
            patientId: "PT001",
            date: "2026-12-05",
            diagnosis: "Viral Fever",
            medicines: [
                { name: "Paracetamol 500mg", dosage: "1-0-1", duration: "3 Days" },
                { name: "Cetirizine 10mg", dosage: "0-0-1", duration: "5 Days" }
            ],
            status: "Active"
        },
        {
            id: "RX002",
            patientName: "Meera Nair",
            patientId: "PT002",
            date: "2026-12-04",
            diagnosis: "Migraine",
            medicines: [
                { name: "Sumatriptan 50mg", dosage: "1-0-0", duration: "As advised" }
            ],
            status: "Active"
        },
        {
            id: "RX003",
            patientName: "Rahul Menon",
            patientId: "PT003",
            date: "2026-11-28",
            diagnosis: "Common Cold",
            medicines: [
                { name: "Paracetamol 500mg", dosage: "1-0-1", duration: "3 Days" }
            ],
            status: "Completed"
        },
        {
            id: "RX004",
            patientName: "Anjali S",
            patientId: "PT004",
            date: "2026-11-25",
            diagnosis: "Gastritis",
            medicines: [
                { name: "Pantoprazole 40mg", dosage: "1-0-0", duration: "7 Days" }
            ],
            status: "Completed"
        }
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedPrescription, setSelectedPrescription] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const totalPrescriptions = prescriptions.length;
    const activePrescriptions = prescriptions.filter(item => item.status === "Active").length;
    const completedPrescriptions = prescriptions.filter(item => item.status === "Completed").length;
    const filteredPrescriptions = prescriptions.filter(item => {
        const matchesSearch =
            item.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = activeFilter === "All" || item.status === activeFilter;
        return matchesSearch && matchesFilter;
    });
    const formatDate = (date) => {
        return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    const handleViewPrescription = (prescription) => {
        setSelectedPrescription(prescription);
        setShowModal(true);
    }
    const handleCompletePrescription = (id) => {
        setPrescriptions(prev => prev.map(item => item.id === id ? { ...item, status: "Complete" } : item));
        setShowModal(false);
    };
    const getStatusClass = (status) => {
        return status.toLowerCase();
    };
    return (
        <div className="doctor-prescriptions-page">

            {/* PAGE HEADER */}
            <div className="prescription-page-header">
                <div>
                    <span className="prescription-eyebrow">
                        <i className="bi bi-prescription2"></i>
                        PRESCRIPTION MANAGEMENT
                    </span>

                    <h2>My Prescriptions</h2>

                    <p>
                        View and manage prescriptions issued to your patients.
                    </p>
                </div>
            </div>

            {/* STATISTICS */}
            <div className="prescription-stats-grid">

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon total-rx-icon">
                        <i className="bi bi-file-earmark-medical"></i>
                    </div>
                    <div>
                        <span>Total Prescriptions</span>
                        <h3>{totalPrescriptions}</h3>
                    </div>
                </div>

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon active-rx-icon">
                        <i className="bi bi-capsule"></i>
                    </div>
                    <div>
                        <span>Active</span>
                        <h3>{activePrescriptions}</h3>
                    </div>
                </div>

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon completed-rx-icon">
                        <i className="bi bi-check-circle"></i>
                    </div>
                    <div>
                        <span>Completed</span>
                        <h3>{completedPrescriptions}</h3>
                    </div>
                </div>

            </div>

            {/* PRESCRIPTION LIST */}
            <section className="prescription-list-section">

                <div className="prescription-section-heading">
                    <div>
                        <h4>Prescription History</h4>
                        <p>Review prescriptions issued to your patients</p>
                    </div>

                    <span className="prescription-count-badge">
                        {filteredPrescriptions.length} Records
                    </span>
                </div>

                {/* SEARCH AND FILTER */}
                <div className="prescription-controls">

                    <div className="prescription-search-box">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Search patient name, ID or prescription..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="prescription-filter-tabs">
                        {["All", "Active", "Completed"].map(filter => (
                            <button
                                key={filter}
                                className={activeFilter === filter ? "active" : ""}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                </div>

                {/* TABLE */}
                <div className="prescription-table-wrapper">
                    <table className="prescription-table">

                        <thead>
                            <tr>
                                <th>Prescription ID</th>
                                <th>Patient</th>
                                <th>Diagnosis</th>
                                <th>Medicines</th>
                                <th>Issued Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPrescriptions.length > 0 ? (
                                filteredPrescriptions.map(item => (
                                    <tr key={item.id}>

                                        <td>
                                            <strong className="prescription-id">
                                                {item.id}
                                            </strong>
                                        </td>

                                        <td>
                                            <div className="prescription-patient-cell">
                                                <div className="prescription-patient-avatar">
                                                    {item.patientName.charAt(0)}
                                                </div>
                                                <div>
                                                    <strong>{item.patientName}</strong>
                                                    <span>{item.patientId}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="prescription-diagnosis">
                                                {item.diagnosis}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="prescription-medicine-count">
                                                <i className="bi bi-capsule"></i>
                                                {item.medicines.length} Medicines
                                            </span>
                                        </td>

                                        <td>
                                            <span className="prescription-date">
                                                {formatDate(item.date)}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`prescription-status-badge ${getStatusClass(item.status)}`}>
                                                <span></span>
                                                {item.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-prescription-btn"
                                                onClick={() => handleViewPrescription(item)}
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
                                        <div className="prescription-empty-state">
                                            <i className="bi bi-file-earmark-medical"></i>
                                            <h5>No Prescriptions Found</h5>
                                            <p>
                                                No prescriptions match your search or selected filter.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </section>

            {/* PRESCRIPTION DETAILS MODAL */}
            {showModal && selectedPrescription && (
                <div
                    className="prescription-modal-overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="prescription-details-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="prescription-modal-header">
                            <div>
                                <span>PRESCRIPTION DETAILS</span>
                                <h4>{selectedPrescription.id}</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="prescription-modal-body">

                            <div className="prescription-patient-info">
                                <div className="prescription-patient-avatar large">
                                    {selectedPrescription.patientName.charAt(0)}
                                </div>

                                <div>
                                    <h5>{selectedPrescription.patientName}</h5>
                                    <span>{selectedPrescription.patientId}</span>
                                </div>
                            </div>

                            <div className="prescription-detail-grid">
                                <div>
                                    <span>Diagnosis</span>
                                    <strong>{selectedPrescription.diagnosis}</strong>
                                </div>

                                <div>
                                    <span>Issued Date</span>
                                    <strong>{formatDate(selectedPrescription.date)}</strong>
                                </div>
                            </div>

                            <div className="prescription-medicines-section">
                                <h5>
                                    <i className="bi bi-capsule"></i>
                                    Prescribed Medicines
                                </h5>

                                {selectedPrescription.medicines.map((medicine, index) => (
                                    <div
                                        className="prescription-medicine-item"
                                        key={index}
                                    >
                                        <div className="medicine-number">
                                            {index + 1}
                                        </div>

                                        <div className="medicine-details">
                                            <strong>{medicine.name}</strong>
                                            <div>
                                                <span>
                                                    Dosage: {medicine.dosage}
                                                </span>
                                                <span>
                                                    Duration: {medicine.duration}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="prescription-modal-status">
                                <span>Prescription Status</span>
                                <span className={`prescription-status-badge ${getStatusClass(selectedPrescription.status)}`}>
                                    <span></span>
                                    {selectedPrescription.status}
                                </span>
                            </div>

                        </div>

                        <div className="prescription-modal-footer">

                            <button
                                className="prescription-close-btn"
                                onClick={() => setShowModal(false)}
                            >
                                Close
                            </button>

                            {selectedPrescription.status === "Active" && (
                                <button
                                    className="complete-prescription-btn"
                                    onClick={() => handleCompletePrescription(selectedPrescription.id)}
                                >
                                    <i className="bi bi-check2-circle"></i>
                                    Mark as Completed
                                </button>
                            )}

                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default DPrescriptions
