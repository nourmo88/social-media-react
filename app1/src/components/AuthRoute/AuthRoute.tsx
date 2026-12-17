
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

 
export default function AuthRoute({ children }: { children: ReactNode }) {
    //component
    if(!localStorage.getItem("userToken")){
        return children;
    }
    //login
    else{
        return <Navigate to="/" />
    }
}