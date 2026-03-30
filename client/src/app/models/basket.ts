import { Product } from "./product";

export type Basket = {
  basketId: string;
  basketItems: BasketItem[];
  clientSecret?: string;
  paymentIntentId?: string;
  coupon: Coupon | null
};

export class BasketItem {
  constructor(product: Product, quatity: number) {
    this.productId = product.productId;
    this.name = product.productName;
    this.price = product.price;
    this.pictureUrl = product.pictureUrl;
    this.brand = product.brand;
    this.type = product.type;
    this.quantity = quatity;
  }
  productId: number;
  name: string;
  price: number;
  pictureUrl: string;
  brand: string;
  type: string;
  quantity: number;
}

export type Coupon = {
  name: string;
  couponId: string;
  amountOff?: number;
  percentOff?: number;
  promotionCode: string;
};
