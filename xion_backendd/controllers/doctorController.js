const { mongoose } = require("mongoose");
const Doctor=require("../models/Doctor");
const Hospital=require("../models/Hospital");
const bcrypt=require("bcryptjs");

const registerDoctor=async (req,res)=>{
    try{
        const {
            hospitalId,
            name,
            dob,
            gender,
            joiningDate,
            email,
            mobile,
            qualification,
            specialization,
            reg_no,
            Experience,
            password,
            confirmPassword
        }=req.body;
        
         // 2. Validate required fields
        if(
            !hospitalId||
            !name ||
            !dob ||
            !gender ||
            !joiningDate |
            !email ||
            !mobile ||
            !qualification ||
            !specialization ||
            !reg_no ||
            !Experience === undefined ||
            !Experience === "" ||
            !password ||
            !confirmPassword
        ){
            return res.status(400).json({
                success:false,
                message:"All required fields must be provided"
            });
        }

        if(!mongoose.Types.ObjectId.isValid(hospitalId)){
            return res.status(400).json({
                    success:false,
                    message:"Invalid hospital ID"
            });
        }

        const hospital=await Hospital.findById(hospitalId);

        if(!hospital){
            return res.status(404).json({
                success:false,
                message:"Hospital not found"
            });
        }
        if(!hospital.isActive || !hospital.isVerified){
            return res.status(403).json({
                success:false,
                message:"Hospital not active or verified"
            });
        };

        // Validate mobile

        if (!/^[6-9]\d{9}$/.test(mobile)) {

            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit mobile number"
            });

        }

        const normalizedEmail=email?.trim().toLowerCase();
        const normalizedRegNo=reg_no?.trim();

        // Validate experience
        const experience=Number (Experience);
        if(
            !Number.isInteger(experience) ||
            experience < 0 ||
            experience > 30 
        ){
            return res.status(400).json({
                success:false,
                message:"experience must be between 0 and 30 years"
            });
        }

        const existingDoctor=await Doctor.findOne({
            $or:[
                {email:normalizedEmail},
                {reg_no:normalizedRegNo}
            ]
        });

        if(existingDoctor){
            return res.status(409).json({
                success:false,
                message:"Doctor email or Registration number already exists"
            });
        }

        if(!password){
            return res.status(400).json({
                success:false,
                message:"Password is required"
            });
        }
        if (password !== confirmPassword) {

            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });

        }
        const hashedPassword=await bcrypt.hash(password, 12);

        const profilePhoto=req.files?.profilePhoto?.[0]?.filename;
        const qualificationCertificates=req.files?.qualificationCertificates?.map(file=>file.filename)||[];
        
        if(!profilePhoto){
            return res.status(400).json({
                success:false,
                message:"Doctor profile photo is required"
            });
        }
        if(qualificationCertificates.length===0){
            return res.status(400).json({
                success:false,
                message:"At least one qualification certificate is required"
            });
        }

        const newDoctor=new Doctor({
            hospitalId,
            name:name.trim(),
            dob,
            gender,
            joiningDate,
            email:normalizedEmail,
            mobile,
            qualification:qualification.trim(),
            specialization:specialization.trim(),
            reg_no:normalizedRegNo,
            experience:Number(Experience),
            profilePhoto,
            qualificationCertificates,
            password:hashedPassword,
            approvalStatus:"Pending",
            isActive:false
        });

        await newDoctor.save();

        return res.status(201).json({
            success:true,
            message:"Doctor registered successfully. Waiting for hospital administrator approval.",
            doctorId:newDoctor._id,
            approvalStatus:newDoctor.approvalStatus
        });

    }catch(error){
        console.error("Doctor Registration error",error);
        
        // Handle duplicate key errors
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Email or registration number already exists"
            });
        }

        // Handle Mongoose validation errors
        if(error.name==="ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            });
        }

        // Handle invalid MongoDB ObjectId
        if(error.name==="CastError"){
            return res.status(400).json({
                success:false,
                message:"Invalid data provided"
            });
        }

        return res.status(500).json({
            success:false,
            message:"Internal server Error"
        });
    }
};

//get all doctors
const getAllDoctors=async (req,res)=>{
    try{
        const doctors=await Doctor.find({
            hospitalId:req.hospitalId
        })
        .select("-password")
        .sort({createdAt: -1});

        return res.status(200).json({
            success:false,
            count:doctors.length,
            doctors
        });
    }catch(error){
        console.error("Get all doctors error:",error);
        
        return res.status(500).json({
            success:false,
            message:"Unable to fetch doctors"
        });
    }
};

//get pending doctors

const getPendingDoctors=async(req,res)=>{
    try{
        const doctors=await Doctor.find({
            hospitalId:req.hospitalId,
            approvalStatus:"Pending"
        }).select("-password").sort({createdAt: -1});
        return res.status(200).json({
            success:true,
            count:doctors.length,
            doctors
        });
    }catch(error){
        console.error("Get Pending Doctors Error:",error);

        return res.status(500).json({
            success:false,
            message:"Unable to fetch pending doctors"
        });
    }
};

//Approve doctors

const approveDoctor=async (req,res)=>{
    try{
        const {doctorId}=req.params;

        if(!mongoose.Types.ObjectId.isValid(doctorId)){
            return res.status(400).json({
                success:false,
                message:"Invalid doctor ID"
            });
        }
            const doctor=await Doctor.findOne({
                _id:doctorId,
                hospitalId:req.hospitalId
            });

            if(!doctor){
                return res.status(404).json({
                    success:false,
                    message:"Doctor not found"
                });
            }
            if(doctor.approvalStatus !== "Pending"){
                return res.status(400).json({
                    success:false,
                    message:"This doctor application is already been processed"
                });
            }
            doctor.approvalStatus="Approved";
            doctor.isActive=true;

            await doctor.save();

            return res.status(200).json({
                success:true,
                message:"Doctor approved successfully",
                doctor
            });
    }catch(error){
        console.error("Approved Doctor Error:",error);

        return res.status(500).json({
            success:false,
            message:"Unable to approve doctor"
        });
    }
};

//reject doctor

const rejectDoctor=async (req,res)=>{
    try{
        const {doctorId}=req.params;
        if(!mongoose.Types.ObjectId.isValid(doctorId)){
            return res.status(400).json({
                success:false,
                message:"Invalid doctor ID"
            });
        }
        const doctor=await Doctor.findOne({
            id_:doctorId,
            hospitalId:req.hospitalId
        });
        if(!doctor){
            return res.status(404).json({
                success:false,
                message:"Doctor not found"
            });
        }
        if(doctor.approvalStatus !== "Pending"){
            return res.status(400).json({
                success:false,
                message:"This doctor application has already been processed"
            });
        }
        doctor.approvalStatus="Rejected";
        doctor.isActive=false;
        await doctor.save();

        return res.status(200).json({
            success:true,
            message:"Doctor application rejected successfully"
        });
    }catch(error){
        console.error("Reject Doctor Error:",error);

        return res.status(500).json({
            success:false,
            message:"Unable to reject doctor"
        });
    }
};

module.exports={registerDoctor,getAllDoctors,getPendingDoctors,approveDoctor,rejectDoctor};