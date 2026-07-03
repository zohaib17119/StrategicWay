// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'


// ** Actions Imports
import {
    addCrmListAction,
    addContactAction,
    connectGoogleAccountAction,
    deleteContactAction,
    deleteGoogleEmailAction,
    fetchAllCrmListAction,
    fetchAllContactsAction,
    fetchEmailsByGoogleAccountAction,
    fetchOneContactAction,
    fetchContactByExternalIdAction,
    fetchConnectedGoogleAccDetailsAction,
    updateContactAction,
    addCrmActivityAction,
    fetchAllCrmActivitiesAction,
    deleteCrmActivityAction,
    updateCrmActivityAction,
    addContactsByFileAction,
    addContactToListAction,
    fetchAllCrmDealAction,
    addCrmDealAction,
    fetchOneCrmDealAction,
    addCrmDealActivityAction,
    updateCrmDealActivityAction,
    fetchAllCrmDealActivitiesAction,
    deleteCrmDealActivityAction,
    updateCrmDealAction,
    clearContactToListAction,
    addListByFileAction,
    updateCrmStatsAction,
    connectOutlookAccountAction,
    fetchEmailsFromOutlookAccAction,
    getCrmCallListByIdAction,
    getCrmCallKnowledgeBaseByIdAction,
    addCrmCallAction,
    fetchCrmStatsAction,
    addCrmCallKnowledgeBaseAction,
    fetchOneCrmListAction,
    initManualCallAction,
    fetchRobiCallCenterStatsAction,
    sendMsgFromCrmAction,
    deleteCrmListAction,
    deleteCrmDealAction,
    addContactsArrToListAction,
    updateCrmListAction,
    updateListByFileAction,
    disconnectUserEmailAction,
    updateSelectedSequenceForCRMListAction,
    fetchOneCrmCallByIdAction,
    fetchAllCrmVoiceMailAction,
    getCampaignStatusAction,
    deleteCrmCallByIdAction,
    updateSiteWebboundSettingAction,
    connectYouTubeAccountAction,
    connectGmbAccountAction,
    connectGmbAccountGroupAction
} from 'src/store/apps/crm'


import { CrmSchema } from '../../schema'
import { useEffect, useMemo } from 'react'
import { IContact, ICrmActivityForm, ICrmListForm, ICrmDealsForm, CrmActivityTypesTypes, ICrmCall } from 'src/types/crm'
import { useNavigate } from 'react-router-dom'
import { Pagination } from 'src/types/api'
import { useRobiAi } from "../useRobiAi";
import { useAuth } from '../useAuth'
import { getRobiCallListAction } from '../../store/apps/crm'



export const useCrm = (serviceId: string | null) => {
    const { VerifyToken } = useAuth();

    const navigate = useNavigate()
    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.crm)
    const userStore = useSelector((state: RootState) => state.auth)
    const { SelectedPeoplesForSequence, setSelectedPeoplesForSequence } = useRobiAi()

    const form = useForm({
        mode: 'onChange',
        resolver: yupResolver(CrmSchema.add)
    })

    const crmMeetForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(CrmSchema.crmMeetAdd)
    })

    const crmListForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(CrmSchema.crmListForm)
    })

    const crmDealForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(CrmSchema.crmDealForm)
    })


    const kbForm = useForm({
        mode: 'onChange',
        resolver: yupResolver(CrmSchema.kbForm)
    })

    useEffect(() => {
        serviceId && dispatch(fetchOneContactAction(serviceId))
    }, [serviceId])

    useMemo(() => {
        if (serviceId && store?.contact) {
            form.setValue('name', store?.contact?.name)
            form.setValue('organization', store?.contact?.organization?.name)
            form.setValue('jobTitle', store?.contact?.jobTitle)
            form.setValue('email', store?.contact?.email)
            form.setValue('phoneNumber', store?.contact?.phoneNumber)
            form.setValue('linkedinUrl', store?.contact?.linkedinUrl)
        }
    }, [serviceId, store?.contact])

    const getContacts = async (pagination: Pagination) => {
        return dispatch(fetchAllContactsAction(pagination))
    }


    const getContactById = async (id: string) => {
        return dispatch(fetchOneContactAction(id))
    }

    const getContactByExternalId = async (externalId: string, source: string) => {
        return dispatch(fetchContactByExternalIdAction({ externalId, source }))
    }


    const addContact = async (data: IContact) => {
        dispatch(addContactAction({ ...data }))
            .then(({ payload }) => {
                if (payload.status === 201) {
                    navigate('/crm?tab=Contacts')
                }
            })
    }

    const addMultipleContactsByFile = async (data: { contacts: IContact[] }) => {
        return dispatch(addContactsByFileAction({ ...data }))
    }


    const updateContact = async (id: string, data: IContact) => {
        return dispatch(updateContactAction({ id, data }))
    }

    const updateSelectedSequenceForCRMList = async (data: any, navigateurl?: any) => {
        await dispatch(updateSelectedSequenceForCRMListAction({ data })).then(async ({ payload }: any) => {
            if (payload.statusCode === "10000") {
                if (navigateurl) {
                    setSelectedPeoplesForSequence([])
                    navigate(navigateurl)
                }
            } else {
                console.log("============API_ERROR===============");
            }
        });

    };


    const deleteContact = async (id: string) => {
        return dispatch(deleteContactAction(id))
    }



    /////////---------->  List APIs  <----------/////////
    const getCrmLists = async () => {
        dispatch(fetchAllCrmListAction())
    }

    const getCrmList = async (id: string) => {
        dispatch(fetchOneCrmListAction(id))
    }

    const addCrmList = async (data: ICrmListForm) => {
        return dispatch(addCrmListAction({ ...data }))
    }

    const updateCrmList = async (id: string, data: ICrmListForm) => {
        return dispatch(updateCrmListAction({ id, data }))
    }

    const deleteCrmList = async (id: string) => {
        return dispatch(deleteCrmListAction(id))
    }

    const addListByFile = async (data: { title: string, contacts: IContact[] }) => {
        return dispatch(addListByFileAction({ ...data }))
    }

    const updateListByFile = async (id: string, data: { title: string, contacts: IContact[] }) => {
        return dispatch(updateListByFileAction({ id, data }))
    }

    const getRobiCallList = async (pagination: Pagination) => {
        dispatch(getRobiCallListAction(pagination))
    }

    const getCrmCallListById = async (id: string) => {
        dispatch(getCrmCallListByIdAction(id))
    }

    const getCrmCallById = async (id: string) => {
        dispatch(fetchOneCrmCallByIdAction(id))
    }

    const deleteCrmCallById = async (id: string) => {
        return dispatch(deleteCrmCallByIdAction(id))
    }

    const getCrmCallKnowledgeBaseById = async (id: string) => {
        dispatch(getCrmCallKnowledgeBaseByIdAction(id))
    }
    const getRobiCallCenterStats = async (businessId: string) => {
        dispatch(fetchRobiCallCenterStatsAction(businessId))
    }
    const addCrmCallKnowledgeBase = async (data) => {
        return dispatch(addCrmCallKnowledgeBaseAction({ ...data }))
    }
    const addCrmCall = async (data: { name: ICrmCall[] }) => {
        return dispatch(addCrmCallAction({ ...data }))
    }


    const updateSiteWebboundSetting = async (data: any) => {
        return dispatch(updateSiteWebboundSettingAction({ ...data }))
    }

    /////////---------->  Google OAUth APIs  <----------/////////
    const getEmailsByGoogleAccount = async (pagination: Pagination, nextPageToken?: string) => {
        return dispatch(fetchEmailsByGoogleAccountAction({ pagination, nextPageToken }))
    }



    const deleteCrmEmail = async (messageId: string) => {
        return dispatch(deleteGoogleEmailAction(messageId))
    }


    // Google Account APIS
    const connectGoogleAccount = async (data: { code: string }) => {
        dispatch(connectGoogleAccountAction({ ...data })).then(() => {
            VerifyToken()
        })
    }

    // Youtube APIS
    const connectYouTubeAccount = async (data: { code: string }) => {
        dispatch(connectYouTubeAccountAction({ ...data })).then(() => {
            VerifyToken()
        })
    }

    // GMB APIS
    const connectGmbAccount = async (data: { code: string }) => {
        dispatch(connectGmbAccountAction({ ...data }))
    }


    const connectGmbAccountGroup = async (data: any) => {
        dispatch(connectGmbAccountGroupAction({ ...data }))
    }




    const getConnectedEmailAccDetails = async (accountType: "GOOGLE" | "MICROSOFT") => {
        dispatch(fetchConnectedGoogleAccDetailsAction({ accountType }))
    }



    // Outlook Account APIS
    const connectOutlookAccount = async () => {
        return dispatch(connectOutlookAccountAction('aa'))
    }

    const getEmailsByOutlokAccount = async (contactEmail: string, nextLink?: string, sentNextLink?: string) => {
        return dispatch(fetchEmailsFromOutlookAccAction({ contactEmail, nextLink, sentNextLink }))
    }

    const addCrmActivity = async (data: ICrmActivityForm) => {
        return dispatch(addCrmActivityAction({ ...data }))
    }


    const updateCrmActivity = async (id: string, data: ICrmActivityForm) => {
        return dispatch(updateCrmActivityAction({ id, data }))
    }


    const getCrmActivity = async (contactId: string) => {
        dispatch(fetchAllCrmActivitiesAction(contactId))
    }


    const deleteCrmActivty = async (id: string, type?: CrmActivityTypesTypes) => {
        return dispatch(deleteCrmActivityAction({ id, type }))
    }



    const addContactToList = async (data: IContact) => {
        dispatch(addContactToListAction({ ...data }))
    }

    // Add Selected list contacts to arr to edit list items
    const addContactsArrToList = async (data: IContact[]) => {
        dispatch(addContactsArrToListAction(data))
    }

    const clearCrmListArr = async () => {
        dispatch(clearContactToListAction('...'))
    }



    /////////---------->  CRM Deals APIs  <----------/////////
    const getCrmDeals = async (pagination: Pagination) => {
        dispatch(fetchAllCrmDealAction(pagination))
    }


    const getCrmDealById = async (id: string) => {
        dispatch(fetchOneCrmDealAction(id))
    }


    const addCrmDeal = async (data: ICrmDealsForm) => {
        dispatch(addCrmDealAction({ ...data })).then(({ payload }) => {
            console.log("payload ", payload)
            if (payload.status === 201) {
                navigate('/crm')
                dispatch(fetchAllCrmDealAction({ page: 1, limit: 10, query: '' }))
            }
        })
    }

    const updateCrmDeal = async (id: string, data: any) => {
        dispatch(updateCrmDealAction({ id, data })).then(() => {
            dispatch(fetchOneCrmDealAction(id))
        })
    }




    /////////---------->  CRM Deals Activity APIs  <----------/////////
    const addCrmDealActivity = async (data: ICrmActivityForm) => {
        return dispatch(addCrmDealActivityAction({ ...data }))
    }


    const deleteCrmDeal = async (id: string) => {
        return dispatch(deleteCrmDealAction(id))
    }

    const updateCrmDealActivity = async (id: string, data: ICrmActivityForm) => {
        return dispatch(updateCrmDealActivityAction({ id, data }))
    }


    const getCrmDealActivity = async (dealId: string) => {
        dispatch(fetchAllCrmDealActivitiesAction(dealId))
    }


    const deleteCrmDealActivity = async (id: string) => {
        return dispatch(deleteCrmDealActivityAction(id))
    }


    const updateCrmContactStats = async () => {
        dispatch(updateCrmStatsAction())
    }


    const getCrmStats = async () => {
        dispatch(fetchCrmStatsAction('stats'))
    }

    const initManualCall = async (to: string) => {
        return dispatch(initManualCallAction(to))
    }


    const sendMsgFromCrm = async (data: ICrmActivityForm) => {
        return dispatch(sendMsgFromCrmAction({ ...data }))
    }

    const disconnectUserEmail = async () => {
        return dispatch(disconnectUserEmailAction())
    }

    //get RObi Call Center VOice Mail
    const getCrmVoiceMail = async (query: string) => {
        return dispatch(fetchAllCrmVoiceMailAction(query))
    }

    const getCampaignStatus = async (data: any) => {
        return dispatch(getCampaignStatusAction({ ...data }))
    }


    return {
        form, crmMeetForm, crmListForm, crmDealForm,
        store,
        kbForm,

        // CRM Contact
        getContacts,
        getContactById,
        getContactByExternalId,
        addMultipleContactsByFile,
        addContact,
        updateContact,
        deleteContact,

        // CRM List 
        getCrmLists,
        getCrmList,
        addCrmList,
        updateCrmList,
        deleteCrmList,
        addListByFile,
        updateListByFile,

        //CRM Calls
        getRobiCallList,
        getCrmCallListById,
        getCrmCallById,
        deleteCrmCallById,
        getCrmCallKnowledgeBaseById,
        addCrmCall,
        addCrmCallKnowledgeBase,
        getRobiCallCenterStats,

        getEmailsByGoogleAccount,
        connectGoogleAccount,
        connectYouTubeAccount,
        connectGmbAccount,
        connectGmbAccountGroup,
        getConnectedEmailAccDetails,
        deleteCrmEmail,
        disconnectUserEmail,

        // CRM Activity 
        addCrmActivity,
        getCrmActivity,
        deleteCrmActivty,
        updateCrmActivity,
        addContactToList,
        addContactsArrToList,
        clearCrmListArr,
        updateSelectedSequenceForCRMList,

        // CRM Deals
        getCrmDeals,
        addCrmDeal,
        deleteCrmDeal,
        updateCrmDeal,
        getCrmDealById,

        // CRM Deals Activity 
        addCrmDealActivity,
        updateCrmDealActivity,
        getCrmDealActivity,
        deleteCrmDealActivity,


        updateCrmContactStats,
        getCrmStats,


        //// OUTLOOK ACCOUNT APIS 
        connectOutlookAccount,
        getEmailsByOutlokAccount,

        initManualCall,
        sendMsgFromCrm,

        //robi call center voice mail
        getCrmVoiceMail,
        getCampaignStatus,

        updateSiteWebboundSetting

    }
}
