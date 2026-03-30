import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../api/baseApi";
import { Basket, BasketItem } from "../../app/models/basket";
import { Product } from "../../app/models/product";
import { basketApi } from "./basketApi";

function isBasketItem(product: Product | BasketItem): product is BasketItem {
  return (product as BasketItem).quantity !== undefined;
}

export const addBasketApi = createApi({
  reducerPath: "basketApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Basket"],
  endpoints: (builder) => ({
    fetchBasket: builder.query<Basket, void>({
      query: () => "basket",
      providesTags: ["Basket"],
    }),
    addBasketApi: builder.mutation<
      Basket,
      { product: Product | BasketItem; quantity: number }
    >({
      query: ({ product, quantity }) => {
        const productId = product.productId;

        return {
          url: `basket?productId=${productId}&quantity=${quantity}`,
          method: "POST",
        };
      },
      onQueryStarted: async (
        { product, quantity },
        { dispatch, queryFulfilled }
      ) => {
        const pathResult = dispatch(
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            const existingItem = draft.basketItems.find((p) => p.productId);

            if (existingItem) existingItem.quantity += quantity;
            else {
              draft.basketItems.push(
                isBasketItem(product)
                  ? product
                  : {
                      ...product,
                      productId: product.productId,
                      quantity,
                      name: product.productName,
                    }
              );
            }
          })
        );

        try {
          await queryFulfilled;
          dispatch(basketApi.util.invalidateTags(["Basket"]));
        } catch (error) {
          console.log(error);
          pathResult.undo();
        }
      },
    }),
  }),
});

export const { useFetchBasketQuery, useAddBasketApiMutation } = addBasketApi;