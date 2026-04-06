import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { Product, ProductCategory } from "@/data/catalog";
import { fetchProductCatalog } from "@/services/catalogService";

interface CatalogState {
  categories: ProductCategory[];
  products: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CatalogState = {
  categories: [],
  products: [],
  status: "idle",
  error: null,
};

export const loadCatalogData = createAsyncThunk("catalog/loadCatalogData", async () => {
  return fetchProductCatalog();
});

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCatalogData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadCatalogData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.categories = action.payload.categories;
        state.products = action.payload.products;
      })
      .addCase(loadCatalogData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to load product catalog.";
      });
  },
});

export default catalogSlice.reducer;
