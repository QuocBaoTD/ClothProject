import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../api/baseApi";
import { CreateOrder, Order } from "../../app/models/order";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    fetchOrder: builder.query<Order[], void>({
      query: () => "order",
      providesTags: ["Order"]
    }),
    fetchOrderDetailed: builder.query<Order, number>({
      query: (id) => ({
        url: `order/${id}`,
      }),
    }),
    createOrder: builder.mutation<Order, CreateOrder>({
      query: (order) => ({
        url: "order",
        method: "POST",
        body: order,
      }),
      onQueryStarted: async (_, {dispatch, queryFulfilled}) => {
        await queryFulfilled;
        dispatch(orderApi.util.invalidateTags(["Order"]))
      }
    }),
  }),
});

export const {
  useFetchOrderDetailedQuery,
  useFetchOrderQuery,
  useCreateOrderMutation 
} = orderApi;
