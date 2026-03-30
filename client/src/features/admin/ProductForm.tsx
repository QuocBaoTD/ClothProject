import { FieldValues, useForm } from "react-hook-form";
import { createProductSchema } from "../../lib/schemas/createProductSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Grid2, Paper, Typography } from "@mui/material";
import AddTextInput from "../../app/shared/Components/AddTextInput";
import { useFetchFiltersQuery } from "../catalog/catalogApi";
import AddSelectInput from "../../app/shared/Components/AddSelectInput";
import AddDropZone from "../../app/shared/Components/AddDropZone";
import { Product } from "../../app/models/product";
import { useEffect } from "react";
import { useCreateProductMutation, useUpdateProductMutation } from "./adminApi";
import { LoadingButton } from "@mui/lab";
import { handleApiError } from "../../lib/util";

type Props = {
  setEditMode: (value: boolean) => void;
  product: Product | null;
  refetch: () => void;
  setSelectedProduct: (value: Product | null) => void
};

export default function ProductForm({ setEditMode, product, refetch, setSelectedProduct }: Props) {
  const {
    control,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { isSubmitting },
  } = useForm<createProductSchema>({
    mode: "onTouched",
    resolver: zodResolver(createProductSchema),
  });

  const { data } = useFetchFiltersQuery();
  const watchFile = watch("file");
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  useEffect(() => {
    if (product) reset(product); //reflex product and using reset to change product

    return () => {
      if (watchFile) URL.revokeObjectURL(watchFile.preview);
    };
  }, [product, reset, watchFile]);

  const createFormData = (items: FieldValues) => {
    const formData = new FormData();

    for (const key in items) {
      formData.append(key, items[key]);
    }

    return formData;
  };

  const onSubmit = async (data: createProductSchema) => {
    try {
      const formData = createFormData(data);

      if(watchFile) formData.append('file', watchFile);

      if (product)
        await updateProduct({
          productId: product.productId,
          data: formData,
        }).unwrap();
        
      else await createProduct(formData);
      setEditMode(false);
      setSelectedProduct(null)
      refetch();
    } catch (error) {
      console.log(error);
      handleApiError<createProductSchema>(error, setError, [
        "brand",
        "description",
        "file",
        "pictureUrl",
        "price",
        "quantityInStock",
        "type",
      ]);
    }
  };

  return (
    <Box component={Paper} sx={{ p: 4, maxWidth: "lg", mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Product details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid2 container spacing={3}>
          <Grid2 size={12}>
            <AddTextInput control={control} name="name" lable="Product name" />
          </Grid2>

          <Grid2 size={6}>
            {data?.brands && (
              <AddSelectInput
                control={control}
                name="brand"
                label="Brand"
                items={data.brands}
              />
            )}
          </Grid2>

          <Grid2 size={6}>
            {data?.types && (
              <AddSelectInput
                control={control}
                name="type"
                label="Type"
                items={data.types}
              />
            )}
          </Grid2>

          <Grid2 size={6}>
            <AddTextInput
              control={control}
              name="price"
              lable="Price in cents"
              type="number"
            />
          </Grid2>

          <Grid2 size={6}>
            <AddTextInput
              control={control}
              name="quantityInStock"
              lable="Quantity in stock"
            />
          </Grid2>

          <Grid2 size={12}>
            <AddTextInput
              control={control}
              name="description"
              lable="Description"
              multiline
              rows={4}
            />
          </Grid2>

          <Grid2
            size={12}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <AddDropZone name="file" control={control} />
            {watchFile?.preview ? ( //if having the old image to drop so we can update if not so we have the image in product before
              <img
                src={watchFile.preview}
                alt="preview of image"
                style={{ maxHeight: 200 }}
              />
            ) : product?.pictureUrl ? (
              <img
                src={product?.pictureUrl}
                alt="preview of image"
                style={{ maxHeight: 200 }}
              />
            ) : null}
          </Grid2>
        </Grid2>
        <Box display="flex" justifyContent="space-between" sx={{ mt: 3 }}>
          <Button
            onClick={() => setEditMode(false)} //pass editMode
            variant="contained"
            color="inherit"
          >
            Cancel
          </Button>
          <LoadingButton
            loading={isSubmitting}
            variant="contained"
            color="success"
            type="submit"
          >
            Submit
          </LoadingButton>
        </Box>
      </form>
    </Box>
  );
}
