import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

function HospitalProtectedRoute() {

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {

        const verifySession = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:1001/api/hospital/verify-session",
                    {
                        withCredentials: true
                    }
                );

                if (response.data.success) {
                    setIsAuthenticated(true);
                }

            } catch (error) {
                console.log(
                    "Session Verification Error:",
                    error.response?.data || error.message
                );

                setIsAuthenticated(false);

            } finally {
                setLoading(false);
            }
        };

        verifySession();

    }, []);

    if (loading) {
        return (
            <h3 className="text-center mt-5">
                Verifying Authentication...
            </h3>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/hospital-login" replace />;
    }

    return <Outlet />;
}

export default HospitalProtectedRoute;