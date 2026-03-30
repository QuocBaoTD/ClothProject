import { Grid2, Typography } from "@mui/material";
import { useFetchBasketQuery } from "./basketApi";
import BasketItems from "./BasketItems";
import OrderSummary from "../../app/shared/Components/OrderSummary";

export default function BasketPage() {
  const { data, isLoading } = useFetchBasketQuery();

  if (isLoading) return <Typography>Loading basket...</Typography>;

  if (!data || data.basketItems.length === 0)
    return <Typography variant="h3">Your basket is empty</Typography>;

  return (
    <Grid2 container spacing={2}>
      <Grid2 size={8}>
        {data.basketItems.map((item) => (
          <BasketItems basketItem={item} key={item.productId} />
        ))}
      </Grid2>

      <Grid2 size={4}>
        <OrderSummary />
      </Grid2>
    </Grid2>
  );
}
