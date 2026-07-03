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
    updateCategoryAction,
} from '../../store/apps/surveytemplate'
import { ISurveyTemplate } from 'src/types/survey'
import { isSuccessResponse } from 'src/constants/apiResponses'
import { useNavigate } from 'react-router-dom'

export const useSurveyTemplate = () => {

    const navigate = useNavigate()
    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.surveytemplate)

    const getSurveyTemplate = async () => {
        dispatch(fetchAllAction())
    }

    const getSurveyTemplateById = async (id: string) => {
        dispatch(fetchAction(id))
    }

    const addSurveyTemplate = async (data: ISurveyTemplate) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (isSuccessResponse(payload)) {
                    navigate("/surveys")
                }
            })
    }

    const updateSurveyTemplate = async (id: string, data: ISurveyTemplate) => {
        return dispatch(updateAction({ id, data }))
    }

    const updateSurveyTemplateCategory = async (id: string, data: { surveyCategoryId : string}) => {
        return dispatch(updateCategoryAction({ id, data }))
    }

    const deleteSurveyTemplate = async (id: string) => {
        dispatch(deleteAction(id))
    }

    return {
        store,
        addSurveyTemplate,
        updateSurveyTemplate,
        deleteSurveyTemplate,
        getSurveyTemplate,
        getSurveyTemplateById,
        updateSurveyTemplateCategory
    }

}
