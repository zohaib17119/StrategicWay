import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import Service from '../../../Services/robi.service';
import { ICloneVoices, IGetPhoneNumberAction, IRobiChatBox, IRobiHeygenStreamChatBox } from 'src/types/robi';
import { useAuth } from 'src/hooks/useAuth';

interface InitialState {
    isOpen: boolean;
    messages: Array<{ type: string; response: string }>;
    cloneVoices: any[];
    getPhoneNumber: any;
    lastSentMessage: string | null;
    newMessagestatus: 'pending' | 'error' | 'success' | 'idle';
    Historystatus: 'pending' | 'error' | 'success' | 'idle';
    latestAIResponse: {
        query: string | null,
        response: string | null
    }
}

interface Redux {
    getState: any;
    dispatch: any;
}

interface ApiResponse {
    action: string;
    actionData?: any;
    response: string;
}

export const fetchAnswerFromRobi = createAsyncThunk('robi/fetchAnswer', async (data: IRobiChatBox, { getState, dispatch }: Redux) => {
    dispatch(slice?.actions?.handleMessageStatus('pending'));
    try {
        const response = await Service?.chat(data);

        if (response?.status === 200 && response?.data && response?.data?.response) {
            dispatch(slice.actions.handleMessageStatus('success'));

            const { action, actionData, response: responseData } = response?.data as ApiResponse;

            if (action === 'redirection' && actionData) {
                dispatch(slice?.actions?.addReceivedMessage(responseData));
            } else {
                dispatch(slice?.actions?.addReceivedMessage(responseData));
            }

            return response?.data;
        } else {
            throw new Error('Invalid response');
        }
    } catch (error) {
        dispatch(slice?.actions?.handleMessageStatus('error'));
        toast.error('Internal Server Error');
        return Promise?.reject(error);
    }
});

export const getRobiChat = createAsyncThunk('robi/RobiChat', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.getChatHistory(data);
        dispatch(slice?.actions?.handleHistoryStatus('success'));
        return response?.data?.response
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});




export const fetchAnswerFromRobiWithFilter = createAsyncThunk('robi/RobiChat/WithFilter', async (data: { title: string, selectedText: string }, { getState, dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.chatWithFilter(data);
        dispatch(slice?.actions?.handleHistoryStatus('success'));
        return response
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const fetchCloneVoicesAction = createAsyncThunk('robi/clonevoices', async (data: ICloneVoices, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.getCloneVoices(data);
        dispatch(slice?.actions?.handleHistoryStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});


export const AddCloneVoicesAction = createAsyncThunk('robi/addclonevoices', async (formData: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.addCloneVoices(formData);
        dispatch(slice?.actions?.handleHistoryStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});

//Get Phone Number
export const GetPhoneNumberAction = createAsyncThunk('robi/getPhoneNumber', async (data: IGetPhoneNumberAction, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.getRobiPhoneNumber(data);
        if (response?.data?.statusCode === 400) {
            toast.error(response.data.message)
            return
        }

        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});

// ** add Phone Number Action
export const addPhoneNumberAction = createAsyncThunk(
    'robi/addPhoneNumberAction',
    async (data: { phone: string }, { getState, dispatch }: Redux) => {
        dispatch(slice?.actions?.handleHistoryStatus('pending'))
        try {
            const response = await Service?.updatePhoneNumber(data);
            dispatch(slice?.actions?.handleHistoryStatus('success'))
            toast.success("Phone Number Added successfully")
            return response?.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Internal Server Error")
            dispatch(slice?.actions?.handleHistoryStatus('error'))
        }
    }
)

export const fetchStreamingAnswerFromRobi = createAsyncThunk('robi/fetchStreamAnswer',
    async (data: IRobiHeygenStreamChatBox, { getState, dispatch }: Redux) => {
        dispatch(slice?.actions?.handleMessageStatus('pending'));
        try {
            const response = await Service?.streamChat(data);
            if (response?.status === 200 && response?.data) {
                dispatch(slice.actions.handleMessageStatus('success'));
                const { action, actionData, response: responseData } = response?.data as ApiResponse;
                if (action === 'redirection' && actionData) {
                    dispatch(slice?.actions?.addReceivedMessage(response?.data));
                } else {
                    dispatch(slice?.actions?.addReceivedMessage(response?.data));
                }
                return response?.data;
            } else {
                throw new Error('Invalid response');
            }
        } catch (error) {
            dispatch(slice?.actions?.handleMessageStatus('error'));
            toast.error('Internal Server Error');
            return Promise?.reject(error);
        }
    });
export const getRobiCallSessionsAction = createAsyncThunk('robi/session', async (data: { businessId: string }, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleHistoryStatus('pending'));
    try {
        const response = await Service?.robiCallSessions(data);
        dispatch(slice?.actions?.handleHistoryStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleHistoryStatus('error'));
        toast.error('Internal Server Error');
    }
});



export const addCrmVoicemailAction = createAsyncThunk(
    'robi/text-to-speech',
    async (data: any, { dispatch }: Redux) => {
        try {
            const response = await Service?.addCrmVoicemail(data);
            return response?.data
        } catch (error) {
            toast.error('Internal Server Error');
        }
    }
);



export const slice = createSlice({
    name: 'robiBot',
    initialState: {
        isOpen: false,
        messages: [],
        lastSentMessage: null,
        newMessagestatus: 'idle',
        Historystatus: 'idle',
        latestAIResponse: {
            query: '',
            response: ''
        },
        cloneVoices: [],
        getPhoneNumber: {}
    } as InitialState,
    reducers: {
        toggle: (state) => {
            state.isOpen = !state.isOpen;
        },
        handleMessageStatus: (state, action) => {
            state.newMessagestatus = action.payload;
        },
        handleHistoryStatus: (state, action) => {
            state.Historystatus = action.payload;
        },
        addReceivedMessage: (state, action) => {
            state.messages.push({ type: 'bot', response: action.payload });
        },
        addSentMessage: (state, action) => {
            state.messages.push({ type: 'user', response: action.payload });
            state.lastSentMessage = action.payload; // Track last sent message
        },
        updateLastSentMessage: (state, action) => {
            state.lastSentMessage = action.payload;
            const lastMessageIndex = state.messages.length - 1;
            if (state.messages[lastMessageIndex]?.type === 'user') {
                state.messages[lastMessageIndex].response = action.payload;
            }
        },

        setCurrentRobiResponse: (state, action) => {
            state.latestAIResponse = action.payload;
        },
        handleCloneVoiceStatus: (state, action) => {
            state.Historystatus = action.payload;
        },
    },
    extraReducers: builder => {

        builder.addCase(getRobiChat.fulfilled, (state, action) => {
            state.messages = action.payload || [];
        });
        builder.addCase(fetchCloneVoicesAction.fulfilled, (state, action) => {
            state.cloneVoices = action?.payload?.data?.response || [];
        });
        builder.addCase(GetPhoneNumberAction.fulfilled, (state, action) => {
            state.getPhoneNumber = action?.payload || [];
        });
    }
});

export const { toggle, addReceivedMessage, addSentMessage, updateLastSentMessage, setCurrentRobiResponse } = slice.actions;
export default slice.reducer;
