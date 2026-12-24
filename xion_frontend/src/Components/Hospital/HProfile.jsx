import React, { useState } from 'react'
import "./HProfile.css"

function HProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [hospital, setHospital] = useState({
        name: "XIONS Healthcare & Wellness",
        registrationNumber: "HSP-XN-2026-001",
        hospitalType: "Multi-Speciality Hospital",
        establishedYear: "2015",
        totalBeds: 100,
        specialties: "Cardiology, Neurology, Orthopaedics",
        email: "info@xionshospital.com",
        phone: "+91 98765 43210",
        alternatePhone: "9876501234",
        address: "MG Road",
        city: "Kochi",
        state: "Kerala",
        pincode: "682001",
        country: "India",
        description:
            "XIONS Healthcare & Wellness is committed to delivering quality healthcare through experienced medical professionals, modern facilities and patient-focused services.",
        facilities: [
            "24/7 Emergency Care",
            "Advanced Laboratory",
            "Pharmacy",
            "Digital X-Ray",
            "ICU",
            "Ambulance Service"
        ],
        openingTime: "00:00",
        closingTime: "23:59"
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setHospital((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (passwordData.newPassword.length < 8) {
            alert("New password must contain at least 8 characters.");
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("New password and confirm password do not match.");
            return;
        }

        alert("Password form validated successfully!");

        setPasswordData({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

        setShowPasswordForm(false);
    }

    const handleFacilityChange = (e, index) => {
        const updateFacilities = [...hospital.facilities];
        updateFacilities[index] = e.target.value;

        setHospital((prev) => ({
            ...prev,
            facilities: updateFacilities
        }));
    };

    const addFacility = () => {
        setHospital((prev) => ({
            ...prev,
            facilities: [...prev.facilities, ""]
        }));
    };

    const removeFacility = (index) => {
        setHospital((prev) => ({
            ...prev,
            facilities: prev.facilities.filter((_, i) => i !== index)
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsEditing(false);
        alert("Hospital profile updated successfully!");
    };

    const handleCancel = () => {
        setIsEditing(false);
    };
    return (
        <div className="hospital-profile-page">

            {/* Page Header */}
            <div className="hospital-profile-header">
                <div>
                    <span className="hospital-profile-subtitle">
                        HOSPITAL MANAGEMENT
                    </span>

                    <h2>Hospital Profile</h2>

                    <p>
                        Manage your hospital information and registered details.
                    </p>
                </div>

                {!isEditing && (
                    <button
                        className="hospital-profile-edit-btn"
                        onClick={() => setIsEditing(true)}
                    >
                        <i className="bi bi-pencil-square"></i>
                        Edit Profile
                    </button>
                )}
            </div>

            <form onSubmit={handleSave}>

                {/* Hospital Cover */}
                <div className="hospital-profile-cover">
                    <div className="hospital-profile-logo">
                        <i className="bi bi-hospital"></i>
                    </div>

                    <div className="hospital-profile-cover-info">
                        <h3>{hospital.name}</h3>
                        <p>
                            <i className="bi bi-patch-check-fill"></i>
                            Registered Hospital
                        </p>
                    </div>
                </div>

                {/* Basic Information */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>01</span>
                            <h4>Basic Information</h4>
                        </div>
                        <i className="bi bi-hospital"></i>
                    </div>

                    <div className="hospital-profile-grid">

                        <div className="hospital-profile-field">
                            <label>Hospital Name</label>
                            <input
                                type="text"
                                name="name"
                                value={hospital.name}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Hospital Registration Number</label>
                            <input
                                type="text"
                                name="registrationNumber"
                                value={hospital.registrationNumber}
                                disabled
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Hospital Type</label>
                            <select
                                name="hospitalType"
                                value={hospital.hospitalType}
                                onChange={handleChange}
                                disabled={!isEditing}
                            >
                                <option>General Hospital</option>
                                <option>Multi-Speciality Hospital</option>
                                <option>Super Speciality Hospital</option>
                                <option>Speciality Hospital</option>
                                <option>Clinic</option>
                            </select>
                        </div>

                        <div className="hospital-profile-field">
                            <label>Established Year</label>
                            <input
                                type="number"
                                name="establishedYear"
                                value={hospital.establishedYear}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                    </div>
                </section>

                {/* Contact Information */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>02</span>
                            <h4>Contact Information</h4>
                        </div>
                        <i className="bi bi-telephone"></i>
                    </div>

                    <div className="hospital-profile-grid">

                        <div className="hospital-profile-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={hospital.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={hospital.phone}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Alternate Phone Number</label>
                            <input
                                type="tel"
                                name="alternatePhone"
                                value={hospital.alternatePhone}
                                onChange={handleChange}
                                disabled={!isEditing}
                                maxLength="10"
                                pattern="[6-9][0-9]{9}"
                                placeholder="Enter alternate mobile number"
                            />
                        </div>


                    </div>
                </section>

                {/* Address Information */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>03</span>
                            <h4>Hospital Address</h4>
                        </div>
                        <i className="bi bi-geo-alt"></i>
                    </div>

                    <div className="hospital-profile-grid">

                        <div className="hospital-profile-field full-width">
                            <label>Street Address</label>
                            <input
                                type="text"
                                name="address"
                                value={hospital.address}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>City</label>
                            <input
                                type="text"
                                name="city"
                                value={hospital.city}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>State</label>
                            <input
                                type="text"
                                name="state"
                                value={hospital.state}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>PIN Code</label>
                            <input
                                type="text"
                                name="pincode"
                                value={hospital.pincode}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Country</label>
                            <input
                                type="text"
                                name="country"
                                value={hospital.country}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                    </div>
                </section>

                {/* About Hospital */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>04</span>
                            <h4>About Hospital</h4>
                        </div>
                        <i className="bi bi-info-circle"></i>
                    </div>

                    <div className="hospital-profile-field">
                        <label>Hospital Description</label>
                        <textarea
                            name="description"
                            value={hospital.description}
                            onChange={handleChange}
                            disabled={!isEditing}
                            rows="5"
                        />
                    </div>

                </section>

                {/* Facilities */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>05</span>
                            <h4>Hospital Facilities</h4>
                        </div>
                        <i className="bi bi-building-check"></i>
                    </div>

                    <div className="hospital-profile-facilities">

                        {hospital.facilities.map((facility, index) => (
                            <div
                                className="hospital-profile-facility"
                                key={index}
                            >
                                <i className="bi bi-check-circle-fill"></i>

                                <input
                                    type="text"
                                    value={facility}
                                    onChange={(e) =>
                                        handleFacilityChange(e, index)
                                    }
                                    disabled={!isEditing}
                                    required
                                />

                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={() => removeFacility(index)}
                                        className="hospital-profile-remove-btn"
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                )}
                            </div>
                        ))}

                    </div>

                    {isEditing && (
                        <button
                            type="button"
                            className="hospital-profile-add-btn"
                            onClick={addFacility}
                        >
                            <i className="bi bi-plus-circle"></i>
                            Add Facility
                        </button>
                    )}

                    <div className="hospital-profile-field">
                        <label>Total Beds</label>
                        <input
                            type="number"
                            name="totalBeds"
                            value={hospital.totalBeds}
                            onChange={handleChange}
                            disabled={!isEditing}
                            min="0"
                        />
                    </div>

                    <div className="hospital-profile-field">
                        <label>Medical Specialties</label>
                        <input
                            type="text"
                            name="specialties"
                            value={hospital.specialties}
                            onChange={handleChange}
                            disabled={!isEditing}
                            placeholder="Enter hospital specialties"
                        />
                    </div>
                </section>

                {/* Operating Hours */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>06</span>
                            <h4>Operating Hours</h4>
                        </div>
                        <i className="bi bi-clock"></i>
                    </div>

                    <div className="hospital-profile-grid">

                        <div className="hospital-profile-field">
                            <label>Opening Time</label>
                            <input
                                type="time"
                                name="openingTime"
                                value={hospital.openingTime}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="hospital-profile-field">
                            <label>Closing Time</label>
                            <input
                                type="time"
                                name="closingTime"
                                value={hospital.closingTime}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>

                    </div>

                    <p className="hospital-profile-hours-note">
                        <i className="bi bi-info-circle"></i>
                        Emergency services may operate 24/7 independently of
                        general hospital hours.
                    </p>
                </section>

                {/* Change Password */}
                <section className="hospital-profile-section">

                    <div className="hospital-profile-section-heading">
                        <div>
                            <span>07</span>
                            <h4>Security & Password</h4>
                        </div>

                        <i className="bi bi-shield-lock"></i>
                    </div>

                    {!showPasswordForm ? (
                        <div className="hospital-password-info">
                            <div>
                                <h5>Change Your Password</h5>
                                <p>
                                    Keep your hospital administrator account secure
                                    by updating your password regularly.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="hospital-profile-edit-btn"
                                onClick={() => setShowPasswordForm(true)}
                            >
                                <i className="bi bi-key"></i>
                                Change Password
                            </button>
                        </div>
                    ) : (
                        <div className="hospital-password-form">

                            <div className="hospital-profile-field">
                                <label>Current Password</label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    minLength="8"
                                />
                            </div>

                            <div className="hospital-profile-field">
                                <label>New Password</label>
                                <input
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    minLength="8"
                                />
                            </div>

                            <div className="hospital-profile-field">
                                <label>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    minLength="8"
                                />
                            </div>

                            <div className="hospital-password-actions">
                                <button
                                    type="button"
                                    className="hospital-profile-cancel-btn"
                                    onClick={() => {
                                        setShowPasswordForm(false);
                                        setPasswordData({
                                            currentPassword: "",
                                            newPassword: "",
                                            confirmPassword: ""
                                        });
                                    }}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    className="hospital-profile-save-btn"
                                    onClick={handlePasswordSubmit}
                                >
                                    <i className="bi bi-shield-check"></i>
                                    Update Password
                                </button>
                            </div>

                        </div>
                    )}

                </section>

                {/* Action Buttons */}
                {isEditing && (
                    <div className="hospital-profile-actions">

                        <button
                            type="button"
                            className="hospital-profile-cancel-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="hospital-profile-save-btn"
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

export default HProfile
