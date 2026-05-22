// React Router
import {
    Route,
    Routes,
} from "react-router";

// Components
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AdminLayout } from "@/components/layouts/AdminLayout/AdminLayout";

// Pages
import {
    LoginPage,
    ProductsPage
} from "@/pages/Admin";

export const AdminRouter = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<AdminLayout />}>
                    <Route index element={<ProductsPage />} />
                </Route>
            </Route>
        </Routes>
    );
}