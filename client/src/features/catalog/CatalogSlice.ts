import { ProductParams } from "../../app/models/productParams";

export const initialState: ProductParams = {
  pageNumber: 1,
  pageSize: 8,
  type: [],
  brand: [],
  searchTerm: "",
  orderBy: "name",
};
