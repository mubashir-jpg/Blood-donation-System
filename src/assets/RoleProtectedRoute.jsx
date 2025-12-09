import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import UserAuth from './component/UserAuth';

export default function RoleProtectedRoute({ children }) {
    const { role, getToken } = UserAuth();
   
    const token = getToken();

    
    if(!token) return <Navigate to="/login" replace />;

  console.log(role)
   
    if(role === 'admin') return <Navigate to="/admin" replace />;
    if(role === 'request') return <Navigate to="/requestdashborad" replace />;
    if(role === 'donor') return <Navigate to="/donordashborad" replace />;

    return children ;
}
