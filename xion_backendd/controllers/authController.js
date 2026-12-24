const bcrypt=require("bcryptjs");

const Doctor=require("../models/Doctor");
const Patient=require("../models/Patient");
const Staff=require("../models/Staff");

const login=async (req,res)=>{
    try{
        const {role,email,password,remember}=req.body;

        if(!role || !email || !password){
            return res.status(400).json({
                success:false,
                message:"Please provide role, email and password."
            });
        }
        const normalizedEmail=email.trim().toLowerCase();

        let Model;

        switch(role){
            case "doctor":
                Model=Doctor;
                break;

            case "patient":
                Model=Patient;
                break;

            case "staff":
                Model=Staff;
                break;

            default:
                return res.status(400).json({
                    status:false,
                    message:"Invalid login role."
                });
        }
        const account=await Model.findOne({
            email:normalizedEmail
        });
        if(!account){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        //check password
        const isPasswordMatch=await bcrypt.compare(
            password,
            account.password
        );
        if(!isPasswordMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        // Check account approval and activation
        if(role === "doctor" || role === "staff"){
            if(account.approvalStatus !== "Approved"){
                return res.status(403).json({
                    success:false,
                    message:"Your account has not been approved by the hospital administrator."
                });
            }
        }
        if(!account.isActive){
            return res.status(403).json({
                success:false,
                message:"Your account is currently inactive."
            });
        }

        // Regenerate session to prevent session fixation
        req.session.regenerate((error)=>{
            if(error){
                console.error("Session regeneration error:",error);

                return res.status(500).json({
                    success:false,
                    message:"Unable to create login session."
                });
            }
            // Store role-specific account ID
            req.session.role=role;

            req.session[`${role}Id`]=account._id.toString();

            req.session.cookie.maxAge=remember
                ? 7 * 24 * 60 * 60 * 1000
                : 24 * 60 * 60 * 1000;

            req.session.save((saveError)=>{
                if(saveError){
                    console.error("Session save error:",error);

                    return res.status(500).json({
                        success:false,
                        message:"Unable to save login session."
                    });
                }
                return res.status(200).json({
                    success:true,
                    message:"Login successful.",
                    role,
                    user:{
                        id: account._id,
                        name: account.name || account.fullname,
                        email: account.email
                    }
                });
            });
        });
    }catch(error){
        console.error("Login Error:",error);
        
        return res.status(500).json({
            success:false,
            message:"Something went wrong during login."
        });
    }
};

//Logout
const logout=(req,res)=>{
    req.session.destroy((error)=>{
        if(error){
            return res.status(500).json({
                success:false,
                message:"Unable to logout."
            });
        }
        res.clearCookie("xions.sid",{
            httpOnly:true,
            secure:false,
            sameSite:"lax"
        });

        return res.status(200).json({
            success:true,
            message:"Logged out successfully"
        });
    });
};

// Check current session
const checkSession=(req,res)=>{
    if(!req.session || !req.session.role){
        return res.status(401).json({
            success:false,
            message:"Not authenticated."
        });
    }

    const role=req.session.role;

    return res.status(200).json({
        success:true,
        role,
        userId: req.session[`${role}Id`]
    });
};

module.exports={login,logout,checkSession};