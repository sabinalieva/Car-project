// React Router
import { Outlet } from "react-router";

// Components
import { Sidebar } from "./Sidebar/Sidebar";


export const AdminLayout = () => {
    return (
        <div className="flex">
            <Sidebar />
            <Outlet />
        </div>
    )
}
