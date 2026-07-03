

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from 'src/Services/presentationDisruption.service'
import ServerlessService from 'src/Services/presentationServerless.service'

// ** Types Imports
import { IPresentationDisruption } from 'src/types/presentationDisruption'
import { toast } from 'react-toastify';

type ProgressPhase = 'slide_generation' | 'audio_generation' | null;

interface SlidesProgressState {
    completed: number;
    total: number;
    phase: ProgressPhase;
}

interface PresentationErrorDetail {
    status?: string | null;
    stage?: string | null;
    message?: string | null;
    vendor?: string | null;
    payload?: any;
    timestamp?: string | null;
}

interface InitialState {
    presentationDisruptions: IPresentationDisruption[] | [];
    allPresentations: IPresentationDisruption[] | [];
    presentationDisruption: IPresentationDisruption | {};
    presentationId: string,
    knowledgeBaseId: string,
    knowledgeBaseUrl: string,
    knowledgeBasePrompt: string,
    presentationType: string,
    collection_name: string,
    presentationTitle: string,
    videoPoster: string,
    slides: any[],
    videosList: any[]
    isAllVideoGenerated: boolean,
    isPresentationReady: boolean,
    presentationStatus: string,
    progressPercent: number,
    slidesProgress: SlidesProgressState,
    errorStatus: string | null,
    errorMessage: string | null,
    lastError: PresentationErrorDetail | null,
    total: number;
    params: {};
    status: 'pending' | 'error' | 'success' | 'idle';
}

type Presentation = {
    _id: string;
    businessId: string;
    userId: string;
    presentationId: string;
    videoId: string;
    script: string;
    status: string;
    title: string;
    description: string;
    visibility: string;
    thumbnail: string;
    position: number;
    createdBy: string;
    modifiedBy: string;
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
    duration: string;
    gif: string | null;
    meta: Array<{
        captions: {
            srt: string;
            vtt: string;
        };
        createdAt: number;
        download: string;
        duration: string;
        id: string;
        lastUpdatedAt: number;
        status: string;
        thumbnail: {
            gif: string;
            image: string;
        };
        position: number;
        title: string;
        visibility: string;
    }>;
};

interface DataParams {
    q: string
    role: string
    status: string
    currentPlan: string
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Client
export const fetchAction = createAsyncThunk(
    'presentationDisruption/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'presentationDisruption/fetchAll',
    async (params: DataParams) => {
        const response = await Service.getAll();
        return response.data
    }
)



// ** Get Full Presentation Data
export const GetPresentationAction = createAsyncThunk(
    'presentationDisruption/getPresentation',
    async (data: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getById(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
// ** Get Presentation Status
export const GetPresentationStatusAction = createAsyncThunk(
    'presentationDisruption/getPresentationStatus',
    async (data: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getPresentationStatusById(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
// ** Get Video Slide of presentaiton 
export const GetPresentationVideoSlidesAction = createAsyncThunk(
    'presentationDisruption/getPresentationVideoSlides',
    async (data: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.GetPresentationVideoSlidesById(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Get All Presentations Action
export const getAllPresentationsAction = createAsyncThunk(
    'presentationDisruption/presentations',
    async (query: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getAllPresentations(query);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
export const regenerateAudioAction = createAsyncThunk(
    'presentationDisruption/makeaudioagain',
    async (body: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.makeAudioAgain(body);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Add Client
export const updateAction = createAsyncThunk(
    'presentationDisruption/update',
    async ({ id, data }: { id: string, data: IPresentationDisruption }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Delete Client
export const deleteAction = createAsyncThunk(
    'presentationDisruption/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment deleted succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ── Serverless Thunks ─────────────────────────────────────────────────────────

export const serverlessGetPresentationStatusAction = createAsyncThunk(
    'presentationDisruption/serverlessGetStatus',
    async (id: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServerlessService.getPresentationStatus(id)
            dispatch(slice.actions.handleStatus('success'))
            return { id, data: response.data }
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

export const serverlessGetPresentationAction = createAsyncThunk(
    'presentationDisruption/serverlessGetPresentation',
    async (id: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServerlessService.getPresentationById(id)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

export const serverlessRetryPresentationAction = createAsyncThunk(
    'presentationDisruption/serverlessRetry',
    async (id: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServerlessService.retryPresentation(id)
            dispatch(slice.actions.handleStatus('success'))
            toast.success('Presentation pipeline restarted')
            return { id, data: response.data }
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            toast.error(error?.response?.data?.message || 'Failed to retry presentation')
        }
    }
)

export const serverlessGetPresentationSlidesAction = createAsyncThunk(
    'presentationDisruption/serverlessGetSlides',
    async (id: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await ServerlessService.getPresentationSlides(id)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

const STATUS_PROGRESS_MAP: Record<string, number> = {
    QUEUED: 5,
    COLLECTING_DATA: 20,
    GENERATING_SLIDES: 35,
    VALIDATING_CONTENT: 45,
    PREPARING_MEDIA: 50,
    GENERATING_RECOMMENDATIONS: 55,
    ADDING_AUDIO: 60,
    FINALIZING: 95,
    COMPLETE: 100,
};

function sortPresentationsByPosition(presentations: any): Presentation[] {
    return presentations.sort((a, b) => a.slideNumber - b.slideNumber);
}

// @ts-ignore
export const slice = createSlice({
    name: 'presentationDisruption',
    initialState: {
        presentationDisruptions: [],
        allPresentations: [],
        presentationDisruption: {},
        presentationId: '',
        knowledgeBaseId: '',
        knowledgeBaseUrl: '',
        knowledgeBasePrompt: '',
        presentationType: '',
        presentationTitle: '',
        collection_name: '',
        videoPoster: '',
        slides: [],
        videosList: [],
        isAllVideoGenerated: false,
        isPresentationReady: false,
        presentationStatus: 'QUEUED',
        progressPercent: 0,
        slidesProgress: { completed: 0, total: 0, phase: null },
        errorStatus: 'NONE',
        errorMessage: null,
        lastError: null,
        total: 0,
        params: {},
        status: 'idle'
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleEmptyPresentation: (state) => {
            return {
                ...state,
                presentationDisruptions: [],
                allPresentations: [],
                presentationDisruption: {},
                presentationId: '',
                knowledgeBaseId: '',
                knowledgeBaseUrl: '',
                knowledgeBasePrompt: '',
                collection_name: '',
                presentationType: '',
                presentationTitle: '',
                videoPoster: '',
                slides: [],
                videosList: [],
                isAllVideoGenerated: false,
                isPresentationReady: false,
                presentationStatus: 'QUEUED',
                progressPercent: 0,
                slidesProgress: { completed: 0, total: 0, phase: null },
                errorStatus: 'NONE',
                errorMessage: null,
                lastError: null,
                total: 0,
                params: {},
                status: 'idle'
            }
        },
        applyProgressUpdate: (state, action) => {
            const payload = action.payload || {};
            const { presentationId, status, progressPercent, data, error, errorDetails, message } = payload;
            if (!presentationId) return;

            if (state.presentationId && state.presentationId !== presentationId) return;

            state.presentationId = presentationId;

            if (status) {
                state.presentationStatus = status;
            }

            if (typeof progressPercent === 'number') {
                state.progressPercent = Math.max(state.progressPercent, progressPercent);
            }

            if (data?.completedSlides !== undefined) {
                state.slidesProgress = {
                    completed: data.completedSlides,
                    total: data.totalSlides ?? state.slidesProgress.total,
                    phase: data.phase ?? state.slidesProgress.phase,
                };
            }

            if (errorDetails) {
                state.lastError = {
                    status: errorDetails.status ?? error ?? state.errorStatus,
                    stage: errorDetails.stage ?? state.lastError?.stage ?? null,
                    message: errorDetails.message ?? state.lastError?.message ?? null,
                    vendor: errorDetails.vendor ?? state.lastError?.vendor ?? null,
                    payload: errorDetails.payload ?? null,
                    timestamp: errorDetails.timestamp ?? state.lastError?.timestamp ?? null,
                };
                if (errorDetails.message) {
                    state.errorMessage = errorDetails.message;
                }
            }

            if (typeof message === 'string' && message.trim().length > 0) {
                state.errorMessage = message;
            }

            if (error) {
                state.errorStatus = error;
                if (!errorDetails && message) {
                    state.lastError = {
                        status: error,
                        message,
                    };
                }
            }

            if (status === 'COMPLETE') {
                state.progressPercent = Math.max(state.progressPercent, 100);
                if (!error) {
                    state.errorStatus = 'NONE';
                    state.errorMessage = null;
                    state.lastError = null;
                }
            }
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.presentationDisruptions = data.presentationDisruptions || []
            state.total = data.presentationDisruptions.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.presentationDisruption = state.presentationDisruptions.find((presentationDisruption: any) => presentationDisruption.id === id) || {};
        })
        builder.addCase(getAllPresentationsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.allPresentations = data || [];
        })
        builder.addCase(regenerateAudioAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.isPresentationReady = false;
        })
        builder.addCase(GetPresentationStatusAction.fulfilled, (state, action) => {
            const { data } = action.payload || {};
            const current = Array.isArray(data) ? data[0] : null;
            if (!current) return;

            state.presentationId = current._id || state.presentationId;
            state.presentationStatus = current.status || state.presentationStatus;
            state.presentationTitle = current.presentationTitle || state.presentationTitle;

            const fallback = STATUS_PROGRESS_MAP[state.presentationStatus] ?? state.progressPercent;
            if (state.progressPercent < fallback) {
                state.progressPercent = fallback;
            }

            if (current.errorStatus) {
                state.errorStatus = current.errorStatus;
            }

            if (current.lastError) {
                state.lastError = current.lastError;
                state.errorMessage = current.lastError?.message || state.errorMessage;
            } else if (current.errorStatus === 'NONE') {
                state.lastError = null;
                state.errorMessage = null;
            }
        })
        builder.addCase(GetPresentationVideoSlidesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            const sortedPresentations = sortPresentationsByPosition(data);
            const isAllAudiosIsReady = !sortedPresentations.some((i: any) => i.videoObj.audioPlayhtStatus === 'pending' || i.videoObj.audioPlayhtStatus === 'error');
            state.isPresentationReady = isAllAudiosIsReady
            state.videosList = sortedPresentations
            const totalSlides = sortedPresentations.length;
            const completedSlides = sortedPresentations.filter((i: any) => i.videoObj.audioPlayhtStatus === 'complete').length;
            state.slidesProgress = {
                completed: completedSlides,
                total: totalSlides,
                phase: 'audio_generation'
            };
            if (totalSlides > 0) {
                const fallback = 50 + Math.round((completedSlides / totalSlides) * 50);
                if (state.progressPercent < fallback) {
                    state.progressPercent = fallback;
                }
            }
            if (isAllAudiosIsReady) {
                state.progressPercent = 100;
            }
        })

        // ── Serverless extraReducers ──────────────────────────────────────────────
        builder.addCase(serverlessRetryPresentationAction.fulfilled, (state, action) => {
            if (!action.payload) return
            state.errorStatus = 'NONE'
            state.errorMessage = null
            state.lastError = null
            state.slidesProgress = { completed: 0, total: 0, phase: null }
        })

        builder.addCase(serverlessGetPresentationStatusAction.fulfilled, (state, action) => {
            if (!action.payload) return
            const { id, data } = action.payload
            const statusData = data?.data // { status, errorStatus, lastError }
            if (!statusData) return

            if (id) state.presentationId = id
            if (statusData.status) {
                state.presentationStatus = statusData.status
                const fallback = STATUS_PROGRESS_MAP[statusData.status] ?? state.progressPercent
                if (state.progressPercent < fallback) state.progressPercent = fallback
            }
            if (statusData.errorStatus) state.errorStatus = statusData.errorStatus
            if (statusData.lastError) {
                state.lastError = statusData.lastError
                state.errorMessage = statusData.lastError?.message || state.errorMessage
            } else if (statusData.errorStatus === 'NONE') {
                state.lastError = null
                state.errorMessage = null
            }
        })

        builder.addCase(serverlessGetPresentationAction.fulfilled, (state, action) => {
            if (!action.payload) return
            const presentation = action.payload?.data
            if (!presentation) return

            state.presentationId = presentation._id || state.presentationId
            state.presentationTitle = presentation.presentationTitle || state.presentationTitle
            state.presentationType = presentation.presentationType || state.presentationType
            state.knowledgeBasePrompt = presentation.knowledgeBasePrompt || state.knowledgeBasePrompt
            state.collection_name = presentation.knowledgeBase?.[0]?.collection_name || state.collection_name
            state.isAllVideoGenerated = presentation.allVideosGenerated ?? state.isAllVideoGenerated

            if (presentation.status) {
                state.presentationStatus = presentation.status
                const fallback = STATUS_PROGRESS_MAP[presentation.status] ?? state.progressPercent
                if (state.progressPercent < fallback) state.progressPercent = fallback
            }
            if (presentation.errorStatus) state.errorStatus = presentation.errorStatus
            if (presentation.lastError) {
                state.lastError = presentation.lastError
                state.errorMessage = presentation.lastError?.message || state.errorMessage
            } else if (presentation.errorStatus === 'NONE') {
                state.lastError = null
                state.errorMessage = null
            }
        })

        builder.addCase(serverlessGetPresentationSlidesAction.fulfilled, (state, action) => {
            if (!action.payload) return
            const slidesData = action.payload?.data || []
            const sorted = [...slidesData].sort((a: any, b: any) => (a.slideNumber || 0) - (b.slideNumber || 0))

            state.videosList = sorted

            const totalSlides = sorted.length
            const completedSlides = sorted.filter((s: any) =>
                s.videoObj?.audioPlayhtStatus === 'complete' || s.videoObj?.audioPlayhtStatus === 'skipped'
            ).length

            state.slidesProgress = { completed: completedSlides, total: totalSlides, phase: 'audio_generation' }

            const isReady = totalSlides > 0 && sorted.every((s: any) =>
                s.videoObj?.audioPlayhtStatus === 'complete' || s.videoObj?.audioPlayhtStatus === 'skipped'
            )
            state.isPresentationReady = isReady

            if (totalSlides > 0) {
                const calcProgress = 50 + Math.round((completedSlides / totalSlides) * 50)
                if (state.progressPercent < calcProgress) state.progressPercent = calcProgress
            }
            if (isReady) state.progressPercent = 100
        })

        builder.addCase(GetPresentationAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            try {
                state.isAllVideoGenerated = data[0]?.allVideoGenerated
                state.knowledgeBasePrompt = data[0].knowledgeBasePrompt
                state.presentationType = data[0].presentationType
                state.presentationTitle = data[0].presentationTitle
                state.presentationId = data[0]._id
                state.collection_name = data[0].knowledgeBase[0]?.collection_name
                if (data[0]?.errorStatus) {
                    state.errorStatus = data[0].errorStatus;
                }
                if (data[0]?.lastError) {
                    state.lastError = data[0].lastError;
                    state.errorMessage = data[0].lastError?.message || state.errorMessage;
                } else if (data[0]?.errorStatus === 'NONE') {
                    state.lastError = null;
                    state.errorMessage = null;
                }
                state.presentationStatus = data[0].status
                const fallback = STATUS_PROGRESS_MAP[state.presentationStatus] ?? state.progressPercent;
                if (state.progressPercent < fallback) {
                    state.progressPercent = fallback;
                }
            } catch (e) {
                console.log("error in store...", e)
            }
        })
    }
})


export const { handleEmptyPresentation, applyProgressUpdate } = slice.actions;

export default slice.reducer
