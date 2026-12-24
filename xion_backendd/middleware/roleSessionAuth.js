const roleSessionAuth=(allowedRoles = [])=>{
    return (req,res,next)=>{
        try{
            if(!req.session || !req.session.role){
                return res.status(401).json({
                    success:false,
                    message:"Session expired. Please login again."
                });
            }
            const role=req.session.role;
            if(!allowedRoles.includes(role)){
                return res.status(403).json({
                    success:false,
                    message:"Access denied."
                });
            }
            const userId=req.session[`${role}Id`];

            if(!userId){
                return res.status(401).json({
                    success:false,
                    message:"Invalid session. Please login again."
                });
            }

            req.userId=userId;
            req.userRole=role;

            next();
        }catch(error){
            console.error("Role Session Authentication Error:",error);
            
            return res.status(500).json({
                success:false,
                message:"Session authentication failed"
            });
        }
    };
};

module.exports=roleSessionAuth;