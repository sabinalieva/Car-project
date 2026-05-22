// RTK Query
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_API_URL}/admin`, headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    }),
    tagTypes: ["Products"],
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => "/products",
            providesTags: ["Products"],
        }),
        createNewProduct: builder.mutation({
            query: data => ({
                url: "products",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["Products"]
        }),
        deleteProduct: builder.mutation({
            query: id => ({
                url: `products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Products"]
        })
    }),
})

export const {
    useGetProductsQuery,
    useDeleteProductMutation,
    useCreateNewProductMutation,
} = productsApi