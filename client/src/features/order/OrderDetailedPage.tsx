import { Link, useParams } from "react-router-dom";
import { useFetchOrderDetailedQuery } from "./orderApi";
import {
  Card,
  Box,
  Typography,
  Button,
  Divider,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import { format } from "date-fns";
import { addressString, CurrencyFormat, paymentString } from "../../lib/util";

export default function OrderDetailedPage() {
  const { id } = useParams();

  const { data: order, isLoading } = useFetchOrderDetailedQuery(+id!);

  if (isLoading) return <Typography>Order detail loading...</Typography>;
  if (!order) return <Typography variant="h5">Order not found</Typography>;

  return (
    <Card sx={{ p: 2, maxWidth: "md", mx: "auto" }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h5" align="center">
          Order Summary for #{order.id}
        </Typography>

        <Button component={Link} to="/order" variant="outlined">
          Back to Order
        </Button>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box>
        <Typography variant="h6" fontWeight="bold">
          Billing and delivery information
        </Typography>
        <Box component="dl">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Shipping address
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {addressString(order.shippingAddress)}
          </Typography>
        </Box>

        <Box component="dl">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Payment infor
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {paymentString(order.paymentSummary)}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box>
        <Typography variant="h6" fontWeight="bold">
          Order Detail
        </Typography>

        <Box component="dl">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Email address
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {order.buyerEmail}
          </Typography>
        </Box>

        <Box component="dl">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Order Status
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {order.orderStatus}
          </Typography>
        </Box>

        <Box component="dl">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Order Date
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {format(order.orderDate, "dd MMM yyyy")}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <TableContainer>
        <Table>
          <TableBody>
            {order?.orderItems.map((item) => (
              <TableRow
                key={item.productId}
                sx={{ borderBottom: "1px sold rgba(224, 224,224, 1)" }}
              >
                <TableCell sx={{ py: 4 }}>
                  <Box display="flex" alignItems="center" gap={3}>
                    <img
                      src={item.pictureUrl}
                      alt={item.name}
                      style={{ width: 40, height: 40 }}
                    />
                    <Typography>{item.name}</Typography>
                  </Box>
                </TableCell>

                <TableCell align="center" sx={{ p: 4 }}>
                  x {item.quantity}
                </TableCell>

                <TableCell align="right" sx={{ p: 4 }}>
                  {CurrencyFormat(item.price * item.quantity)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mx={3}>
        <Box component="dl" display="flex" justifyContent="space-between">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            SubTotal
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {CurrencyFormat(order.subTotal)}
          </Typography>
        </Box>

        <Box component="dl" display="flex" justifyContent="space-between">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Discount
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {CurrencyFormat(order.discount)}
          </Typography>
        </Box>

        <Box component="dl" display="flex" justifyContent="space-between">
          <Typography component="dt" variant="subtitle1" fontWeight="500">
            Delivery
          </Typography>

          <Typography component="dd" variant="body2" fontWeight="300">
            {CurrencyFormat(order.deliveryFee)}
          </Typography>
        </Box>
      </Box>

      <Box component="dl" display="flex" justifyContent="space-between" mx={3}>
        <Typography component="dt" variant="subtitle1" fontWeight="500">
          Total
        </Typography>

        <Typography component="dd" variant="body2" fontWeight="700">
          {CurrencyFormat(order.total)}
        </Typography>
      </Box>
    </Card>
  );
}
