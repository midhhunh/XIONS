const multer=require("multer")
const path=require("path")
const fs=require("fs")

const uploadPath=path.join(__dirname,"../uploads/doctors");

if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath,{recursive:true}); //mkdirSync() creates the folder if it doesn't exist.
}

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null, uploadPath);
    },

    filename:(req,file,cb)=>{
        const uniqueName=Date.now()+"-" + Math.round(Math.random()*1E9);

        cb(null, uniqueName+path.extname(file.originalname));
    }
});

const fileFilter=(req,file,cb)=>{
    const allowedImageTypes=[
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    const allowedCertificateTypes=[
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if(file.fieldname==="profilePhoto"){
        if(allowedImageTypes.includes(file.mimetype)){
            cb(null, true);
        }else{
            cb(new Error("Profile photo must be JPG, PNG or WEBP"),false);
        }
    }else if(file.fieldname==="qualificationCertificates"){
        if(allowedCertificateTypes.includes(file.mimetype)){
            cb(null, true);
        }else{
        cb(new Error("Certificates must be PDF, JPG or PNG"),false);
    }
    }else{
        cb(new Error("Unexpected file field"),false);
    }
};

const upload=multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{
        fileSize: 5 * 1024 * 1024
    }
});

module.exports=upload;