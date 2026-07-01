import {createSlice} from '@reduxjs/toolkit';

const globalStatesSlice = createSlice({
  name: 'globalStates',
  initialState: {
    macroNut: {},
    altInfo: null,
    yoga: null,
    calIntake: null,
  },
  reducers: {
    setMacroNut: (state, action) => {
      state.macroNut = action.payload;
    },
    setAltInfo: (state, action) => {
      state.altInfo = action.payload;
    },
    setYoga: (state, action) => {
      state.yoga = action.payload;
    },
    setCalIntake: (state, action) => {
      state.calIntake = action.payload;
    },
  },
});
export const {setMacroNut, setAltInfo, setYoga, setCalIntake} =
  globalStatesSlice.actions;

export default globalStatesSlice.reducer;
