// const Staff=require("../models/Staff");
// const bcrypt=require("bcryptjs");
// const mongoose=require("mongoose");
// const Hospital = require("../models/Hospital");

// const registerStaff=async (req,res)=>{
//     try{
//         const{
//             hospitalId,
//             fullname,
//             dob,
//             gender,
//             email,
//             mobile,
//             address,
//             qualification,
//             specialization,
//             registrationNumber,
//             experience,
//             joiningDate,
//             employmentType,
//             password,
//             confirmPassword
//         }=req.body;

//         if(
//             !hospitalId ||
//             !fullname ||
//             !dob ||
//             !gender ||
//             !email ||
//             !mobile ||
//             !address ||
//             !qualification ||
//             experience===undefined ||
//             experience==="" ||
//             !joiningDate ||
//             !employmentType ||
//             !password ||
//             !confirmPassword 
//         ){
//             return res.status(400).json({
//                 success:false,
//                 message:"All required fields must be provided"
//             });
//         }

//         if(!/^[6-9]\d{9}$/.test(mobile.trim())){
//             return res.status(400).json({
//                 success:false,
//                 message:"Invalid mobile number"
//             });
//         }

//         if(!Number.isInteger(Number(experience)) ||
        
//         Number(experience) < 0 ||
//         Number(experience) > 60){
//             return res.status(400).json({
//                 success:false,
//                 message:"Experience must be between 0 and 60"
//             });
//         }
            
//         // Validate Hospital ID
//         if(!mongoose.Types.ObjectId.isValid(hospitalId)){
//             return res.status(400).json({
//                 success:false,
//                 message:"Invalid hospital ID"
//             });
//         }

//         //find hospital
//         const hospital=await Hospital.findById(hospitalId);

//         if(!hospital){
//             return res.status(404).json({
//                 success:false,
//                 message:"Hospital not found"
//             });
//         }

//         //check hospital status
//         if(!hospital.isActive || !hospital.isVerified){
//             return res.status(403).json({
//                 success:false,
//                 message:"Hospital is not active or verified"
//             });
//         }

//         //check duplicate staff records
//         const normalizedEmail=email.trim().toLowerCase();
//         const existingStaff=await Staff.findOne({
//             email:normalizedEmail
//         });

//         if(existingStaff){
//             return res.status(409).json({
//                 success:false,
//                 message:"Staff email already exists"
//             });
//         }

//         const profilePhoto=req.files?.profilePhoto?.[0]?.filename;
//         const certificates=req.files?.certificates?.map(
//             file=>file.filename
//         ) || [];
//         const identityProof=req.files?.identityProof?.[0]?.filename;

//         if(!profilePhoto){
//             return res.status(400).json({
//                 success:false,
//                 message:"Staff profile photo is required"
//             });
//         }

//         if(certificates.length===0){
//             return res.status(400).json({
//                 success:false,
//                 message:"At least one certificate is required"
//             });
//         }

//         if(!identityProof){
//             return res.status(400).json({
//                 success:false,
//                 message:"Identity proof is required"
//             });
//         }

//         if(password !== confirmPassword){
//             return res.status(400).json({
//                 success:false,
//                 message:"Password do not match"
//             });
//         }

//         const hashedPassword=await bcrypt.hash(password, 12);

//         const newStaff=new Staff({
//             hospitalId,
//             fullname:fullname.trim(),
//             dob,
//             gender,
//             email:normalizedEmail,
//             mobile:mobile.trim(),
//             address:address.trim(),
//             qualification:qualification.trim(),
//             specialization:specialization?.trim() || "",
//             registrationNumber:registrationNumber?.trim() || "",
//             experience:Number(experience),
//             joiningDate,
//             employmentType,
//             password:hashedPassword,
//             profilePhoto,
//             certificates,
//             identityProof
//         });

//         await newStaff.save();

//         return res.status(201).json({
//             success:true,
//             message:"Staff registered Successfully",
//             staffId:newStaff._id
//         });

//     }catch(error){
//         console.error("Staff Registration Error :" ,error);

//         if(error.code===11000){
//             return res.status(409).json({
//                 success:false,
//                 message:"Staff email  already exists"
//             });
//         }

//         if(error.name==="ValidationError"){
//             return res.status(400).json({
//                 success:false,
//                 message:error.message
//             });
//         }

//         if(error.name==="CastError"){
//             return res.status(400).json({
//                 success:false,
//                 message:"Invalid data provided"
//             });
//         }
        
//         return res.status(500).json({
//             success:false,
//             message:"Internal server error"
//         });
//     }
// };

// module.exports={registerStaff};

const Staff = require("../models/Staff");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Hospital = require("../models/Hospital");

// STAFF REGISTRATION
const registerStaff = async (req, res) => {
    try {
        const {
            hospitalId, fullname, dob, gender, email, mobile,
            address, qualification, specialization, registrationNumber,
            experience, joiningDate, employmentType, password, confirmPassword
        } = req.body;

        if (
            !hospitalId || !fullname || !dob || !gender || !email ||
            !mobile || !address || !qualification ||
            experience === undefined || experience === "" ||
            !joiningDate || !employmentType || !password || !confirmPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid mobile number"
            });
        }

        if (
            !Number.isInteger(Number(experience)) ||
            Number(experience) < 0 ||
            Number(experience) > 60
        ) {
            return res.status(400).json({
                success: false,
                message: "Experience must be between 0 and 60"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(hospitalId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid hospital ID"
            });
        }

        const hospital = await Hospital.findById(hospitalId);

        if (!hospital) {
            return res.status(404).json({
                success: false,
                message: "Hospital not found"
            });
        }

        if (!hospital.isActive || !hospital.isVerified) {
            return res.status(403).json({
                success: false,
                message: "Hospital is not active or verified"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingStaff = await Staff.findOne({
            email: normalizedEmail
        });

        if (existingStaff) {
            return res.status(409).json({
                success: false,
                message: "Staff email already exists"
            });
        }

        const profilePhoto = req.files?.profilePhoto?.[0]?.filename;

        const certificates = req.files?.certificates?.map(
            file => file.filename
        ) || [];

        const identityProof = req.files?.identityProof?.[0]?.filename;

        if (!profilePhoto || certificates.length === 0 || !identityProof) {
            return res.status(400).json({
                success: false,
                message: "Profile photo, at least one certificate and identity proof are required"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newStaff = new Staff({
            hospitalId,
            fullname: fullname.trim(),
            dob,
            gender,
            email: normalizedEmail,
            mobile: mobile.trim(),
            address: address.trim(),
            qualification: qualification.trim(),
            specialization: specialization?.trim() || "",
            registrationNumber: registrationNumber?.trim() || "",
            experience: Number(experience),
            joiningDate,
            employmentType,
            password: hashedPassword,
            profilePhoto,
            certificates,
            identityProof,

            // Approval details
            approvalStatus: "Pending",
            isActive: false
        });

        await newStaff.save();

        return res.status(201).json({
            success: true,
            message: "Staff registration submitted successfully. Waiting for hospital administrator approval.",
            staffId: newStaff._id
        });

    } catch (error) {
        console.error("Staff Registration Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Staff email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid data provided"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// GET PENDING STAFF
const getPendingStaff = async (req, res) => {
    try {
        const staff = await Staff.find({
            hospitalId: req.hospitalId,
            approvalStatus: "Pending"
        }).select("-password");

        return res.status(200).json({
            success: true,
            count: staff.length,
            staff
        });

    } catch (error) {
        console.error("Get Pending Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch pending staff applications"
        });
    }
};


// APPROVE STAFF
const approveStaff = async (req, res) => {
    try {
        const { staffId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(staffId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid staff ID"
            });
        }

        const staff = await Staff.findOne({
            _id: staffId,
            hospitalId: req.hospitalId
        });

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff application not found"
            });
        }

        if (staff.approvalStatus !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This application has already been processed"
            });
        }

        staff.approvalStatus = "Approved";
        staff.isActive = true;

        await staff.save();

        return res.status(200).json({
            success: true,
            message: "Staff application approved successfully"
        });

    } catch (error) {
        console.error("Approve Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to approve staff application"
        });
    }
};


// REJECT STAFF
const rejectStaff = async (req, res) => {
    try {
        const { staffId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(staffId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid staff ID"
            });
        }

        const staff = await Staff.findOne({
            _id: staffId,
            hospitalId: req.hospitalId
        });

        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff application not found"
            });
        }

        if (staff.approvalStatus !== "Pending") {
            return res.status(400).json({
                success: false,
                message: "This application has already been processed"
            });
        }

        staff.approvalStatus = "Rejected";
        staff.isActive = false;

        await staff.save();

        return res.status(200).json({
            success: true,
            message: "Staff application rejected successfully"
        });

    } catch (error) {
        console.error("Reject Staff Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to reject staff application"
        });
    }
};


module.exports = {
    registerStaff,
    getPendingStaff,
    approveStaff,
    rejectStaff
};