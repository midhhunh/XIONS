import React, { useState } from 'react'
import "./FindDoctors.css"
import { useNavigate } from 'react-router-dom';

// Temporary sample data for frontend development
const doctors = [
    {
        id: 1,
        name: "Dr. Arun Kumar",
        specialization: "Cardiologist",
        department: "Cardiology",
        qualification: "MBBS, MD, DM",
        experience: "12 Years",
        registrationNumber: "MED-10245",
        dutyDays: "Monday - Saturday",
        dutyTime: "09:00 AM - 02:00 PM",
        status: "On Duty",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Dr. Priya Menon",
        specialization: "Dermatologist",
        department: "Dermatology",
        qualification: "MBBS, MD Dermatology",
        experience: "8 Years",
        registrationNumber: "MED-10246",
        dutyDays: "Monday - Friday",
        dutyTime: "10:00 AM - 04:00 PM",
        status: "On Duty",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 3,
        name: "Dr. Rahul Sharma",
        specialization: "Neurologist",
        department: "Neurology",
        qualification: "MBBS, MD, DM Neurology",
        experience: "15 Years",
        registrationNumber: "MED-10247",
        dutyDays: "Tuesday - Saturday",
        dutyTime: "09:30 AM - 01:30 PM",
        status: "On Leave",
        image: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        id: 4,
        name: "Dr. Anjali Nair",
        specialization: "Pediatrician",
        department: "Pediatrics",
        qualification: "MBBS, MD Pediatrics",
        experience: "10 Years",
        registrationNumber: "MED-10248",
        dutyDays: "Monday - Saturday",
        dutyTime: "11:00 AM - 05:00 PM",
        status: "On Duty",
        image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        id: 5,
        name: "Dr. Vivek Raj",
        specialization: "Orthopedic",
        department: "Orthopedics",
        qualification: "MBBS, MS Orthopedics",
        experience: "9 Years",
        registrationNumber: "MED-10249",
        dutyDays: "Monday - Friday",
        dutyTime: "09:00 AM - 03:00 PM",
        status: "On Duty",
        image: "https://randomuser.me/api/portraits/men/52.jpg"
    },
    {
        id: 6,
        name: "Dr. Meera Thomas",
        specialization: "Gynecologist",
        department: "Gynecology",
        qualification: "MBBS, MS Obstetrics",
        experience: "11 Years",
        registrationNumber: "MED-10250",
        dutyDays: "Wednesday - Sunday",
        dutyTime: "10:00 AM - 04:00 PM",
        status: "On Leave",
        image: "https://randomuser.me/api/portraits/women/65.jpg"
    }
];


function FindDoctors() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [specialization, setSpecialization] = useState("All");
    const [availability, setAvailability] = useState("All");

    const specializations = [
        "All",
        ...new Set(doctors.map((doctor) => doctor.specialization))
    ];

    const filterDoctors = doctors.filter((doctor) => {

        const matchesSearch =
            doctor.name.toLowerCase().includes(search.toLowerCase()) ||
            doctor.department.toLowerCase().includes(search.toLowerCase()) ||
            doctor.specialization.toLowerCase().includes(search.toLowerCase());

        const matchesSpecialization = specialization === "All" || doctor.specialization === specialization;
        const matchesAvailability = availability === "All" || doctor.status === availability;

        return (
            matchesSearch &&
            matchesSpecialization &&
            matchesAvailability
        );
    });
    return (
        <div className="find-doctors-page">

            {/* Page Heading */}
            <div className="find-doctors-heading">

                <div>
                    <span className="find-doctors-subtitle">
                        XIONS HEALTHCARE
                    </span>

                    <h2>Find Your Doctor</h2>

                    <p>
                        Discover experienced medical professionals
                        and find the right care for your health.
                    </p>
                </div>


                <div className="find-doctors-heading-icon">
                    <i className="bi bi-heart-pulse"></i>
                </div>


            </div>
            {/* Doctor Search Section */}
            <div className="doctor-search-section">

                <div className="doctor-search-box">

                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Search doctor, department or specialization..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            <i className="bi bi-x-circle"></i>
                        </button>
                    )}

                </div>

                <div className="doctor-filter-group">

                    <div className="doctor-filter-box">
                        <i className="bi bi-heart-pulse"></i>

                        <select
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                        >
                            {specializations.map((item) => (
                                <option key={item} value={item}>
                                    {item === "All" ? "All Specializations" : item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="doctor-filter-box">
                        <i className="bi bi-person-check"></i>

                        <select
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                        >
                            <option value="All">All Availability</option>
                            <option value="On Duty">On Duty</option>
                            <option value="On Leave">On Leave</option>
                        </select>
                    </div>

                </div>

            </div>

            {/* Doctors Section Heading */}
            <div className="doctors-list-heading">

                <div>
                    <h4>Our Medical Professionals</h4>
                    <p>Explore our experienced healthcare specialists.</p>
                </div>

                <span className="doctor-result-count">
                    {filterDoctors.length} Doctors Found
                </span>

            </div>

            {/* Doctor Cards */}
            <div className="doctors-grid">

                {filterDoctors.length > 0 ? (

                    filterDoctors.map((doctor, index) => (

                        <div
                            className="doctor-profile-card"
                            key={doctor.id}
                            style={{ "--card-index": index }}
                        >

                            {/* Doctor Image */}
                            <div className="doctor-card-image">

                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    loading="lazy"
                                />

                                <span
                                    className={`doctor-availability ${doctor.status === "On Duty" ? "duty" : "leave"}`}
                                >
                                    <span></span>
                                    {doctor.status}
                                </span>

                            </div>

                            {/* Doctor Details */}
                            <div className="doctor-card-content">

                                <div className="doctor-name-section">

                                    <span className="doctor-department">
                                        {doctor.department}
                                    </span>

                                    <h5>{doctor.name}</h5>

                                    <p>{doctor.specialization}</p>

                                </div>

                                <div className="doctor-card-divider"></div>

                                {/* Qualification */}
                                <div className="doctor-detail-item">
                                    <i className="bi bi-mortarboard"></i>

                                    <div>
                                        <small>Qualification</small>
                                        <span>{doctor.qualification}</span>
                                    </div>
                                </div>

                                {/* Experience */}
                                <div className="doctor-detail-item">
                                    <i className="bi bi-briefcase"></i>

                                    <div>
                                        <small>Experience</small>
                                        <span>{doctor.experience}</span>
                                    </div>
                                </div>

                                {/* Duty Days */}
                                <div className="doctor-detail-item">
                                    <i className="bi bi-calendar-week"></i>

                                    <div>
                                        <small>Available Days</small>
                                        <span>{doctor.dutyDays}</span>
                                    </div>
                                </div>

                                {/* Duty Time */}
                                <div className="doctor-detail-item">
                                    <i className="bi bi-clock"></i>

                                    <div>
                                        <small>Duty Hours</small>
                                        <span>{doctor.dutyTime}</span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="doctor-card-actions">

                                    <button
                                        type="button"
                                        className="doctor-view-btn"
                                    >
                                        View Profile
                                        <i className="bi bi-arrow-right"></i>
                                    </button>

                                    <button
                                        type="button"
                                        className="doctor-book-btn"
                                        disabled={doctor.status !== "On Duty"}
                                    >
                                        <i className="bi bi-calendar-check"></i>
                                        Book
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="doctor-no-results">

                        <i className="bi bi-person-x"></i>

                        <h5>No Doctors Found</h5>

                        <p>
                            Try changing your search or filter options.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSpecialization("All");
                                setAvailability("All");
                            }}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </div>

        </div>

    )
}

export default FindDoctors
