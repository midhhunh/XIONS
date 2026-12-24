const express=require("express");
const router=express.Router();

const upload=require("../middleware/doctorUpload");
const {registerDoctor,getAllDoctors,getPendingDoctors,approveDoctor,rejectDoctor}=require("../controllers/doctorController");
const hospitalSessionAuth = require("../middleware/hospitalSessionAuth");

// Doctor Registration Route
router.post("/register",upload.fields([
    {name:"profilePhoto",maxCount:1},
    {name:"qualificationCertificates",maxCount:5}
]),
registerDoctor
);

// HOSPITAL ADMIN: GET PENDING DOCTORS
router.get("/admin/pending",hospitalSessionAuth,getPendingDoctors);

// HOSPITAL ADMIN: APPROVE DOCTOR
router.patch("/admin/:doctorId/approve",hospitalSessionAuth,approveDoctor);

// HOSPITAL ADMIN: REJECT DOCTOR
router.patch("/admin/:doctorId/reject",hospitalSessionAuth,rejectDoctor);

//get all doctors
router.get("/admin/all",hospitalSessionAuth,getAllDoctors)

module.exports=router;