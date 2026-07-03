/* eslint-disable @typescript-eslint/no-explicit-any */


// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from 'src/Services/event.service'
import { toast } from 'react-toastify';
import { IEvent, IEventTypeAPI, IEventTypeForm } from 'src/types/event';

// ** Types Imports

interface InitialState {
    events: IEvent[];
    event: IEvent;
    todaysEvents: IEvent[];
    total: number;
    roomToken: string
    eventTypes: IEventTypeAPI[],
    eventType: IEventTypeAPI,
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const fetchAllAction = createAsyncThunk(
    'events/fetchAllAction',
    async (query: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            dispatch(slice.actions.handleEvents([]))
            const response = await Service.getEventsByUser(query);
            if (response) {
                dispatch(slice.actions.handleStatus('success'))
            }
            dispatch(slice.actions.handleEvents(response.data.data))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
export const fetchTodaysAction = createAsyncThunk('events/fetchTodaysAction', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await Service.getTodaysEvents();
        dispatch(slice.actions.handleStatus('success'))
        return response.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const eventAction = createAsyncThunk(
    'events/getEventDetail',
    async (eventId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleEvent({}))
        const response = await Service.getEventDetail(eventId);
        dispatch(slice.actions.handleStatus('success'))
        dispatch(slice.actions.handleEvent(response.data.data))
    }
)
export const joinEventAction = createAsyncThunk(
    'events/joinEventAction',
    async (eventId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            dispatch(slice.actions.handleRoomToken(""))
            const response = await Service.joinEvent(eventId);
            dispatch(slice.actions.handleStatus('success'))
            dispatch(slice.actions.handleRoomToken(response.data.data))
            return response.data;
        } catch (error: any) {
            console.log('errorerror ', error);
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const createEventAction = createAsyncThunk(
    'event/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data)
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const addEventToCalenderAction = createAsyncThunk(
    'events/addEventToCalenderAction',
    async (eventId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.addEventToCalender(eventId);
            if (response) {
                toast.success(response?.data?.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error?.response?.data;
        }
    }
)




export const addEventTypeAction = createAsyncThunk(
    'event-type/add',
    async (data: IEventTypeForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.addEventType(data)
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const fetchAllEventTypesAction = createAsyncThunk(
    'event-type/fetchAllAction',
    async (query: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            dispatch(slice.actions.handleEvents([]))
            const response = await Service.getAllEventType();
            if (response) {
                dispatch(slice.actions.handleStatus('success'))
            }
            dispatch(slice.actions.handleEvents(response.data.data))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Fetch one event-type
export const fetchOneEventTypeAction = createAsyncThunk(
    'event-type/fetchOne',
    async (userId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getByIdEventType(userId)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)




// ** Update Profile New API
export const updateEventTypeAction = createAsyncThunk(
    'event-type/update',
    async ({ id, data }: { id: string, data: IEventTypeForm }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.updateEventType(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** delete event type
export const deleteEventTypeAction = createAsyncThunk(
    'event-type/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.deleteEventType(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** delete posts or events
export const deleteEventAction = createAsyncThunk(
    'community/post/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Update Profile New API
export const updateEventAction = createAsyncThunk(
    'community/post/update',
    async ({ id, data }: { id: string, data: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.updateEvent(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const slice = createSlice({
    name: 'event',
    initialState: {
        events: [],
        event: {},
        total: 0,
        roomToken: "",
        eventTypes: [],
        eventType: {},
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleEvents: (state, action) => {
            return { ...state, events: action.payload }
        },
        handleEvent: (state, action) => {
            return { ...state, event: action.payload }
        },
        handleRoomToken: (state, action) => {
            return { ...state, roomToken: action.payload }
        }
    },

    extraReducers: builder => {
        builder.addCase(fetchAllEventTypesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.eventTypes = data || []
        }),
            builder.addCase(fetchOneEventTypeAction.fulfilled, (state, action) => {
                const { data } = action.payload;
                state.eventType = data || {}
            }),
            builder.addCase(fetchTodaysAction.fulfilled, (state, action) => {
                const { data } = action.payload;
                state.todaysEvents = data || {}
            })
    }

})

export default slice.reducer
