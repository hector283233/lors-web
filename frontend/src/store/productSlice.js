import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../api/catalog";

export const fetchProducts = createAsyncThunk("products/fetch", (params = {}) => getProducts(params));

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], count: 0, status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.results;
        state.count = action.payload.count;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;