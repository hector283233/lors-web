import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProduct } from "../api/catalog";

// Products are cached per language: "ru:lr-i2000"
export const productKey = (lang, slug) => `${lang}:${slug}`;

export const fetchProduct = createAsyncThunk(
  "product/fetch",
  ({ slug }) => getProduct(slug),
  {
    // Don't download a product again if we already have it
    condition: ({ slug, lang }, { getState }) => {
      const status = getState().product.status[productKey(lang, slug)];
      return status !== "loading" && status !== "succeeded";
    },
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: { byKey: {}, status: {} },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state, action) => {
        const { slug, lang } = action.meta.arg;
        state.status[productKey(lang, slug)] = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        const key = productKey(action.meta.arg.lang, action.meta.arg.slug);
        state.byKey[key] = action.payload;
        state.status[key] = "succeeded";
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.status[productKey(action.meta.arg.lang, action.meta.arg.slug)] = "failed";
      });
  },
});

export default productSlice.reducer;