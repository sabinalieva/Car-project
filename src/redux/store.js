// Store
import { configureStore } from "@reduxjs/toolkit";

// Admin Services
import { authApi as adminAuthApi } from "./services/admin/authApi";
import { productsApi as adminProductsApi } from "./services/admin/productsApi";


export const store = configureStore({
    reducer: {
        [adminProductsApi.reducerPath]: adminProductsApi.reducer,
        [adminAuthApi.reducerPath]: adminAuthApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            adminAuthApi.middleware,
            adminProductsApi.middleware,
        ),
});