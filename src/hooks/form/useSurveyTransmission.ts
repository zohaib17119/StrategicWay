// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    addAction,
    deleteAction,
    archiveAction,
    GetSurveyStats,
} from '../../store/apps/surveytransmission'
import { ISurveyTransmission } from 'src/types/survey'
import { isSuccessResponse } from 'src/constants/apiResponses'
import { useNavigate } from 'react-router-dom'
import { MonthFilter } from 'src/types/api'

export const useSurveyTransmission = () => {

    const navigate = useNavigate()
    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.surveytransmission)

    const getSurveyTransmission = async () => {
        dispatch(fetchAllAction({}))
    }

    const getSurveyTransmissionById = async (id: string) => {
        dispatch(fetchAction(id))
    }

    const addSurveyTransmission = async (data: ISurveyTransmission) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (isSuccessResponse(payload)) {
                    navigate("/surveys")
                }
            })
    }

    // Delete SurveyTransmission
    const deleteSurveyTransmission = async (id: string) => {
        dispatch(deleteAction(id))
    }
    const archiveSurveyTransmission = async (id: string, status: boolean) => {
        dispatch(archiveAction({ id: id, status: status }))
    }

    const getSurveyStats = async (date: MonthFilter) => {
        dispatch(GetSurveyStats(date));
    };

    return {
        store,
        addSurveyTransmission,
        getSurveyTransmission,
        getSurveyTransmissionById,
        deleteSurveyTransmission,
        archiveSurveyTransmission,
        getSurveyStats
    }

}
