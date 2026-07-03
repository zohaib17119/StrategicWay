import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, Outlet, useSearchParams, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from 'src/store';
import Styles from './styles.module.scss';
import { domainConfig } from "src/hooks/useDomainConfig";
import PersonalInformation from '../components/PersonalInformation';
import CompanyInformation from '../components/CompanyInformation';
import ModuleSelection from '../components/ModuleSelection';
import StepTransitionSkeleton from 'src/components/SkeltonLoaders/StepTransitionSkeleton';
import { useBusinessBundleOnboarding } from "src/hooks/form/useBusinessBundleOnboarding";
import { verifyUserBundleAction } from 'src/store/apps/businessBundleOnboarding';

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

const SelfOnboardingBundleLayout = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { id: bundleId } = useParams<{ id: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const { verifyOnboardingStep } = useBusinessBundleOnboarding();
    const [params] = useSearchParams();
    const businessId = params.get('businessId') || null;
    const basePath = bundleId ? `/self-onboarding/bundles/${bundleId}` : '';

    const [isVerified, setIsVerified] = useState(false);
    const [isVerifying, setIsVerifying] = useState(true);
    const lastSuccessfulBundleIdRef = useRef<string | null>(null);

    const getCurrentStep = () => {
        const path = location.pathname;
        if (path.includes('domain-and-password-setup')) return 4;
        if (path.includes('account-creation-process')) return 5;
        if (path.includes('onboarding-complete')) return 6;
        if (path.match(/\/bundles\/[^/]+$/)) return 1;
        return 1;
    };

    const [step, setStep] = useState(getCurrentStep());

    useEffect(() => {
        setStep(getCurrentStep());
    }, [location.pathname]);

    useEffect(() => {
        const verify = async () => {
            setIsVerifying(true);
            if (step <= 3) {
                if (!bundleId) {
                    setIsVerified(false);
                    setIsVerifying(false);
                    navigate("/auth/login");
                    return;
                }
                if (lastSuccessfulBundleIdRef.current === bundleId) {
                    setIsVerified(true);
                    setIsVerifying(false);
                    return;
                }
                try {
                    const result: unknown = await dispatch(verifyUserBundleAction({ bundleId }));
                    const res = result as { payload?: { statusCode?: string } };
                    const payload = res?.payload;
                    if (payload?.statusCode === '10000') {
                        lastSuccessfulBundleIdRef.current = bundleId;
                        setIsVerified(true);
                    } else {
                        setIsVerified(false);
                        navigate("/auth/login");
                    }
                } catch (error) {
                    console.error('Bundle verification failed:', error);
                    setIsVerified(false);
                    navigate("/auth/login");
                } finally {
                    setIsVerifying(false);
                }
            } else if (step >= 4) {
                if (!businessId) {
                    setIsVerified(false);
                    setIsVerifying(false);
                    navigate("/auth/login");
                    return;
                }
                try {
                    const result = await verifyOnboardingStep({
                        businessId,
                        step: String(step),
                        currentPath: location.pathname,
                        basePath,
                    });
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
    }, [step, bundleId, businessId, basePath]);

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
                    {Array.from({ length: totalSteps }).map((_, index) => (
                        <span
                            key={index}
                            className={`${Styles.dot} ${index + 1 === step ? Styles.activeDot : index + 1 < step ? Styles.previousDot : ''}`}
                        />
                    ))}
                </div>
                <p className="f14 c-gray2 graphik-reg">
                    Step {step} of {totalSteps}
                </p>
            </div>
            <div className={Styles.privacyTermsSection}>
                <p>
                    <Link to={domainConfig.urls.privacy} target="_blank" rel="noopener noreferrer" className={Styles.privacyLink}>
                        Privacy
                    </Link>
                    <span className={Styles.dot} />
                    <Link to={domainConfig.urls.termsOfService} target="_blank" rel="noopener noreferrer" className={Styles.termsLink}>
                        Terms of Service
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SelfOnboardingBundleLayout;
