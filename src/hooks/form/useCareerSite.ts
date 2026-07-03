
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
    fetchAllCareerSiteAction,
    fetchAllCareerSiteTemplatesAction,
    fetchAccountDetailsAction,
    addPermissionAction,
    fetchPermissionDetailsAction,
    acceptPermission,
    getSSOLinkAction,
    fetchApplicationsDetailsAction
} from '../../store/apps/careerSite'

import { careerSiteSchema } from '../../schema'
import { useNavigate } from 'react-router-dom'

const defaultValues = {
    accountName: '',
    firstName: '',
    lastName: '',
    email: '',
    companyName: '',
}

export const useCareerSite = (serviceId: string | null) => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()
    const store = useSelector((state: RootState) => state.careerSite)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(careerSiteSchema.add)
    })

    useEffect(() => {
        serviceId && dispatch(fetchAction(serviceId))
    }, [serviceId])


    useEffect(() => {
        dispatch(fetchAllCareerSiteAction())
        dispatch(fetchAllCareerSiteTemplatesAction())
        dispatch(fetchAccountDetailsAction())
        dispatch(fetchPermissionDetailsAction())
        dispatch(fetchApplicationsDetailsAction())
    }, [])

    useMemo(() => {
        if (store.accountDetails) {
            // @ts-ignore
            form.setValue('accountName', store.accountDetails.account_name || '')
            // @ts-ignore
            form.setValue('firstName', store.accountDetails?.accountData?.first_name || '')
            // @ts-ignore
            form.setValue('lastName', store.accountDetails?.accountData?.last_name || '')
            // @ts-ignore
            form.setValue('email', store.accountDetails?.email || '')
            // @ts-ignore
            form.setValue('companyName', store.accountDetails?.accountData?.company_name || '')
        }
    }, [store.careerSite, serviceId, store.accountDetails])

    const addCareerSite = async (data: any) => {
        dispatch(addAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                    window.open(payload.data.createdSSOLink.url, '_blank');
                    setTimeout(() => {
                        navigate('/career/careerSite/get-career-sites')
                    }, 3000)
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const getSSOLinkHook = async (data: any) => {
        dispatch(getSSOLinkAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    window.open(payload.data.url, '_blank');
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const acceptPermissionOfCareerSite = async (data: any) => {
        dispatch(acceptPermission({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const addPermission = async (data: any) => {
        dispatch(addPermissionAction({ ...data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                    window.open(payload.data.createdSSOLink.url, '_blank');
                    setTimeout(() => {
                        navigate('/career/careerSite/get-career-sites')
                    }, 3000)
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }



    const updateCareerSite = async (id: string, data: any) => {
        dispatch(updateAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    const deleteCareerSite = async (id: string) => {
        dispatch(deleteAction(id))
            .then(({ payload }: any) => {
                if (payload.statusCode === "10000") {
                    form.reset()
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }

    return { form, store, addCareerSite, getSSOLinkHook, acceptPermissionOfCareerSite, addPermission, updateCareerSite, deleteCareerSite }

}
