const mongoose=require("mongoose");
const appointmentSchema=new mongoose.Schema({

    bookingId:{
        type:String,
        required:true,
        unique:true
    },
    hospitalId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
        required:true
    },
    patientId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Patient",
        required:true
    },
    doctorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Doctor",
        required:true
    },
    appointmentDate:{
        type:Date,
        required:true
    },
    appointmentType:{
        type:String,
        enum:["Offline"],
        default:"Offline",
        required:true
    },
    reason:{
        type:String,
        required:true,
        trim:true
    },
    notes:{
        type:String,
        trim:true,
        default:""
    },
    status:{
        type:String,
        enum:[
            "Confirmed",
            "Pending",
            "Cancelled",
            "Completed",
            "Rejected"
        ],
        default:"Confirmed"
    }
},{timestamps:true});

const Appointment=mongoose.model("Appointment",appointmentSchema);
module.exports=Appointment;