import { Box, Grid2, IconButton, Paper, Typography } from "@mui/material";
import { BasketItem } from "../../app/models/basket";
import { Add, Close, Remove } from "@mui/icons-material";
import {
  useAddBasketItemMutation,
  useRemoveBasketItemMutation,
} from "./basketApi";
import { CurrencyFormat } from "../../lib/util";

type Props = {
  basketItem: BasketItem;
};

export default function BasketItems({ basketItem }: Props) {
  const [removeBasketItem] = useRemoveBasketItemMutation();
  const [addBasketItem] = useAddBasketItemMutation();

  return (
    <Paper
      sx={{
        height: 140,
        borderRadius: 3,
        display: "flex",
        justifyContent: "space-between",
        alignContent: "center",
        mb: 2,
      }}
    >
      <Box display="flex" alignItems="center">
        <Box
          component="img"
          src={basketItem.pictureUrl}
          alt={basketItem.name}
          sx={{
            width: 100,
            height: 100,
            objectFit: "cover",
            marginRight: 8,
            ml: 4,
          }}
        />

        <Box display="flex" flexDirection="column" gap={1}>
          <Typography variant="h6">{basketItem.name}</Typography>
          <Box display="flex" alignItems="center" gap={3}>
            <Typography sx={{ fontSize: "1.1rem" }}>
              {CurrencyFormat(basketItem.price)} x {basketItem.quantity}
            </Typography>

            <Typography sx={{ fontSize: "1.1rem" }} color="primary">
              {CurrencyFormat(basketItem.price * basketItem.quantity)}{" "}
            </Typography>
          </Box>

          <Grid2 container spacing={1} alignItems="center">
            <IconButton
              onClick={() =>
                removeBasketItem({
                  productId: basketItem.productId,
                  quantity: 1,
                })
              }
              color="error"
              size="small"
              sx={{ border: 1, borderRadius: 1, minWidth: 0 }}
            >
              <Remove />
            </IconButton>
            <Typography variant="h6">{basketItem.quantity}</Typography>
            <IconButton
              onClick={() =>
                addBasketItem({ product: basketItem, quantity: 1 })
              }
              color="success"
              size="small"
              sx={{ border: 1, borderRadius: 1, minWidth: 0 }}
            >
              <Add />
            </IconButton>
          </Grid2>
        </Box>
      </Box>

      <IconButton
        onClick={() =>
          removeBasketItem({
            productId: basketItem.productId,
            quantity: basketItem.quantity,
          })
        }
        color="error"
        size="small"
        sx={{
          border: 1,
          borderRadius: 1,
          minWidth: 0,
          alignSelf: "start",
          mr: 1,
          mt: 1,
        }}
      >
        <Close />
      </IconButton>
    </Paper>
  );
}
