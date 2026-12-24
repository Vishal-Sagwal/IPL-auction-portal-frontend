import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";


export default function ProtectedRoute({children}){
    const {user, loading} = useUser()

    if(loading){
        return <div className="container" style={{marginTop: "40px"}}>loading...</div>
    }
    if(!user){
        return <Navigate to="/login" replace />
    }
    return children
}