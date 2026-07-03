// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import BusinessServices from 'src/Services/busines.service'


// ** Types Imports
import { IBusinessAPI } from 'src/types/business';
import { IRole, ISubscription, IUserAPI } from 'src/types/auth';
import { Pagination } from 'src/types/api';
import MergeServices from 'src/Services/merge.service';

interface InitialState {
    business: IBusinessAPI;
    users: IUserAPI[];
    deletedUsers: IUserAPI[];
    subscription: ISubscription[];
    roles: IRole[];
    correctData: IUserAPI[];
    missingData: IUserAPI[];
    updatedUsersListArr: IUserAPI[];
    deletedUsersListArr: IUserAPI[];
    newAddedUsers: IUserAPI[];
    guestData: any;
    licenses: any;
    status: 'pending' | 'error' | 'success' | 'idle';
    disconnectStatus: 'pending' | 'error' | 'success' | 'idle';
    total: number;
    userAddons: any;
}

interface DataParams {
    q: string
    role: string
    status: string
    currentPlan: string
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}


// ** Fetch Clients
export const fetchAllUsersAction = createAsyncThunk(
    'buseiness/users/fetchAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.getAll(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const fetchAllUsersUsingRoleAction = createAsyncThunk(
    'buseiness/users/fetchAllUsingRole',
    async ({ pagination, roleId }: { pagination: Pagination, roleId: any }) => {
        const response = await BusinessServices.getAllUsingRole(roleId, pagination);
        return response.data;
    }
)



// ** Fetch Clients
export const fetchAllUsersForDelAction = createAsyncThunk(
    'buseiness/users/fetchAll/forDel',
    async (pagination: Pagination) => {
        const response = await BusinessServices.getAll(pagination);
        return response.data;
    }
)



// ** Fetch Users for chat
export const fetchAllBusinessUsersForChatAction = createAsyncThunk(
    'buseiness/users/chat/fetchAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.getAllBusinessUsersForChat(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Profile
export const addUsersByCsvAction = createAsyncThunk(
    'business/add',
    async ({ data, importType }: { data: any, importType: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.add(data, importType);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Update Profile
export const profileAction = createAsyncThunk(
    'setting/business',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.update(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleBusiness(response.data.data?.user ?? response.data.data))
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const createNewRoleAction = createAsyncThunk(
    'setting/business/createRole',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.createNewRole(data);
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



// ** Fetch Business BY Hash
export const fetchBusinessByHash = createAsyncThunk(
    'business/fetchOne',
    async (hash: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.getBusinessByHash(hash)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(slice.actions.handleBusiness(response.data.data))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const fetchBusinessDetails = createAsyncThunk(
    'buseiness/details',
    async () => {
        const response = await BusinessServices.getBusiness();
        return response.data;
    }
)

export const fetchRolesAction = createAsyncThunk(
    'roles/fetchAll',
    async () => {
        const response = await BusinessServices.getRoles();
        return response.data;
    }
)


export const updateBusinessStatusAction = createAsyncThunk(
    'business/update/status',
    async ({ id, data }: { id: string; data: { businessStatus: string } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.updateBusinessStatus(id, data)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || 'Something went wrong!')
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data
        }
    }
)


// ** Fetch Clients
export const fetchAllDeletedUsersAction = createAsyncThunk(
    'buseiness/deletedUsers/fetchAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.getAllDeletedUsers(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Add Profile
export const updateBusinessLogoAction = createAsyncThunk(
    'business//brand-assets/update',
    async ({ businessId, data }: { businessId: string, data: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.updateLogo(businessId, data);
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

// ** update Business Info By Admin
export const updateBusinessInfobyAdminAction = createAsyncThunk(
    'business//brand-assets/update',
    async (data: any, { getState, dispatch }: Redux) => {
        try {
            const response = await BusinessServices.updatebyAdmin(data);
            return response.data;
        } catch (error: any) {
            return error.response.data;
        }
    }
)



// ** Fetch Employees
export const fetchEmployeesByMergeAction = createAsyncThunk(
    'merge/getEmployees',
    async (accountToken: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MergeServices.getEmployees(accountToken)
            dispatch(slice.actions.handleStatus('success'))
            return response?.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** disconnectMerge
export const disconnectMergeAction = createAsyncThunk(
    'merge/disconnect',
    async (LinkType: "hris" | "crm" | "accounting",{ getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleMergeDisconnectStatus('pending'))
        try {
            const response = await MergeServices.disconnectMerge(LinkType)
            dispatch(slice.actions.handleMergeDisconnectStatus('success'))
            return response?.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleMergeDisconnectStatus('error'))
            return error.response.data;
        }
    }
)




// ** Fetch Employees
export const fetchMSDataAction = createAsyncThunk(
    'merge/getMSData',
    async (accountToken: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MergeServices.getMSData(accountToken)
            dispatch(slice.actions.handleStatus('success'))
            return response?.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const updateGuestBusinessDataAction = createAsyncThunk(
    'update/onboadring/guest',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleupdateGuestBusinessData(data))
    }
)

export const businessSubscriptionAction = createAsyncThunk(
    'businessSubscription/getAll',
    async () => {
      try {
        const response = await BusinessServices.getAllSubscription();
        return response?.data;
      } catch (error: any) {
        toast.error(error.response.data.message || 'Something went wrong!');
        return error.response.data;
      }
    }
  );

// Verify Users Plans For Onbaording
export const verifyUserPlanAction = createAsyncThunk(
    'api/verifyPlanId',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.verifyUserPlan(data);
            if (response) {
            }
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "plan verification failed!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
//verify UserId And BusinessId Action
export const verifyUserIdAndBusinessIdAction = createAsyncThunk(
    '/business/verify-onboarding-step',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.verifyUserIdAndBusinessId(data);
            if (response) {
            }
            return response;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
// check the user email is alreday exist or not Action
export const verifyUserEmailAction = createAsyncThunk(
    '/business/verify-email',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.verifyUserEmail(data);
            if (response) {
            }
            return response;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
// User Addons For Onbaording
export const getAllUserAddonsAction = createAsyncThunk(
    'api/verifyPlanId',
    async (_,{ dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.getAllUserAddons();
            if (response) {
            }
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// Get Licenses For Business
export const getAllLicensesAction = createAsyncThunk(
    'business/get-all-licenses',
    async (businesId: string, { getState, dispatch }: Redux) => {
        try {
            const response = await BusinessServices.getAllLicenses(businesId);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            return error.response.data;
        }
    }
)
export const ActionSubscribeAddons = createAsyncThunk(
    '/attach-additional-addons',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.subscribeAddons(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const addBusinessByUserStep1Action = createAsyncThunk(
    'oboarding/business/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.addBusinessByUserStep1(data);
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
export const addBusinessByUserStep3Action = createAsyncThunk(
    'oboarding/business/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.addBusinessByUserStep3(data);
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
// Update Status of the onboarding Step 5
export const addBusinessByUserStep5Action = createAsyncThunk(
    'oboarding/business/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.addBusinessByUserStep5(data);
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
// Update Status of the onboarding Step 6
export const addBusinessByUserStep6Action = createAsyncThunk(
    'oboarding/business/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.addBusinessByUserStep6(data);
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

export const checkDomainAvailabilityAction = createAsyncThunk(
    'oboarding/business/checkDomainAvailability',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await BusinessServices.checkDomainAvailability(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// @ts-ignore //a
export const slice = createSlice({
    name: 'business',
    initialState: {
        business: {},
        users: [],
        deletedUsers: [],
        roles: [],
        correctData: [],
        missingData: [],
        updatedUsersListArr: [],
        deletedUsersListArr: [],
        subscription: [],
        newAddedUsers: [],
        guestData: [],
        licenses: [],
        userAddons:[],
        total: 0,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleBusiness: (state, action) => {
            return { ...state, business: action.payload }
        },
        handleMergeDisconnectStatus: (state, action) => {
            return { ...state, disconnectStatus: action.payload }
        },
        handleupdateGuestBusinessData: (state, action) => {
            return { ...state, guestData: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllUsersAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.users = data?.result || ''
            state.total = data?.count || ''
        }),
        builder.addCase(fetchAllUsersAction.rejected, (state, action) => {
            state.users = []
            state.total = 0
        }),
        builder.addCase(fetchBusinessDetails.fulfilled, (state, action) => {
            const { data } = action.payload
            state.business = data || ''
        }),
        builder.addCase(fetchRolesAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.roles = data || ''
        }),
        builder.addCase(fetchAllDeletedUsersAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.deletedUsers = data?.result || ''
            state.total = data?.count || ''
        }),
        builder.addCase(businessSubscriptionAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.subscription = data?.records ?? data ?? ''
            state.total = data?.totalRecordsCount ?? data?.count ?? ''
        }),
        builder.addCase(fetchEmployeesByMergeAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.correctData = data?.correctData || ''
            state.missingData = data?.missingData || ''
        }),
        builder.addCase(addUsersByCsvAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.updatedUsersListArr = data?.updatedUsersListArr || ''
            state.deletedUsersListArr = data?.deletedUsersListArr || ''
            state.newAddedUsers = data?.result || ''
            state.total = data?.result?.length || ''
        })
        // addUsersByCsvAction
            builder.addCase(fetchAllUsersUsingRoleAction.fulfilled, (state, action) => {
                const { data } = action.payload
                state.users = data?.result || ''
                state.total = data?.count || ''
            })
        // Get All Addons For User
        builder.addCase(getAllUserAddonsAction.fulfilled,(state, action) =>{
            const { data } = action.payload
            state.userAddons = data || [];
        })
        builder.addCase(getAllLicensesAction.fulfilled,(state, action) =>{
            const { data } = action.payload
            state.licenses = data || [];
        })
            
    }

})

export default slice.reducer
