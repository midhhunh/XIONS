const DoctorSchedule=require("../models/DoctorSchedule");

// Create doctor schedule
const createDoctorSchedule = async (req,res)=>{
    try{
        const {workingDays, slotDuration}=req.body;

        if(!Array.isArray(workingDays) || workingDays.length===0){
            return res.status(400).json({
                success:false,
                message:"Please provide working days."
            });
        }
        const existingSchedule = await DoctorSchedule.findOne({
            doctorId:req.doctorId
        });
        if(existingSchedule){
            return res.status(409).json({
                success:false,
                message:"Your schedule already exists. Please update it.",
            });
        }

        const newSchedule=new DoctorSchedule({
            hospitalId:req.hospitalId,
            doctorId:req.doctorId,
            workingDays,
            slotDuration:slotDuration || 15
        });
        await newSchedule.save();

        return res.status(201).json({
            success:true,
            message:"Doctor Schedule created successfully",
            schedule:newSchedule
        });
    }catch(error){
        console.error("Create Doctor Schedule Error:",error);

        if(error.name === "ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            });
        }

        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"Doctor schedule already exists."
            });
        }
        return res.status(500).json({
            success:false,
            message:"Unable to create doctor schedule."
        });
    }
};
// Get logged-in doctor's schedule
const getDoctorSchedule=async (req,res)=>{
    try{
        const schedule=await DoctorSchedule.findOne({
            doctorId:req.doctorId,
            hospitalId:req.hospitalId   
        });
        if(!schedule){
            return res.status(404).json({
                success:false,
                message:"Doctor Schedule not found."
            });
        }
        return res.status(200).json({
            success:true,
            schedule
        });
    }catch(error){
        console.error("Get Doctor Schedule Error:",error);
        
        return res.status(500).json({
            success:false,
            message:"Unable to fetch doctor schedule."
        });
    }
};

// Update doctor schedule
const updateDoctorSchedule=async(req,res)=>{
    try{
        const{workingDays,slotDuration}=req.body;
        if(
            workingDays===undefined && slotDuration===undefined
        ){
            return req.status(400).json({
                success:false,
                message:"Please provide schedule details to update."
            });
        }
        if(
            workingDays !== undefined && 
            (!Array.isArray(workingDays) || workingDays.length === 0)
        ){
            return res.status(400).json({
                success:false,
                message:"Please provide valid working days."
            });
        }
        const schedule=await DoctorSchedule.findOne({
            doctorId:req.doctorId,
            hospitalId:req.hospitalId
        });
        if(!schedule){
            return res.status(404).json({
                success:false,
                message:"Doctor schedule not found."
            });
        }
        if(workingDays !== undefined){
            schedule.workingDays=workingDays;
        }
        if(slotDuration !== undefined){
            schedule.slotDuration=slotDuration;
        }
        await schedule.save();

        return res.status(200).json({
            success:true,
            message:"Doctor schedule updated successfully.",
            schedule
        });
    }catch(error){
        console.error("Updated Doctor Schedule Error:",error);

        if(error.name==="ValidationError"){
            return res.status(400).json({
                success:false,
                message:error.message
            });
        }
        return res.status(500).json({
            success:false,
            message:"Unable to update doctor schedule."
        });
    }
};

// Activate or deactivate doctor schedule
const toggleDoctorSchedule=async (req,res)=>{
    try{
        const schedule=await DoctorSchedule.findOne({
            doctorId:req.doctorId,
            hospitalId:req.hospitalId
        });
        if(!schedule){
            return res.status(404).json({
                success:false,
                message:"Doctor Schedule not found."
            });
        }
        schedule.isActive=!schedule.isActive;

        await schedule.save();

        return res.status(200).json({
            success:true,
            message:schedule.isActive
            ?"Doctor schedule activated successfully."
            :"Doctor schedule is deactivated successfully.",
            isActive:schedule.isActive
        });
    }catch(error){
        console.error("Toggle Doctor Schedule Error:",error);
        
        return res.status(500).json({
            success:false,
            message:"Unable to change schedule status."
        });
    }
};

module.exports={createDoctorSchedule,getDoctorSchedule,updateDoctorSchedule,toggleDoctorSchedule};