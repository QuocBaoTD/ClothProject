import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Typography,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { Order } from "../../app/models/order";
import { addressString, CurrencyFormat, paymentString } from "../../lib/util";

export default function CheckoutSuccess() {
  const { state } = useLocation();

  const order = state.data as Order;

  if (!order) return <Typography>Problem accessing the order</Typography>;

  const address = order.shippingAddress;

  const card = order.paymentSummary;

  return (
    <Container maxWidth="md">
      <>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Thank you for your order!
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          Your order <strong>#{order.id}</strong>will never be processed
        </Typography>
        <Paper
          elevation={1}
          sx={{ p: 2, mb: 2, display: "flex", flexDirection: "column", gap: 1 }}
        >
          <Box display="flex" justifyContent="space-between">
            <Typography variant="body2" color="textSecondary">
              Order date
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              {order.orderDate}
            </Typography>
          </Box>
          <Divider />

          <Box display="flex" justifyContent="space-between">
            <Typography variant="body2" color="textSecondary">
              Payment method
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              {paymentString(card)}
            </Typography>
          </Box>
          <Divider />
          <Box display="flex" justifyContent="space-between">
            <Typography variant="body2" color="textSecondary">
              Shipping address
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              {addressString(address)}
            </Typography>
          </Box>
          <Divider />

          <Box display="flex" justifyContent="space-between">
            <Typography variant="body2" color="textSecondary">
              Ammount
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              {CurrencyFormat(order.total)}
            </Typography>
          </Box>
        </Paper>

        <Box display="flex" justifyContent="flex-start" gap={2}>
          <Button
            variant="contained"
            component={Link}
            to={`/order/${order.id}`}
          >
            View your oder
          </Button>

          <Button
            component={Link}
            to="/catalog"
            variant="outlined"
            color="primary"
          >
            Continue Shopping
          </Button>
        </Box>
      </>
    </Container>
  );
}
