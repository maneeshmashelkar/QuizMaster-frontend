import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userAPI } from '../../services/api';

export const fetchUserResults = createAsyncThunk(
  'result/fetchUserResults',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getResults();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  userResults: [],
  isLoading: false,
  error: null,
};

const resultSlice = createSlice({
  name: 'result',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserResults.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserResults.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userResults = action.payload.results;
      })
      .addCase(fetchUserResults.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = resultSlice.actions;
export default resultSlice.reducer;

