const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const Staff = require("../models/Staff");
const AccountOTP = require("../models/AccountOTP");

const transporter = require("../config/emailConfig");


// Identify account model
const getAccountModel = (role) => {

    const models = {
        doctor: Doctor,
        patient: Patient,
        staff: Staff
    };

    return models[role];
};


// Forgot Password - Send OTP
const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;
        const { role } = req.params;

        const Account = getAccountModel(role);

        if (!Account) {
            return res.status(400).json({
                success: false,
                message: "Invalid account role"
            });
        }

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const account = await Account.findOne({
            email: normalizedEmail
        });

        if (!account || account.isActive === false) {
            return res.status(404).json({
                success: false,
                message: "Account not found or inactive"
            });
        }

        // Generate six-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP
        const hashedOTP = await bcrypt.hash(otp, 10);

        // OTP expires after 5 minutes
        const otpExpiresAt = new Date(
            Date.now() + 5 * 60 * 1000
        );

        await AccountOTP.findOneAndUpdate(
            {
                email: normalizedEmail,
                role
            },
            {
                email: normalizedEmail,
                role,
                otp: hashedOTP,
                otpExpiresAt,
                isVerified: false,
                resetToken: null,
                resetTokenExpiresAt: null
            },
            {
                upsert: true,
                new: true,
                runValidators: true
            }
        );

        // Send OTP through email
        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: normalizedEmail,

            subject: "XIONS Password Reset OTP",

            html: `
                <h2>XIONS Healthcare</h2>

                <p>Your password reset OTP is:</p>

                <h1>${otp}</h1>

                <p>This OTP expires in 5 minutes.</p>

                <p>If you did not request this, please ignore this email.</p>
            `
        });

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {

        console.error("Forgot Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send OTP"
        });
    }
};


// Verify OTP
const verifyOtp = async (req, res) => {

    try {

        const { email, otp } = req.body;
        const { role } = req.params;

        const Account = getAccountModel(role);

        if (!Account) {
            return res.status(400).json({
                success: false,
                message: "Invalid account role"
            });
        }

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            });
        }

        if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP format"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const otpRecord = await AccountOTP.findOne({
            email: normalizedEmail,
            role
        });

        if (!otpRecord) {
            return res.status(404).json({
                success: false,
                message: "OTP request not found"
            });
        }

        // Check OTP expiry
        if (otpRecord.otpExpiresAt <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired"
            });
        }

        // Compare entered OTP with hashed OTP
        const isMatch = await bcrypt.compare(
            otp,
            otpRecord.otp
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Incorrect OTP"
            });
        }

        // Generate temporary reset token
        const resetToken = jwt.sign(
            {
                email: normalizedEmail,
                role,
                purpose: "password-reset"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "10m"
            }
        );

        // Hash token before storing
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        otpRecord.isVerified = true;

        otpRecord.resetToken = hashedToken;

        otpRecord.resetTokenExpiresAt = new Date(
            Date.now() + 10 * 60 * 1000
        );

        await otpRecord.save();

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully",
            resetToken
        });

    } catch (error) {

        console.error("OTP Verification Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to verify OTP"
        });
    }
};


// Reset Password
const resetPassword = async (req, res) => {

    try {

        const {
            email,
            resetToken,
            newPassword,
            confirmPassword
        } = req.body;

        const { role } = req.params;

        const Account = getAccountModel(role);

        if (!Account) {
            return res.status(400).json({
                success: false,
                message: "Invalid account role"
            });
        }

        if (
            !email ||
            !resetToken ||
            !newPassword ||
            !confirmPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Verify JWT
        let decoded;

        try {

            decoded = jwt.verify(
                resetToken,
                process.env.JWT_SECRET
            );

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: "Invalid or expired reset token"
            });
        }

        // Check token details
        if (
            decoded.email !== normalizedEmail ||
            decoded.role !== role ||
            decoded.purpose !== "password-reset"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid reset authorization"
            });
        }

        // Hash the received reset token
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        const otpRecord = await AccountOTP.findOne({
            email: normalizedEmail,
            role,
            isVerified: true,
            resetToken: hashedToken
        });

        if (!otpRecord) {
            return res.status(401).json({
                success: false,
                message: "Password reset session not found"
            });
        }

        // Check reset token expiry
        if (
            !otpRecord.resetTokenExpiresAt ||
            otpRecord.resetTokenExpiresAt <= new Date()
        ) {
            return res.status(401).json({
                success: false,
                message: "Reset session has expired"
            });
        }

        const account = await Account.findOne({
            email: normalizedEmail
        });

        if (!account) {
            return res.status(404).json({
                success: false,
                message: "Account not found"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(
            newPassword,
            12
        );

        account.password = hashedPassword;

        await account.save();

        // Delete recovery record after successful reset
        await AccountOTP.deleteOne({
            _id: otpRecord._id
        });

        return res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });

    } catch (error) {

        console.error("Reset Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reset password"
        });
    }
};


// Export controller functions
module.exports = {
    forgotPassword,
    verifyOtp,
    resetPassword
};