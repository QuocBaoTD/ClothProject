import Grid2 from "@mui/material/Grid2";
import ProductList from "./ProductList";
import { useFetchFiltersQuery, useFetchProductsQuery } from "./catalogApi";
import Filters from "./Filters";
import { useAppDispatch, useAppSelector } from "../../app/store/store";
import AddPagination from "../../app/shared/Components/AddPagination";
import { setPageNumber } from "../../app/models/productParams";
import { Typography } from "@mui/material";

export default function Catalog() {
  const productParams = useAppSelector((state) => state.catalog);
  const { data: filtersData, isLoading: filterLoading } =
    useFetchFiltersQuery();
  const { data, isLoading } = useFetchProductsQuery(productParams);
  const dispatch = useAppDispatch();

  if (isLoading || !data || !filtersData || filterLoading)
    return <div>Loading...</div>;

  return (
    <Grid2 container spacing={4}>
      <Grid2 size={3}>
        <Filters filtersData={filtersData} />
      </Grid2>
      <Grid2 size={9}>
        {data.items && data.items.length > 0 ? (
          <>
            <ProductList product={data.items} />
            <AddPagination
              metadata={data.pagination}
              onPageChange={(page: number) => {
                dispatch(setPageNumber(page));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </>
        ) : (
          <Typography variant="h5">
            There are no result for this filter
          </Typography>
        )}
      </Grid2>
    </Grid2>
  );
}
