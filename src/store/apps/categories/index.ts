

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from "react-toastify";

import CategoryServices from 'src/Services/category.service'

// ** Types Imports
import { IExample } from '../../../types/example'

const RECOMMENDATION_AFFECTING_TYPES = ["POSITION_GOALS", "POSSES_CARDS", "WORK_GOALS"] as const;

interface InitialState {
    categories: IExample[] | [];
    selected_category: {};
    publicCategories: IExample[] | [];
    cultureStrategy: any[]
    showCustomGoalModal: boolean
    showIdenitfyCareerPathModal: boolean
    selectedSkills: [],
    selectedLifeExperience: [],
    status: 'pending' | 'error' | 'success' | 'idle';
    recommendationAffectingDirty: boolean;
}

// interface DataParams {

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

type FetchCategoriesArgs = { [key: string]: any } | void;

// ** Fetch Clients
export const fetchCategories = createAsyncThunk(
    'category',
    async (body: FetchCategoriesArgs = {}, { dispatch, getState }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CategoryServices.getAll(body);
            dispatch(slice.actions.handleCategories({ data: response.data.data, isReset: body }))
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
// ** Fetch Clients
export const fetchUserCategories = createAsyncThunk(
    'category',
    async (body: FetchCategoriesArgs, { dispatch, getState }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CategoryServices.getAllUser();
            dispatch(slice.actions.handleCategories({ data: response.data.data, isReset: body }))
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Fetch Clients
export const fetchCategoriesByUserId = createAsyncThunk('category', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await CategoryServices.getById(data.userId, data?.businessId, data.facing);
        dispatch(slice.actions.handleSelectPublicCategory(response.data.data))
        dispatch(slice.actions.handleStatus('success'))
        return response.data
    } catch (error: any) {
        dispatch(slice.actions.handleStatus('error'))
    }
}
)

// ** Submit Culutre Strategy
export const saveCultureStrategyAction = createAsyncThunk(
    'category',
    async (body: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CategoryServices.saveCultureStrategy(body);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Submit User Culutre Strategy
export const saveUserCultureStrategyAction = createAsyncThunk(
    'category',
    async (body: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CategoryServices.saveUserCultureStrategy(body);
            dispatch(slice.actions.handleStatus('success'))
            toast.success(response.data.message);
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// @ts-ignore
export const slice = createSlice({
    name: 'category',
    initialState: {
        categories: [],
        selected_category: {},
        publicCategories: [],
        cultureStrategy: [],
        showCustomGoalModal: false,
        showIdenitfyCareerPathModal: false,
        recommendationAffectingDirty: false,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleCategories: (state, action) => {
            if (action.payload?.isReset?.reset == true) {
                return { ...state, categories: action.payload?.data, cultureStrategy: [], selected_category: action.payload[0], recommendationAffectingDirty: false }
            } else {
                return { ...state, categories: action.payload?.data, selected_category: action.payload[0] }
            }
        },
        handleSelectCategory: (state, action) => {
            return { ...state, selected_category: action.payload }
        },
        handleSelectPublicCategory: (state, action) => {
            return { ...state, publicCategories: action.payload }
        },
        handleCultureStrategy: (state, action) => {
            const newItems = Array.isArray(action.payload) ? action.payload : [action.payload];

            newItems.forEach(newItem => {
                const key = `${newItem?.qid || newItem?.question}|${newItem?.type}|${newItem?.subcategory?._id || ''}|${newItem?.facing}`;

                const idx = state.cultureStrategy.findIndex(i =>
                    `${i?.qid || i?.question}|${i?.type}|${i?.subcategory?._id || ''}|${i?.facing}` === key
                );

                if (idx !== -1) {
                    state.cultureStrategy[idx] = newItem;
                } else {
                    state.cultureStrategy.push(newItem);
                }

                if (newItem?.type && RECOMMENDATION_AFFECTING_TYPES.includes(newItem.type)) {
                    state.recommendationAffectingDirty = true;
                }
            });
        },
        clearRecommendationAffectingDirty: (state) => {
            state.recommendationAffectingDirty = false;
        },


        handleRobiCultureStrategy: (state, action) => {
            return { ...state, cultureStrategy: action.payload }
        },
        handleEmptyCultureStrategy: (state) => {
            return { ...state, cultureStrategy: [] }
        },
        handleCustomGoalModalToggle: (state) => {
            return { ...state, showCustomGoalModal: !state.showCustomGoalModal }
        },
        handleCareerPathModalToggle: (state) => {
            return {
                ...state,
                showIdenitfyCareerPathModal: !state.showIdenitfyCareerPathModal,
            }
        },
    },

})
export const selectCultureStrategyByFacing = (state: any, facing: 'EMPLOYEE' | 'CUSTOMER') => (state.category.cultureStrategy || []).filter(i => i?.facing === facing);

export const {
    handleSelectCategory,
    handleCategories,
    handleCultureStrategy,
    handleEmptyCultureStrategy,
    handleCustomGoalModalToggle,
    handleCareerPathModalToggle,
    handleRobiCultureStrategy,
    clearRecommendationAffectingDirty,
} = slice.actions

export default slice.reducer
