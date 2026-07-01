// src/features/isAllowedSlice.js
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

// Define an async thunk for the API call
export const fetchIsLoginAllowed = createAsyncThunk(
  'isAllowed/fetchIsLoginAllowed',
  async () => {
    const response = await axios.get(
      'https://chrome-fantastic-hubcap.glitch.me/isLoginAllowed',
    );
    return response.data.isLoginAllowed; // Assuming the API returns { isLoginAllowed: true/false }
  },
);

// Create the slice
const isAllowedSlice = createSlice({
  name: 'isAllowed',
  initialState: {
    isLoginAllowed: null, // Initially no value, we'll fetch it
    status: 'idle', // Status for API request ('idle' | 'loading' | 'succeeded' | 'failed')
    error: null, // To capture any error from the API call
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchIsLoginAllowed.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchIsLoginAllowed.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isLoginAllowed = action.payload; // Set the API result to the state
      })
      .addCase(fetchIsLoginAllowed.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

// Export the reducer to be added to the store
export default isAllowedSlice.reducer;
