import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({allowedRole}) {
    const [loading,setLoading]=useState(true);
    const [authenticated,setAuthenticated]=useState(false);

    useEffect(()=>{
        const checkAuthentication=async ()=>{
            try{
                const response=await axios.get(
                    "http://localhost:1001/api/auth/check-session",
                    {withCredentials:true}
                );
                if(
                    response.data.success && 
                    response.data.role === allowedRole
                ){
                    setAuthenticated(true);
                }else{
                    setAuthenticated(false);
                }
            }catch(error){
                setAuthenticated(false);
            }finally{
                setLoading(false);
            }
        };
        checkAuthentication();
    },[allowedRole]);

    if(loading){
        return <div className="text-center mt-5">Checking authentication...</div>;
    }
    if(!authenticated){
        return <Navigate to="/login" replace />;
    }
    return <Outlet />
}

export default ProtectedRoute
