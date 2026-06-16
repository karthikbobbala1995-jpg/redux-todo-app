import { Navigate, Outlet } from "react-router-dom"
import Login from "./Login"

const ProtectedRoutes = () => {
    const isLogged = localStorage.getItem('isLogged');
    return (
        <>
        { isLogged ? <Outlet/> : <Navigate to="/login"/>}
        </>
    )
}
export default ProtectedRoutes