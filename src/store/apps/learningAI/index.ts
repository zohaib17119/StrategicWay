

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from 'src/Services/learningAI.service'
import { IAssigneeNotes, ICourseID, ICreateCourse } from "src/types/learningAI";
// ** Types Imports
import { ILearningAI } from 'src/types/learningAI'
import { toast } from 'react-toastify';

interface IKnowledgeBase {
    collection_name: string,
    file_name: string,
    _id: string,
}

interface ICourseDetailObj {
    moduleTitle: string,
    assigneeUserIds: string[],
    assigneeDepartmentIds: string[],
    assigneeRoleIds: string[],
    courseDescription: string,
    voice: string,
    language: string,
    systemPrompt: string,
    knowledgeBase: IKnowledgeBase[],
    avatarId: string,
    createdAt: string,
    viewers: string,
    mostLike: string,
    disLike: string,
    share: string,
    isActive: boolean,
}

interface InitialState {
    learningAIs: ILearningAI[] | [];
    learningAI: ILearningAI | {};
    total: number;
    params: {};
    heyGenAccessToken: string;
    vapiAssistantData: any,
    courseDetails: ICourseDetailObj,
    assigneeData: any[]
    lessons: any[]
    status: 'pending' | 'error' | 'success' | 'idle';
}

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
    'learningAI/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'learningAI/fetchAll',
    async (params: DataParams) => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'learningAI/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment Added successfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Client
export const updateAction = createAsyncThunk(
    'learningAI/update',
    async ({ id, data }: { id: string, data: ILearningAI }, { getState, dispatch }: Redux) => {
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
    'learningAI/delete',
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



export const AddCourseAction = createAsyncThunk('courses/addcourse', async (data: ICreateCourse, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.addCourse(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const GetCourseAction = createAsyncThunk('courses/getcourse', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getCourse(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const GetLessonsAndScriptsAction = createAsyncThunk('courses/getLessonsAndScripts', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getLessonsAndScripts(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const AddLikeAction = createAsyncThunk('courses/addlike', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.addLike(data);
        dispatch(GetCourseAction(data))
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const AddDislikeAction = createAsyncThunk('courses/adddislike', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.addDislike(data);
        dispatch(GetCourseAction(data))
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const AddViewersAction = createAsyncThunk('courses/addViewersAction', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.addViewers(data);
        dispatch(GetCourseAction(data))
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const GetDislikeAction = createAsyncThunk('courses/getdislike', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getDislike(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const GetAccessTokenHeygen = createAsyncThunk('courses/getAccessTokenHeygen', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getAccessTokenHeygen();
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const GetAssistantData = createAsyncThunk('courses/getAssistantData', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getAssistantData();
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const GetAssigneeDataAction = createAsyncThunk('courses/getAssigneeDataAction', async (data: ICourseID, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.getAssigneeData(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const updateAssigneeNoteAction = createAsyncThunk('courses/updateAssigneeNoteAction', async (data: IAssigneeNotes, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.updateAssigneeNote(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});


export const GenerateLessonsAndScripts = createAsyncThunk('courses/generateLessonsAndScripts', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.generateLessonsAndScripts(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});

export const GenerateLessons = createAsyncThunk('courses/generateLessons', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    dispatch(slice?.actions?.handleLessonsRemove([]));
    try {
        const response = await Service?.generateLessons(data);
        dispatch(slice?.actions?.handleStatus('success'));

        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const GenerateScripts = createAsyncThunk('courses/generateScripts', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.generateScripts(data);
        dispatch(slice?.actions?.handleStatus('success'));
        response.data.data.lessonId = data.lessonId
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});
export const CreateLessons = createAsyncThunk('courses/createLessons', async (data: any, { dispatch }: Redux) => {
    dispatch(slice?.actions?.handleStatus('pending'));
    try {
        const response = await Service?.createLessons(data);
        dispatch(slice?.actions?.handleStatus('success'));
        return response?.data
    } catch (error) {
        dispatch(slice?.actions?.handleStatus('error'));
        toast.error('Internal Server Error');
    }
});




const courseDetailObj = {
    moduleTitle: "",
    assigneeUserIds: [],
    assigneeDepartmentIds: [],
    assigneeRoleIds: [],
    courseDescription: "",
    voice: "",
    language: "",
    systemPrompt: "",
    knowledgeBase: [
    ],
    avatarId: "",
    createdAt: "",
    viewers: "0",
    mostLike: "0",
    disLike: "0",
    share: "0",
    isActive: true,
}

// @ts-ignore
export const slice = createSlice({
    name: 'learningAI',
    initialState: {
        learningAIs: [],
        learningAI: {},
        total: 0,
        params: {},
        heyGenAccessToken: '',
        vapiAssistantData: {},
        courseDetails: { ...courseDetailObj },
        assigneeData: [],
        lessons: []
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleLessonsRemove: (state, action) => {
            state.lessons = [];
        },
        handleScriptRemove: (state, action) => {
            let copyLessons = state.lessons
            copyLessons[copyLessons.findIndex((i: any) => i.id === action.payload.data.response.lessonId)].script = []
            state.lessons = [...copyLessons]
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;

            state.learningAIs = data.learningAIs || []
            state.total = data.learningAIs.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.learningAI = state.learningAIs.find((learningAI: any) => learningAI.id === id) || {};
        })

        builder.addCase(GetCourseAction.fulfilled, (state, action) => {
            const records = Array.isArray(action.payload?.data)
                ? action.payload?.data as any[]
                : [];
            const primary = records.length > 0 ? records[0] : null;

            if (!primary) {
                state.courseDetails = {} as any;
                return;
            }

            const viewers = Array.isArray(primary.viewers) ? primary.viewers.length : Number(primary.viewers) || 0;
            const likes = Array.isArray(primary.mostLike) ? primary.mostLike.length : Number(primary.mostLike) || 0;
            const dislikes = Array.isArray(primary.disLike) ? primary.disLike.length : Number(primary.disLike) || 0;
            const shareCount = Number(primary.share) || 0;

            state.courseDetails = {
                ...primary,
                viewers: String(viewers),
                mostLike: String(likes),
                disLike: String(dislikes),
                share: String(shareCount),
            };
        });
        builder.addCase(GetAssigneeDataAction.fulfilled, (state, action) => {
            //@ts-ignore
            state.assigneeData = [...action?.payload?.data] || []
        })
        builder.addCase(GetDislikeAction.fulfilled, (state, action) => {
            const records = Array.isArray(action.payload?.data)
                ? action.payload?.data as any[]
                : [];
            const primary = records.length > 0 ? records[0] : null;
            const dislikes = primary?.count ?? 0;
            state.courseDetails = { ...state.courseDetails, disLike: String(dislikes) }
        })
        builder.addCase(GetAccessTokenHeygen.fulfilled, (state, action) => {
            state.heyGenAccessToken = action.payload
        })
        builder.addCase(GetAssistantData.fulfilled, (state, action) => {
            state.vapiAssistantData = action.payload
        })
        builder.addCase(GetLessonsAndScriptsAction.fulfilled, (state, action) => {
            const records = Array.isArray(action.payload?.data)
                ? action.payload?.data as any[]
                : [];
            const primary = records.length > 0 ? records[0] : null;
            //@ts-ignore
            state.lessons = Array.isArray(primary?.lessons) ? [...primary.lessons] : []
        })
        builder.addCase(updateAssigneeNoteAction.fulfilled, (state, action) => {
            state.assigneeData = [{ ...action.payload }]
        })
        builder.addCase(GenerateLessons.fulfilled, (state, action) => {
            state.lessons = [...action.payload.data]
        })
        builder.addCase(GenerateScripts.fulfilled, (state, action) => {
            let copyLessons = state?.lessons
            copyLessons[copyLessons.findIndex((i: any) => i?.id === action?.payload?.data?.lessonId)].script = action?.payload?.data?.script
            copyLessons[copyLessons.findIndex((i: any) => i?.id === action?.payload?.data?.lessonId)].type = "AI"

            state.lessons = [...copyLessons]
        })
    }
})

export default slice.reducer
