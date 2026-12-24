import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "../Hospital/HospitalResetPassword.css";
import axios from 'axios';

function HospitalResetPassword() {
    const navigate = useNavigate();
    const location = useLocation();

    const resetToken = location.state?.resetToken;

    const [passwordData, setPasswordData] = useState({
        newPassword: "",
        confirmPassword: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { newPassword, confirmPassword } = passwordData;

        if (!resetToken) {
            alert("Reset Authorization token  is missing. Please verify your OTP again.");
            navigate("/hospital/forgot-password");
            return;
        }

        if (newPassword.length < 8) {
            alert("Password must contain at least 8 characters");
            return;
        };
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
            return;
        };

        try {
            setLoading(true);
            const response = await axios.post(
                "http://localhost:1001/api/hospital/reset-password",
                {
                    newPassword,
                    confirmPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${resetToken}`
                    }
                }
            );
            if (response.data.success) {
                alert(response.data.message);
                navigate("/hospital-login", {
                    replace: true
                });
            }
        } catch (error) {
            console.log("Reset Password Error:", error);
            alert(
                error.response?.data?.message || "Unable to reset password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="hospital-reset-page">

            <div className="hospital-reset-card">

                <div className="reset-icon">
                    <i className="bi bi-lock-fill"></i>
                </div>

                <h2>Create New Password</h2>

                <p>
                    Create a strong password for your hospital
                    administrator account.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="reset-input-group">
                        <label htmlFor="newPassword">New Password</label>

                        <input
                            type={showPassword ? "text" : "password"}
                            id="newPassword"
                            name="newPassword"
                            placeholder="Enter new password"
                            value={passwordData.newPassword}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="reset-input-group">
                        <label htmlFor="confirmPassword">
                            Confirm New Password
                        </label>

                        <input
                            type={showPassword ? "text" : "password"}
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Confirm new password"
                            value={passwordData.confirmPassword}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="reset-show-password">
                        <input
                            type="checkbox"
                            id="showPassword"
                            checked={showPassword}
                            onChange={() => setShowPassword(!showPassword)}
                        />

                        <label htmlFor="showPassword">
                            Show Password
                        </label>
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Resetting Password..." : "Reset Password"}

                        {!loading && (
                            <i className="bi bi-arrow-right ms-2"></i>
                        )}
                    </button>

                </form>

                <Link to="/hospital-login" className="reset-back">
                    <i className="bi bi-arrow-left"></i>
                    Back to Login
                </Link>

            </div>

        </div>
    )
}

export default HospitalResetPassword
