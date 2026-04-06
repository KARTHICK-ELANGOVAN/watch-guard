import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { RenewalAction, RenewalRecord } from "@/data/renewals";
import { fetchRenewalsData } from "@/services/renewalsService";

interface Benefit {
  title: string;
  description: string;
}

interface RenewalsState {
  actions: RenewalAction[];
  benefits: Benefit[];
  records: RenewalRecord[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: RenewalsState = {
  actions: [],
  benefits: [],
  records: [],
  status: "idle",
  error: null,
};

export const loadRenewalsData = createAsyncThunk(
  "renewals/loadRenewalsData",
  async () => {
    return fetchRenewalsData();
  },
);

const renewalsSlice = createSlice({
  name: "renewals",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadRenewalsData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadRenewalsData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.actions = action.payload.actions;
        state.benefits = action.payload.benefits;
        state.records = action.payload.records;
      })
      .addCase(loadRenewalsData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to load renewals data.";
      });
  },
});

export default renewalsSlice.reducer;
