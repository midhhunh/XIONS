import React, { useState } from 'react'
import "./PatientRegister.css"

function PatientRegister() {
    const [patient, setPatient] = useState({
        fullName: "",
        dateOfBirth: "",
        gender: "",
        bloodGroup: "",
        email: "",
        mobile: "",
        alternateMobile: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        emergencyContact: "",
        emergencyRelation: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPatient((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Patient Details", patient);
        alert("Patient registration form submitted successfully!");

        setPatient({
            fullName: "",
            dateOfBirth: "",
            gender: "",
            bloodGroup: "",
            email: "",
            mobile: "",
            alternateMobile: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            emergencyContact: "",
            emergencyRelation: ""
        });
    };

    const handleReset = () => {
        setPatient({
            fullName: "",
            dateOfBirth: "",
            gender: "",
            bloodGroup: "",
            email: "",
            mobile: "",
            alternateMobile: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            emergencyContact: "",
            emergencyRelation: ""
        });
    };
    return (
        <div className="staff-patient-registration">

            {/* PAGE HEADER */}

            <div className="staff-registration-header">
                <div>
                    <span className="staff-registration-subtitle">
                        PATIENT MANAGEMENT
                    </span>
                    <h2>Patient Registration</h2>
                    <p>Register a new patient and maintain their hospital details.</p>
                </div>

                <div className="staff-registration-header-icon">
                    <i className="bi bi-person-plus-fill"></i>
                </div>
            </div>

            <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}

                <div className="staff-registration-card">

                    <div className="staff-registration-card-heading">
                        <div className="staff-registration-section-icon">
                            <i className="bi bi-person-vcard"></i>
                        </div>

                        <div>
                            <h5>Personal Information</h5>
                            <p>Enter the patient's basic personal details.</p>
                        </div>
                    </div>

                    <div className="staff-registration-grid">

                        <div className="staff-registration-field">
                            <label>Full Name <span>*</span></label>
                            <input
                                type="text"
                                name="fullName"
                                value={patient.fullName}
                                onChange={handleChange}
                                placeholder="Enter patient's full name"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>Date of Birth <span>*</span></label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={patient.dateOfBirth}
                                onChange={handleChange}
                                max={new Date().toISOString().split("T")[0]}
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>Gender <span>*</span></label>
                            <select
                                name="gender"
                                value={patient.gender}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                                <option value="Prefer not to say">Prefer not to say</option>
                            </select>
                        </div>

                        <div className="staff-registration-field">
                            <label>Blood Group</label>
                            <select
                                name="bloodGroup"
                                value={patient.bloodGroup}
                                onChange={handleChange}
                            >
                                <option value="">Select blood group</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                                <option value="Unknown">Unknown</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* CONTACT INFORMATION */}

                <div className="staff-registration-card">

                    <div className="staff-registration-card-heading">
                        <div className="staff-registration-section-icon">
                            <i className="bi bi-telephone"></i>
                        </div>

                        <div>
                            <h5>Contact Information</h5>
                            <p>Enter contact details for communication.</p>
                        </div>
                    </div>

                    <div className="staff-registration-grid">

                        <div className="staff-registration-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={patient.email}
                                onChange={handleChange}
                                placeholder="example@email.com"
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>Mobile Number <span>*</span></label>
                            <input
                                type="tel"
                                name="mobile"
                                value={patient.mobile}
                                onChange={handleChange}
                                placeholder="Enter 10-digit mobile number"
                                pattern="[6-9][0-9]{9}"
                                maxLength="10"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>Alternate Mobile Number</label>
                            <input
                                type="tel"
                                name="alternateMobile"
                                value={patient.alternateMobile}
                                onChange={handleChange}
                                placeholder="Enter alternate mobile number"
                                pattern="[6-9][0-9]{9}"
                                maxLength="10"
                            />
                        </div>

                    </div>
                </div>

                {/* ADDRESS INFORMATION */}

                <div className="staff-registration-card">

                    <div className="staff-registration-card-heading">
                        <div className="staff-registration-section-icon">
                            <i className="bi bi-geo-alt"></i>
                        </div>

                        <div>
                            <h5>Address Information</h5>
                            <p>Enter the patient's residential address.</p>
                        </div>
                    </div>

                    <div className="staff-registration-grid">

                        <div className="staff-registration-field full-width">
                            <label>Residential Address <span>*</span></label>
                            <textarea
                                name="address"
                                value={patient.address}
                                onChange={handleChange}
                                placeholder="Enter house name, street and locality"
                                rows="3"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>City <span>*</span></label>
                            <input
                                type="text"
                                name="city"
                                value={patient.city}
                                onChange={handleChange}
                                placeholder="Enter city"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>State <span>*</span></label>
                            <input
                                type="text"
                                name="state"
                                value={patient.state}
                                onChange={handleChange}
                                placeholder="Enter state"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>PIN Code <span>*</span></label>
                            <input
                                type="text"
                                name="pincode"
                                value={patient.pincode}
                                onChange={handleChange}
                                placeholder="Enter 6-digit PIN code"
                                pattern="[0-9]{6}"
                                maxLength="6"
                                required
                            />
                        </div>

                    </div>
                </div>

                {/* EMERGENCY CONTACT */}

                <div className="staff-registration-card">

                    <div className="staff-registration-card-heading">
                        <div className="staff-registration-section-icon">
                            <i className="bi bi-heart-pulse"></i>
                        </div>

                        <div>
                            <h5>Emergency Contact</h5>
                            <p>Provide a person to contact during emergencies.</p>
                        </div>
                    </div>

                    <div className="staff-registration-grid">

                        <div className="staff-registration-field">
                            <label>Emergency Contact Number <span>*</span></label>
                            <input
                                type="tel"
                                name="emergencyContact"
                                value={patient.emergencyContact}
                                onChange={handleChange}
                                placeholder="Enter emergency contact number"
                                pattern="[6-9][0-9]{9}"
                                maxLength="10"
                                required
                            />
                        </div>

                        <div className="staff-registration-field">
                            <label>Relationship <span>*</span></label>
                            <select
                                name="emergencyRelation"
                                value={patient.emergencyRelation}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select relationship</option>
                                <option value="Father">Father</option>
                                <option value="Mother">Mother</option>
                                <option value="Spouse">Spouse</option>
                                <option value="Son">Son</option>
                                <option value="Daughter">Daughter</option>
                                <option value="Sibling">Sibling</option>
                                <option value="Guardian">Guardian</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* FORM ACTIONS */}

                <div className="staff-registration-actions">
                    <button
                        type="button"
                        className="staff-registration-reset"
                        onClick={handleReset}
                    >
                        <i className="bi bi-arrow-counterclockwise"></i>
                        Reset Form
                    </button>

                    <button
                        type="submit"
                        className="staff-registration-submit"
                    >
                        <i className="bi bi-person-check-fill"></i>
                        Register Patient
                    </button>
                </div>

            </form>

        </div>
    )
}

export default PatientRegister
