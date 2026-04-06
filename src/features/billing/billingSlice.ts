import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  BillingAddress,
  BillingSummary,
  InvoiceRecord,
  PaymentMethod,
} from "@/data/billing";
import {
  fetchBillingAddress,
  fetchBillingSummary,
  fetchInvoices,
  fetchPaymentMethods,
} from "@/services/billingService";

interface BillingState {
  invoices: InvoiceRecord[];
  summary: BillingSummary | null;
  paymentMethods: PaymentMethod[];
  billingAddress: BillingAddress | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: BillingState = {
  invoices: [],
  summary: null,
  paymentMethods: [],
  billingAddress: null,
  status: "idle",
  error: null,
};

export const loadBillingData = createAsyncThunk(
  "billing/loadBillingData",
  async () => {
    const [invoices, summary, paymentMethods, billingAddress] = await Promise.all([
      fetchInvoices(),
      fetchBillingSummary(),
      fetchPaymentMethods(),
      fetchBillingAddress(),
    ]);

    return { invoices, summary, paymentMethods, billingAddress };
  },
);

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadBillingData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadBillingData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.invoices = action.payload.invoices;
        state.summary = action.payload.summary;
        state.paymentMethods = action.payload.paymentMethods;
        state.billingAddress = action.payload.billingAddress;
      })
      .addCase(loadBillingData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to load billing information.";
      });
  },
});

export default billingSlice.reducer;
