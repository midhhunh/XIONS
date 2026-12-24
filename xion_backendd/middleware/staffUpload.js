const multer=require("multer")
const path=require("path")
const fs=require("fs")

const uploadPath=path.join(__dirname,"../uploads/staff");
if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath,{recursive:true});
}

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,uploadPath);
    },
    filename:(req,file,cb)=>{
        const uniqueName=Date.now() + "-" +Math.round(Math.random() * 1E9);
        cb(null, uniqueName + path.extname(file.originalname));
    }
});

const fileFilter=(req,file,cb)=>{
    const allowedImageTypes=[
        "image/jpeg",
        "image/png",
        "image/webp"
    ];
    const allowedDocumentTypes=[
        "application/pdf",
        "image/jpeg",
        "image/png"
    ];

    if(file.fieldname==="profilePhoto"){
        if(allowedImageTypes.includes(file.mimetype)){
            cb(null, true);
        }else{
            cb(new Error("Profile photo must be JPEG, PNG or WEBP"),false);
        }
    }else if(file.fieldname==="certificates" || file.fieldname==="identityProof"){
        if(allowedDocumentTypes.includes(file.mimetype)){
            cb(null, true);
        }else{
            cb(new Error("Documents must be PDF, JPEG or PNG"),false);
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