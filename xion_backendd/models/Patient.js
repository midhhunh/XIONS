const mongoose=require('mongoose');

const patientSchema=new mongoose.Schema({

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
        match: /^[6-9]\d{9}$/
    },
    address:{
        type:String,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength: 8
    },
    role:{
        type:String,
        default:"patient",
        immutable:true
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{timestamps: true});

const Patient=mongoose.model("Patient",patientSchema);

module.exports=Patient;