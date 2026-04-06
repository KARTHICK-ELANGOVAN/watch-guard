import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  DashboardMetric,
  HealthItem,
  QuickAction,
  SubscriptionRecord,
  TrendPoint,
} from "@/data/dashboard";
import { fetchDashboardData } from "@/services/dashboardService";

interface DashboardState {
  metrics: DashboardMetric[];
  revenueTrend: TrendPoint[];
  renewalTrend: TrendPoint[];
  subscriptions: SubscriptionRecord[];
  quickActions: QuickAction[];
  healthItems: HealthItem[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: DashboardState = {
  metrics: [],
  revenueTrend: [],
  renewalTrend: [],
  subscriptions: [],
  quickActions: [],
  healthItems: [],
  status: "idle",
  error: null,
};

export const loadDashboardData = createAsyncThunk(
  "dashboard/loadDashboardData",
  async () => {
    return fetchDashboardData();
  },
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadDashboardData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadDashboardData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.metrics = action.payload.metrics;
        state.revenueTrend = action.payload.revenueTrend;
        state.renewalTrend = action.payload.renewalTrend;
        state.subscriptions = action.payload.subscriptions;
        state.quickActions = action.payload.quickActions;
        state.healthItems = action.payload.healthItems;
      })
      .addCase(loadDashboardData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unable to load dashboard data.";
      });
  },
});

export default dashboardSlice.reducer;
