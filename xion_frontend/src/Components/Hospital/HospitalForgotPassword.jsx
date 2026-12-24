import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import "../Hospital/HospitalForgotPassword.css";
import axios from 'axios';

function HospitalForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const response = await axios.post(
                "http://localhost:1001/api/hospital/forgot-password",
                {
                    adminEmail: email
                }
            );
            if (response.data.success) {
                alert(response.data.message);
                navigate("/hospital/verify-otp", {
                    state: {
                        email: email
                    }
                });
            }
        } catch (error) {
            alert(error.response?.data?.message || "Unable to send otp. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hospital-forgot-page">

            <div className="hospital-forgot-card">

                <Link to="/hospital-login" className="hospital-forgot-back">
                    <i className="bi bi-arrow-left"></i>
                    Back to Login
                </Link>

                <div className="hospital-forgot-icon">
                    <i className="bi bi-shield-lock"></i>
                </div>

                <span className="hospital-forgot-subtitle">
                    ACCOUNT RECOVERY
                </span>

                <h2>Forgot Password?</h2>

                <p className="hospital-forgot-description">
                    Don't worry! Enter your registered hospital administrator
                    email address. We'll help you reset your password.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="hospital-forgot-field">

                        <label>Administrator Email Address</label>

                        <div className="hospital-forgot-input">

                            <i className="bi bi-envelope"></i>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your registered email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="hospital-forgot-submit"
                        disabled={loading}
                    >
                        {loading ? "Sending OTP..." : "Send Verification Code"}

                        {!loading && (
                            <i className="bi bi-arrow-right"></i>
                        )}
                    </button>

                </form>

                <div className="hospital-forgot-security">
                    <i className="bi bi-shield-check"></i>
                    Your account information is protected and secure.
                </div>

                <div className="hospital-forgot-footer">
                    XIONS <span>HEALTHCARE & WELLNESS</span>
                </div>

            </div>

        </div>
    )
}

export default HospitalForgotPassword;
