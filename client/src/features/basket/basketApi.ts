import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../api/baseApi";
import { Basket, BasketItem } from "../../app/models/basket";
import { Product } from "../../app/models/product";
import Cookies from "js-cookie";

//Helper guard function to qualify product or BasketItem type
function isBasketItem(product: Product | BasketItem): product is BasketItem {
  return (product as BasketItem).quantity !== undefined;
}

export const basketApi = createApi({
  reducerPath: "basketApi",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Basket"],
  endpoints: (builder) => ({
    fetchBasket: builder.query<Basket, void>({
      query: () => "basket",
      providesTags: ["Basket"],
    }),
    addBasketItem: builder.mutation<
      Basket,
      { product: Product | BasketItem; quantity: number }
    >({
      query: ({ product, quantity }) => {
        const productId = isBasketItem(product)
          ? product.productId
          : product.productId; //true BasketItem: fasle product
        return {
          url: `basket?productId=${productId}&quantity=${quantity}`,
          method: "POST",
        };
      },
      onQueryStarted: async (
        { product, quantity },
        { dispatch, queryFulfilled }
      ) => {
        let isNewBasket = false;

        const pathResult = dispatch(
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            const productId = isBasketItem(product)
              ? product.productId
              : product.productId;

            if (!draft.basketId) {
              isNewBasket = true;

              if (!isNewBasket) {
                const existingItem = draft.basketItems.find(
                  (p) => p.productId == productId
                );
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
              }
            }
          })
        );

        try {
          await queryFulfilled;
          if (isNewBasket) dispatch(basketApi.util.invalidateTags(["Basket"]));
        } catch (error) {
          console.log(error);
          pathResult.undo();
        }
      },
    }),

    removeBasketItem: builder.mutation<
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
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            const indexItem = draft.basketItems.findIndex(
              (p) => p.productId == productId
            );

            if (indexItem >= 0) {
              draft.basketItems[indexItem].quantity -= quantity;
              if (draft.basketItems[indexItem].quantity <= 0) {
                draft.basketItems.splice(indexItem, 1);
              }
            }
          })
        );

        try {
          await queryFulfilled;
        } catch (error) {
          console.log(error);
          pathResult.undo();
        }
      },
    }),
    clearBasket: builder.mutation<void, void>({
      queryFn: () => ({ data: undefined }),
      onQueryStarted: async (_, { dispatch }) => {
        dispatch(
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            draft.basketItems = [];
            draft.basketId = "";
          })
        );
        Cookies.remove("basketId");
      },
    }),
    addCoupon: builder.mutation<Basket, string>({
      query: (code: string) => ({
        url: `basket/${code}`,
        method: "POST",
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        const { data: updatedBasket } = await queryFulfilled;

        dispatch(
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            Object.assign(draft, updatedBasket);
          })
        );
      },
    }),
    deleteCoupon: builder.mutation<Basket, void>({
      query: () => ({
        url: "basket/remove-coupon",
        method: "DELETE",
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        await queryFulfilled;
        dispatch(
          basketApi.util.updateQueryData("fetchBasket", undefined, (draft) => {
            draft.coupon = null;
          })
        );
      },
    }),
  }),
});

export const {
  useFetchBasketQuery,
  useAddBasketItemMutation,
  useRemoveBasketItemMutation,
  useClearBasketMutation,
  useAddCouponMutation,
  useDeleteCouponMutation,
} = basketApi;
