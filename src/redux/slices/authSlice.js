import {createSlice} from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    isNewUser: true,
  },
  reducers: {
    setIsAuthenticated(state, action) {
      state.isAuthenticated = action.payload;
    },
    setIsNewUser(state, action) {
      state.isNewUser = action.payload;
    },
  },
});

export const {setIsAuthenticated, setIsNewUser} = authSlice.actions;
export default authSlice.reducer;
