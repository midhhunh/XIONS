import React, { useState } from 'react'
import "./DoctorRegister.css"
import { data, Link } from 'react-router-dom';

function DoctorRegister() {
    const [form, setForm] = useState({
        name: "",
        dob: "",
        gender: "",
        joiningDate: "",
        email: "",
        mobile: "",
        qualification: "",
        specialization: "",
        reg_no: "",
        Experience: "",
        profilePhoto: null,
        qualificationCertificates: [],
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState({});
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
    };

    const validation = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^[6-9]\d{9}$/;
        const nameRegex = /^[a-zA-Z\s.'-]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!form.name.trim()) {
            newErrors.name = "Full name is required";
        } else if (!nameRegex.test(form.name.trim())) {
            newErrors.name = "Enter a valid name";
        }

        if (!form.dob) {
            newErrors.dob = "Date of birth is required";
        } else if (form.dob >= new Date().toLocaleDateString('en-CA')) {
            newErrors.dob = "Date of birth must be in the past";
        }

        if (!form.gender) {
            newErrors.gender = "Please select your gender";
        }

        if (!form.joiningDate) {
            newErrors.joiningDate = "Joining date is required";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(form.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!form.mobile.trim()) {
            newErrors.mobile = "Mobile number is required";
        } else if (!mobileRegex.test(form.mobile)) {
            newErrors.mobile = "Enter a valid 10-digit mobile number";
        }

        if (!form.qualification.trim()) {
            newErrors.qualification = "Qualification is required";
        }

        if (!form.specialization.trim()) {
            newErrors.specialization = "Specialization is required";
        }

        if (!form.reg_no.trim()) {
            newErrors.reg_no = "Medical registration number is required";
        }

        if (form.Experience === "") {
            newErrors.Experience = "Experience is required";
        } else if (
            !Number.isInteger(Number(form.Experience)) ||
            Number(form.Experience) < 0 ||
            Number(form.Experience) > 30
        ) {
            newErrors.Experience = "Experience must be between 0 and 30 years";
        }

        if (!form.profilePhoto) {
            newErrors.profilePhoto = "Profile photo is required";
        } else if (
            !["image/jpeg", "image/png", "image/webp"].includes(form.profilePhoto.type)
        ) {
            newErrors.profilePhoto = "Only JPG, PNG or WEBP images are allowed";
        }

        if (form.qualificationCertificates.length === 0) {
            newErrors.qualificationCertificates =
                "Please upload at least one qualification certificate";
        } else if (
            form.qualificationCertificates.some(file =>
                !["application/pdf", "image/jpeg", "image/png"].includes(file.type)
            )
        ) {
            newErrors.qualificationCertificates = "Certificates must be PDF, JPG or PNG files";
        }

        if (!form.password) {
            newErrors.password = "Password is required";
        } else if (!passwordRegex.test(form.password)) {
            newErrors.password = "Password must contain 8 characters, uppercase, lowercase, number and special character";
        }

        if (!form.confirmPassword) {
            newErrors.confirmPassword = "Confirm password is required";
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setError(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validation()) {
            setSubmitted(true);
            console.log("Doctor registration data", data);
        } else {
            setSubmitted(false);
        }
    };

    const handleReset = () => {
        setForm({
            name: "",
            dob: "",
            gender: "",
            joiningDate: "",
            email: "",
            mobile: "",
            qualification: "",
            specialization: "",
            reg_no: "",
            Experience: "",
            profilePhoto: null,
            qualificationCertificates: [],
            password: "",
            confirmPassword: ""
        });
        setError({})
        setSubmitted(false);
    };
    return (
        <div>
            <div className="doctor-register-page">
                <div className="doctor-register-container">
                    <div className="register-back">
                        <Link to="/" className="back-home-btn">
                            <i className="bi bi-arrow-left">
                                Back to Home
                            </i>
                        </Link>
                    </div>

                    <div className="doctor-register-header">
                        <span>XIONS HEALTHCARE</span>
                        <h2>Doctor Registration</h2>
                        <p>Join our healthcare team and provide exceptional patient care.</p>
                    </div>

                    <form className="doctorRegister" onSubmit={handleSubmit} onChange={handleChange} noValidate>

                        <div className="doctor-form-section">
                            <h3><i className="bi bi-person-circle"></i> Personal Information</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input type="text" name="name" className="name" id="name" required placeholder="Enter Your Name" value={form.name} />
                                    {error.name && <small className="error-text">{error.name}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="dob">Date of Birth</label>
                                    <input type="date" name="dob" id="dob" required value={form.dob} />
                                    {error.dob && <small className="error-text">{error.dob}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="gender">Gender</label>
                                    <select name="gender" id="gender" value={form.gender} required>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                    {error.gender && <small className="error-text">{error.gender}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="joiningDate">Date of Joining *</label>
                                    <input type="date" name="joiningDate" id="joiningDate" value={form.joiningDate} required />
                                    {error.joiningDate && <small className="error-text">{error.joiningDate}</small>}
                                </div>
                            </div>
                        </div>

                        <div className="doctor-form-section">
                            <h3><i className="bi bi-telephone"></i> Contact Information</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" name="email" className="email" id="email" required placeholder="Enter Your Email" value={form.email} />
                                    {error.email && <small className="error-text">{error.email}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="mobile">Mobile Number</label>
                                    <input type="tel" name="mobile" className="mobile" id="mobile" required placeholder="Enter Your Mobile Number" pattern="[6-9][0-9]{9}" maxLength="10" value={form.mobile} />
                                    {error.mobile && <small className="error-text">{error.mobile}</small>}
                                </div>
                            </div>
                        </div>

                        <div className="doctor-form-section">
                            <h3><i className="bi bi-hospital"></i> Professional Information</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label htmlFor="qualification">Qualification</label>
                                    <input type="text" name="qualification" className="qualification" id="qualification" required placeholder="Enter Qualification" value={form.qualification} />
                                    {error.qualification && <small className="error-text">{error.qualification}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="specialization">Specialization</label>
                                    <input type="text" name="specialization" className="specialization" id="specialization" required placeholder="Enter Specialization" value={form.specialization} />
                                    {error.specialization && <small className="error-text">{error.specialization}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="reg_no">Medical Register Number</label>
                                    <input type="text" name="reg_no" className="reg_no" id="reg_no" required placeholder="Enter Registration Number" value={form.reg_no} />
                                    {error.reg_no && <small className="error-text">{error.reg_no}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="Experience">Experience (Years)</label>
                                    <input type="number" name="Experience" className="Experience" id="Experience" required placeholder="Years Of Experience" min="0" max="30" value={form.Experience} />
                                    {error.Experience && <small className="error-text">{error.Experience}</small>}
                                </div>
                            </div>
                        </div>

                        <div className="doctor-form-section">
                            <h3><i className="bi bi-file-earmark-medical"></i> Document Verification</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label htmlFor="profilePhoto">Profile Photo</label>
                                    <input type="file" name="profilePhoto" id="profilePhoto" accept="image/*" required value={form.profilePhoto}/>
                                    {error.profilePhoto && <small className="error-text">{error.profilePhoto}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="qualificationCertificates">Qualification Certificates</label>
                                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" multiple name="qualificationCertificates" id="qualificationCertificates" className="qualification" required value={form.qualificationCertificates}/>
                                    {error.qualification && <small className="error-text">{error.qualification}</small>}
                                </div>
                            </div>
                        </div>

                        <div className="doctor-form-section">
                            <h3><i className="bi bi-shield-lock"></i> Account Security</h3>

                            <div className="doctor-form-grid">
                                <div className="doctor-form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password" name="password" className="password" id="password" required placeholder="Create a Password" minLength="8" title="Password must contain at least 8 characters" value={form.password}/>
                                    {error.password && <small className="error-text">{error.password}</small>}
                                </div>

                                <div className="doctor-form-group">
                                    <label htmlFor="confirm-pass">Confirm Password</label>
                                    <input type="password" name="confirmPassword" className="confirmPassword" id="confirm-pass" required placeholder="Confirm Your Password" value={form.confirmPassword} />
                                    {error.confirmPassword && <small className="error-text">{error.confirmPassword}</small>}
                                </div>
                            </div>
                        </div>

                        <div className="doctor-form-actions">
                            <button type="submit" className="doctor-submit-btn">
                                Submit <i className="bi bi-arrow-right"></i>
                            </button>

                            <button type="reset" className="doctor-reset-btn" onClick={handleReset}>
                                <i className="bi bi-arrow-counterclockwise"></i> Reset Form
                            </button>
                        </div>

                        {submitted && (
                            <p className="success-message">
                                Doctor registration form validated successfully!
                            </p>
                        )}

                    </form>
                </div>
            </div>
        </div>
    )
}
export default DoctorRegister
