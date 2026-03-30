import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../api/baseApi";
import { Basket } from "../../app/models/basket";



export const deleteBasketApi = createApi({
  reducerPath: "basketApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Basket"],
  endpoints: (builder) => ({
    fetchRemoveBasket: builder.query<Basket, void>({
      query: () => "Basket",
      providesTags: ["Basket"],
    }),
    removeBasket: builder.mutation<
      void,
      { productId: number; quantity: number }
    >({
      query: ({ productId, quantity }) => ({
        url: `basket?productId=${productId}&quantity=${quantity}`,
        method: "DELETE",
      }),
      onQueryStarted: async (
        { productId, quantity },
        { dispatch, queryFulfilled }
      ) => {
        const pathResult = dispatch(
          deleteBasketApi.util.updateQueryData(
            "fetchRemoveBasket",
            undefined,
            (draft) => {
              const indexItem = draft.basketItems.findIndex(
                (p) => p.productId === productId
              );

              if (indexItem > 0) {
                draft.basketItems[indexItem].quantity -= quantity;
                if (draft.basketItems[indexItem].quantity <= 0) {
                  draft.basketItems.splice(indexItem, 1);
                }
              }
            }
          )
        );
        try {
          await queryFulfilled;
        } catch (error) {
          console.log(error);
          pathResult.undo();
        }
      },
    }),
  }),
});

export const { useFetchRemoveBasketQuery } = deleteBasketApi;
