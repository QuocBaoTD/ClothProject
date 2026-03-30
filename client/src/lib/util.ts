import { ConfirmationToken } from "@stripe/stripe-js";
import { PaymentSummary, ShippingAddress } from "../app/models/order";
import { FieldValues, Path, UseFormSetError } from "react-hook-form";

type ShippingRule = {
  minSubTotal: number;
  maxSubTotal: number;
  shippingFee: number;
};

const shippingRule: ShippingRule[] = [
  { minSubTotal: 0, maxSubTotal: 49999, shippingFee: 50.0 },
  { minSubTotal: 5000, maxSubTotal: 9999, shippingFee: 30.0 },
  { minSubTotal: 100000, maxSubTotal: Infinity, shippingFee: 0 },
];

export function CurrencyFormat(amount: number) {
  return "$ " + (amount / 100).toFixed(2);
}

export function CalculateShippingRule(subtotal: number) {
  for (const feeRule of shippingRule) {
    if (subtotal >= feeRule.minSubTotal && subtotal <= feeRule.maxSubTotal) {
      return feeRule.shippingFee;
    }
  }

  return 0;
}

export function filterEmptyValues(value: object) {
  const filterParams = Object.fromEntries(
    Object.entries(value).filter(
      ([, value]) =>
        value !== "" &&
        value !== null &&
        value !== undefined &&
        value.length !== 0
    )
  );
  return filterParams;
}

export const addressString = (address: ShippingAddress) => {
  return `${address?.name}, ${address?.line1}, 
         ${address?.city}, ${address?.state}, ${address?.postal_code}, 
         ${address?.country}`;
};

export const paymentString = (card: PaymentSummary) => {
  return `${card?.brand?.toLocaleUpperCase()}, **** **** **** ${
    card?.last4
  } Exp:${card?.exp_month}/${card?.exp_year}`;
};

export const addressTokenString = (
  confirmationToken: ConfirmationToken | null
) => {
  if (!confirmationToken?.shipping) return "";

  const { address, name } = confirmationToken.shipping;

  return `${name}, ${address?.line1}, ${address?.city}, ${address?.state} , ${address?.postal_code}, ${address?.country}`;
};

export const paymentTokenString = (
  confirmationToken: ConfirmationToken | null
) => {
  if (!confirmationToken?.payment_method_preview) return "";

  const { card } = confirmationToken.payment_method_preview;

  return `${card?.brand.toUpperCase()}, **** **** **** ${card?.last4}, Exp: ${
    card?.exp_month
  }/${card?.exp_year}`;
};

export function handleApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fieldNames: Path<T>[]
) {
  const apiError = (error as { message: string }) || {};

  if (apiError.message && typeof apiError.message === "string") {
    const errorArray = apiError.message.split(",");

    errorArray.forEach((error) => {
      const matchField = fieldNames.find((fieldName) =>
        error.toLowerCase().includes(fieldName.toString().toLowerCase())
      );
      if (matchField) setError(matchField, { message: error.trim() });
    });
  }
}
