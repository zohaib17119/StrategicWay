/* eslint-disable @typescript-eslint/no-explicit-any */
import  { AxiosResponse } from 'axios'
import requests from './http.service';
import { Pagination } from 'src/types/api';
import {ServerlesBilling, ServerlessCore} from './httpServerless.service';

const businessSelfOnboardingServices = {
  

    verifyUserPlan(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.post(`/verifyPlanId`, body);
    },
    addBussinessDetail(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-1`, body);
    },
    getAllAddons(): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.get(`get-all-addons`);
    },

    configureBusinessDomainAndPassword(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-3`, body);
    },

    checkDomainAvailability(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/businesses/check-subdomain-availability`, body);
    },

    getAllUserAddons(): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.get(`get-all-addons`);
    },

    accountCreationProcess(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-5`, body);
    },

    acknowledgementOfTermsAndConditions(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-6`, body);
    },
    
    verifyUserIdAndBusinessId(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/verify-onboarding-step`, body);
    },

    checkResourceStatus(clientPrefix: string): Promise<AxiosResponse<{ data?: { found?: boolean; status?: string; conclusion?: string; client_prefix?: string }; statusCode?: string; message?: string }>> {
        return ServerlessCore.post(`/business-self-onboarding/check-resource-status`, { clientPrefix });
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

   


  

    verifyUserEmail(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business/verify-email`, body);
    },


};

export default businessSelfOnboardingServices;
