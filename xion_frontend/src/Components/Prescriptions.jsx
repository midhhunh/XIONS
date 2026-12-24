import React, { useState } from 'react'
import "./Prescriptions.css"
import { useNavigate } from 'react-router-dom';

const prescriptionData = [
    {
        id: "RX-2026-001",
        doctor: "Dr. Arun Kumar",
        department: "Cardiology",
        date: "2026-11-25",
        status: "Active",
        diagnosis: "High Blood Pressure",
        medicines: [
            {
                name: "Amlodipine",
                dosage: "5 mg",
                frequency: "Once daily",
                duration: "30 Days",
                instruction: "Take after breakfast",
            },
            {
                name: "Telmisartan",
                dosage: "40 mg",
                frequency: "Once daily",
                duration: "30 Days",
                instruction: "Take in the morning",
            },
        ],
        notes: "Monitor blood pressure regularly and avoid excess salt.",
    },
    {
        id: "RX-2026-002",
        doctor: "Dr. Priya Menon",
        department: "General Medicine",
        date: "2026-11-18",
        status: "Active",
        diagnosis: "Seasonal Allergy",
        medicines: [
            {
                name: "Cetirizine",
                dosage: "10 mg",
                frequency: "Once daily",
                duration: "5 Days",
                instruction: "Take at night",
            },
        ],
        notes: "Avoid exposure to dust and known allergens.",
    },
    {
        id: "RX-2026-003",
        doctor: "Dr. Rahul Sharma",
        department: "General Medicine",
        date: "2026-10-28",
        status: "Completed",
        diagnosis: "Vitamin Deficiency",
        medicines: [
            {
                name: "Vitamin D3",
                dosage: "60,000 IU",
                frequency: "Once weekly",
                duration: "4 Weeks",
                instruction: "Take after food",
            },
        ],
        notes: "Follow the prescribed course and attend the follow-up appointment.",
    },
    {
        id: "RX-2026-004",
        doctor: "Dr. Sneha Nair",
        department: "Dermatology",
        date: "2026-10-15",
        status: "Completed",
        diagnosis: "Skin Infection",
        medicines: [
            {
                name: "Clotrimazole Cream",
                dosage: "1%",
                frequency: "Twice daily",
                duration: "14 Days",
                instruction: "Apply to the affected area",
            },
        ],
        notes: "Keep the affected area clean and dry.",
    },
];

function Prescriptions() {

    const navigate = useNavigate();

    const [prescriptions, setPrescriptions] = useState(prescriptionData);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedPrescription, setSelectedPrescription] = useState(null);

    const activeCount = prescriptions.filter(
        (item) => item.status === "Active"
    ).length;

    const completedCount = prescriptions.filter(
        (item) => item.status === "Completed"
    ).length;

    const filteredPrescriptions = prescriptions.filter((item) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            item.id.toLowerCase().includes(searchValue) ||
            item.doctor.toLowerCase().includes(searchValue) ||
            item.diagnosis.toLowerCase().includes(searchValue) ||
            item.medicines.some((medicine) => medicine.name.toLowerCase().includes(searchValue));

        const matchesFilter = filter === "All" || item.status === filter;

        return matchesFilter && matchesSearch;
    });
    return (
        <div className="prescriptions-page">

            {/* Page Heading */}
            <div className="prescriptions-heading">
                <div>
                    <span className="prescriptions-subtitle">
                        PATIENT HEALTHCARE
                    </span>
                    <h2>My Prescriptions</h2>
                    <p>
                        View and manage your prescribed medicines and treatment details.
                    </p>
                </div>

                <div className="prescriptions-heading-icon">
                    <i className="bi bi-prescription2"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="prescription-stats">

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon total">
                        <i className="bi bi-file-medical"></i>
                    </div>
                    <div>
                        <h3>{prescriptions.length}</h3>
                        <p>Total Prescriptions</p>
                    </div>
                </div>

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon active">
                        <i className="bi bi-capsule"></i>
                    </div>
                    <div>
                        <h3>{activeCount}</h3>
                        <p>Active Prescriptions</p>
                    </div>
                </div>

                <div className="prescription-stat-card">
                    <div className="prescription-stat-icon completed">
                        <i className="bi bi-check-circle"></i>
                    </div>
                    <div>
                        <h3>{completedCount}</h3>
                        <p>Completed Prescriptions</p>
                    </div>
                </div>

            </div>

            {/* Search and Filters */}
            <div className="prescription-toolbar">

                <div className="prescription-search">
                    <i className="bi bi-search"></i>
                    <input
                        type="text"
                        placeholder="Search medicine, doctor or prescription ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                        <button
                            type="button"
                            className="prescription-clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            <i className="bi bi-x-circle"></i>
                        </button>
                    )}
                </div>

                <div className="prescription-filters">
                    {["All", "Active", "Completed"].map((item) => (
                        <button
                            type="button"
                            key={item}
                            className={filter === item ? "active" : ""}
                            onClick={() => setFilter(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

            </div>

            {/* Prescription List */}
            <div className="prescription-list-heading">
                <h4>Prescription History</h4>
                <span>{filteredPrescriptions.length} prescriptions found</span>
            </div>

            <div className="prescription-grid">

                {filteredPrescriptions.length > 0 ? (
                    filteredPrescriptions.map((item) => (
                        <div className="prescription-card" key={item.id}>

                            <div className="prescription-card-top">
                                <div className="prescription-card-icon">
                                    <i className="bi bi-prescription2"></i>
                                </div>

                                <span
                                    className={`prescription-status ${item.status.toLowerCase()
                                        }`}
                                >
                                    <i className="bi bi-circle-fill"></i>
                                    {item.status}
                                </span>
                            </div>

                            <div className="prescription-card-content">
                                <span className="prescription-id">{item.id}</span>

                                <h5>{item.diagnosis}</h5>

                                <div className="prescription-doctor">
                                    <i className="bi bi-person-badge"></i>
                                    <span>{item.doctor}</span>
                                </div>

                                <div className="prescription-department">
                                    <i className="bi bi-hospital"></i>
                                    <span>{item.department}</span>
                                </div>
                            </div>

                            <div className="prescription-card-footer">
                                <div className="prescription-date">
                                    <i className="bi bi-calendar3"></i>
                                    <span>
                                        {new Date(item.date + "T00:00:00").toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedPrescription(item)}
                                >
                                    View Details
                                    <i className="bi bi-arrow-right"></i>
                                </button>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="prescription-empty">
                        <i className="bi bi-file-earmark-medical"></i>
                        <h5>No prescriptions found</h5>
                        <p>Try changing your search or filter.</p>
                    </div>
                )}

            </div>

            {/* Prescription Details Modal */}
            {selectedPrescription && (
                <div
                    className="prescription-modal-overlay"
                    onClick={() => setSelectedPrescription(null)}
                >
                    <div
                        className="prescription-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="prescription-modal-header">
                            <div>
                                <span>PRESCRIPTION DETAILS</span>
                                <h4>{selectedPrescription.id}</h4>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedPrescription(null)}
                                aria-label="Close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="prescription-modal-body">

                            <div className="prescription-detail-overview">
                                <div>
                                    <span>Doctor</span>
                                    <strong>{selectedPrescription.doctor}</strong>
                                </div>

                                <div>
                                    <span>Department</span>
                                    <strong>{selectedPrescription.department}</strong>
                                </div>

                                <div>
                                    <span>Diagnosis</span>
                                    <strong>{selectedPrescription.diagnosis}</strong>
                                </div>

                                <div>
                                    <span>Prescription Date</span>
                                    <strong>
                                        {new Date(
                                            selectedPrescription.date + "T00:00:00"
                                        ).toLocaleDateString("en-IN")}
                                    </strong>
                                </div>
                            </div>

                            <div className="prescription-medicines-heading">
                                <h5>
                                    <i className="bi bi-capsule"></i>
                                    Prescribed Medicines
                                </h5>
                                <span>
                                    {selectedPrescription.medicines.length} Medicines
                                </span>
                            </div>

                            <div className="prescription-medicine-list">
                                {selectedPrescription.medicines.map((medicine, index) => (
                                    <div className="prescription-medicine-item" key={index}>
                                        <div className="medicine-number">{index + 1}</div>

                                        <div className="medicine-information">
                                            <h6>{medicine.name}</h6>

                                            <div className="medicine-meta">
                                                <span>
                                                    <strong>Dosage:</strong> {medicine.dosage}
                                                </span>
                                                <span>
                                                    <strong>Frequency:</strong> {medicine.frequency}
                                                </span>
                                                <span>
                                                    <strong>Duration:</strong> {medicine.duration}
                                                </span>
                                            </div>

                                            <p>
                                                <i className="bi bi-info-circle"></i>
                                                {medicine.instruction}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="prescription-doctor-notes">
                                <h6>
                                    <i className="bi bi-journal-medical"></i>
                                    Doctor's Instructions
                                </h6>
                                <p>{selectedPrescription.notes}</p>
                            </div>

                        </div>

                        <div className="prescription-modal-footer">
                            <button
                                type="button"
                                onClick={() => setSelectedPrescription(null)}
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

export default Prescriptions
