// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'
import { useNavigate, useSearchParams } from 'react-router-dom'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Actions Imports
import {
    ActionSubscribeAddons,
    addBusinessByUserStep1Action,
    addBusinessByUserStep3Action,
    addBusinessByUserStep5Action,
    addBusinessByUserStep6Action,
    addUsersByCsvAction,
    businessSubscriptionAction,
    checkDomainAvailabilityAction,
    createNewRoleAction,
    disconnectMergeAction,
    fetchAllBusinessUsersForChatAction,
    fetchAllDeletedUsersAction,
    fetchAllUsersAction,
    fetchAllUsersForDelAction,
    fetchAllUsersUsingRoleAction,
    fetchBusinessByHash,
    fetchBusinessDetails,
    fetchEmployeesByMergeAction,
    fetchMSDataAction,
    getAllLicensesAction,
    getAllUserAddonsAction,
    profileAction,
    updateBusinessInfobyAdminAction,
    updateBusinessLogoAction,
    updateBusinessStatusAction,
    updateGuestBusinessDataAction,
    verifyUserEmailAction,
    verifyUserIdAndBusinessIdAction,
    verifyUserPlanAction

} from '../../store/apps/business'


import { businesSchema } from '../../schema'
import { useMemo } from 'react'
import { useRole } from './useRoles'
import { Pagination } from 'src/types/api'
import { useAuth } from '../useAuth'
import { isSuccessResponse } from 'src/constants/apiResponses'


export const useBusiness = (serviceId: string | null) => {
    const { VerifyToken } = useAuth();

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate();
    const store = useSelector((state: RootState) => state.business)
    const [searchParams, setSearchParams] = useSearchParams();

    const { getRoles } = useRole(null)

    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.updateInfo)
    })

    const addform = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.addInfo)
    })

    const addUserDataGuestForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.addUserDataGuest)
    })


    const addCompanyDataGuestForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.addCompanyDataGuest)
    })

    const addWebDataGuestForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.addWebDataGuest)
    })

    const addDomainAndPassGuestForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(businesSchema.addDomainAndPassGuest)
    })

    useMemo(() => {
        if (store.business && store.business?._id) {
            form.setValue('name', store?.business?.name)
            form.setValue('location', store?.business?.location?.formattedAddress)
        } else {
            form.reset()
        }
    }, [store, serviceId])


    const uploadUsersCsvFile = async (data: any, importType: string) => {
        dispatch(addUsersByCsvAction({ data, importType }))
            .then(({ payload }: any) => {
                try {
                    if (payload?.status === 200) {
                        setSearchParams(`step=${3}`)
                    }
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }


    const getBusinessUsers = async (pagination: any) => {
        return dispatch(fetchAllUsersAction(pagination))
            .then(({ payload }: any) => {
                try {
                    getRoles()
                    return payload?.data?.result
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }

    const getBusinessUsersUsingRole = async (pagination: any, roleId: any) => {
        return dispatch(fetchAllUsersUsingRoleAction({ pagination, roleId }))
            .then(({ payload }: any) => {
                try {
                    return payload?.data?.result
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }


    const getBusinessUsersForDelete = async (pagination: any) => {
        return dispatch(fetchAllUsersForDelAction(pagination))
            .then(({ payload }: any) => {
                try {
                    getRoles()
                    return payload?.data?.result
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }

    // get business users for chat module
    const getAllBusinessUsersForChat = async (pagination: any) => {
        return dispatch(fetchAllBusinessUsersForChatAction(pagination))
            .then(({ payload }: any) => {
                try {
                    return payload?.data?.result
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }

    const userProfile = async (data: any) => {
        dispatch(profileAction({ ...data }))
            .then(({ payload }: any) => {
                try {
                    form.reset();
                    navigate("/community");
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }

    const createNewRole = async (data: any) => {
        dispatch(createNewRoleAction({ ...data }))
            .then(({ payload }: any) => {
                try {
                    form.reset();
                    getRoles()
                } catch (error) {
                    console.log('============profile API_ERROR===============');
                }
            })
    }


    const getBusinessByHash = async (hash: string) => {
        dispatch(fetchBusinessByHash(hash)).then(({ payload }: any) => {
            if (payload?.status === 200) {
            } else {
                console.log("============API_ERROR===============");
                navigate('/auth/login')
            }
        });
    }

    const getBusinessDetails = async () => {
        dispatch(fetchBusinessDetails()).then(({ payload }: any) => {
            if (payload?.statusCode === '10000') {
            } else {
                console.log("============API_ERROR===============");
                // navigate('/auth/login')
            }
        });
    }




    const updateBusinessStatus = async (id: string, data: any) => {
        dispatch(updateBusinessStatusAction({ id, data }))
            .then(({ payload }: any) => {
                if (payload?.status === 200) {
                    VerifyToken().then(() => {
                        navigate('/')
                    })
                } else {
                    console.log('============API_ERROR===============');
                }
            })
    }


    const getDeletedBusinessUsers = async (pagination: Pagination) => {
        dispatch(fetchAllDeletedUsersAction(pagination))
    }


    const updateBusinessLogo = async (businessId: string, data: any) => {
        return dispatch(updateBusinessLogoAction({ businessId, data }))
    }

    const updateBusinessInfobyAdmin = async (data: any) => {
        dispatch(updateBusinessInfobyAdminAction({ ...data }))
    }


    const getEmployeesUsingMerge = async (token: string) => {
        return dispatch(fetchEmployeesByMergeAction(token))
    }

    const disconnectMerge = async (LinkType: "hris" | "crm" | "accounting") => {
        return dispatch(disconnectMergeAction(LinkType))
    }


    const getMSData = async (token: string) => {
        return dispatch(fetchMSDataAction(token))
    }


    const updateBusinessGuestData = async (data: any) => {
        return dispatch(updateGuestBusinessDataAction(data))
    }

    const businessSubscription = async () => {
        dispatch(businessSubscriptionAction());
    };


    const verifyUserPlan = async (data: any) => {
        try {
            const { payload }: any = await dispatch(verifyUserPlanAction({ ...data }));

            if (payload.status !== 200) {
                navigate("/auth/login");
                return { success: false, payload };
            }

            return { success: true, payload };
        } catch (error) {
            navigate("/auth/login");
            return { success: false, error };
        }
    }

    const verifyUserIdAndBusinessId = async (data: any) => {
        return dispatch(verifyUserIdAndBusinessIdAction({ ...data }))
    }
    const verifyUserEmail = async (data: any) => {
        return dispatch(verifyUserEmailAction({ ...data }))
    }

    const getAllUserAddons = async () => {
        return dispatch(getAllUserAddonsAction())
    }

    const getAllLicenses = async (businesId: any) => {
        return dispatch(getAllLicensesAction(businesId))
    }

    const subscribeAddons = async (data: any) => {
        return dispatch(ActionSubscribeAddons({ ...data }))
    }

    const addBusinessByUserStep1 = async (data: any) => {
        return dispatch(addBusinessByUserStep1Action({ ...data }))
    }

    const addBusinessByUserStep3 = async (data: any) => {
        return dispatch(addBusinessByUserStep3Action({ ...data }))
    }

    const addBusinessByUserStep5 = async (data: any) => {
        return dispatch(addBusinessByUserStep5Action({ ...data }))
    }

    const addBusinessByUserStep6 = async (data: any) => {
        return dispatch(addBusinessByUserStep6Action({ ...data }))
    }

    const checkDomainAvailability = async (data: any) => {
        return dispatch(checkDomainAvailabilityAction({ ...data }))
    }


    return {
        addform,
        form, store, uploadUsersCsvFile,
        userProfile, getBusinessByHash,
        getBusinessUsers, getBusinessDetails,
        createNewRole,
        updateBusinessStatus,
        getDeletedBusinessUsers,
        updateBusinessLogo,
        updateBusinessInfobyAdmin,
        getEmployeesUsingMerge,

        getBusinessUsersForDelete,

        getBusinessUsersUsingRole,
        disconnectMerge,
        getMSData,
        getAllBusinessUsersForChat,

        addUserDataGuestForm,
        addCompanyDataGuestForm,
        addWebDataGuestForm,
        addDomainAndPassGuestForm,

        updateBusinessGuestData,
        businessSubscription,
        checkDomainAvailability,
        verifyUserPlan,
        getAllUserAddons,
        subscribeAddons,
        addBusinessByUserStep1,
        addBusinessByUserStep3,
        addBusinessByUserStep5,
        addBusinessByUserStep6,
        verifyUserIdAndBusinessId,
        verifyUserEmail,

        getAllLicenses

    }
}
