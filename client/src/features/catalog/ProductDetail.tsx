import { useParams } from "react-router-dom";
import Grid2 from "@mui/material/Grid2";
import {
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useFetchProductDetailsQuery } from "./catalogApi";
import {
  useAddBasketItemMutation,
  useFetchBasketQuery,
  useRemoveBasketItemMutation,
} from "../basket/basketApi";
import { ChangeEvent, useEffect, useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const [removeBasketItem] = useRemoveBasketItemMutation();
  const [addBasketItem] = useAddBasketItemMutation();
  const { data: basket } = useFetchBasketQuery();
  const [quantity, setQuantity] = useState(0);

  const item = basket?.basketItems.find((p) => p.productId === +id!);
  const { data: product, isLoading } = useFetchProductDetailsQuery(
    id ? +id : 0
  );

  useEffect(() => {
    if (item) setQuantity(item.quantity);
  }, [item]);

  function handleUpdateBasket() {
    if (!product) return;
    const updatedQuantity = item
      ? Math.abs(quantity - item.quantity)
      : quantity;
    if (!item || quantity > item.quantity) {
      addBasketItem({ product, quantity: updatedQuantity });
    } else {
      removeBasketItem({
        productId: product?.productId,
        quantity: updatedQuantity,
      });
    }
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const value = +event.currentTarget.value;

    if (value >= 0) setQuantity(value);
  }

  if (!product || isLoading) return <div>Loading...</div>;

  const productDetails = [
    { label: "Name", value: product.productName },
    { label: "Description", value: product.description },
    { label: "Type", value: product.type },
    { label: "Brand", value: product.brand },
    { label: "Quatity in stock", value: product.qualityInStock },
  ];

  return (
    <Grid2 container spacing={6} maxWidth="lg" sx={{ mx: "auto" }}>
      <Grid2 size={6}>
        <img
          src={product?.pictureUrl}
          alt={product.productName}
          style={{ width: "100%" }}
        />
      </Grid2>

      <Grid2 size={6}>
        <Typography variant="h3">{product.productName}</Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="h4" color="secondary">
          ${(product.price / 100).toFixed(2)}
        </Typography>
        <TableContainer sx={{ "& td": { fontSize: "1rem" } }}>
          <Table>
            <TableBody>
              {productDetails.map((detail, index) => (
                <TableRow key={index}>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    {detail.label}
                  </TableCell>
                  <TableCell>{detail.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Grid2 container spacing={2} marginTop={3}>
          <Grid2 size={6}>
            <TextField
              variant="outlined"
              type="number"
              label="Quatity in brasket"
              fullWidth
              value={quantity}
              onChange={handleInputChange}
            />
          </Grid2>
          <Grid2 size={6}>
            <Button
              onClick={handleUpdateBasket}
              disabled={
                quantity === item?.quantity || (!item && quantity === 0)
              }
              sx={{ height: "55px" }}
              color="primary"
              size="large"
              variant="contained"
              fullWidth
            >
              {item ? "Update Quantity" : "Add To Basket"}
            </Button>
          </Grid2>
        </Grid2>
      </Grid2>
    </Grid2>
  );
}
