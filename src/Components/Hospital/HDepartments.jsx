import React, { useMemo, useState } from 'react'
import "./HDepartments.css"

function HDepartments() {
    const [departments, setDepartments] = useState([
        {
            id: 1,
            name: "Cardiology",
            code: "DEP001",
            head: "Dr. James Mathew",
            doctors: 8,
            patients: 124,
            status: "Active",
            description: "Diagnosis and treatment of heart-related conditions."
        },
        {
            id: 2,
            name: "Neurology",
            code: "DEP002",
            head: "Dr. Sarah Thomas",
            doctors: 6,
            patients: 98,
            status: "Active",
            description: "Treatment of disorders affecting the brain and nervous system."
        },
        {
            id: 3,
            name: "Orthopedics",
            code: "DEP003",
            head: "Dr. Rahul Menon",
            doctors: 5,
            patients: 86,
            status: "Active",
            description: "Treatment of bone, joint, muscle and skeletal conditions."
        },
        {
            id: 4,
            name: "Pediatrics",
            code: "DEP004",
            head: "Dr. Meera Nair",
            doctors: 4,
            patients: 75,
            status: "Active",
            description: "Healthcare services for infants, children and adolescents."
        },
        {
            id: 5,
            name: "Dermatology",
            code: "DEP005",
            head: "Dr. Anjali S",
            doctors: 3,
            patients: 52,
            status: "Inactive",
            description: "Diagnosis and treatment of skin, hair and nail conditions."
        },
        {
            id: 6,
            name: "General Medicine",
            code: "DEP006",
            head: "Dr. Vishnu Raj",
            doctors: 7,
            patients: 112,
            status: "Active",
            description: "General diagnosis, prevention and treatment of adult illnesses."
        }
    ]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [showModal, setShowModal] = useState(false);
    const [editingDepartment, setEditingDepartment] = useState(null);
    const [selectedDepartment, setSelectedDepartment] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        code: "",
        head: "",
        description: "",
        status: "Active"
    });

    const totalDepartments = departments.length;
    const activeDepartments = departments.filter(item => item.status === "Active").length;
    const inactiveDepartments = departments.filter(item => item.status === "Inactive").length;
    const totalDoctors = departments.reduce(
        (total, item) => total + item.doctors, 0
    );

    const filteredDepartments = useMemo(() => {
        return departments.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.code.toLowerCase().includes(search.toLowerCase()) ||
                item.head.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" || item.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [departments, search, statusFilter]);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    const handleAddDepartment = () => {
        setEditingDepartment(null);

        setFormData({
            name: "",
            code: "",
            head: "",
            description: "",
            status: "Active"
        });
        setShowModal(true);
    };
    const handleEditDepartment = (department) => {
        setEditingDepartment(department);

        setFormData({
            name: department.name,
            code: department.code,
            head: department.head,
            description: department.description,
            status: department.status
        });
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingDepartment) {
            setDepartments(prev => prev.map(item => item.id === editingDepartment.id ? { ...item, ...formData } : item));
        } else {
            const newDepartment = {
                id: Date.now(),
                ...formData,
                doctors: 0,
                patients: 0
            };
            setDepartments(prev => [...prev, newDepartment]);
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );
        if (confirmDelete) {
            setDepartments(prev => prev.filter(item => item.id !== id))
            setSelectedDepartment(null);
        }
    };
    const handleReset = () => {
        setSearch("");
        setStatusFilter("All");
    };
    return (
        <div className="hospital-departments">

            {/* Page Header */}
            <div className="hospital-department-header">

                <div>
                    <span className="hospital-page-eyebrow">
                        HOSPITAL MANAGEMENT
                    </span>

                    <h2>Departments</h2>

                    <p>
                        Organize and manage your hospital departments
                        efficiently.
                    </p>
                </div>

                <button
                    type="button"
                    className="hospital-add-department-btn"
                    onClick={handleAddDepartment}
                >
                    <i className="bi bi-plus-lg"></i>
                    Add Department
                </button>

            </div>

            {/* Statistics */}
            <div className="hospital-department-stats">

                <div className="hospital-department-stat-card">
                    <div className="hospital-department-stat-icon red">
                        <i className="bi bi-diagram-3-fill"></i>
                    </div>

                    <div>
                        <span>Total Departments</span>
                        <h3>{totalDepartments}</h3>
                    </div>
                </div>

                <div className="hospital-department-stat-card">
                    <div className="hospital-department-stat-icon green">
                        <i className="bi bi-check-circle-fill"></i>
                    </div>

                    <div>
                        <span>Active Departments</span>
                        <h3>{activeDepartments}</h3>
                    </div>
                </div>

                <div className="hospital-department-stat-card">
                    <div className="hospital-department-stat-icon orange">
                        <i className="bi bi-pause-circle-fill"></i>
                    </div>

                    <div>
                        <span>Inactive Departments</span>
                        <h3>{inactiveDepartments}</h3>
                    </div>
                </div>

                <div className="hospital-department-stat-card">
                    <div className="hospital-department-stat-icon purple">
                        <i className="bi bi-person-badge-fill"></i>
                    </div>

                    <div>
                        <span>Assigned Doctors</span>
                        <h3>{totalDoctors}</h3>
                    </div>
                </div>

            </div>

            {/* Department Table */}
            <div className="hospital-department-table-panel">

                <div className="hospital-department-table-heading">

                    <div>
                        <h5>All Departments</h5>
                        <p>View and manage registered departments</p>
                    </div>

                    <span className="hospital-department-count">
                        {filteredDepartments.length} Departments
                    </span>

                </div>

                {/* Filters */}
                <div className="hospital-department-filters">

                    <div className="hospital-department-search">
                        <i className="bi bi-search"></i>

                        <input
                            type="text"
                            placeholder="Search department, code or head..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <button
                        type="button"
                        className="hospital-department-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>

                </div>

                {/* Table */}
                <div className="hospital-department-table-wrapper">

                    <table className="hospital-department-table">

                        <thead>
                            <tr>
                                <th>DEPARTMENT</th>
                                <th>DEPARTMENT HEAD</th>
                                <th>DOCTORS</th>
                                <th>PATIENTS</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredDepartments.length > 0 ? (
                                filteredDepartments.map((department) => (

                                    <tr key={department.id}>

                                        <td>
                                            <div className="hospital-department-name">
                                                <div className="hospital-department-row-icon">
                                                    <i className="bi bi-hospital"></i>
                                                </div>

                                                <div>
                                                    <h6>{department.name}</h6>
                                                    <span>{department.code}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="hospital-department-head">
                                                {department.head}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="hospital-department-number">
                                                {department.doctors}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="hospital-department-number">
                                                {department.patients}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`hospital-department-status ${department.status.toLowerCase()}`}>
                                                <span></span>
                                                {department.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="hospital-department-actions">

                                                <button
                                                    type="button"
                                                    title="View Details"
                                                    onClick={() => setSelectedDepartment(department)}
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Edit Department"
                                                    onClick={() => handleEditDepartment(department)}
                                                >
                                                    <i className="bi bi-pencil-square"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Delete Department"
                                                    className="delete"
                                                    onClick={() => handleDelete(department.id)}
                                                >
                                                    <i className="bi bi-trash3"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        <div className="hospital-department-empty">
                                            <i className="bi bi-search"></i>
                                            <h6>No Departments Found</h6>
                                            <p>Try changing your search or filter.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Add / Edit Modal */}
            {showModal && (
                <div
                    className="hospital-department-modal-overlay"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="hospital-department-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-department-modal-header">
                            <div>
                                <h5>
                                    {editingDepartment ? "Edit Department" : "Add New Department"}
                                </h5>
                                <p>Enter the department information below.</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="hospital-department-form-group">
                                <label>Department Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter department name"
                                    required
                                />
                            </div>

                            <div className="hospital-department-form-group">
                                <label>Department Code</label>
                                <input
                                    type="text"
                                    name="code"
                                    value={formData.code}
                                    onChange={handleChange}
                                    placeholder="Example: DEP007"
                                    required
                                />
                            </div>

                            <div className="hospital-department-form-group">
                                <label>Department Head</label>
                                <input
                                    type="text"
                                    name="head"
                                    value={formData.head}
                                    onChange={handleChange}
                                    placeholder="Enter department head name"
                                    required
                                />
                            </div>

                            <div className="hospital-department-form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter department description"
                                    rows="3"
                                    required
                                ></textarea>
                            </div>

                            <div className="hospital-department-form-group">
                                <label>Department Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                            <div className="hospital-department-modal-actions">

                                <button
                                    type="button"
                                    className="hospital-department-cancel"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="hospital-department-save"
                                >
                                    <i className="bi bi-check2"></i>
                                    {editingDepartment ? "Update Department" : "Save Department"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

            {/* View Department Modal */}
            {selectedDepartment && (
                <div
                    className="hospital-department-modal-overlay"
                    onClick={() => setSelectedDepartment(null)}
                >
                    <div
                        className="hospital-department-modal hospital-department-view-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="hospital-department-modal-header">
                            <div>
                                <h5>Department Details</h5>
                                <p>Complete department information</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedDepartment(null)}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="hospital-department-detail-banner">
                            <div className="hospital-department-row-icon">
                                <i className="bi bi-hospital"></i>
                            </div>

                            <div>
                                <h4>{selectedDepartment.name}</h4>
                                <span>{selectedDepartment.code}</span>
                            </div>
                        </div>

                        <div className="hospital-department-detail-grid">

                            <div>
                                <span>Department Head</span>
                                <h6>{selectedDepartment.head}</h6>
                            </div>

                            <div>
                                <span>Assigned Doctors</span>
                                <h6>{selectedDepartment.doctors}</h6>
                            </div>

                            <div>
                                <span>Total Patients</span>
                                <h6>{selectedDepartment.patients}</h6>
                            </div>

                            <div>
                                <span>Status</span>
                                <h6>{selectedDepartment.status}</h6>
                            </div>

                        </div>

                        <div className="hospital-department-detail-description">
                            <span>Department Description</span>
                            <p>{selectedDepartment.description}</p>
                        </div>

                        <button
                            type="button"
                            className="hospital-department-save hospital-department-close-btn"
                            onClick={() => setSelectedDepartment(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    )
}

export default HDepartments
