
import { useCallback, useEffect, useMemo } from 'react'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks
import Service from 'src/Services/presentationDisruption.service'

// ** Actions Imports
import {
    fetchAction,
    updateAction,
    deleteAction,
    GetPresentationAction,
    getAllPresentationsAction,
    GetPresentationStatusAction,
    GetPresentationVideoSlidesAction,
    regenerateAudioAction,
    applyProgressUpdate,
    serverlessGetPresentationStatusAction,
    serverlessGetPresentationAction,
    serverlessGetPresentationSlidesAction,
    serverlessRetryPresentationAction,
} from 'src/store/apps/presentationDisruption'

import { presentationDisruptionSchema } from '../../schema'

const defaultValues = {
    name: '',
}

export const usePresentationDisruption = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.presentationDisruption)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(presentationDisruptionSchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (store.presentationDisruption && serviceId) {
            // @ts-ignore
            form.setValue('name' , store.presentationDisruption.name )
        }
        else {
            form.setValue('name', '')
        }
    }, [store.presentationDisruption, serviceId])


    const updatepresentationDisruption = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const deletepresentationDisruption = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }
    const GetPresentation = useCallback(async (data: string) => {
        await dispatch(GetPresentationAction(data))
    }, [dispatch]);
    const GetPresentationStatus = useCallback(async (data: string) => {
        await dispatch(GetPresentationStatusAction(data))
    }, [dispatch]);
    const GetPresentationVideoSlides = useCallback(async (data: string) => {
        await dispatch(GetPresentationVideoSlidesAction(data))
    }, [dispatch]);
    const getAllPresentations = useCallback(async (query: string) => {
        await dispatch(getAllPresentationsAction(query))
    }, [dispatch]);
    const regenerateAudio = useCallback(async (body: any) => {
        await dispatch(regenerateAudioAction(body))
    }, [dispatch]);

    const applyProgressFromSocket = useCallback((payload: any) => {
        dispatch(applyProgressUpdate(payload))
    }, [dispatch])

    const getTemplateVariables = async (templateId: string) => {
        return await Service.getTemplateVariables(templateId)
    };

    // ── Serverless Actions ────────────────────────────────────────────────────
    const ServerlessGetPresentationStatus = useCallback(async (id: string) => {
        await dispatch(serverlessGetPresentationStatusAction(id))
    }, [dispatch])

    const ServerlessGetPresentation = useCallback(async (id: string) => {
        await dispatch(serverlessGetPresentationAction(id))
    }, [dispatch])

    const ServerlessGetPresentationSlides = useCallback(async (id: string) => {
        await dispatch(serverlessGetPresentationSlidesAction(id))
    }, [dispatch])

    const ServerlessRetryPresentation = useCallback(async (id: string) => {
        await dispatch(serverlessRetryPresentationAction(id))
    }, [dispatch])

    return {
        form,
        store,
        updatepresentationDisruption,
        deletepresentationDisruption,
        regenerateAudio,
        GetPresentationVideoSlides,
        GetPresentation,
        GetPresentationStatus,
        getAllPresentations,
        getTemplateVariables,
        applyProgressFromSocket,
        ServerlessGetPresentationStatus,
        ServerlessGetPresentation,
        ServerlessGetPresentationSlides,
        ServerlessRetryPresentation,
    }
}
