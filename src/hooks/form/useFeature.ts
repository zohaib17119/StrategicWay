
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
    deleteAction
} from '../../store/apps/features'

import { featureSchema } from '../../schema'

const defaultValues = {
    name: '',
}

export const useFeature = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.features)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(featureSchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.feature && serviceId) {
            // @ts-ignore
        }
        else {
        }
    }, [store.feature, serviceId])

    const addFeature = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const getFeatures = async () => {
        dispatch(fetchAllAction(null))
            .then(({ payload }: any) => {
                try {
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                    console.log(payload);
                }
            })
    }

    const updateFeature = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const deleteFeature = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    return { form, store, addFeature, updateFeature, deleteFeature, getFeatures }

}
