import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SportsState {
  meta: any;
}

const initialState: SportsState = {
  meta: null,
};

const SportsRecommendationAction = createSlice({
  name: 'sportsRecommendation',
  initialState,
  reducers: {
    setMeta: (state, action: PayloadAction<any>) => {
      state.meta = action.payload;
    },
  },
});

export const { setMeta } = SportsRecommendationAction.actions;
export default SportsRecommendationAction.reducer;