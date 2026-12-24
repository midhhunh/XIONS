import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "../Hospital/HospitalVerifyOtp.css";
import axios from 'axios';

function HospitalVerifyOtp() {
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            alert("Email not found. Please request a new OTP.");
            navigate("/hospital/forgot-password");
            return;
        }

        if (otp.length !== 6) {
            alert("Please enter a valid 6-digit OTP");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:1001/api/hospital/verify-otp",
                {
                    adminEmail: email,
                    otp: otp
                }
            );
            if (response.data.success) {
                alert(response.data.message);
                navigate("/hospital/reset-password", {
                    state: {
                        resetToken: response.data.resetToken
                    }
                });
            }
        } catch (error) {
            console.log("OTP Verification Error:", error);
            alert(
                error.response?.data?.message || "OTP verification failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="hospital-otp-page">

            <div className="hospital-otp-card">

                <div className="otp-icon">
                    <i className="bi bi-shield-lock-fill"></i>
                </div>

                <h2>Verify Your Identity</h2>

                <p>
                    We've sent a 6-digit verification code to your
                    registered hospital administrator email.
                </p>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="otp">Enter Verification Code</label>

                    <input
                        type="text"
                        id="otp"
                        name="otp"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) =>
                            setOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                        }
                        maxLength={6}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Verifying OTP..." : "Verify OTP"}

                        {!loading && (
                            <i className="bi bi-arrow-right ms-2"></i>
                        )}
                    </button>

                </form>

                <div className="otp-resend">
                    Didn't receive the code?
                    <button type="button" disabled>
                        Resend OTP
                    </button>
                </div>

                <Link to="/hospital-login" className="otp-back">
                    <i className="bi bi-arrow-left"></i>
                    Back to Login
                </Link>

            </div>

        </div>
    )
}

export default HospitalVerifyOtp
