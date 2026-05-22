// React Router

import {
    Route,
    Routes,
    BrowserRouter
} from "react-router";

// Routers
import { AdminRouter } from "./AdminRouter";
import { PublicRouter } from "./PublicRouter";

export const AppRouter = () => {

    return (
        <BrowserRouter>
            <Routes>
                <Route index path="/*" element={<PublicRouter />} />
                <Route path="/admin/*" element={<AdminRouter />} />
            </Routes>
        </BrowserRouter>
    );
}