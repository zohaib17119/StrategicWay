import { createSlice } from '@reduxjs/toolkit';

interface ToggleButtonState {
  toggle: boolean;
  reportShown: boolean;
}

const initialState: ToggleButtonState = {
  toggle: false, // Assuming you want the toggle to be 'on' initially.
  reportShown: false,
};

const toggleButtonSlice = createSlice({
  name: 'toggleButton',
  initialState,
  reducers: {
    // Toggles the boolean state
    setToggleButton: (state) => {
      state.toggle = !state.toggle;
    },
    // Explicitly sets the toggle state to 'on'
    setToggleButtonOn: (state) => {
      state.toggle = true;
    },
  },
});

// Export the actions
export const { setToggleButton, setToggleButtonOn,  } = toggleButtonSlice.actions;

// Export the reducer
export default toggleButtonSlice.reducer;