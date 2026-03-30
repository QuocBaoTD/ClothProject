import {
  Box,
  Typography,
  Divider,
  Button,
  TextField,
  Paper,
} from "@mui/material";
import { CurrencyFormat } from "../../../lib/util";

import { Link, useLocation } from "react-router-dom";
import { useBasket } from "../../../lib/hooks/useBasket";
import {
  useAddCouponMutation,
  useDeleteCouponMutation,
} from "../../../features/basket/basketApi";
import { FieldValues, useForm } from "react-hook-form";
import { LoadingButton } from "@mui/lab";
import { Delete } from "@mui/icons-material";

export default function OrderSummary() {
  const { subtotal, deliveryFee, discount, basket, total } = useBasket();
  const location = useLocation();

  const [addCounpon] = useAddCouponMutation();
  const [deleteCounpon, { isLoading }] = useDeleteCouponMutation();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = async (data: FieldValues) => {
    await addCounpon(data.coupon);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      maxWidth="lg"
      mx="auto"
    >
      <Paper sx={{ mb: 2, p: 3, width: "100%", borderRadius: 3 }}>
        <Typography variant="h6" component="p" fontWeight="bold">
          Order summary
        </Typography>
        <Typography variant="body2" sx={{ fontStyle: "italic" }}>
          Orders over $100 qualify for free delivery!
        </Typography>
        <Box mt={2}>
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="textSecondary">Subtotal</Typography>
            <Typography>{CurrencyFormat(subtotal)}</Typography>
          </Box>

          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="textSecondary">Discount</Typography>
            <Typography color="success">-{CurrencyFormat(discount)}</Typography>
          </Box>
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="textSecondary">Delivery fee</Typography>
            <Typography>{CurrencyFormat(deliveryFee)}</Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="textSecondary">Total</Typography>
            <Typography>{CurrencyFormat(total)}</Typography>
          </Box>
        </Box>

        <Box mt={2}>
          {!location.pathname.includes("checkout") && (
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mb: 1 }}
              component={Link}
              to="/checkout"
            >
              Checkout
            </Button>
          )}
          <Button fullWidth component={Link} to="/catalog">
            Continue Shopping
          </Button>
        </Box>
      </Paper>

      {/* Coupon section */}
      {location.pathname.includes("checkout") && (
        <Paper sx={{ width: "100%", borderRadius: 3, p: 3 }}>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Typography variant="subtitle1" component="label">
              Do you have a voucher code?
            </Typography>

            {basket?.coupon && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography fontWeight="bold" variant="body2">
                  {basket.coupon.name} applied
                </Typography>
                <LoadingButton //delete button using loading to user does not need to reload page
                  loading={isLoading}
                  onClick={() => deleteCounpon()}
                >
                  <Delete color="error" />
                </LoadingButton>
              </Box>
            )}

            <TextField
              label="Voucher code"
              variant="outlined"
              fullWidth
              disabled={!!basket?.coupon}
              {...register("code", { required: "Voucher code missing" })}
              sx={{ my: 2 }}
            />

            <LoadingButton
              loading={isSubmitting}
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={!!basket?.coupon}
            >
              Apply code
            </LoadingButton>
          </form>
        </Paper>
      )}
    </Box>
  );
}
