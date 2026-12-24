import React, { useState } from 'react'
import "./StaffDoctor.css"

function StaffDoctor() {
    const [doctors, setDoctors] = useState([
        {
            id: 'DOC1001',
            name: 'Dr. James Mathew',
            department: 'Cardiology',
            qualification: 'MBBS, MD Cardiology',
            experience: '12 Years',
            phone: '9876543210',
            email: 'james@gmail.com',
            availability: 'Available',
            status: 'Active',
            consultationTime: '09:00 AM - 02:00 PM',
            image: ''
        },
        {
            id: 'DOC1002',
            name: 'Dr. Sarah Thomas',
            department: 'Neurology',
            qualification: 'MBBS, DM Neurology',
            experience: '10 Years',
            phone: '9876543211',
            email: 'sarah@gmail.com',
            availability: 'Available',
            status: 'Active',
            consultationTime: '10:00 AM - 04:00 PM',
            image: ''
        },
        {
            id: 'DOC1003',
            name: 'Dr. John Varghese',
            department: 'Orthopedics',
            qualification: 'MBBS, MS Orthopedics',
            experience: '8 Years',
            phone: '9876543212',
            email: 'john@gmail.com',
            availability: 'On Leave',
            status: 'Active',
            consultationTime: '09:00 AM - 01:00 PM',
            image: ''
        },
        {
            id: 'DOC1004',
            name: 'Dr. Anitha Raj',
            department: 'Dermatology',
            qualification: 'MBBS, MD Dermatology',
            experience: '7 Years',
            phone: '9876543213',
            email: 'anitha@gmail.com',
            availability: 'Available',
            status: 'Active',
            consultationTime: '11:00 AM - 05:00 PM',
            image: ''
        },
        {
            id: 'DOC1005',
            name: 'Dr. Michael Joseph',
            department: 'Pediatrics',
            qualification: 'MBBS, MD Pediatrics',
            experience: '15 Years',
            phone: '9876543214',
            email: 'michael@gmail.com',
            availability: 'Unavailable',
            status: 'Inactive',
            consultationTime: '09:00 AM - 03:00 PM',
            image: ''
        },
        {
            id: 'DOC1006',
            name: 'Dr. Priya Menon',
            department: 'Gynecology',
            qualification: 'MBBS, MS Gynecology',
            experience: '9 Years',
            phone: '9876543215',
            email: 'priya@gmail.com',
            availability: 'Available',
            status: 'Active',
            consultationTime: '10:00 AM - 04:00 PM',
            image: ''
        }
    ]);
    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [availabilityFilter, setAvailabilityFilter] = useState("All");
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const departments = [
        'All',
        ...new Set(doctors.map(doctor => doctor.department))
    ];

    const filteredDoctors = doctors.filter(doctor => {
        const searchMatch =
            doctor.name.toLowerCase().includes(search.toLowerCase()) ||
            doctor.id.toLowerCase().includes(search.toLowerCase()) ||
            doctor.department.toLowerCase().includes(search.toLowerCase());

        const departmentMatch =
            departmentFilter === "All" || doctor.department === departmentFilter;
        const availabilityMatch =
            availabilityFilter === "All" || doctor.availability === availabilityFilter;

        return searchMatch && departmentMatch && availabilityMatch;
    });

    const availableCount = doctors.filter(doctor => doctor.availability === "Available" && doctor.status === "Active").length;
    const onLeaveCount = doctors.filter(doctor => doctor.availability === "On Leave").length;
    const activeCount = doctors.filter(doctor => doctor.status === "Active").length;

    const handleView = (doctor) => {
        setSelectedDoctor(doctor);
        setShowModal(true);
    };

    const handleReset = () => {
        setSearch("");
        setDepartmentFilter("All");
        setAvailabilityFilter("All");
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedDoctor(null);
    };
    return (
        <div className="staff-doctors">

            {/* Page Header */}
            <div className="staff-doctors-header">
                <div>
                    <span className="staff-doctors-label">
                        HOSPITAL DIRECTORY
                    </span>
                    <h2>Doctor Directory</h2>
                    <p>
                        View registered doctors and check their
                        department and availability.
                    </p>
                </div>

                <div className="staff-doctors-header-icon">
                    <i className="bi bi-person-badge-fill"></i>
                </div>
            </div>

            {/* Statistics */}
            <div className="staff-doctors-stats">

                <div className="staff-doctors-stat-card">
                    <div className="staff-doctors-stat-icon total">
                        <i className="bi bi-people-fill"></i>
                    </div>
                    <div>
                        <p>Total Doctors</p>
                        <h3>{doctors.length}</h3>
                    </div>
                </div>

                <div className="staff-doctors-stat-card">
                    <div className="staff-doctors-stat-icon available">
                        <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div>
                        <p>Available</p>
                        <h3>{availableCount}</h3>
                    </div>
                </div>

                <div className="staff-doctors-stat-card">
                    <div className="staff-doctors-stat-icon leave">
                        <i className="bi bi-calendar-x-fill"></i>
                    </div>
                    <div>
                        <p>On Leave</p>
                        <h3>{onLeaveCount}</h3>
                    </div>
                </div>

                <div className="staff-doctors-stat-card">
                    <div className="staff-doctors-stat-icon active">
                        <i className="bi bi-person-check-fill"></i>
                    </div>
                    <div>
                        <p>Active Doctors</p>
                        <h3>{activeCount}</h3>
                    </div>
                </div>

            </div>

            {/* Filters */}
            <div className="staff-doctors-filter-card">

                <div className="staff-doctors-filter-heading">
                    <h5>
                        <i className="bi bi-funnel-fill"></i>
                        Find Doctors
                    </h5>

                    <button
                        type="button"
                        className="staff-doctors-reset-btn"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset
                    </button>
                </div>

                <div className="staff-doctors-filter-grid">

                    <div className="staff-doctors-search">
                        <label>Search Doctor</label>
                        <div className="staff-doctors-input-wrapper">
                            <i className="bi bi-search"></i>
                            <input
                                type="text"
                                placeholder="Search name, ID or department..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label>Department</label>
                        <select
                            value={departmentFilter}
                            onChange={(e) => setDepartmentFilter(e.target.value)}
                        >
                            {departments.map(department => (
                                <option key={department} value={department}>
                                    {department === 'All'
                                        ? 'All Departments'
                                        : department}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Availability</label>
                        <select
                            value={availabilityFilter}
                            onChange={(e) => setAvailabilityFilter(e.target.value)}
                        >
                            <option value="All">All Availability</option>
                            <option value="Available">Available</option>
                            <option value="On Leave">On Leave</option>
                            <option value="Unavailable">Unavailable</option>
                        </select>
                    </div>

                </div>
            </div>

            {/* Doctor Cards */}
            <div className="staff-doctors-list-header">
                <div>
                    <h4>Registered Doctors</h4>
                    <p>Hospital medical professionals</p>
                </div>

                <span className="staff-doctors-result-count">
                    {filteredDoctors.length} Doctors Found
                </span>
            </div>

            <div className="staff-doctors-grid">

                {filteredDoctors.length > 0 ? (
                    filteredDoctors.map(doctor => (
                        <div className="staff-doctor-card" key={doctor.id}>

                            <div className="staff-doctor-card-top">
                                <div className="staff-doctor-avatar">
                                    <i className="bi bi-person-fill"></i>
                                </div>

                                <span className={`staff-doctor-availability ${doctor.availability === 'Available'
                                        ? 'available'
                                        : doctor.availability === 'On Leave'
                                            ? 'leave'
                                            : 'unavailable'
                                    }`}>
                                    {doctor.availability}
                                </span>
                            </div>

                            <div className="staff-doctor-info">
                                <h5>{doctor.name}</h5>
                                <span className="staff-doctor-id">
                                    {doctor.id}
                                </span>

                                <p className="staff-doctor-department">
                                    <i className="bi bi-hospital"></i>
                                    {doctor.department}
                                </p>

                                <p>
                                    <i className="bi bi-mortarboard-fill"></i>
                                    {doctor.qualification}
                                </p>

                                <p>
                                    <i className="bi bi-briefcase-fill"></i>
                                    {doctor.experience} Experience
                                </p>
                            </div>

                            <div className="staff-doctor-card-footer">
                                <span className={`staff-doctor-status ${doctor.status === 'Active'
                                        ? 'active'
                                        : 'inactive'
                                    }`}>
                                    <span></span>
                                    {doctor.status}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => handleView(doctor)}
                                >
                                    View Details
                                    <i className="bi bi-arrow-right"></i>
                                </button>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="staff-doctors-empty">
                        <i className="bi bi-person-x"></i>
                        <h5>No Doctors Found</h5>
                        <p>
                            Try changing your search or filter criteria.
                        </p>
                        <button onClick={handleReset}>
                            Clear Filters
                        </button>
                    </div>
                )}

            </div>

            {/* Doctor Details Modal */}
            {showModal && selectedDoctor && (
                <div
                    className="staff-doctor-modal-overlay"
                    onClick={closeModal}
                >
                    <div
                        className="staff-doctor-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="staff-doctor-modal-header">
                            <div>
                                <h5>Doctor Details</h5>
                                <p>Registered doctor information</p>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                className="staff-doctor-modal-close"
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>

                        <div className="staff-doctor-modal-profile">
                            <div className="staff-doctor-modal-avatar">
                                <i className="bi bi-person-fill"></i>
                            </div>

                            <div>
                                <h4>{selectedDoctor.name}</h4>
                                <p>{selectedDoctor.department}</p>
                                <span>{selectedDoctor.id}</span>
                            </div>
                        </div>

                        <div className="staff-doctor-modal-details">

                            <div>
                                <label>Qualification</label>
                                <p>{selectedDoctor.qualification}</p>
                            </div>

                            <div>
                                <label>Experience</label>
                                <p>{selectedDoctor.experience}</p>
                            </div>

                            <div>
                                <label>Phone Number</label>
                                <p>{selectedDoctor.phone}</p>
                            </div>

                            <div>
                                <label>Email Address</label>
                                <p>{selectedDoctor.email}</p>
                            </div>

                            <div>
                                <label>Consultation Time</label>
                                <p>{selectedDoctor.consultationTime}</p>
                            </div>

                            <div>
                                <label>Availability</label>
                                <p>{selectedDoctor.availability}</p>
                            </div>

                            <div>
                                <label>Account Status</label>
                                <p>{selectedDoctor.status}</p>
                            </div>

                        </div>

                        <div className="staff-doctor-modal-footer">
                            <button
                                type="button"
                                onClick={closeModal}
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

export default StaffDoctor
