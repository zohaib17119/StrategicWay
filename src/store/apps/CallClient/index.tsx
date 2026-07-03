// store/callSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { IContactAPI } from "src/types/crm";

interface CallState {
  showCall: boolean;
  selectedContact: IContactAPI | null;
}

const initialState: CallState = {
  showCall: false,
  selectedContact: null,
};

const callSlice = createSlice({
  name: "call",
  initialState,
  reducers: {
    startCall: (state, action) => {
      state.showCall = true;
      state.selectedContact = action.payload;
    },
    endMyCall: (state) => {
      state.showCall = false;
      state.selectedContact = null;
    },
  },
});

export const { startCall, endMyCall } = callSlice.actions;
export default callSlice.reducer;
