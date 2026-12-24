import React, { useState } from 'react'
import "./Login.css"
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        role: "patient",
        email: "",
        password: "",
        remember: false
    });
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState("");
    const [error, setError] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
        setError(prev => ({
            ...prev,
            [name]: ""
        }));
        setSubmitted(false);
    }

    const validation = () => {
        const newError = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!form.role.trim()) {
            newError.role = "Please select your login role";
        }

        if (!form.email.trim()) {
            newError.email = "Email address is required";
        } else if (!emailRegex.test(form.email)) {
            newError.email = "Please enter valid email address";
        }

        if (!form.password.trim()) {
            newError.password = "Password is required";
        }

        setError(newError);

        return Object.keys(newError).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validation()) {
            return;
        }
        try {
            setLoading(true);
            setServerError("");

            const response = await axios.post(
                "http://localhost:1001/api/auth/login",
                {
                    role: form.role,
                    email: form.email,
                    password: form.password,
                    remember: form.remember
                },
                {
                    withCredentials: true
                }
            );
            if (response.data.success) {
                switch (response.data.role) {

                    case "doctor":
                        navigate("/doctor-dashboard");
                        break;

                    case "patient":
                        navigate("/patient-dashboard");
                        break;

                    case "staff":
                        navigate("/staff-dashboard");
                        break;

                    default:
                        setServerError("Invalid login role")
                }
            }
        }catch(error){
            setServerError(
                error.response?.data?.message ||
                "Unable to login. Please try again."
            );
        }finally{
            setLoading(false);
        }
    };
    return (
        <div className="xions-login-page">

            <div className="login-background-shape login-shape-one"></div>
            <div className="login-background-shape login-shape-two"></div>

            <div className="login-main-container">

                {/* Left Side - Branding */}
                <div className="login-brand-section">

                    <div className="login-brand-content">

                        <div className="login-logo">
                            <i className="bi bi-heart-pulse-fill"></i>
                            <span>XIONS</span>
                        </div>

                        <span className="login-brand-tagline">
                            HEALTHCARE & WELLNESS
                        </span>

                        <div className="login-brand-message">
                            <span className="login-small-label">
                                WELCOME TO XIONS
                            </span>

                            <h1>
                                Your Health.
                                <br />
                                Our <span>Priority.</span>
                            </h1>

                            <p>
                                Experience smarter healthcare management
                                with trusted professionals, personalized
                                care, and seamless medical services.
                            </p>
                        </div>

                        <div className="login-feature-list">

                            <div className="login-feature-item">
                                <i className="bi bi-shield-check"></i>
                                <span>Secure Healthcare Platform</span>
                            </div>

                            <div className="login-feature-item">
                                <i className="bi bi-person-check"></i>
                                <span>Trusted Medical Professionals</span>
                            </div>

                            <div className="login-feature-item">
                                <i className="bi bi-heart-pulse"></i>
                                <span>Complete Patient Care</span>
                            </div>

                        </div>

                    </div>

                    <div className="login-brand-footer">
                        <span>© 2026 XIONS Healthcare.</span>
                        <span>Care Beyond Expectations.</span>
                    </div>

                </div>


                {/* Right Side - Login Form */}
                <div className="login-form-section">

                    <div className="login-form-container">

                        <div className="login-mobile-logo">
                            <i className="bi bi-heart-pulse-fill"></i>
                            <span>XIONS</span>
                        </div>

                        <div className="login-heading">
                            <span className="login-welcome-label">
                                ACCOUNT ACCESS
                            </span>

                            <h2>Welcome Back!</h2>

                            <p>
                                Sign in to continue to your XIONS account.
                            </p>
                        </div>


                        <form className="xions-login-form" onSubmit={handleSubmit} onChange={handleChange} noValidate>

                            {/* Role Selection */}
                            <div className="login-input-group">
                                <label htmlFor="role">
                                    Login As
                                </label>

                                <div className="login-input-wrapper">
                                    <i className="bi bi-person-badge"></i>

                                    <select
                                        name="role"
                                        id="role"
                                        defaultValue=""
                                        required
                                        value={form.role}
                                    >
                                        {/* <option value="" disabled>
                                            Select your role
                                        </option> */}

                                        <option value="doctor">
                                            Doctor
                                        </option>

                                        <option value="patient">
                                            Patient
                                        </option>

                                        <option value="staff">
                                            Hospital Staff
                                        </option>
                                    </select>
                                    {error.role && (<small className="error-text">{error.role}</small>)}

                                    <i className="bi bi-chevron-down login-select-arrow"></i>
                                </div>
                            </div>


                            {/* Email */}
                            <div className="login-input-group">
                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <div className="login-input-wrapper">
                                    <i className="bi bi-envelope"></i>

                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        placeholder="Enter your email address"
                                        required
                                        value={form.email}
                                    />
                                    {error.email && (<small className="error-text">{error.email}</small>)}
                                </div>
                            </div>


                            {/* Password */}
                            <div className="login-input-group">
                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="login-input-wrapper">
                                    <i className="bi bi-lock"></i>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        id="password"
                                        placeholder="Enter your password"
                                        required
                                        value={form.password}
                                    />
                                    {error.password && (<small className="error-text">{error.password}</small>)}

                                    <i className="bi bi-eye login-password-icon"
                                        onClick={() => setShowPassword(!showPassword)}
                                    ></i>
                                </div>
                            </div>


                            {/* Remember and Forgot Password */}
                            <div className="login-options">

                                <label className="login-remember">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={form.remember}
                                    />

                                    <span>Remember me</span>
                                </label>

                                <Link to="/forgot-password">
                                    Forgot password
                                </Link>

                            </div>

                            {serverError && (
                                <small className="error-text">
                                    {serverError}
                                </small>
                            )}
                            {/* Login Button */}
                            <button
                                type="submit"
                                className="login-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Signing In...":"Sign In"}
                                {!loading && (
                                    <i className="bi bi-arrow-right"></i>
                                )}
                            </button>


                            {/* Registration Links */}
                            <div className="login-register-section">

                                <p>
                                    Don't have an account?
                                </p>

                                <div className="login-register-links">
                                    <Link to="/patient-register">
                                        Patient Registration
                                    </Link>

                                    <span>•</span>

                                    <Link to="/hospital-register">
                                        Hospital Registration
                                    </Link>
                                </div>

                            </div>

                        </form>

                        {/* {submitted && (
                                <p className="success-message">
                                    All fields validated successfully!
                                </p>
                            )} */}

                        <div className="login-security-note">
                            <i className="bi bi-shield-lock-fill"></i>
                            <span>
                                Your information is protected with secure access.
                            </span>
                        </div>

                        <div className="login-back-home">
                            <Link to="/">
                                <i className="bi bi-arrow-left"></i>
                                Back to Home
                            </Link>
                        </div>

                    </div>

                </div>

            </div>

        </div>


    )
}

export default Login
