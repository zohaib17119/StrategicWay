import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { RootState, AppDispatch } from "../../store";
import {
    addBussinessDetailAction,
    AccountCreationProcessAction,
    checkResourceStatusAction,
    checkDomainAvailabilityAction,
    configureBusinessDomainAndPasswordAction,
    AcknowledgementOfTermsAndConditionsAction,
    verifyOnboardingStepAction,
} from "../../store/apps/businessBundleOnboarding";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

let sharedBundleFormInstance: ReturnType<typeof useForm<any>> | null = null;

export const useBusinessBundleOnboarding = () => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.businessBundleOnboarding);
    const navigate = useNavigate();

    const formInstance = useForm<any>({
        defaultValues: {
            userData: {
                firstName: "",
                lastName: "",
                email: "",
                position: "",
            },
            companyData: {
                name: "",
                phone: "",
                industryId: "",
                size: "",
                country: "",
                website: "",
                logo: "",
            },
            addons: [],
        },
        mode: "onBlur",
    });

    if (!sharedBundleFormInstance) {
        sharedBundleFormInstance = formInstance;
    }
    const form = sharedBundleFormInstance;

    const addBussinessDetail = async (data: any) => {
        return dispatch(addBussinessDetailAction(data));
    };

    const AccountCreationProcess = async (data: any) => {
        return dispatch(AccountCreationProcessAction(data));
    };

    const AcknowledgementOfTermsAndConditions = async (data: any) => {
        return dispatch(AcknowledgementOfTermsAndConditionsAction(data));
    };

    const verifyOnboardingStep = async (data: any) => {
        try {
            const response: any = await dispatch(verifyOnboardingStepAction(data));
            const responseData = response?.payload || response;
            const statusCode = responseData?.statusCode;
            const status = responseData?.status;
            const hasData = responseData?.data != null;

            if ((statusCode !== "10000" && status !== 200) || !hasData) {
                navigate("/auth/login");
                return { success: false, error: responseData };
            }

            const currentStep = responseData?.data?.step;
            const userId = responseData?.data?.userId;
            const BusinessId = responseData?.data?.businessId;
            const subdomain = responseData?.data?.subdomain ?? "";
            const currentPath = data?.currentPath ?? "";
            const subdomainQuery = subdomain ? `&subdomain=${encodeURIComponent(subdomain)}` : "";
            const basePath = data?.basePath ?? "/self-onboarding";

            if (currentStep === "7") {
                if (currentPath.includes("account-creation-process") || currentPath.includes("onboarding-complete")) {
                    return { success: true, data: responseData?.data };
                }
                toast.info("Your onboarding has already been completed. Redirecting to login...");
                navigate("/auth/login");
                return { success: false, completed: true };
            }

            if (currentStep === "2" || currentStep === "3" || currentStep === "4") {
                navigate(`${basePath}/domain-and-password-setup?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ""}`);
            } else if (currentStep === "5") {
                navigate(`${basePath}/account-creation-process?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ""}`);
            } else if (currentStep === "6") {
                navigate(`${basePath}/onboarding-complete?businessId=${BusinessId}${subdomainQuery}${userId ? `&userId=${userId}` : ""}`);
            }

            return { success: true, data: responseData?.data };
        } catch (error) {
            console.error("Onboarding step verification failed:", error);
            navigate("/auth/login");
            return { success: false, error };
        }
    };

    const checkResourceStatus = async (clientPrefix: string) => {
        const result: any = await dispatch(checkResourceStatusAction(clientPrefix));
        return result?.payload ?? result;
    };

    const configureBusinessDomainAndPassword = async (data: any) => {
        return dispatch(configureBusinessDomainAndPasswordAction(data));
    };

    const checkDomainAvailability = async (data: any) => {
        try {
            const result: any = await dispatch(checkDomainAvailabilityAction(data));
            const payload = result?.payload ?? result;
            if (payload?.statusCode === "10000") {
                toast.success(payload?.message || "Domain is available");
                return "available";
            }
            if (payload?.statusCode === "10001") {
                toast.error(payload?.message || "Domain is unavailable");
                return "unavailable";
            }
            return null;
        } catch {
            toast.error("Error checking domain availability");
            return null;
        }
    };

    return {
        store,
        dispatch,
        form,
        addBussinessDetail,
        checkResourceStatus,
        checkDomainAvailability,
        AccountCreationProcess,
        AcknowledgementOfTermsAndConditions,
        verifyOnboardingStep,
        configureBusinessDomainAndPassword,
    };
};
