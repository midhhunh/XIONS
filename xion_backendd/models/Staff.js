const mongoose=require("mongoose");

const staffSchema=new mongoose.Schema({

    hospitalId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
        required:true
    },
    fullname:{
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
    address:{
        type:String,
        required:true,
        trim:true
    },
    qualification:{
        type:String,
        required:true,
        trim:true
    },
    specialization:{
        type:String,
        trim:true,
        default:""
    },
    registrationNumber:{
        type:String,
        trim:true,
        default:""
    },
    experience:{
        type:Number,
        required:true,
        min: 0,
        max: 60
    },
    joiningDate:{
        type:Date,
        require:true
    },
    employmentType:{
        type:String,
        enum:["Full-time","Part-time","Contract"],
        required:true
    },
    password:{
        type:String,
        required:true,
        minlength:8
    },
    profilePhoto:{
        type:String,
        required:true
    },
    certificates:{
        type:[String],
        required:true,
        validate:{
            validator: function (value){
                return Array.isArray(value) && value.length > 0;    
            },
            message: "At least one certificate is required"
        }
    },
    identityProof:{
        type:String,
        default:""
    },
    //admin approval
    approvalStatus:{
        type:String,
        enum:["Pending","Approved","Rejected"],
        default:"Pending"
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{timestamps:true});

const Staff=mongoose.model("Staff",staffSchema);

module.exports=Staff;