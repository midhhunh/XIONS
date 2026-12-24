const Patient=require("../models/Patient");
const bcrypt=require("bcryptjs")

const registerPatient= async (req,res)=>{
    try{
        const{
            fullname,
            dob,
            gender,
            email,
            mobile,
            address,
            password,
            confirmPassword
        }=req.body;

        if(
            !fullname||
            !dob||
            !gender||
            !email||
            !mobile||
            !address||
            !password||
            !confirmPassword
        ){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            });
        }

        const normalizedEmail=email.trim().toLowerCase();
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)){
            return res.status(400).json({
                success:false,
                message:"Enter a valid email address"
            });
        }

        if(!/^[6-9]\d{9}$/.test(mobile.trim())){
            return res.status(400).json({
                success:false,
                message:"Enter a valid 10-digit mobile number"
            });
        }

        if(password.length<8){
            return res.status(400).json({
                success:false,
                message:"Password must contain at least 8 characters"
            });
        }
        if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)){
            return res.status(400).json({
                success:false,
                message:"Password must include uppercase, lowercase, number and special character"
            });
        }

        if(password !== confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Password do not match"
            });
        }

        //check duplicate
        const existingPatient=await Patient.findOne({
            email:normalizedEmail
        });
        if(existingPatient){
            return res.status(409).json({
                success:false,
                message:"Email is already registered"
            });
        }

        const hashedPassword=await bcrypt.hash(password, 12);

        const newPatient=new Patient({
            fullname:fullname.trim(),
            dob,
            gender,
            email:normalizedEmail,
            mobile:mobile.trim(),
            address:address.trim(),
            password:hashedPassword
        });

        await newPatient.save();

        return res.status(201).json({
            success:true,
            message:"Patient registered successfully",
            patientID:newPatient._id
        });
    }catch(error){
        console.error("Patient Registration Error :", error);

        if(error.code===11000){
        return res.status(409).json({
            success:false,
            message:"Email is already registered"
        });
    }
    if(error.name==="ValidationError"){
        return res.status(400).json({
            success:false,
            message:error.message
        });
    }
    if(error.name==="CastError"){
        return res.status(400).json({
            success:false,
            message:"Invalid data provided"
        });
    }
    return res.status(500).json({
        success:false,
        message:"Internal server error"
    });
    }
};

module.exports={registerPatient};