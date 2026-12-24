const express=require("express");
const router=express.Router();

const upload=require("../middleware/staffUpload");
const {registerStaff,getPendingStaff,approveStaff,rejectStaff}=require("../controllers/staffController");
const hospitalSessionAuth=require("../middleware/hospitalSessionAuth");

router.post("/register",upload.fields([
    {name:"profilePhoto",maxCount:1},
    {name:"certificates",maxCount:5},
    {name:"identityProof",maxCount:1}
]),
    registerStaff
);

// HOSPITAL ADMIN: GET PENDING STAFF
router.get("/admin/pending",hospitalSessionAuth,getPendingStaff);

// HOSPITAL ADMIN: APPROVE STAFF
router.patch("/admin/:staffId/approve",hospitalSessionAuth,approveStaff);

// HOSPITAL ADMIN: REJECT STAFF
router.patch("/admin/:staffId/reject",hospitalSessionAuth,rejectStaff);

module.exports=router;