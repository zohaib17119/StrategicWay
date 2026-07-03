import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, Outlet, useSearchParams, useNavigate } from 'react-router-dom';
import Styles from './styles.module.scss';
import { domainConfig } from "src/hooks/useDomainConfig";
import PersonalInformation from '../components/PersonalInformation';
import CompanyInformation from '../components/CompanyInformation';
import ModuleSelection from '../components/ModuleSelection';
import StepTransitionSkeleton from 'src/components/SkeltonLoaders/StepTransitionSkeleton';
import { useBusinessSelfOnboarding } from "src/hooks/form/useBusinessSelfOnboarding";

const totalSteps = 6;

const StepContent = ({ step, onNextStep, onBackStep }: { step: number; onNextStep: () => void; onBackStep: () => void }) => {
    switch (step) {
        case 1:
            return <PersonalInformation onNextStep={onNextStep} />;
        case 2:
            return <CompanyInformation onNextStep={onNextStep} onBackStep={onBackStep} />;
        case 3:
            return <ModuleSelection onBackStep={onBackStep} />;
        default:
            return null;
    }
};

interface SelfOnboardingLayoutProps {
    totalSteps?: number;
}

const SelfOnboardingLayout = ({ totalSteps: propTotalSteps = totalSteps }: SelfOnboardingLayoutProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { verifyUserPlan, verifyOnboardingStep } = useBusinessSelfOnboarding();
    const [params] = useSearchParams();
    const planId = params.get('planId') || null;
    const businessId = params.get('businessId') || null;
    
    const [isVerified, setIsVerified] = useState(false);
    const [isVerifying, setIsVerifying] = useState(true);
    const lastSuccessfulPlanIdRef = useRef<string | null>(null);
    
    const getCurrentStep = () => {
        const path = location.pathname;
        if (path.includes('domain-and-password-setup')) return 4;
        if (path.includes('account-creation-process')) return 5;
        if (path.includes('onboarding-complete')) return 6;
        if (path.endsWith('/self-onboarding') || path.endsWith('/self-onboarding/')) {
            return 1;
        }
        return 1;
    };

    const [step, setStep] = useState(getCurrentStep());

    useEffect(() => {
        setStep(getCurrentStep());
    }, [location.pathname]);

    useEffect(() => {
        const verify = async () => {
            setIsVerifying(true);
            // For steps 1-3, verify planId
            if (step <= 3) {
                if (!planId) {
                    setIsVerified(false);
                    setIsVerifying(false);
                    navigate("/auth/login");
                    return;
                }

                if (lastSuccessfulPlanIdRef.current === planId) {
                    setIsVerified(true);
                    setIsVerifying(false);
                    return;
                }

                try {
                    const result = await verifyUserPlan({ planId });
                    if (result?.success) {
                        lastSuccessfulPlanIdRef.current = planId;
                        setIsVerified(true);
                    } else {
                        setIsVerified(false);
                    }
                } catch (error) {
                    console.error('Plan verification failed:', error);
                    setIsVerified(false);
                    navigate("/auth/login");
                } finally {
                    setIsVerifying(false);
                }
            }
            else if (step >= 4) {
                if (!businessId) {
                    setIsVerified(false);
                    setIsVerifying(false);
                    navigate("/auth/login");
                    return;
                }

                try {
                    const result = await verifyOnboardingStep({ businessId, step: String(step), currentPath: location.pathname });
                    if (result?.success) {
                        setIsVerified(true);
                    } else {
                        setIsVerified(false);
                        navigate("/auth/login");
                    }
                } catch (error) {
                    console.error('Step verification failed:', error);
                    setIsVerified(false);
                    navigate("/auth/login");
                } finally {
                    setIsVerifying(false);
                }
            } else {
                setIsVerifying(false);
            }
        };

        verify();
    }, [step, planId, businessId]);

    const handleNextStep = () => {
        setStep((prev) => prev + 1);
    };

    const handleBackStep = () => {
        if (step <= 1) {
            navigate(-1);
            return;
        }
        setStep((prev) => Math.max(1, prev - 1));
    };

    const isRoutePage = step >= 4;

    if (isVerifying && !isRoutePage) {
        return (
            <div className={Styles.signUpMain}>
                <div className={Styles.w100}>
                    <div className={Styles.signUpForm}>
                        <StepTransitionSkeleton step={step} />
                    </div>
                </div>
            </div>
        );
    }

    if (!isVerified) {
        return null;
    }

    return (
        <div className={Styles.signUpMain}>
            <div className={Styles.w100}>
                <div className={Styles.signUpForm}>
                    {isRoutePage ? <Outlet /> : <StepContent step={step} onNextStep={handleNextStep} onBackStep={handleBackStep} />}
                </div>
            </div>

            <div className={Styles.sliderDotsContainer}>
                <div className={Styles.sliderDots}>
                    {Array.from({ length: propTotalSteps }).map((_, index) => (
                        <span
                            key={index}
                            className={`${Styles.dot} ${index + 1 === step ? Styles.activeDot :
                                index + 1 < step ? Styles.previousDot : ""
                                }`}
                        ></span>
                    ))}
                </div>
                <p className="f14 c-gray2 graphik-reg">
                    Step {step} of {propTotalSteps}
                </p>
            </div>

            <div className={Styles.privacyTermsSection}>
                <p>
                    <Link
                        to={domainConfig.urls.privacy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={Styles.privacyLink}
                    >
                        Privacy
                    </Link>
                    <span className={Styles.dot}></span>
                    <Link
                        to={domainConfig.urls.termsOfService}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={Styles.termsLink}
                    >
                        Terms of Service
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default SelfOnboardingLayout