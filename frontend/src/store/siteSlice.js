import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getSiteSettings } from "../api/catalog";

export const fetchSiteSettings = createAsyncThunk("site/fetch", () => getSiteSettings());

const siteSlice = createSlice({
  name: "site",
  initialState: { data: null, status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSiteSettings.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSiteSettings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchSiteSettings.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default siteSlice.reducer;