import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

export function ProtectedRoute() {
    const {isAuthenticated, isLoading} = useAuth();

    if(isLoading) return <div> Carregando...</div>;

    if(!isAuthenticated) {
        return <Navigate to="/login" replace />
    } else {
        return <Outlet />; //renderiza a rota filha (dashboard)
    }
}