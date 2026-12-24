const Hospital=require("../models/Hospital")
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken")
const crypto=require("crypto");
const transporter=require("../config/emailConfig");
const { resolve } = require("nodemailer/lib/shared/url.js");

const registerHospital=async(req,res)=>{
    try{
        const{
            hospitalName,
            hospitalType,
            registrationNumber,
            establishedYear,
            totalBeds,
            specialties,
            hospitalDescription,
            hospitalEmail,
            hospitalPhone,
            alternatePhone,
            address,
            city,
            state,
            pincode,
            adminName,
            designation,
            adminEmail,
            adminMobile,
            password,
            terms
        }=req.body;

        //validate terms acceptance
        if(terms !== "true"){
            return res.status(400).json({
                success:false,
                message:"You must accept the terms and conditions"
            });
        }

        //validate uploaded documents
        if(
            !req.files?.licenseDocument?.[0]||
            !req.files?.adminIdentity?.[0]
        ){
            return res.status(400).json({
                success:false,
                message:"Required documents are missing"
            });
        }

        //check duplicate registration
        const existingHospital=await Hospital.findOne({
            $or:[
                {hospitalEmail},
                {adminEmail},
                {registrationNumber}
            ]
        });

        if(existingHospital){
            return res.status(409).json({
                success:false,
                message:"Hospital or Administrator already registered"
            });
        }

        const hashedPassword= await bcrypt.hash(password, 12)

        // Get uploaded files
        const hospitalLogo=req.files?.hospitalLogo?.[0]?.filename || "";
        const licenseDocument=req.files.licenseDocument[0].filename;
        const adminIdentity=req.files.adminIdentity[0].filename;
        const authorizationDocument=req.files?.authorizationDocument?.[0]?.filename || "";

        //create hospital
        const hospital=new Hospital({
            hospitalName,
            hospitalType,
            registrationNumber,
            establishedYear,
            totalBeds,
            specialties,
            hospitalDescription,
            hospitalEmail,
            hospitalPhone,
            alternatePhone,
            address,
            city,
            state,
            pincode,
            hospitalLogo,
            licenseDocument,
            adminName,
            designation,
            adminEmail,
            adminMobile,
            adminIdentity,
            authorizationDocument,

            password:hashedPassword,
            termsAccepted:terms === "true"
        });

        //save to mongodb
        await hospital.save();

        res.status(201).json({
            success:true,
            message:"Hospital registered successfully"
        });

    }catch(error){
        console.error("Hospital Registration Error:",error);

        //handle duplicate key errors
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"This hospital registration already in use"
            });
        }

        //handle validation error
        if(error.name==="validationError"){
            return res.status(400).json({
                success:true,
                message:error.message
            });
        }

        return res.status(500).json({
            success:false,
            message:"Hospital registration failed"
        });
    }
};

const loginHospital=async (req,res)=>{
    try{
        const{adminEmail,password}=req.body;
        if(!adminEmail || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required"
            });
        }
        const hospital=await Hospital.findOne({
            adminEmail:adminEmail.toLowerCase().trim()
        });

        if(!hospital){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }
        if(!hospital.isVerified || !hospital.isActive){
            return res.status(403).json({
                success:false,
                message:"Hospital account is not active or verified"
            });
        }

        const isPasswordValid=await bcrypt.compare(
            password,
            hospital.password
        );
        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }
        // Create hospital admin session
        req.session.hospitalId=hospital._id.toString();
        req.session.role="hospital";

        // Save session before sending response
        await new Promise((resolve,reject)=>{
            req.session.save((error)=>{
                if(error)reject(error);
                else resolve();
            });
        });
        const token=jwt.sign(
            {
                hospitalId:hospital._id,
                role:"hospital"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );
        return res.status(200).json({
            success:true,
            message:"Hospital administrator login successful",
            hospital:{
                id:hospital._id,
                hospitalName:hospital.hospitalName,
                adminName:hospital.adminName,
                adminEmail:hospital.adminEmail,
                role:"hospital"
            }
        });
    }catch(error){
        console.error("Hospital Login Error :", error);

        return res.status(500).json({
            success:false,
            message:"Hospital login failed"
        });
    }

};

const forgotPassword= async (req,res)=>{
    try{
        const{adminEmail}=req.body;

        if(!adminEmail){
            return res.status(400).json({
                success:false,
                message:"Email is required"
            });
        }
        // Find the existing hospital using admin email
        const hospital=await Hospital.findOne({
            adminEmail:adminEmail.toLowerCase().trim()
        });
        if(!hospital){
            return res.status(404).json({
                success:false,
                message:"No hospital account found with this email"
            });
        }
        // Generate a six-digit OTP
        const otp=crypto.randomInt(100000, 1000000).toString();

        // Hash the OTP before storing it
        const otpHash=crypto.createHash("sha256").update(otp).digest("hex");
        // Store OTP hash and expiry in the existing document
        hospital.resetOtpHash=otpHash;
        hospital.resetOtpExpiresAt=new Date(Date.now() + 5 * 60 * 1000);
        hospital.resetOtpAttempts= 0;

        await hospital.save();

        console.log("OTP saved:", !!hospital.resetOtpHash);
        console.log("OTP expiry:", hospital.resetOtpExpiresAt);

        // Send OTP through Gmail
        await transporter.sendMail({
            from:process.env.EMAIL_USER,
            to:hospital.adminEmail,
            subject:"XIONS - Password Reset OTP",
            html:`
                <h2>XIONS Healthcare & Wellness</h2>
                <p>You requested to reset your hospital administrator password.</p>
                <h1>${otp}</h1>
                <p>This OTP is valid for 5 minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
            `
        });
        return res.status(200).json({
            success:true,
            message:"OTP sent successfully to your registered email"
        });
    }catch(error){
        console.log("Forgot Password Error :", error);
        
        return res.status(500).json({
            success:false,
            message:"Unable to sent OTP. Please try again"
        });
    }
};

const verifyOtp=async (req,res)=>{
    try{
        const{adminEmail, otp}=req.body;
        if(!adminEmail || !otp){
            return res.status(400).json({
                success:false,
            message:"Email and OTP are required"
            });
        }
        const hospital=await Hospital.findOne({
            adminEmail:adminEmail.toLowerCase().trim()
        });

        console.log("Hospital found:", !!hospital);
        console.log("OTP hash exists:", !!hospital?.resetOtpHash);
        console.log("Admin email:", adminEmail);
        
        if(!hospital || !hospital.resetOtpHash){
            return res.status(400).json({
                success:false,
                message:"Invalid or expired OTP"
            });
        }

        // Check OTP expiry
        if(hospital.resetOtpExpiresAt < new Date()){
            hospital.resetOtpHash= null;
            hospital.resetOtpExpiresAt = null;
            hospital.resetOtpAttempts = 0;

            await hospital.save();

            return res.status(400).json({
                success:false,
                message:"OTP has expired please request a new OTP."
            });
        }
        // Limit incorrect OTP attempts
        if(hospital.resetOtpAttempts>=5){
            return res.status(429).json({
                success:false,
                message:"Too many incorrect attempts. Request a new OTP."
            });
        }
        // Hash the entered OTP
        const enteredOtpHash=crypto.createHash("sha256").update(otp.toString()).digest("hex");
        const isOtpValid=crypto.timingSafeEqual(
            Buffer.from(enteredOtpHash, "hex"),
            Buffer.from(hospital.resetOtpHash, "hex")
        );

        if(!isOtpValid){
            hospital.resetOtpAttempts += 1;
            await hospital.save();

            return res.status(400).json({
                success:false,
                message:"Incorrect OTP"
            });
        }
        // Generate a temporary password-reset token
        const resetToken=jwt.sign(
            {
                hospitalId:hospital._id,
                purpose:"password-reset"
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"10m"
            }
        );
         // Clear OTP after successful verification
        hospital.resetOtpHash=null;
        hospital.resetOtpExpiresAt=null;
        hospital.resetOtpAttempts= 0;

        await hospital.save();

        return res.status(200).json({
            success:true,
            message:"OTP verified successfully",
            resetToken
        });
    }catch(error){
        console.error("OTP Verification Error:", error);

        return res.status(500).json({
            success:false,
            message:"OTP verification failed"
        });
    }
};

const resetPassword=async (req,res)=>{
    try{
        const {newPassword,confirmPassword}=req.body;

        // Validate required fields
        if(!newPassword || !confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Both password fields are required"
            });
        }
        // Check password confirmation
        if(newPassword !== confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Password do not match"
            });
        }
        // Get reset token from request header
        const authHeader=req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"Reset authorization token is required"
            });
        }

        const resetToken=authHeader.split(" ")[1];

         // Verify reset token
        const decode=jwt.verify(
            resetToken,
            process.env.JWT_SECRET
        );
        if(decode.purpose !== "password-reset"){
            return res.status(403).json({
                success:false,
                message:"Invalid reset token"
            });
        }
        // Find the existing hospital document
        const hospital=await Hospital.findById(decode.hospitalId);
        if(!hospital){
            return res.status(404).json({
                success:false,
                message:"Hospital account not found"
            });
        }
        // Hash the new password
        const hashedPassword=await bcrypt.hash(newPassword, 10);

        // Update the existing hospital password
        hospital.password=hashedPassword;

        await hospital.save();

        return res.status(200).json({
            success:true,
            message:"Password reset successfully. Please login."
        });
    }catch(error){
        console.error("Reset Password Error:", error);

        return res.status(401).json({
            success:false,
            message:"Invalid or expired reset token"
        });
    }
};

const logoutHospital=(req,res)=>{
    req.session.destroy((error)=>{
        if(error){
            return res.status(500).json({
                success:false,
                message:"Logout failed"
            });
        }
        res.clearCookie("xions.sid");

        return res.status(200).json({
            success:true,
            message:"Logged out successfully"
        });
    });
};

module.exports={registerHospital,loginHospital,forgotPassword,verifyOtp,resetPassword,logoutHospital};