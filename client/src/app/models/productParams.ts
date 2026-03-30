import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../../features/catalog/CatalogSlice";

export type ProductParams = {
  orderBy: string;
  searchTerm?: string;
  type: string[];
  brand: string[];
  pageNumber: number;
  pageSize: number;
};

export const catalogSlice = createSlice({
  name: "catalogSlice",
  initialState,
  reducers: {
    setPageNumber(state, action) {
      state.pageNumber = action.payload;
    },
    setPageSize(state, action) {
      state.pageSize = action.payload;
    },
    setOrderBy(state, action) {
      state.orderBy = action.payload;
      state.pageNumber = 1;
    },
    setTypes(state, action) {
      state.type = action.payload;
      state.pageNumber = 1;
    },
    setBrands(state, action) {
      state.brand = action.payload;
      state.pageNumber = 1;
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
      state.pageNumber = 1;
    },
    setResetPrams() {
      return initialState;
    },
  },
});

export const {
  setBrands,
  setOrderBy,
  setPageNumber,
  setPageSize,
  setSearchTerm,
  setTypes,
  setResetPrams,
} = catalogSlice.actions;
