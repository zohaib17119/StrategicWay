import { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import { useAppSelector } from "src/store";
import UserInfo from "./Components/UserInfo";
import CompanyInfo from "./Components/CompanyInfo";
import Domain from "./Components/Domain";
import stretegicModulesSelector from "./Components/stretegicModulesSelector";
import AccountCreatedPage from "./Components/AccountCreatedPage";
import TermsOfService from "./Components/TermsOfService";
import { useBusiness } from "src/hooks/form/useBusiness";
import { domainConfig } from "src/hooks/useDomainConfig";
import Heading from 'src/components/common/Heading';
const totalSteps = 6;

const StepContent = ({ step }: { step: number }) => {
  switch (step) {
    case 1:
      return <UserInfo />;
    case 2:
      return <CompanyInfo />;
    case 3:
      return <stretegicModulesSelector />;
    case 4:
      return <Domain />;
    case 5:
      return <AccountCreatedPage />;
    case 6:
      return <TermsOfService />;
    default:
      return (
        <div className={Styles.container}>
          <Heading label="Invalid step" />
        </div>
      );
  }
};

const Onboarding = () => {
  const { verifyUserPlan, updateBusinessGuestData, store: { guestData } } = useBusiness(null);
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [isVerifying, setIsVerifying] = useState(true);
  const [isPlanVerified, setIsPlanVerified] = useState(false);
  
  const step = Number(params.get('step')) || 1;
  const planId = params.get('planId') || null;

  // Verify plan on mount
  useEffect(() => {
    const verifyPlan = async () => {
      if (!planId) {
        setIsVerifying(false);
        setIsPlanVerified(false);
        navigate('/auth/login');
        return;
      }

      try {
        setIsVerifying(true);
        const dataBody = { planId };
        
        await verifyUserPlan(dataBody);
        
        setIsPlanVerified(true);
        updateBusinessGuestData({ ...guestData, planId });
        
      } catch (error) {
        console.error('Plan verification failed:', error);
        setIsPlanVerified(false);
        navigate('/auth/login');
      } finally {
        setIsVerifying(false);
      }
    };

    verifyPlan();
  }, [planId]);

  useEffect(() => {
    if (!isPlanVerified || isVerifying) {
      return;
    }

    if (step > 1) {
      const storedData = localStorage.getItem('onboardingGuestData');
      if (storedData) {
        try {
          const parsedData = JSON.parse(storedData);
          if (JSON.stringify(parsedData) !== JSON.stringify(guestData)) {
            updateBusinessGuestData(parsedData);
          }
        } catch (error) {
          console.error('Failed to parse stored data:', error);
          setParams({ step: '1', planId: planId || '' });
        }
      } else {
        setParams({ step: '1', planId: planId || '' });
      }
    }

    if (step >= 5) {
      localStorage.removeItem('onboardingGuestData');
    }
  }, [step, isPlanVerified, isVerifying]);

  // Don't render if plan is not verified
  if (!isPlanVerified) {
    return null; 
  }

  return (
    <>
      <div className={Styles.signUpMain}>
        <div className={Styles.w100}>
          <div className={Styles.signUpForm}>
            <StepContent step={step} />
          </div>
        </div>

        <div className={Styles.sliderDotsContainer}>
          <div className={Styles.sliderDots}>
            {Array.from({ length: totalSteps }).map((_, index) => (
              <span
                key={index}
                className={`${Styles.dot} ${
                  index + 1 === step ? Styles.activeDot : 
                  index + 1 < step ? Styles.previousDot : ""
                }`}
              ></span>
            ))}
          </div>
          <p className="f14 c-gray2 graphik-reg">
            Step {step} of {totalSteps}
          </p>
        </div>

        <div className={Styles.privacyTermsSection}>
          <p>
            <Link
              to={domainConfig?.urls?.privacy}
              target="_blank"
              rel="noopener noreferrer"
              className={Styles.privacyLink}
            >
              Privacy
            </Link>
            <span className={Styles.dot}></span>
            <Link
              to={domainConfig?.urls?.termsOfService}
              target="_blank"
              rel="noopener noreferrer"
              className={Styles.termsLink}
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Onboarding;