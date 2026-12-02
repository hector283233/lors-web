import { configureStore } from "@reduxjs/toolkit";
import catalogReducer from "./catalogSlice";
import productReducer from "./productSlice";
import siteReducer from "./siteSlice";

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    product: productReducer,
    site: siteReducer,
  },
});