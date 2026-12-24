import React, { use, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom';
import "./ForgotPassword.css";
import axios from 'axios';

function ForgotPassword() {
    const [searchParams] = useSearchParams();

    const urlRole = searchParams.get("role");

    const validRoles = ["doctor", "patient", "staff"];



    const [password, setPassword] = useState({
        newPassword: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState({
        newPassword: false,
        confirmPassword: false
    });

    const [step, setStep] = useState(1);

    const [otp, setOtp] = useState("");
    const [resetToken, setResetToken] = useState("");

    const [error, setError] = useState({});
    const [otpError, setOtpError] = useState("");
    const [passwordError, setPasswordError] = useState({});
    const [serverError, setServerError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        role: validRoles.includes(urlRole) ? urlRole : "patient",
        email: ""
    });

    // Common API URL
    const API_URL = "http://localhost:1001/api/recovery";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setError(prev => ({
            ...prev,
            [name]: ""
        }));

        setServerError("");
    };

    const validation = () => {
        const newError = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!form.role || !validRoles.includes(form.role)) {
            newError.role = "Please select a valid account role";
        }
        if (!form.email.trim()) {
            newError.email = "Email address is required";
        } else if (!emailRegex.test(form.email)) {
            newError.email = "Please enter a valid email address";
        }
        setError(newError);

        return Object.keys(newError).length === 0;
    };

    // STEP 1: Send OTP
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validation()) return;

        setLoading(true);
        setServerError("");
        setSuccessMessage("");

        try {
            const response = await axios.post(
                `${API_URL}/${form.role}/forgot-password`,
                {
                    email: form.email.trim().toLowerCase()
                }
            );
            if (response.data.success) {
                setStep(2);
                setSuccessMessage(response.data.message);
            }
        } catch (err) {
            setServerError(
                err.response?.data?.message ||
                "Unable to send OTP. Please try again."
            );
        } finally {
            setLoading(false);
        }

    };

    // STEP 2: Verify OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        if (!otp.trim()) {
            setOtpError("Please enter the OTP");
            return;
        }
        if (!/^\d{6}$/.test(otp)) {
            setOtpError("OTP must contain exactly 6 digits");
            return;
        }
        setLoading(true);
        setOtpError("");
        setServerError("");

        try {
            const response = await axios.post(
                `${API_URL}/${form.role}/verify-otp`,
                {
                    email: form.email.trim().toLowerCase(),
                    otp: otp
                }
            );
            if (response.data.success) {
                setResetToken(response.data.resetToken);

                setStep(3);
                setSuccessMessage("");
            }
        } catch (err) {
            setServerError(
                err.response?.data?.message ||
                "OTP Verification failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Handle password changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPassword(prev => ({
            ...prev,
            [name]: value
        }));

        setPasswordError(prev => ({
            ...prev,
            [name]: ""
        }));
        setServerError("");
    };

    // Validate new password
    const validatePassword = () => {
        const newError = {};
        if (!password.newPassword.trim()) {
            newError.newPassword = "New password is required";
        } else if (password.newPassword.length < 8) {
            newError.newPassword = "Password must contain at least 8 characters";
        }

        if (!password.confirmPassword.trim()) {
            newError.confirmPassword = "Please confirm your password";
        } else if (password.newPassword !== password.confirmPassword) {
            newError.confirmPassword = "Password do not match";
        }

        setPasswordError(newError);

        return Object.keys(newError).length === 0;
    };

    // STEP 3: Reset password
    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (!validatePassword()) return;

        setLoading(true);
        setServerError("");

        try {
            const response = await axios.post(
                `${API_URL}/${form.role}/reset-password`,
                {
                    email: form.email.trim().toLowerCase(),
                    resetToken: resetToken,
                    newPassword: password.newPassword,
                    confirmPassword: password.confirmPassword
                }
            );
            if (response.data.success) {
                setStep(4);
                setPassword({
                    newPassword: "",
                    confirmPassword: ""
                });
                setSuccessMessage(response.data.message);
            }
        } catch (err) {
            setServerError(
                err.response?.data?.message ||
                "Password reset failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="xions-login-page">

            <div className="login-background-shape login-shape-one"></div>
            <div className="login-background-shape login-shape-two"></div>

            <div className="login-main-container">

                {/* LEFT SIDE */}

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
                                ACCOUNT RECOVERY
                            </span>

                            <h1>
                                Your Account.
                                <br />
                                <span>Your Control.</span>
                            </h1>

                            <p>
                                Recover access to your XIONS account
                                through our secure password recovery process.
                            </p>

                        </div>

                        <div className="login-feature-list">

                            <div className="login-feature-item">
                                <i className="bi bi-shield-check"></i>
                                <span>Secure Account Recovery</span>
                            </div>

                            <div className="login-feature-item">
                                <i className="bi bi-envelope-check"></i>
                                <span>Email OTP Verification</span>
                            </div>

                            <div className="login-feature-item">
                                <i className="bi bi-lock"></i>
                                <span>Protected Password Reset</span>
                            </div>

                        </div>

                    </div>

                    <div className="login-brand-footer">
                        <span>© 2026 XIONS Healthcare.</span>
                        <span>Care Beyond Expectations.</span>
                    </div>

                </div>

                {/* RIGHT SIDE */}

                <div className="login-form-section">

                    <div className="login-form-container">

                        <div className="login-mobile-logo">
                            <i className="bi bi-heart-pulse-fill"></i>
                            <span>XIONS</span>
                        </div>

                        {/* SERVER ERROR */}

                        {serverError && (
                            <div className="alert alert-danger">
                                {serverError}
                            </div>
                        )}

                        {/* STEP 1: SEND OTP */}

                        {step === 1 && (

                            <form
                                className="xions-login-form"
                                onSubmit={handleSubmit}
                                noValidate
                            >

                                <div className="login-heading">

                                    <span className="login-welcome-label">
                                        PASSWORD RECOVERY
                                    </span>

                                    <h2>Forgot Password?</h2>

                                    <p>
                                        Enter your registered email address
                                        to recover your account.
                                    </p>

                                </div>

                                <div className="login-input-group">

                                    <label htmlFor="role">
                                        Account Type
                                    </label>

                                    <div className="login-input-wrapper">

                                        <i className="bi bi-person-badge"></i>

                                        <select
                                            name="role"
                                            id="role"
                                            value={form.role}
                                            onChange={handleChange}
                                        >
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

                                        <i className="bi bi-chevron-down login-select-arrow"></i>

                                    </div>

                                    {error.role && (
                                        <small className="error-text">
                                            {error.role}
                                        </small>
                                    )}

                                </div>

                                <div className="login-input-group">

                                    <label htmlFor="email">
                                        Registered Email Address
                                    </label>

                                    <div className="login-input-wrapper">

                                        <i className="bi bi-envelope"></i>

                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            placeholder="Enter your registered email"
                                            value={form.email}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    {error.email && (
                                        <small className="error-text">
                                            {error.email}
                                        </small>
                                    )}

                                </div>

                                <button
                                    type="submit"
                                    className="login-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? "Sending OTP..." : "Send OTP"}

                                    {!loading && (
                                        <i className="bi bi-arrow-right"></i>
                                    )}
                                </button>

                                <div className="login-register-section">

                                    <p>Remember your password?</p>

                                    <div className="login-register-links">
                                        <Link to="/login">
                                            Back to Login
                                        </Link>
                                    </div>

                                </div>

                            </form>
                        )}

                        {/* STEP 2: VERIFY OTP */}

                        {step === 2 && (

                            <form
                                className="xions-login-form otp-verification-form"
                                onSubmit={handleVerifyOtp}
                                noValidate
                            >

                                <div className="login-heading">

                                    <span className="login-welcome-label">
                                        OTP VERIFICATION
                                    </span>

                                    <h2>Verify Your Email</h2>

                                    <p>
                                        Enter the 6-digit verification code sent
                                        to your registered email address.
                                    </p>

                                </div>

                                <div className="login-input-group">

                                    <label htmlFor="otp">
                                        Enter OTP
                                    </label>

                                    <div className="login-input-wrapper">

                                        <i className="bi bi-shield-lock"></i>

                                        <input
                                            type="text"
                                            id="otp"
                                            name="otp"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            maxLength={6}
                                            inputMode="numeric"
                                            onChange={(e) => {
                                                setOtp(
                                                    e.target.value.replace(/\D/g, "")
                                                );
                                                setOtpError("");
                                                setServerError("");
                                            }}
                                        />

                                    </div>

                                    {otpError && (
                                        <small className="error-text">
                                            {otpError}
                                        </small>
                                    )}

                                </div>

                                <button
                                    type="submit"
                                    className="login-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? "Verifying..." : "Verify OTP"}

                                    {!loading && (
                                        <i className="bi bi-arrow-right"></i>
                                    )}
                                </button>

                                <div className="login-register-section">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(1);
                                            setOtp("");
                                            setServerError("");
                                        }}
                                    >
                                        Back
                                    </button>

                                </div>

                            </form>
                        )}

                        {/* STEP 3: RESET PASSWORD */}

                        {step === 3 && (

                            <form
                                className="xions-login-form reset-password-form"
                                onSubmit={handleResetPassword}
                                noValidate
                            >

                                <div className="login-heading">

                                    <span className="login-welcome-label">
                                        CREATE NEW PASSWORD
                                    </span>

                                    <h2>Reset Password</h2>

                                    <p>
                                        Create a strong new password to secure
                                        your XIONS account.
                                    </p>

                                </div>

                                {/* NEW PASSWORD */}

                                <div className="login-input-group">

                                    <label htmlFor="newPassword">
                                        New Password
                                    </label>

                                    <div className="login-input-wrapper">

                                        <i className="bi bi-lock"></i>

                                        <input
                                            type={
                                                showPassword.newPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            id="newPassword"
                                            name="newPassword"
                                            placeholder="Enter new password"
                                            value={password.newPassword}
                                            onChange={handlePasswordChange}
                                        />

                                        <i
                                            className={`bi ${showPassword.newPassword
                                                    ? "bi-eye-slash"
                                                    : "bi-eye"
                                                } password-toggle`}
                                            onClick={() =>
                                                setShowPassword(prev => ({
                                                    ...prev,
                                                    newPassword: !prev.newPassword
                                                }))
                                            }
                                        ></i>

                                    </div>

                                    {passwordError.newPassword && (
                                        <small className="error-text">
                                            {passwordError.newPassword}
                                        </small>
                                    )}

                                </div>

                                {/* CONFIRM PASSWORD */}

                                <div className="login-input-group">

                                    <label htmlFor="confirmPassword">
                                        Confirm Password
                                    </label>

                                    <div className="login-input-wrapper">

                                        <i className="bi bi-shield-lock"></i>

                                        <input
                                            type={
                                                showPassword.confirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            placeholder="Confirm new password"
                                            value={password.confirmPassword}
                                            onChange={handlePasswordChange}
                                        />

                                        <i
                                            className={`bi ${showPassword.confirmPassword
                                                    ? "bi-eye-slash"
                                                    : "bi-eye"
                                                } password-toggle`}
                                            onClick={() =>
                                                setShowPassword(prev => ({
                                                    ...prev,
                                                    confirmPassword: !prev.confirmPassword
                                                }))
                                            }
                                        ></i>

                                    </div>

                                    {passwordError.confirmPassword && (
                                        <small className="error-text">
                                            {passwordError.confirmPassword}
                                        </small>
                                    )}

                                </div>

                                <div className="password-requirement">
                                    <i className="bi bi-shield-check"></i>
                                    <span>
                                        Password must contain at least 8 characters.
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    className="login-submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? "Resetting Password..." : "Reset Password"}

                                    {!loading && (
                                        <i className="bi bi-arrow-right"></i>
                                    )}
                                </button>

                                <div className="login-register-section">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(2);
                                            setServerError("");
                                        }}
                                    >
                                        <i className="bi bi-arrow-left"></i>
                                        Back to OTP Verification
                                    </button>

                                </div>

                            </form>
                        )}

                        {/* STEP 4: SUCCESS */}

                        {step === 4 && (

                            <div className="reset-success-container">

                                <div className="reset-success-icon">
                                    <i className="bi bi-check-lg"></i>
                                </div>

                                <span className="login-welcome-label">
                                    PASSWORD UPDATED
                                </span>

                                <h2>Password Reset Successful!</h2>

                                <p>
                                    Your password has been successfully reset.
                                    You can now log in using your new password.
                                </p>

                                <Link
                                    to="/login"
                                    className="login-submit-btn reset-success-btn"
                                >
                                    Continue to Login
                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                            </div>
                        )}

                        <div className="login-security-note">

                            <i className="bi bi-shield-lock-fill"></i>

                            <span>
                                Your account recovery information is protected.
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

export default ForgotPassword