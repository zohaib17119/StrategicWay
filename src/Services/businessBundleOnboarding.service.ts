/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios';
import { ServerlesBilling, ServerlessCore } from './httpServerless.service';

const businessBundleOnboardingServices = {
    verifyUserBundle(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlesBilling.post(`/verifyBundleId`, body);
    },

    addBussinessDetail(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/bundle-onboarding/registration-and-payment`, body);
    },

    configureBusinessDomainAndPassword(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/bundle-onboarding/assign-subdomain`, body);
    },

    checkDomainAvailability(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/businesses/check-subdomain-availability`, body);
    },

    accountCreationProcess(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/bundle-onboarding/complete-onboarding`, body);
    },

    acknowledgementOfTermsAndConditions(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/business-self-onboarding/guest-account-step-6`, body);
    },

    verifyUserIdAndBusinessId(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`/bundle-onboarding/verify-onboarding`, body);
    },

    checkResourceStatus(clientPrefix: string): Promise<AxiosResponse<any, any>> {
        return ServerlessCore.post(`bundle-onboarding/check-resource-status`, { clientPrefix });
    },
};

export default businessBundleOnboardingServices;
