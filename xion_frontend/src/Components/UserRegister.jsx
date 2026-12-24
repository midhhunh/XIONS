import React, { useState } from 'react'
import "./UserRegister.css"
import { Link } from 'react-router-dom';
import axios from 'axios';

function UserRegister() {

    const [form, setForm] = useState({
        fullname: "",
        dob: "",
        gender: "",
        email: "",
        mobile: "",
        address: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = async (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        });

        setError({
            ...error,
            [name]: ""
        });

        setSubmitted(false);
    }

    const validation = () => {
        const newErrors = {};

        if (!form.fullname.trim()) {
            newErrors.fullname = "Full Name is required"
        } else if (!/^[a-zA-Z\s]+$/.test(form.fullname.trim())) {
            newErrors.fullname = "Name should contain only letters and spaces";
        }

        if (!form.dob.trim()) {
            newErrors.dob = "Date of Birth is required";
        } else {
            const today = new Date();

            const currentDate = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, "0"),
                String(today.getDate()).padStart(2, "0")
            ].join("-");

            if (form.dob > currentDate) {
                newErrors.dob = "Date of birth cannot be in the future";
            }
        }

        if (!form.gender) {
            newErrors.gender = "Please Select a Gender";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!form.mobile.trim()) {
            newErrors.mobile = "Mobile Number is required"
        } else if (!/^[6-9]\d{9}$/.test(form.mobile)) {
            newErrors.mobile = "Enter a valid 10-digit mobile number";
        }

        if (!form.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!form.password.trim()) {
            newErrors.password = "Password is required"
        } else if (form.password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters"
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(form.password)) {
            newErrors.password = "Include uppercase, lowercase, number and special character";
        }

        if (!form.confirmPassword.trim()) {
            newErrors.confirmPassword = "Please confirm your password"
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Password do not match";
        }

        setError(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validation()) {
            setLoading(true);
            setError({});
            try {
                const response = await axios.post(
                    "http://localhost:1001/api/patient/register",
                    form
                );
                if (response.data.success) {
                    setSubmitted(true);

                    setForm({
                        fullname: "",
                        dob: "",
                        gender: "",
                        email: "",
                        mobile: "",
                        address: "",
                        password: "",
                        confirmPassword: ""
                    })
                }
            } catch (error) {
                setError({
                    general: error.response?.data?.message || "Registration failed. Please try again."
                });
            } finally {
                setLoading(false);
            }

            console.log("Registration Data", form);
        }
    }

    return (
        <div className="user-registration-section">
            <div className="user-registration-container">
                <div className="register-back">
                    <Link to="/" className="back-home-btn">
                        <i className="bi bi-arrow-left">
                            Back to Home
                        </i>
                    </Link>
                </div>

                {/* Header */}
                <div className="user-registration-header">
                    <span className="subtitle">XIONS Healthcare</span>
                    <h1>Patient Registration</h1>
                    <p>Create your account and begin your healthcare journey with us.</p>
                </div>

                <div className="user-registration-card">

                    <form onSubmit={handleSubmit} noValidate>

                        {/* Personal Information */}
                        <div className="user-form-section">

                            <h3 className="user-form-section-title">
                                <i className="bi bi-person-vcard"></i>
                                Personal Information
                            </h3>

                            <div className="user-form-grid">

                                <div className="user-form-group">
                                    <label htmlFor="fullname">Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullname"
                                        id="fullname"
                                        className="fullname"
                                        placeholder="Enter full name"
                                        required
                                        onChange={handleChange}
                                        value={form.fullname}
                                    />
                                    {error.fullname && <small className="error-text">{error.fullname}</small>}
                                </div>

                                <div className="user-form-group">
                                    <label htmlFor="dob">Date of Birth *</label>
                                    <input
                                        type="date"
                                        name="dob"
                                        id="dob"
                                        className="dob"
                                        required
                                        onChange={handleChange}
                                        value={form.dob}
                                    />
                                    {error.dob && (
                                        <small className="error-text">{error.dob}</small>
                                    )}
                                </div>

                                <div className="user-form-group">
                                    <label htmlFor="gender">Gender *</label>
                                    <select name="gender" id="gender" className="gender" required onChange={handleChange} value={form.gender}>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                    {error.gender && <small className="error-text">{error.gender}</small>}
                                </div>

                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="user-form-section">

                            <h3 className="user-form-section-title">
                                <i className="bi bi-telephone"></i>
                                Contact Information
                            </h3>

                            <div className="user-form-grid">

                                <div className="user-form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        className="email"
                                        placeholder="Enter email address"
                                        required
                                        onChange={handleChange}
                                        value={form.email}
                                    />
                                    {error.email && <small className="error-text">{error.email}</small>}
                                </div>

                                <div className="user-form-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input
                                        type="tel"
                                        name="mobile"
                                        id="mobile"
                                        className="mobile"
                                        placeholder="Enter mobile number"
                                        pattern="[6-9][0-9]{9}"
                                        maxLength="10"
                                        required
                                        onChange={handleChange}
                                        value={form.mobile}
                                    />
                                    {error.mobile && <small className="error-text">{error.mobile}</small>}
                                </div>

                                <div className="user-form-group full-width">
                                    <label htmlFor="address">Residential Address *</label>
                                    <textarea
                                        name="address"
                                        id="address"
                                        className="address"
                                        rows="4"
                                        placeholder="Enter complete address"
                                        required
                                        onChange={handleChange}
                                        value={form.address}
                                    >
                                    </textarea>
                                    {error.address && <small className="error-text">{error.address}</small>}
                                </div>

                            </div>
                        </div>

                        {/* Account Security */}
                        <div className="user-form-section">

                            <h3 className="user-form-section-title">
                                <i className="bi bi-shield-lock"></i>
                                Account Security
                            </h3>

                            <div className="user-form-grid">

                                <div className="user-form-group">
                                    <label htmlFor="password">Password *</label>
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        className="password"
                                        placeholder="Create password"
                                        minLength="8"
                                        required
                                        onChange={handleChange}
                                        value={form.password}
                                    />
                                    {error.password && <small className="error-text">{error.password}</small>}
                                </div>

                                <div className="user-form-group">
                                    <label htmlFor="confirmPassword">Confirm Password *</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        id="confirmPassword"
                                        className="confirmPassword"
                                        placeholder="Confirm password"
                                        minLength="8"
                                        required
                                        onChange={handleChange}
                                        value={form.confirmPassword}
                                    />
                                    {error.confirmPassword && <small className="error-text">{error.confirmPassword}</small>}
                                </div>

                            </div>
                        </div>

                        {error.general && (
                            <p className="error-text">
                                {error.general}
                            </p>
                        )}

                        {/* Buttons */}
                        <div className="user-form-actions">

                            <button type="submit" className="user-submit-btn" disabled={loading}>
                                {loading ? "Registering..." : "Register"}
                                {!loading && <i className="bi bi-arrow-right ms-2"></i>}
                            </button>

                            <button type="reset" className="user-reset-btn"
                                onClick={() => {
                                    setForm({
                                        fullname: "",
                                        dob: "",
                                        gender: "",
                                        email: "",
                                        mobile: "",
                                        address: "",
                                        password: "",
                                        confirmPassword: ""
                                    });
                                    setError({});
                                    setSubmitted(false);
                                }}
                            >
                                <i className="bi bi-arrow-counterclockwise me-2"></i>
                                Reset
                            </button>

                        </div>

                        {submitted && (
                            <p className="success-message">
                                Patient registered successfully!
                            </p>
                        )}

                    </form>
                </div>

                <p className="user-registration-footer">
                    Already have an account? <a href="/login">Login here</a>
                </p>

            </div>
        </div>
    )
}

export default UserRegister
