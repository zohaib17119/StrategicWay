/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useMemo } from 'react'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports
import {
    fetchAllAction,
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    fetchAllActionUserSurvey,
    fetchActionUserSurvey,
    updateActionUserSurvey,
    fetchSurveyReportAction
} from '../../store/apps/survey'

import { surveySchema } from '../../schema'

const defaultValues = {
    name: '',
}

export const useSurvey = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.survey)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(surveySchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.survey && serviceId) {
            // @ts-ignore: Ignoring TSLint Warnings
            form.setValue('name', store.survey.name)
        }
        else {
            form.setValue('name', '')
        }
    }, [store.survey, serviceId])

    const getSurvey = async () => {
        dispatch(fetchAllAction())
    }

    const getSurveyById = async (data: any) => {
        dispatch(fetchAction(data))
    }

    const addSurvey = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    const updateSurvey = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    const deleteSurvey = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }


    // FETCH SURVEY for USERS MODULE
    const getUserSurvey = async () => {
        dispatch(fetchAllActionUserSurvey())
    }


    const getUserSurveyById = async (id: any) => {
        dispatch(fetchActionUserSurvey(id))
    }

    const updateUserSurvey = async (id: string, data: any) => {
        await dispatch(updateActionUserSurvey({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    getUserSurveyById(id)
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    const getSurveyReportById = async (id: string) => {
        dispatch(fetchSurveyReportAction(id))
    }

    return {
        form,
        store,
        addSurvey,
        updateSurvey,
        deleteSurvey,
        getSurvey,
        getSurveyById,
        getUserSurvey,
        getUserSurveyById,
        updateUserSurvey,
        getSurveyReportById
    }

}
