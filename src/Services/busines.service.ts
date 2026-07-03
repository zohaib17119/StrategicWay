/* eslint-disable @typescript-eslint/no-explicit-any */
import  { AxiosResponse } from 'axios'
import { Pagination } from 'src/types/api';
import {ServerlesBilling, ServerlessCore, ServerlessSharedBusiness, ServerlessSharedUser, ServerlessUser} from './httpServerless.service';

const BusinessServices = {
    add(data: any, importType: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.post(`v1/user-profile/createUsersInBulk?importType=${importType}`, data);
    },
    update(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.patch(`v1/user-profile`, body);
    },
    createNewRole(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.post(`v1/roles`, body);
    },
    getAll(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.get(`/v1/user-profile?page=${pagination.page}&limit=${pagination.limit}&${pagination.query}`);
    },

    getAllUsingRole(roleId: any, pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.get(`v1/user-profile/${roleId}/role?page=${pagination.page}&limit=${pagination.limit}&query=${pagination.query}`);
    },

    updateUserInfo(userId: any, body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.put(`v1/user/${userId}`, body);
    },
    updateProfileByEmail(email: any, body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.post(`v1/user-profile/`, body);
    },

    getBusinessByHash(hash: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedBusiness.post(`business/setup`, { hash });
    },

    getBusiness(): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedBusiness.get(`business/getByToken`);
    },

    getRoles(): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.get(`v1/roles`);
    },

    getAllSubscription(): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.get(`get-all-plans`);
    },

    checkDomainAvailability(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessUser.post(`/v1/business/validate-subdomain`, body);
    },

    updateBusinessStatus(id: string, body: any): Promise<AxiosResponse> {
        return ServerlessSharedBusiness.patch(`business/status/${id}`, body);
    },

    getAllDeletedUsers(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.get(`v1/user-profile/deletedUsers?page=${pagination.page}&limit=${pagination.limit}&query=${pagination.query}`);
    },

    updateLogo(id: string, body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedBusiness.patch(`business/${id}/update-business-logo`, body);
    },

    updatebyAdmin(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedBusiness.patch(`business/updatebyAdmin`, body);
    },


    getAllBusinessUsersForChat(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedUser.get(`v1/user-profile/chat?page=${pagination.page}&limit=${pagination.limit}`);
    },


    verifyUserPlan(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.post(`verifyPlanId`, body);
    },

    getAllUserAddons(): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.get(`get-all-addons`);
    },

    getAllLicenses(businessId: string): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.get(`get-all-licenses?businessId=${businessId}`);
    },

    subscribeAddons(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/attach-additional-addons`, body);
    },

    addBusinessByUserStep1(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-1`, body);
    },

    addBusinessByUserStep3(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-3`, body);
    },

    addBusinessByUserStep5(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-5`, body);
    },

    addBusinessByUserStep6(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-6`, body);
    },

    verifyUserIdAndBusinessId(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business/verify-onboarding-step`, body);
    },

    verifyUserEmail(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business/verify-email`, body);
    },


};

export default BusinessServices;
