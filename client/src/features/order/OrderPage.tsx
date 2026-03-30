import { useNavigate } from "react-router-dom";
import { useFetchOrderQuery } from "./orderApi";
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { format } from "date-fns";
import { CurrencyFormat } from "../../lib/util";

export default function OrderPage() {
  const { data: order, isLoading } = useFetchOrderQuery();

  const navigate = useNavigate();

  if(isLoading) return <Typography>Order Loading...</Typography>

  if (!order) return <Typography variant="h5">No order available</Typography>;

  return (
    <Container maxWidth="md">
      <Typography variant="h5" align="center">
        My orders
      </Typography>
      <Paper sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">Order</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {order.map((o) => (
              <TableRow
                key={o.id}
                hover
                onClick={() => navigate(`/order/${o.id}`)}
                style={{ cursor: "pointer" }}
              >
                <TableCell align="center"># {o.id}</TableCell>
                <TableCell>{format(o.orderDate, "dd MM yyyy")}</TableCell>
                <TableCell>{CurrencyFormat(o.total)}</TableCell>
                <TableCell>{o.orderStatus}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
