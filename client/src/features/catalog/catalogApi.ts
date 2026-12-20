
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../app/models/Product";
import { baseQueryWithErrorHandling } from "../../app/Api/baseApi";

export const catalogApi = createApi({
  reducerPath: "catalogApi",
  // baseQuery: fetchBaseQuery({
  //   baseUrl: "http://localhost:5140/api/",
  // }),
  baseQuery: baseQueryWithErrorHandling,
  endpoints: (builder) => ({
    fetchProducts: builder.query<Product[], void>({
      query: () => "products",
    }),

    fetchProductDetails: builder.query<Product, number>({
      query: (productId) => `products/${productId}`,
    }),
  }),
});

export const {
  useFetchProductsQuery,
  useFetchProductDetailsQuery,
} = catalogApi;
