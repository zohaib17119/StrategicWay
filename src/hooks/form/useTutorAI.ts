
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
    fetchAction,
    addAction,
    updateAction,
    deleteAction,
    generateVisualContentAction,
    askInitialQueryAction
} from '../../store/apps/tutorAI'

import { tutorAISchema } from '../../schema'

const defaultValues = {
    name: '',
}

export const useTutorAI = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.tutorAI)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(tutorAISchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.tutorAI && serviceId) {
            // @ts-ignore
            form.setValue('name' , store.tutorAI.name )
        }
        else {
            form.setValue('name', '')
        }
    }, [store.tutorAI, serviceId])

    const addTutorAI = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    const askInitialQuery = async (data: any) => {
        const action = await dispatch(askInitialQueryAction({ ...data }))
        const payload = (action as unknown as { payload?: any })?.payload

        if (payload?.statusCode === "10000") {
            form.reset()
        } else {
            console.log('============API_ERROR===============');
        }

        return payload?.data
    }

    const generateVisualExplaination = async (data: any) => {
        const action = await dispatch(generateVisualContentAction({ ...data }))
        const payload = (action as unknown as { payload?: any })?.payload

        if (payload?.statusCode === "10000") {
            form.reset()
            return payload?.data
        } else {
            console.log('============API_ERROR===============');
        }

        return null
    }

    const updateTutorAI = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    const deleteTutorAI = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                  
                }
            })
    }

    return { form, store, addTutorAI, updateTutorAI, deleteTutorAI, askInitialQuery, generateVisualExplaination }

}
