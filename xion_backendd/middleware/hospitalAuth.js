const jwt=require("jsonwebtoken");
const Hospital = require("../models/Hospital");

const hospitalAuth=(req,res,next)=>{
    try{
        // Get token from Authorization header
        const authHeader=req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message:"Authentication required. Please login"
            });
        }
        const token=authHeader.split(" ")[1];
         // Verify JWT token
        const decode=jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Check user role
        if(decode.role !== "hospital"){
            return res.status(403).json({
                success:false,
                message:"Access denied. Hospital administrators only."
            });
        }
         // Store authenticated hospital ID
        req.hospitalId=decode.hospitalId;

        next();
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Invalid or expired authentication token"
        });
    }
}

module.exports=hospitalAuth