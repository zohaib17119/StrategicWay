// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    updateAction,
    fetchReportAction
} from '../../store/apps/surveyresponse'
import { ISurveyResponse } from 'src/types/survey'
import { Pagination } from 'src/types/api'

export const useSurveyResponse = () => {
    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.surveyresponse)

    const getSurveyResponse = async (Pagination : Pagination) => {
        dispatch(fetchAllAction(Pagination))
    }

    const getSurveyResponseById = async (id: string) => {
        dispatch(fetchAction(id))
    }

    const getSurveyResponseReportById = async (id: string) => {
        dispatch(fetchReportAction(id))
    }


    const updateSurveyResponse = async (id: string, data: { questions: ISurveyResponse['questions'] , status : ISurveyResponse['status'] }) => {
        dispatch(updateAction({ id, data }))
    }


    return {
        store,
        updateSurveyResponse,
        getSurveyResponse,
        getSurveyResponseById,
        getSurveyResponseReportById
    }

}
