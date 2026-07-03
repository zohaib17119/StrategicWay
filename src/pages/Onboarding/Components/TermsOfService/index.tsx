/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import { Link, useSearchParams } from "react-router-dom";
import Button from "src/components/common/Button";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { domainConfig } from "src/hooks/useDomainConfig";

const TermsOfService = () => {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  //Get userId and businessId from params
  const businessId = params.get('businessId') || "";
  const userId = params.get('userId') || "";
  const OnboardingStep = params.get('step') || "";

  
  //Loading State
  const [loading, setLoading] = useState(false);

  const {addBusinessByUserStep6,verifyUserIdAndBusinessId, store: { guestData } } = useBusiness(null);

  // State to track if the checkbox is checked
  const [isChecked, setIsChecked] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const updateOnbaordingStatus = async () => {
      const AccountInfoBodyData = { 
        businessId: businessId
      }
      try {
          await addBusinessByUserStep6(AccountInfoBodyData);
      } catch (error) {
          console.error('Failed to submit data:', error);
      }
  };

  const termsOfServiceLnk = (
    <Link
      to={domainConfig?.urls?.termsOfService}
      target="_blank"
      rel="noopener noreferrer"
      className="c-primary"
    >
      Terms of Service
    </Link>
  );

  const handleCheckboxChange = () => {
    setIsChecked((prev) => !prev);
    if (errorMessage) {
      setErrorMessage(""); // Clear the error message when the checkbox is checked
    }
  };
  // Verify UserId and BusinessId
  const verifyUserAndBusinessId = useCallback(async () => {
    setLoading(true);
    try {
      const { payload } = await verifyUserIdAndBusinessId({ businessId, userId });
      
      let step;
      if (payload) {
        if (payload.status === 200) {
          const responseStep = payload.data?.data?.step;
          step = responseStep === OnboardingStep ? OnboardingStep : responseStep;
        } else if (payload.statusCode === "10001") {
          toast.info("Domain is unavailable. Please create a domain to proceed.");
          window.location.href = domainConfig?.urls?.mainWebsite ?? "https://www.stretegic.ai";
        }
      }
  
      if (step !== undefined && step < 7) {
        setParams({ step, userId, businessId });
      }
      if (step !== undefined && step == 7) {
        const userDomain = payload?.data?.data?.subdomain
        toast.success(`Redirecting to your Domain ${userDomain}`);
        window.location.href = `https://${userDomain}.${domainConfig?.baseAppDomain ?? "stretegic.app"}`;
      }
    } catch (error) {
      console.error('Failed to verify user and business:', error);
    } finally {
      setLoading(false);
    }
  }, [businessId, userId, OnboardingStep, setParams]);
  
  useEffect(() => {
    verifyUserAndBusinessId();
  }, [verifyUserAndBusinessId]);

  const onSubmit = async () => {
      if (!isChecked) {
        setErrorMessage("Please accept the Terms and Policies to continue.");
        return;
      }

      setLoading(true);
      const AccountInfoBodyData = { 
        businessId: businessId,
        userId: userId
      }
      try {
          const response = await verifyUserIdAndBusinessId(AccountInfoBodyData);
          const userDomain = response?.payload?.data?.data?.subdomain
          if (response?.payload?.status === 200) {
              updateOnbaordingStatus()
              window.location.href = `https://${userDomain}.${domainConfig?.baseAppDomain ?? "stretegic.app"}`;
          }
      } catch (error) {
          console.error('Failed to submit data:', error);
      }finally {
        setLoading(false);
      }
  };

  return (
    <>
      <div className={`${Styles.signUpMain} ${Styles.dFlexRow} `}>
        <div className={Styles.w100}>
            <Heading
              label={`Your Account has been created!`}
              variant="heading2"
              className="text-start"
            />
          <div className={Styles.signUpForm}>
            <p className="f20 graphik-reg">
              Please accept the {termsOfServiceLnk} to continue using {domainConfig?.brandName ?? "stretegic"}
            </p>
            <div className={`${Styles.terms}`}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleCheckboxChange}
              />
              <Heading
                label={"I agree to the terms of service"}
                className="f14 graphik-reg c-black"
              />
            </div>
            {errorMessage && (
              <p className="f14 graphik-reg c-red mt-2">{errorMessage}</p>
            )}
          </div>

          <div className="mt-5">
            <Button
              type="button"
              variant="filled"
              color="black"
              label={"Done"}
              size="large"
              className="f20 graphik-medium "
              customClasses="w-84 c-white "
              onClick={onSubmit}
              isLoading={loading}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfService;
