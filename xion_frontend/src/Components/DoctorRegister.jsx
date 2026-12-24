import React, { useRef, useState } from 'react'
import "./DoctorRegister.css"
import { Link } from 'react-router-dom';
import axios from 'axios';

function DoctorRegister() {

    const formRef = useRef(null);

    const initialForm = {
        hospitalId: "",
        fullname: "",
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
    };
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = async (e) => {
        const { name, value, files, type, multiple } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === "file" ? (multiple ? Array.from(files) : files[0] || null) : value
        }));
        setError(prev => ({
            ...prev,
            [name]: ""
        }));
    };

    const validation = () => {
        const newErrors = {};
        const hospitalIdRegex = /^[0-9a-fA-F]{24}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^[6-9]\d{9}$/;
        const nameRegex = /^[a-zA-Z\s.'-]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!form.hospitalId.trim()) {
            newErrors.hospitalId = "Hospital ID is required";
        } else if (!hospitalIdRegex.test(form.hospitalId.trim())) {
            newErrors.hospitalId = "Enter a valid hospital ID";
        }

        if (!form.name.trim()) {
            newErrors.name = "Full name is required";
        } else if (!nameRegex.test(form.name.trim())) {
            newErrors.name = "Enter a valid name";
        }

        if (!form.dob) {
            newErrors.dob = "Date of birth is required";
        } else if (form.dob > new Date().toLocaleDateString('en-CA')) {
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
        } else if (form.profilePhoto.size > 5 * 1024 * 1024) {
            newErrors.profilePhoto = "Profile photo must be below 5 MB";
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
        } else if (form.qualificationCertificates.some(file => file.size > 5 * 1024 * 1024)) {
            newErrors.qualificationCertificates = "Each certificates must be below 5 MB";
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

    // RESET FORM
    const handleReset = () => {
        setForm(initialForm);
        setError({});
        setSubmitted(false);
        formRef.current?.reset();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitted(false);

        if (!validation()) {
            return;
        }

        try {
            setLoading(true);

            // Create FormData
            const formData = new FormData();

            // Get Hospital ID from form state
            const hospitalId=form.hospitalId.trim();

            formData.append("hospitalId", hospitalId);
            formData.append("name", form.name);
            formData.append("dob", form.dob);
            formData.append("gender", form.gender);
            formData.append("joiningDate", form.joiningDate);
            formData.append("email", form.email);
            formData.append("mobile", form.mobile);
            formData.append("qualification", form.qualification);
            formData.append("specialization", form.specialization);
            formData.append("reg_no", form.reg_no);
            formData.append("Experience", form.Experience);
            formData.append("password", form.password);
            formData.append("confirmPassword", form.confirmPassword);
            // Upload profile photo
            formData.append("profilePhoto", form.profilePhoto);
            // Upload multiple certificates
            form.qualificationCertificates.forEach((file) => {
                formData.append("qualificationCertificates", file);
            });

            // Send data to backend
            const response = await axios.post(
                "http://localhost:1001/api/doctor/register",
                formData,
                {
                    withCredentials: true
                }
            );
            if (response.data.success) {
                alert(response.data.message);
                handleReset();
            }
        } catch (error) {
            console.error(
                "Doctor Registration Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Doctor registration failed"
            );
        } finally {
            setLoading(false);
        }

        // const storedData = localStorage.getItem("hospitalDetails");

        // console.log("Raw LocalStorage:", storedData);
        // Get hospital details
        // const hospitalDetails = JSON.parse(storedData
            
        // );
        // localStorage.getItem("hospitalDetails")
        // console.log("Parsed Hospital Details:", hospitalDetails);
        // console.log("Hospital ID:", hospitalDetails?.id);

        // const hospitalId = hospitalDetails?.id;
        // console.log("Final Hospital ID:", hospitalId);
        // console.log("Hospital Details:", hospitalDetails);
        // console.log("Hospital ID:", hospitalId);
        // console.log("Current URL:", window.location.href);
        // console.log("Local Storage:", localStorage.getItem("hospitalDetails"));
        // console.log("Retrieved ID:", hospitalId);
        // console.log("ID type:", typeof hospitalId);
        // if (!hospitalId) {
        //     alert("Hospital ID do not found. Please login again");
        //     return;
        // }
    };

    // const handleReset = () => {
    //     setForm({
    //         name: "",
    //         dob: "",
    //         gender: "",
    //         joiningDate: "",
    //         email: "",
    //         mobile: "",
    //         qualification: "",
    //         specialization: "",
    //         reg_no: "",
    //         Experience: "",
    //         profilePhoto: null,
    //         qualificationCertificates: [],
    //         password: "",
    //         confirmPassword: ""
    //     });
    //     setError({})
    //     setSubmitted(false);
    // };
    return (
        <div className="doctor-register-page">

            <div className="doctor-register-container">

                {/* BACK TO HOME */}

                <div className="register-back">

                    <Link to="/" className="back-home-btn">

                        <i className="bi bi-arrow-left"></i>

                        Back to Home

                    </Link>

                </div>


                {/* HEADER */}

                <div className="doctor-register-header">

                    <span>XIONS HEALTHCARE</span>

                    <h2>Doctor Registration</h2>

                    <p>
                        Join our healthcare team and provide exceptional patient care.
                    </p>

                </div>


                <form
                    ref={formRef}
                    className="doctorRegister"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    {/* HOSPITAL INFORMATION */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-hospital"></i>
                            Hospital Information
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="hospitalId">
                                    Hospital ID *
                                </label>

                                <input
                                    type="text"
                                    name="hospitalId"
                                    id="hospitalId"
                                    placeholder="Enter Hospital ID"
                                    value={form.hospitalId}
                                    onChange={handleChange}
                                    required
                                />

                                {error.hospitalId && (
                                    <small className="error-text">
                                        {error.hospitalId}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* PERSONAL INFORMATION */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-person-circle"></i>
                            Personal Information
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="name">Full Name *</label>

                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Enter Your Name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />

                                {error.name && (
                                    <small className="error-text">
                                        {error.name}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="dob">Date of Birth *</label>

                                <input
                                    type="date"
                                    name="dob"
                                    id="dob"
                                    value={form.dob}
                                    onChange={handleChange}
                                    required
                                />

                                {error.dob && (
                                    <small className="error-text">
                                        {error.dob}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="gender">Gender *</label>

                                <select
                                    name="gender"
                                    id="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Select Gender</option>

                                    <option value="Male">Male</option>

                                    <option value="Female">Female</option>

                                    <option value="Other">Other</option>

                                    <option value="Prefer not to say">
                                        Prefer not to say
                                    </option>

                                </select>

                                {error.gender && (
                                    <small className="error-text">
                                        {error.gender}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="joiningDate">
                                    Date of Joining *
                                </label>

                                <input
                                    type="date"
                                    name="joiningDate"
                                    id="joiningDate"
                                    value={form.joiningDate}
                                    onChange={handleChange}
                                    required
                                />

                                {error.joiningDate && (
                                    <small className="error-text">
                                        {error.joiningDate}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* CONTACT INFORMATION */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-telephone"></i>
                            Contact Information
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="email">Email *</label>

                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Enter Your Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />

                                {error.email && (
                                    <small className="error-text">
                                        {error.email}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="mobile">Mobile Number *</label>

                                <input
                                    type="tel"
                                    name="mobile"
                                    id="mobile"
                                    placeholder="Enter Your Mobile Number"
                                    pattern="[6-9][0-9]{9}"
                                    maxLength="10"
                                    value={form.mobile}
                                    onChange={handleChange}
                                    required
                                />

                                {error.mobile && (
                                    <small className="error-text">
                                        {error.mobile}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* PROFESSIONAL INFORMATION */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-briefcase"></i>
                            Professional Information
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="qualification">
                                    Qualification *
                                </label>

                                <input
                                    type="text"
                                    name="qualification"
                                    id="qualification"
                                    placeholder="Enter Qualification"
                                    value={form.qualification}
                                    onChange={handleChange}
                                    required
                                />

                                {error.qualification && (
                                    <small className="error-text">
                                        {error.qualification}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="specialization">
                                    Specialization *
                                </label>

                                <input
                                    type="text"
                                    name="specialization"
                                    id="specialization"
                                    placeholder="Enter Specialization"
                                    value={form.specialization}
                                    onChange={handleChange}
                                    required
                                />

                                {error.specialization && (
                                    <small className="error-text">
                                        {error.specialization}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="reg_no">
                                    Medical Registration Number *
                                </label>

                                <input
                                    type="text"
                                    name="reg_no"
                                    id="reg_no"
                                    placeholder="Enter Registration Number"
                                    value={form.reg_no}
                                    onChange={handleChange}
                                    required
                                />

                                {error.reg_no && (
                                    <small className="error-text">
                                        {error.reg_no}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="Experience">
                                    Experience (Years) *
                                </label>

                                <input
                                    type="number"
                                    name="Experience"
                                    id="Experience"
                                    placeholder="Years of Experience"
                                    min="0"
                                    max="30"
                                    value={form.Experience}
                                    onChange={handleChange}
                                    required
                                />

                                {error.Experience && (
                                    <small className="error-text">
                                        {error.Experience}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* DOCUMENT VERIFICATION */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-file-earmark-medical"></i>
                            Document Verification
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="profilePhoto">
                                    Profile Photo *
                                </label>

                                <input
                                    type="file"
                                    name="profilePhoto"
                                    id="profilePhoto"
                                    accept=".jpg,.jpeg,.png,.webp"
                                    onChange={handleChange}
                                    required
                                />

                                {error.profilePhoto && (
                                    <small className="error-text">
                                        {error.profilePhoto}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="qualificationCertificates">
                                    Qualification Certificates *
                                </label>

                                <input
                                    type="file"
                                    name="qualificationCertificates"
                                    id="qualificationCertificates"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    multiple
                                    onChange={handleChange}
                                    required
                                />

                                {error.qualificationCertificates && (
                                    <small className="error-text">
                                        {error.qualificationCertificates}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* ACCOUNT SECURITY */}

                    <div className="doctor-form-section">

                        <h3>
                            <i className="bi bi-shield-lock"></i>
                            Account Security
                        </h3>

                        <div className="doctor-form-grid">

                            <div className="doctor-form-group">

                                <label htmlFor="password">Password *</label>

                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="Create a Password"
                                    minLength="8"
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />

                                {error.password && (
                                    <small className="error-text">
                                        {error.password}
                                    </small>
                                )}

                            </div>


                            <div className="doctor-form-group">

                                <label htmlFor="confirmPassword">
                                    Confirm Password *
                                </label>

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    placeholder="Confirm Your Password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />

                                {error.confirmPassword && (
                                    <small className="error-text">
                                        {error.confirmPassword}
                                    </small>
                                )}

                            </div>

                        </div>

                    </div>


                    {/* FORM BUTTONS */}

                    <div className="doctor-form-actions">

                        <button
                            type="submit"
                            className="doctor-submit-btn"
                            disabled={loading}
                        >

                            {loading ? "Submitting..." : "Submit Registration"}

                            {!loading && (
                                <i className="bi bi-arrow-right"></i>
                            )}

                        </button>


                        <button
                            type="button"
                            className="doctor-reset-btn"
                            onClick={handleReset}
                            disabled={loading}
                        >

                            <i className="bi bi-arrow-counterclockwise"></i>

                            Reset Form

                        </button>

                    </div>


                    {/* SUCCESS MESSAGE */}

                    {submitted && (

                        <p className="success-message">

                            Doctor registration submitted successfully!
                            Your application is waiting for hospital administrator approval.

                        </p>

                    )}

                </form>

            </div>

        </div>
    )
}
export default DoctorRegister
