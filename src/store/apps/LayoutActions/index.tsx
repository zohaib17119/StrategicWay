import { createSlice } from '@reduxjs/toolkit';

interface LayoutState {
    IsOpenUsersVideoSlider: boolean;
    IsSidebarOpen: boolean;
    IsRightTabsVisible: boolean 
}

const initialState: LayoutState = {
    IsOpenUsersVideoSlider: false,
    IsSidebarOpen: false,
    IsRightTabsVisible: true 
};

export const LayoutSlice = createSlice({
    name: 'layout',
    initialState,
    reducers: {
        toggleUsersVideoSlider: (state) => {
            state.IsOpenUsersVideoSlider = !state.IsOpenUsersVideoSlider;
        },
        toggleSidebarClose: (state) => {
            state.IsSidebarOpen = !state.IsSidebarOpen;
        },
        SidebarClose: (state) => {
            state.IsSidebarOpen = false;
        },
        toggleRightTabsVisibility: (state) => {
            state.IsRightTabsVisible = !state.IsRightTabsVisible;
          },
          toggleRightTabsclose: (state) => {
            state.IsRightTabsVisible = false;
          },
          toggleRightTabsopen: (state) => {
            state.IsRightTabsVisible = true;
          }
    },
});

export const { toggleUsersVideoSlider, SidebarClose , toggleSidebarClose , toggleRightTabsopen , toggleRightTabsclose , toggleRightTabsVisibility} = LayoutSlice.actions;
export default LayoutSlice.reducer;
