import React, { useState } from 'react'
import "./HospitalRegister.css"
import {  Link } from 'react-router-dom';

function HospitalRegister() {
    const [form, setForm] = useState({
        hospitalName: "",
        hospitalType: "",
        registrationNumber: "",
        establishedYear: "",
        totalBeds: "",
        specialties: "",
        hospitalDescription: "",
        hospitalEmail: "",
        hospitalPhone: "",
        alternatePhone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        adminName: "",
        designation: "",
        adminEmail: "",
        adminMobile:"",
        password: "",
        confirmPassword: "",
        hospitalLogo: null,
        licenseDocument: null,
        adminIdentity: null,
        authorizationDocument: null,
        terms: false
    });
    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value, files, type, checked } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: type === "file" ? files[0] || null : type === "checkbox" ? checked : value
        }));
        setError(prev => ({
            ...prev,
            [name]: ""
        }));
        setSubmitted(false);
    };

    const validation = () => {
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^[6-9]\d{9}$/;
        const nameRegex = /^[a-zA-Z\s.'-]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        const currentYear = new Date().getFullYear();

        if (!form.hospitalName.trim()) {
            newErrors.hospitalName = "Hospital name is required";
        } else if (!nameRegex.test(form.hospitalName.trim())) {
            newErrors.hospitalName = "Enter a valid hospital name";
        }

        if (!form.hospitalType) {
            newErrors.hospitalType = "Please select hospital type";
        }

        if (!form.registrationNumber.trim()) {
            newErrors.registrationNumber = "Registration number is required";
        }

        if (form.establishedYear) {
            const year = Number(form.establishedYear);

            if (!Number.isInteger(year) || year < 1800 || year > currentYear) {
                newErrors.establishedYear = `Enter a year between 1800 and ${currentYear}`;
            }
        }

        if (form.totalBeds !== "") {
            if (!Number.isInteger(Number(form.totalBeds)) || Number(form.totalBeds) < 0) {
                newErrors.totalBeds = "Enter a valid non-negative bed count";
            }
        }

        if (!form.hospitalEmail.trim()) {
            newErrors.hospitalEmail = "Hospital email is required";
        } else if (!emailRegex.test(form.hospitalEmail)) {
            newErrors.hospitalEmail = "Enter a valid email address";
        }

        if (!form.hospitalPhone.trim()) {
            newErrors.hospitalPhone = "Hospital contact number is required";
        } else if (!mobileRegex.test(form.hospitalPhone)) {
            newErrors.hospitalPhone = "Enter a valid 10-digit mobile number";
        }

        if (form.alternatePhone && !mobileRegex.test(form.alternatePhone)) {
            newErrors.alternatePhone = "Enter a valid 10-digit mobile number";
        }

        if (!form.address.trim()) {
            newErrors.address = "Hospital address is required";
        }

        if (!form.city.trim()) {
            newErrors.city = "City is required";
        }

        if (!form.state.trim()) {
            newErrors.state = "State is required";
        }

        if (!/^\d{6}$/.test(form.pincode)) {
            newErrors.pincode = "Enter a valid 6-digit PIN code";
        }

        if (!form.adminName.trim()) {
            newErrors.adminName = "Administrator name is required";
        } else if (!nameRegex.test(form.adminName.trim())) {
            newErrors.adminName = "Enter a valid administrator name";
        }

        if (!form.designation) {
            newErrors.designation = "Please select designation";
        }

        if (!form.adminEmail.trim()) {
            newErrors.adminEmail = "Administrator email is required";
        } else if (!emailRegex.test(form.adminEmail)) {
            newErrors.adminEmail = "Enter a valid administrator email";
        }

        if (!form.adminMobile.trim()) {
            newErrors.adminMobile = "Administrator mobile number is required";
        } else if (!mobileRegex.test(form.adminMobile)) {
            newErrors.adminMobile = "Enter a valid 10-digit mobile number";
        }


        const allowedImages = ["image/png", "image/jpeg", "image/webp"];
        const allowedDocuments = [
            "application/pdf",
            "image/jpeg",
            "image/png"
        ];

        if (form.hospitalLogo && !allowedImages.includes(form.hospitalLogo.type)) {
            newErrors.hospitalLogo = "Logo must be PNG, JPG or WEBP";
        }

        if (!form.licenseDocument) {
            newErrors.licenseDocument = "Hospital registration certificate is required";
        } else if (!allowedDocuments.includes(form.licenseDocument.type)) {
            newErrors.licenseDocument = "Upload a PDF, JPG or PNG document";
        }

        if (!form.adminIdentity) {
            newErrors.adminIdentity = "Administrator identity proof is required";
        } else if (!allowedDocuments.includes(form.adminIdentity.type)) {
            newErrors.adminIdentity = "Upload a PDF, JPG or PNG document";
        }

        if (
            form.authorizationDocument && !allowedDocuments.includes(form.authorizationDocument.type)) {
            newErrors.authorizationDocument = "Upload a PDF, JPG or PNG document";
        }

        if (!form.password) {
            newErrors.password = "Password is required";
        } else if (!passwordRegex.test(form.password)) {
            newErrors.password = "Password must contain 8 characters, uppercase, lowercase, number and special character";
        }

        if (!form.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        if (!form.terms) {
            newErrors.terms = "You must accept the terms and conditions";
        }

        setError(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validation()) {
            setSubmitted(true);
            console.log("Hospital registration data", data);
        } else {
            setSubmitted(false);
        }
    };
    return (
        <>
            <div className="hospital-register-page">

                <div className="hospital-register-container">
                    <div className="register-back">
                        <Link to="/" className="back-home-btn">
                            <i className="bi bi-arrow-left">
                                Back to Home
                            </i>
                        </Link>
                    </div>

                    {/* Page Heading */}
                    <div className="register-heading text-center">
                        <span className="register-label">XIONS HEALTHCARE NETWORK</span>
                        <h1>Register Your Hospital</h1>
                        <p>
                            Join XIONS and bring your hospital operations,
                            healthcare services and patient management together.
                        </p>
                    </div>

                    <form className="hospital-form" encType="multipart/form-data" onSubmit={handleSubmit} onChange={handleChange} noValidate>

                        {/* Hospital Information */}
                        <div className="form-section">

                            <div className="section-heading">
                                <div className="section-icon">
                                    <i className="bi bi-hospital"></i>
                                </div>
                                <div>
                                    <h4>Hospital Information</h4>
                                    <p>Enter your hospital's basic information.</p>
                                </div>
                            </div>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label htmlFor="hospitalName">Hospital Name *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="hospitalName"
                                        id="hospitalName"
                                        placeholder="Enter hospital name"
                                        required
                                        value={form.hospitalName}
                                    />
                                    {error.hospitalName && (<small className="error-text">{error.hospitalName}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="hospitalType">Hospital Type *</label>
                                    <select
                                        className="form-select"
                                        name="hospitalType"
                                        id="hospitalType"
                                        required
                                        value={form.hospitalType}
                                    >
                                        <option value="">Select hospital type</option>
                                        <option value="General Hospital">General Hospital</option>
                                        <option value="Multi-Specialty Hospital">Multi-Specialty Hospital</option>
                                        <option value="Specialty Hospital">Specialty Hospital</option>
                                        <option value="Clinic">Clinic</option>
                                        <option value="Medical Centre">Medical Centre</option>
                                    </select>
                                    {error.hospitalType && (<small className="error-text">{error.hospitalType}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="registrationNumber">Hospital Registration Number *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="registrationNumber"
                                        id="registrationNumber"
                                        placeholder="Enter official registration number"
                                        required
                                        value={form.registrationNumber}
                                    />
                                    {error.registrationNumber && (<small className="error-text">{error.registrationNumber}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="establishedYear">Established Year</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="establishedYear"
                                        id="establishedYear"
                                        placeholder="e.g. 2010"
                                        min="1800"
                                        max="2026"
                                        value={form.establishedYear}
                                    />
                                    {error.establishedYear && (<small className="error-text">{error.establishedYear}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="totalBeds">Total Number of Beds</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="totalBeds"
                                        id="totalBeds"
                                        placeholder="Enter bed capacity"
                                        min="0"
                                        value={form.totalBeds}
                                    />
                                    {error.totalBeds && (<small className="error-text">{error.totalBeds}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="specialties">Major Specialties</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="specialties"
                                        id="specialties"
                                        placeholder="e.g. Cardiology, Neurology"
                                        value={form.specialties}
                                    />
                                    {error.specialties && (<small className="error-text">{error.specialties}</small>)}
                                </div>

                                <div className="col-12">
                                    <label htmlFor="hospitalDescription">About Hospital</label>
                                    <textarea
                                        className="form-control"
                                        name="hospitalDescription"
                                        id="hospitalDescription"
                                        rows="3"
                                        placeholder="Briefly describe your hospital..."
                                        value={form.hospitalDescription}
                                    ></textarea>
                                    {error.hospitalDescription && (<small className="error-text">{error.hospitalDescription}</small>)}
                                </div>

                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="form-section">

                            <div className="section-heading">
                                <div className="section-icon">
                                    <i className="bi bi-geo-alt"></i>
                                </div>
                                <div>
                                    <h4>Contact & Location</h4>
                                    <p>Provide your hospital's contact and address details.</p>
                                </div>
                            </div>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label htmlFor="hospitalEmail">Official Email Address *</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="hospitalEmail"
                                        id="hospitalEmail"
                                        placeholder="hospital@example.com"
                                        required
                                        value={form.hospitalEmail}
                                    />
                                    {error.hospitalEmail && (<small className="error-text">{error.hospitalEmail}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="hospitalPhone">Contact Number *</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="hospitalPhone"
                                        id="hospitalPhone"
                                        placeholder="Enter contact number"
                                        pattern="[6-9][0-9]{9}"
                                        maxLength="10"
                                        required
                                        value={form.hospitalPhone}
                                    />
                                    {error.hospitalPhone && (<small className="error-text">{error.hospitalPhone}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="alternatePhone">Alternative Contact Number</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="alternatePhone"
                                        id="alternatePhone"
                                        placeholder="Enter alternative number"
                                        maxLength="10"
                                        value={form.alternatePhone}
                                    />
                                    {error.alternatePhone && (<small className="error-text">{error.alternatePhone}</small>)}
                                </div>

                                <div className="col-12">
                                    <label htmlFor="address">Complete Hospital Address *</label>
                                    <textarea
                                        className="form-control"
                                        name="address"
                                        id="address"
                                        rows="3"
                                        placeholder="Enter complete hospital address"
                                        required
                                        value={form.address}
                                    ></textarea>
                                    {error.address && (<small className="error-text">{error.address}</small>)}
                                </div>

                                <div className="col-md-4">
                                    <label htmlFor="city">City *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        id="city"
                                        placeholder="Enter city"
                                        required
                                        value={form.city}
                                    />
                                    {error.city && (<small className="error-text">{error.city}</small>)}
                                </div>

                                <div className="col-md-4">
                                    <label htmlFor="state">State *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="state"
                                        id="state"
                                        placeholder="Enter state"
                                        required
                                        value={form.state}
                                    />
                                    {error.state && (<small className="error-text">{error.state}</small>)}
                                </div>

                                <div className="col-md-4">
                                    <label htmlFor="pincode">PIN Code *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="pincode"
                                        id="pincode"
                                        placeholder="Enter PIN code"
                                        pattern="[0-9]{6}"
                                        maxLength="6"
                                        required
                                        value={form.pincode}
                                    />
                                    {error.pincode && (<small className="error-text">{error.pincode}</small>)}
                                </div>

                            </div>
                        </div>

                        {/* Administrator Information */}
                        <div className="form-section">

                            <div className="section-heading">
                                <div className="section-icon">
                                    <i className="bi bi-person-badge"></i>
                                </div>
                                <div>
                                    <h4>Administrator Information</h4>
                                    <p>Details of the person managing this hospital account.</p>
                                </div>
                            </div>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label htmlFor="adminName">Administrator Full Name *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="adminName"
                                        id="adminName"
                                        placeholder="Enter administrator name"
                                        required
                                        value={form.adminName}
                                    />
                                    {error.adminName && (<small className="error-text">{error.adminName}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="designation">Designation *</label>
                                    <select
                                        className="form-select"
                                        name="designation"
                                        id="designation"
                                        required
                                        value={form.designation}
                                    >
                                        <option value="">Select designation</option>
                                        <option value="Hospital Owner">Hospital Owner</option>
                                        <option value="Hospital Administrator">Hospital Administrator</option>
                                        <option value="Managing Director">Managing Director</option>
                                        <option value="Authorized Representative">Authorized Representative</option>
                                    </select>
                                    {error.designation && (<small className="error-text">{error.designation}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="adminEmail">Administrator Email *</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="adminEmail"
                                        id="adminEmail"
                                        placeholder="Enter administrator email"
                                        required
                                        value={form.adminEmail}
                                    />
                                    {error.adminEmail && (<small className="error-text">{error.adminEmail}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="adminMobile">Administrator Mobile *</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="adminMobile"
                                        id="adminMobile"
                                        placeholder="Enter mobile number"
                                        pattern="[6-9][0-9]{9}"
                                        maxLength="10"
                                        required
                                        value={form.adminMobile}
                                    />
                                    {error.adminMobile && (<small className="error-text">{error.adminMobile}</small>)}
                                </div>

                            </div>
                        </div>

                        {/* Documents */}
                        <div className="form-section">

                            <div className="section-heading">
                                <div className="section-icon">
                                    <i className="bi bi-file-earmark-check"></i>
                                </div>
                                <div>
                                    <h4>Document Verification</h4>
                                    <p>Upload your hospital's official documents.</p>
                                </div>
                            </div>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label htmlFor="hospitalLogo">Hospital Logo</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="hospitalLogo"
                                        id="hospitalLogo"
                                        accept="image/png,image/jpeg,image/webp"
                                        value={form.hospitalLogo}
                                    />
                                    <small>PNG, JPG or WEBP format.</small>
                                    {error.hospitalLogo && (<small className="error-text">{error.hospitalLogo}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="licenseDocument">Hospital Registration Certificate *</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="licenseDocument"
                                        id="licenseDocument"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        required
                                        value={form.licenseDocument}
                                    />
                                    <small>Upload the official hospital registration certificate.</small>
                                    {error.licenseDocument && (<small className="error-text">{error.licenseDocument}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="adminIdentity">Administrator Identity Proof *</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="adminIdentity"
                                        id="adminIdentity"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        required
                                        value={form.adminIdentity}
                                    />
                                    <small>Upload an accepted identity document.</small>
                                    {error.adminIdentity && (<small className="error-text">{error.adminIdentity}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="authorizationDocument">Authorization Document</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        name="authorizationDocument"
                                        id="authorizationDocument"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        value={form.authorizationDocument}
                                    />
                                    <small>Required when registering on behalf of the hospital.</small>
                                    {error.authorizationDocument && (<small className="error-text">{error.authorizationDocument}</small>)}
                                </div>

                            </div>
                        </div>

                        {/* Account Security */}
                        <div className="form-section">

                            <div className="section-heading">
                                <div className="section-icon">
                                    <i className="bi bi-shield-lock"></i>
                                </div>
                                <div>
                                    <h4>Account Security</h4>
                                    <p>Create secure login credentials for the hospital administrator.</p>
                                </div>
                            </div>

                            <div className="row g-4">

                                <div className="col-md-6">
                                    <label htmlFor="password">Password *</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        id="password"
                                        placeholder="Create password"
                                        minLength="8"
                                        required
                                        value={form.password}
                                    />
                                    {error.password && (<small className="error-text">{error.password}</small>)}
                                </div>

                                <div className="col-md-6">
                                    <label htmlFor="confirmPassword">Confirm Password *</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="confirmPassword"
                                        id="confirmPassword"
                                        placeholder="Confirm password"
                                        minLength="8"
                                        required
                                        value={form.confirmPassword}
                                    />
                                    {error.confirmPassword && (<small className="error-text">{error.confirmPassword}</small>)}
                                </div>

                            </div>
                        </div>

                        {/* Terms and Submit */}
                        <div className="form-footer">

                            <div className="form-check mb-4">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="terms"
                                    name="terms"
                                    required
                                    value={form.terms}
                                />
                                <label className="form-check-label" htmlFor="terms">
                                    I confirm that the information provided is accurate and
                                    I am authorized to register this hospital.
                                </label>
                                {error.terms && (<small className="error-text">{error.terms}</small>)}
                            </div>

                            <button type="submit" className="hospital-submit-btn">
                                Submit Hospital Registration
                                <i className="bi bi-arrow-right ms-2"></i>
                            </button>

                            {submitted && (
                                <p className="success-message">
                                    Hospital registration validation successful!
                                </p>
                            )}

                            <p className="verification-note">
                                <i className="bi bi-shield-check me-2"></i>
                                Your registration will be reviewed by the XIONS verification team.
                            </p>

                        </div>

                    </form>
                </div>
            </div>
        </>
    )
}

export default HospitalRegister