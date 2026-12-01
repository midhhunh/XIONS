import React, { useState } from 'react'
import "./StaffRegister.css"
import { Link } from 'react-router-dom';

function StaffRegister() {
    const [form, setForm] = useState({
        fullname: "",
        dob: "",
        gender: "",
        email: "",
        mobile: "",
        address: "",
        qualification: "",
        specialization: "",
        registrationNumber: "",
        experience: "",
        joiningDate: "",
        employmentType: "",
        password: "",
        confirmPassword: "",
        profilePhoto: null,
        certificates: [],
        identityProof: null
    });
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: type === "file" ? (e.target.multiple ? Array.from(files) : files[0] || null) : value
        }));

        setError(prev => ({
            ...prev,
            [name]: ""
        }));
        setSubmitted(false);
    }

    const validation = () => {
        const newErrors = {};

        if (!form.fullname.trim()) {
            newErrors.fullname = "Full name is required";
        } else if (!/^[a-zA-Z\s]+$/.test(form.fullname.trim())) {
            newErrors.fullname = "Name should contain letters and spaces";
        }

        if (!form.dob.trim()) {
            newErrors.dob = "DOB is required";
        }

        if (!form.gender.trim()) {
            newErrors.gender = "Please select a gender";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!form.mobile.trim()) {
            newErrors.mobile = "Mobile Number is required";
        } else if (!/^[6-9]\d{9}$/.test(form.mobile)) {
            newErrors.mobile = "Enter a valid 10-digit mobile number";
        }

        if (!form.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!form.qualification.trim()) {
            newErrors.qualification = "Qualification is required";
        }

        if (!form.experience.trim()) {
            newErrors.experience = "Experience is required";
        } else if (!/^\d+$/.test(form.experience) || Number(form.experience) > 60) {
            newErrors.experience = "Experience must be between 0 and 60 years";
        }

        if (!form.joiningDate.trim()) {
            newErrors.joiningDate = "Joining date is required";
        }

        if (!form.employmentType) {
            newErrors.employmentType = "Please select your employment type";
        }

        if (!form.password) {
            newErrors.password = "Password is required";
        } else if (form.password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters";
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(form.password)) {
            newErrors.password = "Include uppercase, lowercase, number and special character";
        }

        if (!form.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Password do not match";
        }

        const allowedPhotoTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!form.profilePhoto) {
            newErrors.profilePhoto = "profile photo is required";
        } else if (!allowedPhotoTypes.includes(form.profilePhoto.type)) {
            newErrors.profilePhoto = "Only JPG, PNG and WEBP images are allowed";
        }

        const allowedCertificateTypes = [
            "application/pdf",
            "image/ jpeg",
            "image/png"
        ];

        if (form.certificates.length === 0) {
            newErrors.certificates = "Qualification certificates are required";
        } else if (form.certificates.some(file => !allowedCertificateTypes.includes(file.type))) {
            newErrors.certificates = "Only PDF, JPG and PNG files are allowed";
        }

        if (!form.identityProof) {
            newErrors.identityProof = "Identity proof is required";
        }

        setError(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validation()) {
            setSubmitted(true);
            console.log("Staff Registration Data:", form);
        } else {
            setSubmitted(false);
        }
    };

    return (
        <div className="staff-registration-section">
            <div className="staff-registration-container">
                <div className="register-back">
                    <Link to="/" className="back-home-btn">
                        <i className="bi bi-arrow-left">
                            Back to Home
                        </i>
                    </Link>
                </div>

                {/* Header */}
                <div className="staff-registration-header">
                    <span className="subtitle">XIONS Healthcare</span>
                    <h1>Staff Registration</h1>
                    <p>Join our healthcare team and grow with us.</p>
                </div>

                <div className="staff-registration-card">

                    <form onSubmit={handleSubmit} onChange={handleChange} noValidate>

                        {/* Personal Information */}
                        <div className="form-section">

                            <h3 className="form-section-title">
                                <i className="bi bi-person-vcard"></i>
                                Personal Information
                            </h3>

                            <div className="staff-form-grid">

                                <div className="staff-form-group">
                                    <label htmlFor="fullname">Full Name *</label>
                                    <input type="text" name="fullname" id="fullname" className="fullname" value={form.fullname} placeholder="Enter full name" required />
                                    {error.fullname && <small className="error-text">{error.fullname}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="dob">Date of Birth *</label>
                                    <input type="date" name="dob" id="dob" className="dob" value={form.dob} required />
                                    {error.dob && <small className="error-text">{error.dob}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="gender">Gender *</label>
                                    <select name="gender" id="gender" className="gender" value={form.gender} required>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                    {error.gender && <small className="error-text">{error.gender}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input type="email" name="email" id="email" className="email" value={form.email} placeholder="Enter email address" required />
                                    {error.email && <small className="error-text">{error.email}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input type="tel" name="mobile" id="mobile" className="mobile" value={form.mobile} placeholder="Enter mobile number" pattern="[6-9][0-9]{9}" maxLength="10" required />
                                    {error.mobile && <small className="error-text">{error.mobile}</small>}
                                </div>

                                <div className="staff-form-group full-width">
                                    <label htmlFor="address">Residential Address *</label>
                                    <textarea name="address" id="address" className="address" value={form.address} rows="4" placeholder="Enter complete address" required></textarea>
                                    {error.address && <small className="error-text">{error.address}</small>}
                                </div>

                            </div>
                        </div>

                        {/* Professional Information */}
                        <div className="form-section">

                            <h3 className="form-section-title">
                                <i className="bi bi-briefcase"></i>
                                Professional Information
                            </h3>

                            <div className="staff-form-grid">

                                <div className="staff-form-group">
                                    <label htmlFor="qualification">Qualification *</label>
                                    <input type="text" name="qualification" id="qualification" className="qualification" value={form.qualification} placeholder="e.g. BSc Nursing, DMLT, B.Pharm" required />
                                    {error.qualification && <small className="error-text">{error.qualification}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="specialization">Specialization</label>
                                    <input type="text" name="specialization" id="specialization" className="specialization" value={form.specialization} placeholder="Enter specialization" />
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="registrationNumber">Professional Registration Number</label>
                                    <input type="text" name="registrationNumber" id="registrationNumber" className="registrationNumber" value={form.registrationNumber} placeholder="Enter registration number" />
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="experience">Years of Experience *</label>
                                    <input type="number" name="experience" id="experience" className="experience" value={form.experience} placeholder="Enter years of experience" min="0" max="60" required />
                                    {error.experience && <small className="error-text">{error.experience}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="joiningDate">Date of Joining *</label>
                                    <input type="date" name="joiningDate" id="joiningDate" className="joiningDate" value={form.joiningDate} required />
                                    {error.joiningDate && <small className="error-text">{error.joiningDate}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="employmentType">Employment Type *</label>
                                    <select name="employmentType" id="employmentType" className="employmentType" value={form.employmentType} required>
                                        <option value="">Select Employment Type</option>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                    </select>
                                    {error.employmentType && <small className="error-text">{error.employmentType}</small>}
                                </div>

                            </div>
                        </div>

                        {/* Account Security */}
                        <div className="form-section">

                            <h3 className="form-section-title">
                                <i className="bi bi-shield-lock"></i>
                                Account Security
                            </h3>

                            <div className="staff-form-grid">

                                <div className="staff-form-group">
                                    <label htmlFor="password">Password *</label>
                                    <input type="password" name="password" id="password" className="password" value={form.password} placeholder="Create password" minLength="8" required />
                                    {error.password && <small className="error-text">{error.password}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="confirmPassword">Confirm Password *</label>
                                    <input type="password" name="confirmPassword" id="confirmPassword" className="confirmPassword" value={form.confirmPassword} placeholder="Confirm password" minLength="8" required />
                                    {error.confirmPassword && <small className="error-text">{error.confirmPassword}</small>}
                                </div>
                            </div>
                        </div>


                        {/* Document Verification */}
                        <div className="form-section">

                            <h3 className="form-section-title">
                                <i className="bi bi-file-earmark-check"></i>
                                Document Verification
                            </h3>

                            <div className="staff-form-grid">

                                <div className="staff-form-group">
                                    <label htmlFor="profilePhoto">Profile Photo *</label>
                                    <input
                                        type="file"
                                        name="profilePhoto"
                                        id="profilePhoto"
                                        className="profilePhoto"
                                        value={form.profilePhoto}
                                        accept="image/png,image/jpeg,image/webp"
                                        required
                                    />
                                    {error.profilePhoto && <small className="error-text">{error.profilePhoto}</small>}
                                </div>

                                <div className="staff-form-group">
                                    <label htmlFor="certificates">Qualification Certificates *</label>
                                    <input
                                        type="file"
                                        name="certificates"
                                        id="certificates"
                                        className="certificates"
                                        value={form.certificates}
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        multiple
                                        required
                                    />
                                    {error.certificates && <small className="error-text">{error.certificates}</small>}
                                </div>

                                <div className="staff-form-group full-width">
                                    <label htmlFor="identityProof">Identity Proof</label>
                                    <input
                                        type="file"
                                        name="identityProof"
                                        id="identityProof"
                                        className="identityProof"
                                        value={form.identityProof}
                                        accept=".pdf,.jpg,.jpeg,.png"
                                    />
                                    {error.identityProof && <small className="error-text">{error.identityProof}</small>}
                                </div>

                            </div>
                        </div>


                        {/* Buttons */}
                        <div className="staff-form-actions">

                            <button type="submit" className="staff-submit-btn">
                                Submit Registration
                                <i className="bi bi-arrow-right ms-2"></i>
                            </button>

                            <button type="reset" className="staff-reset-btn"
                                onClick={() => {
                                    setForm({
                                        fullname: "",
                                        dob: "",
                                        gender: "",
                                        email: "",
                                        mobile: "",
                                        address: "",
                                        qualification: "",
                                        specialization: "",
                                        registrationNumber: "",
                                        experience: "",
                                        joiningDate: "",
                                        employmentType: "",
                                        password: "",
                                        confirmPassword: "",
                                        profilePhoto: null,
                                        certificates: [],
                                        identityProof: null
                                    })
                                    setError("");
                                    setSubmitted(false);
                                }}
                            >
                                <i className="bi bi-arrow-counterclockwise me-2"></i>
                                Reset Form
                            </button>

                            {submitted && (
                                <p className="success-message">
                                    Staff registration validation successfully
                                </p>
                            )}

                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}

export default StaffRegister
