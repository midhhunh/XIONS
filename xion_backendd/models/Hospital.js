const mongoose=require('mongoose')

const hospitalSchema=new mongoose.Schema({

    hospitalName:{
        type:String,
        required:true,
        trim:true
    },
    hospitalType:{
        type:String,
        enum:[
            "General Hospital",
            "Multi-Specialty Hospital",
            "Specialty Hospital",
            "Clinic",
            "Medical Center"
        ],
        required:true
    },
    registrationNumber:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    establishedYear:{
        type:Number,
        min:1800,
        max:new Date().getFullYear()
    },
    totalBeds:{
        type:Number,
        min:0
    },
    specialties:{
        type:String,
        trim:true,
        default:""
    },
    hospitalDescription:{
        type:String,
        default:""
    },
    hospitalEmail:{
        type:String,
        unique:true,
        required:true,
        lowercase:true,
        trim:true
    },
    hospitalPhone:{
        type:String,
        required:true,
        match:/^[6-9]\d{9}$/
    },
    alternatePhone:{
        type:String,
        default:"",
        match:/^[6-9]\d{9}$/
    },
    address:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true,
        trim:true
    },
    state:{
        type:String,
        required:true,
        trim:true
    },
    pincode:{
        type:String,
        required:true,
        match:/^\d{6}$/
    },
    hospitalLogo:{
        type:String,
        default:""
    },
    licenseDocument:{
        type:String,
        required:true
    },
    country: {
    type: String,
    default: "India"
},

facilities: {
    type: [String],
    default: []
},

openingTime: {
    type: String,
    default: "00:00"
},

closingTime: {
    type: String,
    default: "23:59"
},
    isVerified:{
        type:Boolean,
        default:false
    },
    isActive:{
        type:Boolean,
        default:false
    },
    adminName:{
        type:String,
        required:true,
        trim:true
    },
    designation:{
        type:String,
        enum:[
            "Hospital Owner",
            "Hospital Administrator",
            "Managing Director",
            "Authorized Representative"
        ],
        required:true
    },
    adminEmail:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    adminMobile:{
        type:String,
        required:true,
        match:/^[6-9]\d{9}$/
    },
    password:{
        type:String,
        required:true,
        minlength:8
    },
    adminIdentity:{
        type:String,
        required:true
    },
    authorizationDocument:{
        type:String,
        default:""
    },
    termsAccepted:{
        type:Boolean,
        required:true
    },
    resetOtpHash:{
        type:String,
        default:null
    },
    resetOtpExpiresAt:{
        type:Date,
        default:null
    },
    resetOtpAttempts:{
        type:Number,
        default:0
    }
},{timestamps:true});

const Hospital=mongoose.model("Hospital",hospitalSchema);

module.exports=Hospital;