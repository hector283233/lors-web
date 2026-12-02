import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getCategories, getProducts } from "../api/catalog";

export const fetchCategories = createAsyncThunk("catalog/fetchCategories", () => getCategories());

export const fetchFeatured = createAsyncThunk("catalog/fetchFeatured", () => getProducts({ featured: true }));

// Products page: one page of results for the current filters
export const fetchProducts = createAsyncThunk("catalog/fetchProducts", ({ category, search, page = 1 } = {}) =>
  getProducts({ category: category || undefined, search: search || undefined, page })
);

const initialState = {
  categories: { items: [], status: "idle" },
  featured: { items: [], status: "idle" },
  list: { items: [], count: 0, page: 1, hasMore: false, loadingMore: false, status: "idle" },
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Categories
      .addCase(fetchCategories.pending, (state) => {
        state.categories.status = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories.status = "succeeded";
        state.categories.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categories.status = "failed";
      })
      // Featured products (home page)
      .addCase(fetchFeatured.pending, (state) => {
        state.featured.status = "loading";
      })
      .addCase(fetchFeatured.fulfilled, (state, action) => {
        state.featured.status = "succeeded";
        state.featured.items = action.payload.results;
      })
      .addCase(fetchFeatured.rejected, (state) => {
        state.featured.status = "failed";
      })
      // Products page
      .addCase(fetchProducts.pending, (state, action) => {
        state.list.status = "loading";
        state.list.loadingMore = (action.meta.arg?.page || 1) > 1;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const page = action.meta.arg?.page || 1;
        const { results, count, next } = action.payload;
        state.list.items = page > 1 ? [...state.list.items, ...results] : results;
        state.list.count = count;
        state.list.page = page;
        state.list.hasMore = Boolean(next);
        state.list.loadingMore = false;
        state.list.status = "succeeded";
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        if (action.meta.aborted) return; // a newer search replaced this request
        state.list.status = "failed";
        state.list.loadingMore = false;
      });
  },
});

export default catalogSlice.reducer;