import {
    Outlet,
    Navigate,
} from "react-router";

export const ProtectedRoute = () => {
    const token = localStorage.getItem("token");

    if (!token) return <Navigate to="/admin/login" replace />;

    return <Outlet />;
}