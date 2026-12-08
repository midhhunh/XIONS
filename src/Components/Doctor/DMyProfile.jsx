import React, { useState } from 'react'
import "./DMyProfile.css"

function DMyProfile() {
    const [doctor, setDoctor] = useState({
        fullName: "Dr. James Mathew",
        doctorId: "DOC1001",
        email: "james.mathew@xions.com",
        phone: "9876543210",
        gender: "Male",
        dateOfBirth: "1985-06-15",
        qualification: "MBBS, MD",
        specialization: "Cardiology",
        experience: "12 Years",
        registrationNumber: "MCI123456",
        department: "Cardiology",
        consultationFee: "800",
        address: "Kochi, Kerala, India",
        about: "Experienced cardiologist dedicated to providing quality patient care and advanced cardiac treatment."
    });

    const [editMode, setEditMode] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDoctor(prev => ({
            ...prev,
            [name]: value
        }));
    };
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };
    const handleSave = (e) => {
        e.preventDefault();
        setEditMode(false);
        alert("Profile Updated Successfully");
    };
    const handleCancel = () => {
        setEditMode(false);
    };
    return (
        <div className="doctor-profile-page">

            {/* Header */}
            <div className="doctor-profile-header">
                <div>
                    <span className="doctor-profile-eyebrow">
                        DOCTOR ACCOUNT
                    </span>
                    <h2>My Profile</h2>
                    <p>Manage your personal and professional information.</p>
                </div>

                <div className="doctor-profile-header-icon">
                    <i className="bi bi-person-badge"></i>
                </div>
            </div>

            {/* Profile Overview */}
            <div className="doctor-profile-overview">

                <div className="doctor-profile-cover"></div>

                <div className="doctor-profile-overview-content">

                    <div className="doctor-profile-avatar-wrapper">

                        <img
                            src={
                                imagePreview ||
                                "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300"
                            }
                            alt="Doctor Profile"
                            className="doctor-profile-avatar"
                        />

                        {editMode && (
                            <label className="doctor-profile-image-upload">
                                <i className="bi bi-camera-fill"></i>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </label>
                        )}

                    </div>

                    <div className="doctor-profile-overview-details">
                        <h3>{doctor.fullName}</h3>
                        <p>{doctor.specialization} Specialist</p>

                        <div className="doctor-profile-tags">
                            <span>
                                <i className="bi bi-patch-check-fill"></i>
                                Verified Doctor
                            </span>
                            <span>
                                <i className="bi bi-hospital"></i>
                                {doctor.department}
                            </span>
                        </div>
                    </div>

                    <div className="doctor-profile-action">
                        {!editMode ? (
                            <button
                                onClick={() => setEditMode(true)}
                                className="doctor-profile-edit-btn"
                            >
                                <i className="bi bi-pencil-square"></i>
                                Edit Profile
                            </button>
                        ) : (
                            <span className="doctor-profile-editing">
                                <i className="bi bi-pencil-fill"></i>
                                Editing Profile
                            </span>
                        )}
                    </div>

                </div>
            </div>

            {/* Profile Information */}
            <form onSubmit={handleSave}>

                <div className="doctor-profile-content-grid">

                    {/* Personal Information */}
                    <div className="doctor-profile-card">

                        <div className="doctor-profile-card-heading">
                            <div className="doctor-profile-card-icon">
                                <i className="bi bi-person-lines-fill"></i>
                            </div>
                            <div>
                                <h4>Personal Information</h4>
                                <p>Your basic personal details</p>
                            </div>
                        </div>

                        <div className="doctor-profile-fields-grid">

                            <div className="doctor-profile-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={doctor.fullName}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                    required
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={doctor.email}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                    required
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={doctor.phone}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                    maxLength="10"
                                    required
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Gender</label>
                                <select
                                    name="gender"
                                    value={doctor.gender}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                >
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="doctor-profile-field">
                                <label>Date of Birth</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={doctor.dateOfBirth}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={doctor.address}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                        </div>
                    </div>

                    {/* Professional Information */}
                    <div className="doctor-profile-card">

                        <div className="doctor-profile-card-heading">
                            <div className="doctor-profile-card-icon professional-icon">
                                <i className="bi bi-mortarboard-fill"></i>
                            </div>
                            <div>
                                <h4>Professional Information</h4>
                                <p>Your medical qualifications and experience</p>
                            </div>
                        </div>

                        <div className="doctor-profile-fields-grid">

                            <div className="doctor-profile-field">
                                <label>Doctor ID</label>
                                <input
                                    value={doctor.doctorId}
                                    disabled
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Qualification</label>
                                <input
                                    name="qualification"
                                    value={doctor.qualification}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Specialization</label>
                                <input
                                    name="specialization"
                                    value={doctor.specialization}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Experience</label>
                                <input
                                    name="experience"
                                    value={doctor.experience}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Medical Registration Number</label>
                                <input
                                    name="registrationNumber"
                                    value={doctor.registrationNumber}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Department</label>
                                <input
                                    name="department"
                                    value={doctor.department}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                            <div className="doctor-profile-field">
                                <label>Consultation Fee (₹)</label>
                                <input
                                    type="number"
                                    name="consultationFee"
                                    value={doctor.consultationFee}
                                    onChange={handleChange}
                                    disabled={!editMode}
                                />
                            </div>

                        </div>
                    </div>

                    {/* About Doctor */}
                    <div className="doctor-profile-card doctor-profile-about-card">

                        <div className="doctor-profile-card-heading">
                            <div className="doctor-profile-card-icon about-icon">
                                <i className="bi bi-file-earmark-person"></i>
                            </div>
                            <div>
                                <h4>About Me</h4>
                                <p>Professional introduction</p>
                            </div>
                        </div>

                        <textarea
                            name="about"
                            rows="4"
                            value={doctor.about}
                            onChange={handleChange}
                            disabled={!editMode}
                        />

                    </div>

                </div>

                {/* Form Actions */}
                {editMode && (
                    <div className="doctor-profile-form-actions">

                        <button
                            type="button"
                            className="doctor-profile-cancel-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="doctor-profile-save-btn"
                        >
                            <i className="bi bi-check-circle"></i>
                            Save Changes
                        </button>

                    </div>
                )}

            </form>

        </div>
    )
}

export default DMyProfile
