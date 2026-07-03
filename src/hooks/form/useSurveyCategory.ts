// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    fetchAllWithTemplatesAction,
} from '../../store/apps/surveycategory'

export const useSurveyCategory = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.surveycategory)

    const getSurveyCategory = async () => {
        dispatch(fetchAllAction())
    }

    const getSurveyCategoryWithTemplates = async () => {
        dispatch(fetchAllWithTemplatesAction())
    }

    const getSurveyCategoryById = async (id: string) => {
        dispatch(fetchAction(id))
    }

    const addSurveyCategory = async (data: { name: string }) => {
        return dispatch(addAction({ ...data }))
    }

    const updateSurveyCategory = async (id: string, data: { name: string }) => {
        return dispatch(updateAction({ id, data }))
    }

    const deleteSurveyCategory = async (id: string) => {
        return dispatch(deleteAction(id))
    }

    return {
        store,
        addSurveyCategory,
        updateSurveyCategory,
        deleteSurveyCategory,
        getSurveyCategory,
        getSurveyCategoryById,
        getSurveyCategoryWithTemplates
    }

}
