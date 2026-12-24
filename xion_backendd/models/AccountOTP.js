const mongoose=require("mongoose");
const accountOTPSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    role:{
        type:String,
        enum:["doctor","patient","staff"],
        required:true
    },
    otp:{
        type:String,
        required:true
    },
    otpExpiresAt:{
        type:Date,
        required:true
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    resetToken:{
        type:String,
        default:null
    },
    resetTokenExpiresAt:{
        type:Date,
        default:null
    }
},{timestamps: true});
accountOTPSchema.index(
    {email:1,role:1},
    {unique:true}
);
const AccountOTP=mongoose.model("AccountOTP",accountOTPSchema);

module.exports=AccountOTP;