import { Navigate, Outlet } from "react-router-dom";

const PublicRoutes = () => {
    const isAuthenticated = false;

    return !isAuthenticated
        ? <Outlet />
        : <Navigate to="/" />;
};

export default PublicRoutes;