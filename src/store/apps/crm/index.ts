// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import CrmServices from 'src/Services/crm.service';

// ** Types Imports
import { IContact, IContactAPI, ICrmActivityForm, ICrmActivityAPI, ICrmListForm, ICrmListAPI, ICrmDealsForm, ICrmDealsAPI, CrmActivityTypesTypes, ICrmStatsAPI, ICrmCall } from 'src/types/crm'
import { IUser } from 'src/types/auth';
import { Pagination } from 'src/types/api';

interface InitialState {
    contacts: IContactAPI[];
    contact: IContactAPI;
    usersAccociated: IUser[]
    deletedContacts: IContactAPI[];
    total: number,
    crmLists: ICrmListAPI[];
    crmList: ICrmListAPI;
    crmCallList: any[];
    robiCalls: any[];
    crmCall: any;
    crmCallKnowledgeBase: any[];
    robiCallStats: any;
    emails: any[];
    connectedAcc: any;
    contactNotes: ICrmActivityAPI[];
    crmRCCVoiceMail: any[];
    contactMeetings: ICrmActivityAPI[];
    contactSms: ICrmActivityAPI[];
    listContacts: IContactAPI[];
    crmDeals: ICrmDealsAPI[]
    crmDeal: ICrmDealsAPI
    dealNotes: ICrmActivityAPI[];
    dealMeetings: ICrmActivityAPI[];
    outlookEmails: any[];
    dealTotal: number;
    crmStats: ICrmStatsAPI;
    emailPagination: {
        count: number,
        nextLink: string,
        sentNextLink: string // this is for outlook only apply pagination in sent emails as well
    };
    gmbData: any;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}


// ** Fetch All Contacts
export const fetchAllContactsAction = createAsyncThunk(
    'crm/contact/fetchAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAll(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Fetch Contact
export const fetchOneContactAction = createAsyncThunk(
    'crm/contact/fetchOne',
    async (userId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getById(userId)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Fetch Contact by External ID
export const fetchContactByExternalIdAction = createAsyncThunk(
    'crm/contact/fetchByExternalId',
    async ({ externalId, source }: { externalId: string; source: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getByExternalId(externalId, source)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Add Contact
export const addContactAction = createAsyncThunk(
    'crm/contact/add',
    async (data: IContact, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.add(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Add Multiple Contacts
export const addContactsByFileAction = createAsyncThunk(
    'crm/contact/addByFile',
    async (data: { contacts: IContact[] }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addContactsByFile(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Update CRM Contact
export const updateContactAction = createAsyncThunk(
    'crm/contact/update',
    async ({ id, data }: { id: string, data: IContact }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.update(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** update Selected Sequence For CRM contacts List Action
export const updateSelectedSequenceForCRMListAction = createAsyncThunk('sequence/update', async ({ data}: { data: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await CrmServices.updateSequenceForCRMContactsList(data);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})


// ** delete users by admin
export const deleteContactAction = createAsyncThunk(
    'crm/contact/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.delete(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



/////////---------->  Company APIs  <----------/////////
// ** Fetch crmLists
export const fetchAllCrmListAction = createAsyncThunk(
    'crm/list/fetchAll',
    async () => {
        const response = await CrmServices.getAllCrmLists();
        return response.data
    }
)


export const fetchOneCrmListAction = createAsyncThunk(
    'crm/list/fetchOne',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getCrmListById(id)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Add Company
export const addCrmListAction = createAsyncThunk(
    'crm/list/add',
    async (data: ICrmListForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmList(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Update CRM List
export const updateCrmListAction = createAsyncThunk(
    'crm/list/update',
    async ({ id, data }: { id: string, data: ICrmListForm }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateCrmList(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const deleteCrmListAction = createAsyncThunk(
    'crm/list/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmList(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add List By File
export const addListByFileAction = createAsyncThunk(
    'crm/list/addByFile',
    async (data: { title: string, contacts: IContact[] }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addListByFile(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
// ** update List By File
export const updateListByFileAction = createAsyncThunk(
    'crm/list/updateByFile',
    async ({ id, data }: { id: string, data: { title: string, contacts: IContact[] } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateListByFile(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** get Crm Calls Action
export const getRobiCallListAction = createAsyncThunk(
    'crm/getRobiCallList',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getRobiCallList(pagination);
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** get Crm Call List Action
export const getCrmCallListByIdAction = createAsyncThunk(
    'crm/getCrmCallListById',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getCrmCallListById(id);
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** get Crm Call List Action
export const fetchOneCrmCallByIdAction = createAsyncThunk(
    'crm/call/fetchOne',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getOneCrmCallById(id);
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const deleteCrmCallByIdAction = createAsyncThunk(
    'crm/call/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmCallById(id);
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** get Crm Call Knowledge Base By Id Action

export const getCrmCallKnowledgeBaseByIdAction = createAsyncThunk(
    'crm/getCrmCallKnowledgeBaseById',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getKnowledgeBase();
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** get Robi Call Center Stats Action
export const fetchRobiCallCenterStatsAction = createAsyncThunk(
    'crm/robi/call-stats',
    async (businessId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getRobiCallCenterStats(businessId);
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** add Crm Call Knowledge Base Action
export const addCrmCallKnowledgeBaseAction = createAsyncThunk(
    'crm/addCrmCallKnowledgeBase',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmCallKnowledgeBase(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Crm Calls Action
export const addCrmCallAction = createAsyncThunk(
    'crm/addCrmCall',
    async (data: { name: ICrmCall[] }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmCall(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const updateSiteWebboundSettingAction = createAsyncThunk(
    'crm/webbound',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateSiteWebbound(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
/////////---------->  Company APIs  <----------/////////
// ** Fetch Google Emails

export const fetchEmailsByGoogleAccountAction = createAsyncThunk(
    'crm/email/fetchAll',
    async ({ pagination, nextPageToken }: { pagination: Pagination, nextPageToken?: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllGoogleEmails(pagination, nextPageToken);
            dispatch(slice.actions.handleStatus('success'));
            return response?.data?.data
        } catch (error: any) {
            if (error?.response?.data?.error?.code === 401) {
                dispatch(slice.actions.handleStatus('error'));
                return error.response.data;
            }
            toast.error(error?.response?.data?.error?.message || "Something went wrong!");
            dispatch(slice.actions.handleStatus('error'));
            return error.response.data;
        }

    }
)



export const deleteGoogleEmailAction = createAsyncThunk(
    'crm/activity/email/delete',
    async (messageId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmEmail(messageId)
            dispatch(slice.actions.handleStatus('success'))
            toast.success("Deleted Successfully")
            return response
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Google OAuth Tokens
export const connectGoogleAccountAction = createAsyncThunk(
    'crm/google/auth',
    async (data: { code: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.connectGoogleAccount(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const connectYouTubeAccountAction = createAsyncThunk(
    'crm/youtube/auth',
    async (data: { code: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.connectYouTubeAccount(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const connectGmbAccountAction = createAsyncThunk(
    'crm/gmb/auth',
    async (data: { code: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.connectGmbAccount(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const connectGmbAccountGroupAction = createAsyncThunk(
    'crm/gmb/group/connect',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.connectGmbAccountGroup(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Add Google OAuth Tokens
export const fetchConnectedGoogleAccDetailsAction = createAsyncThunk(
    'crm/google/auth/userinfo',
    async ({ accountType }: { accountType: "GOOGLE" | "MICROSOFT" }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getEmailAccDetails(accountType);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data?.data;
        } catch (error: any) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// Outlook Account APIS
// ** Add Outlook Account
export const connectOutlookAccountAction = createAsyncThunk(
    'crm/google/auth',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.connectOutlookAccount(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)




export const fetchEmailsFromOutlookAccAction = createAsyncThunk(
    'crm/outlook/email/fetchAll',
    async ({ contactEmail, nextLink, sentNextLink }: { contactEmail: string, nextLink?: string, sentNextLink?: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllOutlookEmails(contactEmail, nextLink, sentNextLink)
            dispatch(slice.actions.handleStatus('success'))
            return response?.data?.data
        } catch (error: any) {
            toast.error(error?.response?.data?.error?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** add crm activity
export const addCrmActivityAction = createAsyncThunk(
    'crm/activity/add',
    async (data: ICrmActivityForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmActivity(data);
            if (response) {
                toast.success(response?.data?.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)




// ** Fetch all crm activities
export const fetchAllCrmActivitiesAction = createAsyncThunk(
    'crm/activity/fetchAll',
    async (contactId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllCrmActivities(contactId);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** fetch All Crm Voice Mail Action
export const fetchAllCrmVoiceMailAction = createAsyncThunk(
    'crm/voicemail/fetchAll',
    async (query: string,{ getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllCrmVoiceMail(query);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** get Campaign Status Action
export const getCampaignStatusAction = createAsyncThunk(
    'crm/retreive-voicemail-campaign-options',
    async (data: ICrmActivityForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getCampaignStatus(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** delete crm activity
export const deleteCrmActivityAction = createAsyncThunk(
    'crm/activity/delete',
    async ({ id, type }: { id: string, type?: CrmActivityTypesTypes }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmActivity(id, type);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Update crm activity
export const updateCrmActivityAction = createAsyncThunk(
    'crm/activity/update',
    async ({ id, data }: { id: string, data: ICrmActivityForm }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateCrmActivity(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Add Contact To List
export const addContactToListAction = createAsyncThunk(
    'crm/contact/addToList',
    async (data: IContact, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleListContacts(data))
    }
)

// Add Selected list contacts to arr to edit list items
export const addContactsArrToListAction = createAsyncThunk(
    'crm/contact/addArrToList',
    async (data: IContact[], { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleListContactsArr(data))
    }
)

export const clearContactToListAction = createAsyncThunk(
    'crm/contact/clearList',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleClearListContacts(data))
    }
)

/////////---------->  CRM Deals APIs  <----------/////////
export const fetchAllCrmDealAction = createAsyncThunk(
    'crm/deals/fetchAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllCrmDeals(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const addCrmDealAction = createAsyncThunk(
    'crm/deals/add',
    async (data: ICrmDealsForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmDeal(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const deleteCrmDealAction = createAsyncThunk(
    'crm/deal/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmDeal(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const updateCrmDealAction = createAsyncThunk(
    'crm/deals/update',
    async ({ id, data }: { id: string, data: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateCrmDeal(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Fetch Contact
export const fetchOneCrmDealAction = createAsyncThunk(
    'crm/deals/fetchOne',
    async (userId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getDealyId(userId)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



/////////---------->  CRM Deals Activity APIs  <----------/////////
// ** add crm deals activity
export const addCrmDealActivityAction = createAsyncThunk(
    'crm/deal-activity/add',
    async (data: ICrmActivityForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.addCrmDealActivity(data);
            if (response) {
                toast.success(response?.data?.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)





// ** Fetch all crm deals activities
export const fetchAllCrmDealActivitiesAction = createAsyncThunk(
    'crm/deal-activity/fetchAll',
    async (dealId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getAllCrmDealActivities(dealId);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** delete crm deals activity
export const deleteCrmDealActivityAction = createAsyncThunk(
    'crm/deal-activity/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.deleteCrmDealActivity(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Update crm deals activity
export const updateCrmDealActivityAction = createAsyncThunk(
    'crm/deal-activity/update',
    async ({ id, data }: { id: string, data: ICrmActivityForm }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.updateCrmDealActivity(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const updateCrmStatsAction = createAsyncThunk(
    'crm/stats/updateAll',
    async () => {
        const response = await CrmServices.updateCrmStats();
        return response.data
    }
)



// ** Fetch Contact
export const fetchCrmStatsAction = createAsyncThunk(
    'crm/stats/fetchAll',
    async (userId: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.getCrmStats()
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const initManualCallAction = createAsyncThunk(
    'crm/call/manual-call',
    async (to: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.initManualCall(to)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** add crm deals activity
export const sendMsgFromCrmAction = createAsyncThunk(
    'crm/sms/add',
    async (data: ICrmActivityForm, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await CrmServices.sendMsgFromCrm(data);
            if (response) {
                toast.success(response?.data?.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const disconnectUserEmailAction = createAsyncThunk(
    'crm/activity/disconnect-email',
    async () => {
        const response = await CrmServices.disconnectUserEmail();
        return response.data
    }
)

export const slice = createSlice({
    name: 'crm',
    initialState: {
        contacts: [],
        contact: {},
        usersAccociated: [],
        deletedContacts: [],
        total: 0,
        crmLists: [],
        crmList: {},
        crmCallList: [],
        robiCalls: [],
        crmCall: {},
        crmCallKnowledgeBase: [],
        robiCallStats: {},
        emails: [],
        connectedAcc: {},
        contactNotes: [],
        crmRCCVoiceMail: [],
        contactMeetings: [],
        contactSms: [],
        listContacts: [],
        crmDeals: [],
        crmDeal: {},
        dealNotes: [],
        dealMeetings: [],
        outlookEmails: [],
        emailPagination: {},
        dealTotal: 0,
        crmStats: {},
        gmbData: {},
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleListContacts: (state, action) => {
            const contactExists = state.listContacts.some(
                (contact) => contact._id === action.payload._id
            );
            if (!contactExists) {
                return { ...state, listContacts: [...state.listContacts, action.payload] };
            }
            return state;
        },
        // Add Selected list contacts to arr to edit list items
        handleListContactsArr: (state, action) => {
            return { ...state, listContacts: action.payload };
        },
        handleClearListContacts: (state, action) => {
            return { ...state, listContacts: [] }
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchAllContactsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.contacts = data?.result || []
            state.total = data?.count || 0
        })
        builder.addCase(fetchOneContactAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.contact = data || []
        })
        builder.addCase(fetchContactByExternalIdAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.contact = data || []
        })
        builder.addCase(fetchAllCrmListAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmLists = data || []
        })
        builder.addCase(getRobiCallListAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.robiCalls = data?.result || []
            state.total = data?.count || 0
        })
        builder.addCase(getCrmCallListByIdAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmCallList = data?.result || []
        })
        builder.addCase(fetchOneCrmCallByIdAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmCall = data || {}
        })
        builder.addCase(getCrmCallKnowledgeBaseByIdAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmCallKnowledgeBase = data?.result || []
        })
        builder.addCase(fetchRobiCallCenterStatsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.robiCallStats = data || {}
        })
        builder.addCase(fetchEmailsByGoogleAccountAction.fulfilled, (state, action) => {
            state.emails = action?.payload?.result || [],
                state.emailPagination = {
                    nextLink: action?.payload?.nextPageToken,
                    count: action?.payload?.resultSizeEstimate,
                    sentNextLink: ''
                }
        })
        builder.addCase(fetchEmailsFromOutlookAccAction.fulfilled, (state, action) => {
            state.outlookEmails = action?.payload?.emails || []
            state.emailPagination = {
                nextLink: action?.payload?.receivedNextLink,
                count: action?.payload?.count || 100,
                sentNextLink: action?.payload?.sentNextLink,
            }
        })
        builder.addCase(fetchConnectedGoogleAccDetailsAction.fulfilled, (state, action) => {
            state.connectedAcc = action?.payload || []
        })
        builder.addCase(fetchAllCrmActivitiesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.contactNotes = data?.notes || []
            state.contactMeetings = data?.meetings || []
            state.contactSms = data?.sms || []

        })
        builder.addCase(fetchAllCrmVoiceMailAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmRCCVoiceMail = data?.data || []

        })
        builder.addCase(fetchAllCrmDealAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmDeals = data?.result || []
            state.dealTotal = data?.count || 0
        })
        builder.addCase(fetchOneCrmDealAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmDeal = data || []
        })
        builder.addCase(fetchAllCrmDealActivitiesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.dealNotes = data?.notes || []
            state.dealMeetings = data?.meetings || []
        })
        builder.addCase(fetchCrmStatsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmStats = data || {}
        })
        builder.addCase(fetchOneCrmListAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.crmList = data || {}
        })
        builder.addCase(connectGmbAccountAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.gmbData = data || {}
        })


    }
})

export default slice.reducer
