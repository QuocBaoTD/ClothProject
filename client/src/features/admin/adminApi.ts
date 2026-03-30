import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../api/baseApi";
import { Product } from "../../app/models/product";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: baseQueryWithErrorHandling,
  endpoints: (builder) => ({
    createProduct: builder.mutation<Product, FormData>({
      query: (data: FormData) => {
        return {
          url: "product",
          method: "POST",
          body: data,
        };
      },
    }),
    updateProduct: builder.mutation<
      void,
      { productId: number; data: FormData }
    >({
      query: ({ productId, data }) => {
        data.append("productId", productId.toString());

        return {
          url: "product",
          method: "PUT",
          body: data,
        };
      },
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (productId: number) => {
        return {
          url: `product/${productId}`,
          method: "DELETE",
        };
      },
    }),
  }),
});

export const {
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = adminApi;
