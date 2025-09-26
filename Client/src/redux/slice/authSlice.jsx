import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/APis";

export const checkAuth = createAsyncThunk("auth/checkAuth", async (_, thunkAPI) => {
  try {
    const res = await Api.get("/auth/home"); 
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { status: "fail" });
  }
});

const authReducer = createSlice({
  name: "auth",
  initialState: { user: null, isAuthenticated: false },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.fulfilled, (state, action) => {
        if (action.payload.status === "success") {
          state.user = action.payload.user; 
          state.isAuthenticated = true;
        } else {
          state.user = null;
          state.isAuthenticated = false;
        }
      })
      .addCase(checkAuth.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { logout } = authReducer.actions;
export default authReducer.reducer;
