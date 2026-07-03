// ** Redux Imports
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';

import Service from "../../../Services/synthesia.service";

// ** Types Imports
import { ISynthesia, Video } from "../../../types/synthesia";
import { Redux } from "../../";





interface InitialState {
    videos: ISynthesia[] | [];
    video: Video | {};
    fetched: {};
    total: number;
    params: {};

    status: "pending" | "error" | "success" | "idle";
}

// // ** Fetch
export const fetchAction = createAsyncThunk("synthesia/fetch", async (id: string, { dispatch }: Redux) => {
    try {
        const response = await Service.getVideoById(id);
        return response.data;
    } catch (error) {
        console.log(error, "error")
    }
});

// ** Fetch
export const fetchAllAction = createAsyncThunk("synthesia/fetchAll", async (id = null, { dispatch }: Redux) => {
    try {
        dispatch(slice.actions.handleStatus("pending"));
        const response = await Service.getAllVideos();
        dispatch(slice.actions.handleStatus("success"));
        return response.data;
    } catch (error) {
        console.log(error, "error")
        dispatch(slice.actions.handleStatus("error"));
    }
});

// ** Add
export const addAction = createAsyncThunk(
    "courses/add",
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await Service.createVideo(data);
            toast.success(response.data.message || "Video in progress");
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus("error"));
            return error.response.data;
        }
    }
);


// ** Add
export const addWithTemplateAction = createAsyncThunk(
    "courses/add",
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await Service.createVideoWithTemplate(data);
            toast.success(response.data.message || "Video in progress");
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus("error"));
            return error.response.data;
        }
    }
);

// ** Add Course




export const slice = createSlice({
    name: "synthesia",
    initialState: {
        videos: [],
        video: {},
        fetched: {},
        total: 0,
        params: {},
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleLearning: (state, action) => {
            return { ...state, videos: action.payload };
        },
        handleCourse: (state, action) => {
            return { ...state, course: action.payload };
        },
        // @ts-ignore: Ignoring TSLint Warnings
        emptyVideo: (state) => {
            return { ...state, video: {} };
        },
    },

    extraReducers: (builder) => {

        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { videos } = action.payload;
            state.videos = videos || [];
        });

        builder.addCase(fetchAction.fulfilled, (state, action) => {
            state.video = action.payload || {};
        });

        builder.addCase(addAction.fulfilled, (state, action) => {
            state.video = action.payload || {};
        });



    }

});

export const { emptyVideo } = slice.actions

export default slice.reducer;
