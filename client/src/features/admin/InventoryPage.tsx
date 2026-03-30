import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../app/store/store";
import { useFetchProductsQuery } from "../catalog/catalogApi";
import  { useState } from "react";
import { CurrencyFormat } from "../../lib/util";
import { Delete, Edit } from "@mui/icons-material";
import AddPagination from "../../app/shared/Components/AddPagination";
import { setPageNumber } from "../../app/models/productParams";
import ProductForm from "./ProductForm";
import { Product } from "../../app/models/product";
import { useDeleteProductMutation } from "./adminApi";

export default function InventoryPage() {
  const productParams = useAppSelector((state) => state.catalog);
  const { data, refetch } = useFetchProductsQuery(productParams);
  const [deleteProduct] = useDeleteProductMutation();

  const dispatch = useAppDispatch();
  const [editMode, setEditMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectedProduct = (product: Product) => {
    setSelectedProduct(product);
    setEditMode(true);
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
     await deleteProduct(productId)
      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  if (editMode) {
    return (
      <ProductForm
        setEditMode={setEditMode}
        product={selectedProduct}
        refetch={refetch}
        setSelectedProduct={setSelectedProduct} //pass setSelectedProduct to set value empty in ProductForm
      />
    );
    //passing product and edit mode for productForm
  }

  return (
    <>
      <Box display="flex" justifyContent="space-between">
        <Typography sx={{ p: 2 }} variant="h4">
          Inventory
        </Typography>
        <Button
          onClick={() => setEditMode(true)}
          sx={{ m: 2 }}
          size="large"
          variant="contained"
        >
          Create
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell align="left">Product</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="center">Type</TableCell>
              <TableCell align="center">Brand</TableCell>
              <TableCell align="right">Quantity</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data &&
              data.items.map((product) => (
                <TableRow
                  key={product.productId}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {product.productId}
                  </TableCell>
                  <TableCell align="left">
                    <Box display="flex" alignItems="center">
                      <img
                        src={product.pictureUrl}
                        alt={product.productName}
                        style={{ height: 50, marginRight: 20 }}
                      />
                      <span>{product.productName}</span>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    {CurrencyFormat(product.price)}
                  </TableCell>
                  <TableCell align="center">{product.type}</TableCell>
                  <TableCell align="center">{product.brand}</TableCell>
                  <TableCell align="center">{product.qualityInStock}</TableCell>
                  <TableCell align="right">
                    <Button
                      onClick={() => handleSelectedProduct(product)}
                      startIcon={<Edit />}
                    />{" "}
                    {/* adding function for edit button */}
                    <Button
                      onClick={() => handleDeleteProduct(product.productId)}
                      startIcon={<Delete />}
                      color="error"
                    />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <Box sx={{ p: 3 }}>
          {data?.pagination && data.items.length > 0 && (
            <AddPagination
              metadata={data.pagination}
              onPageChange={(page: number) => dispatch(setPageNumber(page))}
            />
          )}
        </Box>
      </TableContainer>
    </>
  );
}
