import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchServices from "src/Services/search.service";

interface InitialState {
    searchResult: any;
    searchDepartment: any;
    searchRole: any;
    globalSearchResult: any;
    status: "pending" | "error" | "success" | "idle";
}

interface Redux {
    getState: any;
    dispatch: Dispatch<any>;
}

// ** Search
export const searchAction = createAsyncThunk(
    "search/fetchAll",
    async ({ endPoint, body }: { endPoint: string, body: any }, { getState, dispatch }: Redux) => {        
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await SearchServices.search(`${endPoint}`, body)
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus("error"));
            return error.response.data;
        }
    }
);
export const searchDepartmentAction = createAsyncThunk(
    "search/searchDepartmentAction",
    async (body: { departmentName: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await SearchServices.searchDepartments(body)
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus("error"));
            return error.response.data;
        }
    }
);
export const searchRoleAction = createAsyncThunk(
    "search/searchRoleAction",
    async (body: { roleName: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await SearchServices.searchRoles(body)
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus("error"));
            return error.response.data;
        }
    }
);

export const globalSearchAction = createAsyncThunk(
    "search/globalSearch",
    async (params: { search: string; type?: string; page?: number; perPage?: number; sortBy?: string; filterType?: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await SearchServices.globalSearch(params);
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Search failed!");
            dispatch(slice.actions.handleStatus("error"));
            throw error;
        }
    }
);


// resetSearchResult

export const resetSearchResultAction = createAsyncThunk(
    "search/reset",
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("idle"));
        return dispatch(slice.actions.resetSearchResult());
    }
);


export const slice = createSlice({
    name: "search",
    initialState: {
        searchResult: [],
        status: "idle",
        searchDepartment: [],
        searchRole: [],
        globalSearchResult: []
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload };
        },
        resetSearchResult: (state) => {
            return { ...state, searchResult: [] };
        }
    },
    extraReducers: (builder) => {
        builder.addCase(searchAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.searchResult = data;
        });
        builder.addCase(searchDepartmentAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.searchDepartment = [...data];
        });
        builder.addCase(searchRoleAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.searchRole = [...data];
        });
        builder.addCase(globalSearchAction.fulfilled, (state, action) => {
            // API response structure: { statusCode, message, data: { data: [...], pagination: {...} } }
            // action.payload is response.data from axios, which is the full API response
            // So action.payload.data is { data: [...], pagination: {...} }
            state.globalSearchResult = action.payload?.data || action.payload || {};
        });
        builder.addCase(globalSearchAction.rejected, (state) => {
            state.globalSearchResult = [];
        });
    },
});

export default slice.reducer;
