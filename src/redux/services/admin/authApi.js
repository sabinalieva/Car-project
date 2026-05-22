// RTK Query
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_API_URL}/admin` }),
    tagTypes: ["Products"],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (data) => ({
                body: data,
                method: "POST",
                url: "/auth/login",
            })
        }),
    }),
})

export const {
    useLoginMutation,
} = authApi