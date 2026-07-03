import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRef } from "react";
import { RootState, AppDispatch } from "../../store";
import { addBussinessDetailAction, AccountCreationProcessAction, checkDomainAvailabilityAction, checkResourceStatusAction, configureBusinessDomainAndPasswordAction, getAllAddonsAction, verifyUserPlanAction, AcknowledgementOfTermsAndConditionsAction, verifyOnboardingStepAction } from "../../store/apps/businessSelfOnboarding";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

let sharedFormInstance: ReturnType<typeof useForm<any>> | null = null;

export const useBusinessSelfOnboarding = () => {
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.businessSelfOnboarding)
    const navigate = useNavigate();

    const formInstance = useForm<any>({
        defaultValues: {
            userData: {
                firstName: '',
                lastName: '',
                email: '',
                position: ''
            },
            companyData: {
                name: '',
                phone: '',
                industryId: '',
                size: '',
                country: '',
                website: '',
                logo: ''
            },
            addons: []
        },
        mode: 'onBlur'
        // No resolver here - we'll validate step by step
    });

    // Store first instance and reuse it for all subsequent calls
    if (!sharedFormInstance) {
        sharedFormInstance = formInstance;
    }

    // Always return the shared instance to ensure all components use the same form
    const form = sharedFormInstance;

    const verifyUserPlan = async (data: any) => {
        try {
            const { payload }: any = await dispatch(verifyUserPlanAction(data));
            
            if (payload.statusCode !== "10000") {
                navigate("/auth/login");
                return { success: false, payload };
            }
            
            return { success: true, payload };
        } catch (error) {
            navigate("/auth/login");
            return { success: false, error };
        }
    }

    const addBussinessDetail = async (data: any) => {
        return dispatch(addBussinessDetailAction(data))
    }

    const getAllAddons = async () => {
        return dispatch(getAllAddonsAction({}))
    }
    const configureBusinessDomainAndPassword = async (data: any) => {
        return dispatch(configureBusinessDomainAndPasswordAction(data)).then(({ payload }: any) => {
            if (payload.statusCode === "10000") {
                const subdomain = data.subdomain ? `&subdomain=${encodeURIComponent(data.subdomain)}` : "";
                navigate(`/auth/self-onboarding/account-creation-process?businessId=${data.businessId}${subdomain}`);
            }
        })
    }
    const checkDomainAvailability = async (data: any) => {
        return dispatch(checkDomainAvailabilityAction(data)).then(({ payload }: any) => {
            if (payload.statusCode === "10000") {
                toast.success(payload?.message || "Domain is available");
                return "available";
            } else if (payload.statusCode === "10001") {
                toast.error(payload?.message || "Domain is unavailable");
                return "unavailable";
            }
            return null;
        }).catch(() => {
            toast.error("Error checking domain availability");
            return null;
        })
    }

    const AccountCreationProcess = async (data: any) => {
        return dispatch(AccountCreationProcessAction(data))
    }

    const AcknowledgementOfTermsAndConditions = async (data: any) => {
        return dispatch(AcknowledgementOfTermsAndConditionsAction(data))
    }

    const verifyOnboardingStep = async (data: any) => {
        try {
            const response: any = await dispatch(verifyOnboardingStepAction(data));
            const responseData = response?.payload || response;
            const statusCode = responseData?.statusCode;
            const hasData = responseData?.data != null;

            if (statusCode !== "10000" || !hasData) {
                navigate("/auth/login");
                return { success: false, error: responseData };
            }

            const currentStep = responseData?.data?.step;
            const userId = responseData?.data?.userId;
            const BusinessId = responseData?.data?.businessId;
            const subdomain = responseData?.data?.subdomain ?? "";
            const currentPath = data?.currentPath ?? "";
            const subdomainQuery = subdomain ? `&subdomain=${encodeURIComponent(subdomain)}` : "";

            // If backend says step 7 (completed) but user is on account-creation-process or onboarding-complete, let them continue the flow
            if (currentStep === "7") {
                if (currentPath.includes("account-creation-process") || currentPath.includes("onboarding-complete")) {
                    return { success: true, data: responseData?.data };
                }
                toast.info("Your onboarding has already been completed. Redirecting to login...");
                navigate("/auth/login");
                return { success: false, completed: true };
            }
            
            // Navigate to correct step (include subdomain from API so URL has it for downstream steps)
            if (currentStep === "2" || currentStep === "3" || currentStep === "4") {
                navigate(`/auth/self-onboarding/domain-and-password-setup?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ''}`);
            } else if (currentStep === "5") {
                navigate(`/auth/self-onboarding/account-creation-process?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ''}`);
            } else if (currentStep === "6") {
                navigate(`/auth/self-onboarding/onboarding-complete?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ''}`);
            }
            
            return { success: true, data: responseData?.data };
        } catch (error) {
            console.error('Onboarding step verification failed:', error);
            navigate("/auth/login");
            return { success: false, error };
        }
    }

    const checkResourceStatus = async (clientPrefix: string) => {
        const result: any = await dispatch(checkResourceStatusAction(clientPrefix));
        return result?.payload ?? result;
    }

    return {
        store,
        dispatch,
        verifyUserPlan,
        addBussinessDetail,
        form,
        getAllAddons,
        configureBusinessDomainAndPassword,
        checkDomainAvailability,
        checkResourceStatus,
        AccountCreationProcess,
        AcknowledgementOfTermsAndConditions,
        verifyOnboardingStep,
    }
}