import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { PurchaseRecord } from "@/data/purchase";
import { fetchPurchaseData } from "@/services/purchaseService";

interface PurchaseState {
  records: PurchaseRecord[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: PurchaseState = {
  records: [],
  status: "idle",
  error: null,
};

export const loadPurchaseData = createAsyncThunk(
  "purchase/loadPurchaseData",
  async () => {
    return fetchPurchaseData();
  },
);

const purchaseSlice = createSlice({
  name: "purchase",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadPurchaseData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadPurchaseData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.records = action.payload.records;
      })
      .addCase(loadPurchaseData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to load purchase data.";
      });
  },
});

export default purchaseSlice.reducer;
