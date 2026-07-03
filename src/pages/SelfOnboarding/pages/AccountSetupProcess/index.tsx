import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Styles from "./styles.module.scss";
import { useBusiness } from "src/hooks/form/useBusiness";
import { domainConfig } from "src/hooks/useDomainConfig";
import Heading from 'src/components/common/Heading';
import { useBusinessSelfOnboarding } from "src/hooks/form/useBusinessSelfOnboarding";
import PersonalInformation from "../../components/PersonalInformation";
import CompanyInformation from "../../components/CompanyInformation";
import ModuleSelection from "../../components/ModuleSelection";

const totalSteps = 6;

const StepContent = ({ step, onNextStep, onBackStep }: { step: number; onNextStep: () => void; onBackStep: () => void }) => {
  switch (step) {
    case 1:
      return <PersonalInformation onNextStep={onNextStep} />;
    case 2:
      return <CompanyInformation onNextStep={onNextStep} onBackStep={onBackStep} />;
    case 3:
      return <ModuleSelection onBackStep={onBackStep} />;
  }
};

const Onboarding = () => {
  const { updateBusinessGuestData, store: { guestData } } = useBusiness(null);
  const { verifyUserPlan } = useBusinessSelfOnboarding();
  const [params] = useSearchParams();
  const planId = params.get('planId') || null;

  const [step, setStep] = useState(1);

  useEffect(() => {
    verifyUserPlan({ planId })
  }, [planId]);

  const handleNextStep = () => {
    setStep(prev => prev + 1);
  };

  const handleBackStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  return (
    <>
      <div className={Styles.signUpMain}>
        <div className={Styles.w100}>
          <div className={Styles.signUpForm}>
            <StepContent step={step} onNextStep={handleNextStep} onBackStep={handleBackStep} />
          </div>
        </div>

        <div className={Styles.sliderDotsContainer}>
          <div className={Styles.sliderDots}>
            {Array.from({ length: totalSteps }).map((_, index) => (
              <span
                key={index}
                className={`${Styles.dot} ${index + 1 === step ? Styles.activeDot :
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