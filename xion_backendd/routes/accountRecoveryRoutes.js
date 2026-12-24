const express=require("express")
const router=express.Router();

const {
    forgotPassword,
    verifyOtp,
    resetPassword
}=require("../controllers/accountRecoveryController");

// Send OTP
router.post("/:role/forgot-password",forgotPassword);

// Verify OTP
router.post("/:role/verify-otp",verifyOtp);

// Reset Password
router.post("/:role/reset-password",resetPassword);

module.exports=router;