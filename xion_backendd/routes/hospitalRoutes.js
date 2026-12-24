const express=require('express')
const router=express.Router();  

const upload=require("../middleware/Upload");
const {registerHospital,loginHospital,forgotPassword,verifyOtp,resetPassword,logoutHospital}=require("../controllers/hospitalController");
const hospitalAuth=require("../middleware/hospitalAuth");
const hospitalSessionAuth=require("../middleware/hospitalSessionAuth");

//hospital registration route
router.post("/register",upload.fields([
    {name:"hospitalLogo",maxCount:1},
    {name:"licenseDocument",maxCount:1},
    {name:"adminIdentity",maxCount:1},
    {name:"authorizationDocument",maxCount:1}
]),
registerHospital
);

router.post("/login",loginHospital);

router.post("/forgot-password", forgotPassword);

router.post("/verify-otp",verifyOtp);

router.post("/reset-password",resetPassword);

// Verify Hospital Admin session
router.get("/verify-session",hospitalSessionAuth,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"Hospital Session Verified",
        hospitalId:req.hospitalId,
        role:"hospital"
    });
});

router.post("/logout",hospitalSessionAuth,logoutHospital);

module.exports=router;