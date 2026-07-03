import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IPresenceInfo } from "src/types/presence";
import cloneDeep from "lodash/cloneDeep"; // Specific import for cloneDeep
import findIndex from "lodash/findIndex"; // Specific import for findIndex

interface InitialState {
  presenceInfo: IPresenceInfo[] | [];
}

// ** Add Client
export const addUserPresenceAction = createAsyncThunk(
  'presence/add',
  async (data: IPresenceInfo) => {
    return data;
  }
)

export const slice = createSlice({
  name: "presence",
  initialState: {
    presenceInfo: []
  } as InitialState,
  reducers: {
  },
  extraReducers: builder => {
    builder.addCase(addUserPresenceAction.fulfilled, (state, action) => {
      const data = action.payload;
      const newArray : IPresenceInfo[] = cloneDeep(state.presenceInfo);

      const index = findIndex(newArray, { presenceId: data.presenceId });
      if (index !== -1) {
        newArray[index] = data;
      } else {
        newArray.push(data);
      }
      state.presenceInfo = newArray || [];
    })
  },
});


export default slice.reducer;

