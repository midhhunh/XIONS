const mongoose=require("mongoose");

const doctorLeaveSchema = new mongoose.Schema({
    hospitalId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital",
        required: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
        required: true
    },
    leaveType:{
        type:String,
        enum:[
            "Casual Leave",
            "Medical Leave",
            "Personal Leave",
            "Emergency Leave",
            "Conference / Training",
            "Other"
        ],
        required:true
    },
    leaveDuration: {
        type: String,
        enum: [
            "Full Day",
            "Half Day",
            "Hourly"
        ],
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    halfDayPeriod: {
        type: String,
        enum: ["First Half", "Second Half"],
        default: null
    },
    startTime: {
        type: String,
        default: null
    },
    endTime: {
        type: String,
        default: null
    },
    reason: {
        type: String,
        required: true,
        trim: true
    },
    isEmergency:{
        type:Boolean,
        default:false
    },
    status:{
        type:String,
        enum:[
            "Pending",
            "Approved",
            "Rejected",
            "Cancelled"
        ],
        default:"Pending"
    },
    reviewedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Staff",
        default:null
    },
    reviewedAt:{
        type:Date,
        default:null
    },
    adminRemarks:{
        type:String,
        trim:true,
        default:""
    }
},{timestamps:true});

const DoctorLeave=mongoose.model(
    "DoctorLeave",
    doctorLeaveSchema
);

module.exports=DoctorLeave;