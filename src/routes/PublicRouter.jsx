// React Router
import {
    Route,
    Routes,
} from "react-router";

// Pages
import {
    ProductPage,
    ProductsPage
} from "@/pages/User";

// Layouts
import { MainLayout } from "@/components/layouts/MainLayout/MainLayout";

export const PublicRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<ProductsPage />} />
                <Route path="/product" element={<ProductPage />} />
            </Route>
        </Routes>
    );
}