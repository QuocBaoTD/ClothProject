import { Box, Button, Paper } from "@mui/material";
import Search from "./Search";
import RadioButtonGroup from "../../app/shared/Components/RadioButtonGroup";
import { useAppDispatch, useAppSelector } from "../../app/store/store";
import {
  setBrands,
  setOrderBy,
  setResetPrams,
} from "../../app/models/productParams";
import CheckBoxButton from "../../app/shared/CheckBoxButton";

type Props = {
  filtersData: {
    brands: string[];
    types: string[];
  };
};

const sortOptions = [
  { value: "name", label: "Alphabetical" },
  { value: "priceDesc", label: "Price: High to Low" },
  { value: "price", label: "Price: Low to High " },
];

export default function Filters({filtersData}: Props) {
  const { orderBy, brand, type } = useAppSelector((state) => state.catalog);
  const dispatch = useAppDispatch();


  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <Paper>
        <Search />
      </Paper>

      <Paper sx={{ p: 3 }}>
        <RadioButtonGroup
          options={sortOptions}
          selectedValue={orderBy}
          onChange={(e) => dispatch(setOrderBy(e.target.value))}
        />
      </Paper>

      <Paper sx={{ p: 3 }}>
        <CheckBoxButton
          items={filtersData?.brands}
          checked={brand}
          onChange={(items: string[]) => dispatch(setBrands(items))}
        />
      </Paper>

      <Paper sx={{ p: 3 }}>
        <CheckBoxButton
          items={filtersData?.types}
          checked={type}
          onChange={(items: string[]) => dispatch(setBrands(items))}
        />
      </Paper>
      <Button onClick={() => dispatch(setResetPrams())}>Reset filter</Button>
    </Box>
  );
}
