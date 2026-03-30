import { Grid2 } from "@mui/material";
import { Product } from "../../app/models/product";
import ProductCard from "./ProductCard";

type Props = {
  product: Product[];
};

export default function ProductList({ product }: Props) {
  return (
    <Grid2 container spacing={3}>
      {product.map((p) => (
        <Grid2 size={3} display="flex" key={p.productId}>
          <ProductCard product={p} />
        </Grid2>
      ))}
    </Grid2>
  );
}
