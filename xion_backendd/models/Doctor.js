const mongoose=require("mongoose")

const doctorSchema=new mongoose.Schema({

    hospitalId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
        required:true
    },
    name:{
        type:String,
        required:true,
        trim:true
    },
    dob:{
        type:Date,
        required:true
    },
    gender:{
        type:String,
        enum:["Male","Female","Other","Prefer not to say"],
        required:true
    },
    joiningDate:{
        type:Date,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    mobile:{
        type:String,
        required:true,
        match:/^[6-9]\d{9}$/
    },
    qualification:{
        type:String,
        required:true,
        trim:true
    },
    specialization:{
        type:String,
        required:true,
        trim:true
    },
    reg_no:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    experience:{
        type:Number,
        required:true,
        min: 0,
        max: 30
    },
    profilePhoto:{
        type:String,
        required:true
    },
    qualificationCertificates:{
        type:[String],
        required:true,
        validate:{
            validator: function(value){
                return Array.isArray(value) && value.length >0;
            },
            message:"At least one qualification certificate is required"
        }
    },
    password:{
        type:String,
        required:true,
        minlength: 8
    },
    approvalStatus:{
        type:String,
        enum:["Pending","Approved","Rejected"],
        default:"Pending"
    },
    isActive:{
        type:Boolean,
        default:false
    }
},{timestamps:true});

const Doctor=mongoose.model("Doctor",doctorSchema);

module.exports=Doctor;