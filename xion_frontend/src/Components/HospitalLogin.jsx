import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import "./HospitalLogin.css"
import axios from 'axios';

function HospitalLogin() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setError(prev => ({
            ...prev,
            [name]: "",
            server: ""
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!form.email.trim()) {
            newErrors.email = "Hospital email is required";
        }

        if (!form.password.trim()) {
            newErrors.password = "Password is required";
        }

        setError(newErrors);

        if (Object.keys(newErrors).length !== 0) {
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:1001/api/hospital/login",
                {
                    adminEmail: form.email.trim(),
                    password: form.password
                },
                {
                    withCredentials: true
                }
            );

            if (response.data.success) {

                console.log("Complete Login Response:", response.data);
                console.log("Hospital Object:", response.data.hospital);
                console.log("Hospital ID:", response.data.hospital?.id);
                console.log("Hospital MongoDB ID:", response.data.hospital?._id);

                localStorage.setItem(
                    "hospitalDetails",
                    JSON.stringify(response.data.hospital)
                );

                console.log(
                    "Saved Hospital Details:",
                    JSON.parse(localStorage.getItem("hospitalDetails"))
                );

                alert(response.data.message);

                navigate("/hospital-dashboard", {
                    replace: true
                });

                // Store hospital details only
                localStorage.setItem(
                    "hospitalDetails",
                    JSON.stringify(response.data.hospital)
                );

                alert(response.data.message);

                navigate("/hospital-dashboard", {
                    replace: true
                });
            }

        } catch (error) {
            console.log("Hospital Login Error:", error);

            setError({
                server:
                    error.response?.data?.message ||
                    "Unable to login. Please try again."
            });

        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="xions-login-page">

            <div className="login-background-shape shape-one"></div>
            <div className="login-background-shape shape-two"></div>
            <div className="login-background-shape shape-three"></div>

            <div className="xions-login-wrapper">

                {/* LEFT SIDE */}

                <div className="login-visual-section">

                    <div className="login-brand">
                        <div className="login-brand-icon">
                            <i className="bi bi-heart-pulse-fill"></i>
                        </div>

                        <div>
                            <h2>XIONS</h2>
                            <span>HEALTHCARE & WELLNESS</span>
                        </div>
                    </div>

                    <div className="login-visual-content">

                        <span className="visual-tag">
                            <i className="bi bi-shield-check"></i>
                            HOSPITAL ADMINISTRATION
                        </span>

                        <h1>
                            Managing Healthcare.
                            <span> Empowering Lives.</span>
                        </h1>

                        <p>
                            Your hospital management journey starts here.
                            Access your hospital dashboard and manage
                            healthcare operations from one secure platform.
                        </p>

                        <div className="visual-features">

                            <div className="visual-feature">
                                <div className="feature-icon">
                                    <i className="bi bi-hospital"></i>
                                </div>

                                <div>
                                    <h5>Hospital Management</h5>
                                    <p>Manage your hospital operations.</p>
                                </div>
                            </div>

                            <div className="visual-feature">
                                <div className="feature-icon">
                                    <i className="bi bi-people"></i>
                                </div>

                                <div>
                                    <h5>Staff & Doctor Management</h5>
                                    <p>Manage your healthcare professionals.</p>
                                </div>
                            </div>

                            <div className="visual-feature">
                                <div className="feature-icon">
                                    <i className="bi bi-shield-lock"></i>
                                </div>

                                <div>
                                    <h5>Secure Administration</h5>
                                    <p>Access your hospital data securely.</p>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="login-visual-footer">
                        <span>© 2026 XIONS Healthcare & Wellness</span>
                        <span>Care Beyond Expectations</span>
                    </div>

                </div>


                {/* RIGHT SIDE */}

                <div className="login-form-section">

                    <div className="login-form-card">

                        <div className="mobile-login-brand">
                            <div className="login-brand-icon">
                                <i className="bi bi-heart-pulse-fill"></i>
                            </div>
                            <h2>XIONS</h2>
                        </div>

                        <div className="login-welcome">

                            <span className="login-overline">
                                WELCOME BACK
                            </span>

                            <h2>Hospital Admin Login</h2>

                            <p>
                                Sign in to access your hospital management dashboard.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit} noValidate>

                            <div className="login-input-group">

                                <label htmlFor="email">
                                    Hospital Email Address
                                </label>

                                <div className="login-input-wrapper">

                                    <i className="bi bi-envelope"></i>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your hospital email"
                                        value={form.email}
                                        onChange={handleChange}
                                    />

                                </div>

                                {error.email && (
                                    <small className="login-error">
                                        {error.email}
                                    </small>
                                )}

                            </div>


                            <div className="login-input-group">

                                <div className="password-label-row">
                                    <label htmlFor="password">
                                        Password
                                    </label>
                                </div>

                                <div className="login-input-wrapper">

                                    <i className="bi bi-lock"></i>

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>

                                </div>

                                {error.password && (
                                    <small className="login-error">
                                        {error.password}
                                    </small>
                                )}

                            </div>

                            {error.server && (
                                <small className="login-error">
                                    {error.server}
                                </small>
                            )}

                            <div className="login-options">

                                <label className="remember-option">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>

                                <Link to="/hospital/forgot-password">
                                    Forgot password?
                                </Link>

                            </div>


                            <button type="submit" className="hospital-login-btn" disabled={loading}>

                                <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>

                                {!loading && (
                                    <i className="bi bi-arrow-right"></i>
                                )}
                            </button>

                        </form>


                        <div className="login-security-note">

                            <i className="bi bi-shield-check"></i>

                            <span>
                                Your hospital account is protected with secure authentication.
                            </span>

                        </div>

                        <div className="login-bottom">

                            <Link to="/" className="login-back-home">
                                <i className="bi bi-arrow-left"></i>
                                Back to Home
                            </Link>

                            <span>Powered by XIONS</span>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default HospitalLogin
