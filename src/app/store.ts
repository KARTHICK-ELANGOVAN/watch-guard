import { configureStore } from "@reduxjs/toolkit";

import billingReducer from "@/features/billing/billingSlice";
import catalogReducer from "@/features/catalog/catalogSlice";
import dashboardReducer from "@/features/dashboard/dashboardSlice";
import purchaseReducer from "@/features/purchase/purchaseSlice";
import renewalsReducer from "@/features/renewals/renewalsSlice";
import uiReducer from "@/features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    billing: billingReducer,
    catalog: catalogReducer,
    dashboard: dashboardReducer,
    purchase: purchaseReducer,
    renewals: renewalsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
