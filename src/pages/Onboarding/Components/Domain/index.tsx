import { lazy, useState, useEffect, useCallback  } from "react";
import { toast } from "react-toastify";
import { FaCheck, FaTimes } from "react-icons/fa";

const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import { useBusiness } from "src/hooks/form/useBusiness";
import Button from "src/components/common/Button";
import { useSearchParams } from "react-router-dom";
import { FaCheck as FaCheckIcon } from "react-icons/fa6";
import { domainConfig } from "src/hooks/useDomainConfig";

const Domain = () => {
  const {
    addDomainAndPassGuestForm: { control, handleSubmit },
    updateBusinessGuestData,
    checkDomainAvailability,
    addBusinessByUserStep3,
    verifyUserIdAndBusinessId,
    store: { guestData },
  } = useBusiness(null);

  const [params, setParams] = useSearchParams();
  //Get userId and businessId from params
  const businessId = params.get('businessId') || "";
  const userId = params.get('userId') || "";
  const OnboardingStep = params.get('step') || "";

   //Loading State
   const [loading, setLoading] = useState(false);

  const [domain, setDomain] = useState(guestData?.companyData?.name || "");
  const [password, setPassword] = useState("");
  const [passwordRequirements, setPasswordRequirements] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    numeric: false,
    specialChar: false,
  });
  const [domainStatus, setDomainStatus] = useState<"available" | "unavailable" | null>(null);
  const [domainRequirements, setDomainRequirements] = useState({
    length: false,
    validChars: false,
    hyphens: false,
    consecutiveHyphens: false,
  });
  const [isValidDomain, setIsValidDomain] = useState(false);
  const [isCheckingDomain, setIsCheckingDomain] = useState(false);

  // Ensure domain is set to company name when guestData loads
  useEffect(() => {
    if (guestData?.companyData?.name && !domain) {
      setDomain(guestData.companyData.name.toLowerCase());
    }
  }, [guestData, domain]);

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
  }, [businessId, userId, OnboardingStep, setParams, domainConfig]);
  
  useEffect(() => {

  }, [verifyUserAndBusinessId]);

  // Domain format validation only
  useEffect(() => {
    const lowerValue = domain.toLowerCase();
    const lengthValid = lowerValue.length >= 3 && lowerValue.length <= 25;
    const validChars = /^[a-z0-9-]+$/.test(lowerValue);
    const hyphensValid = !lowerValue.startsWith('-') && !lowerValue.endsWith('-');
    const consecutiveHyphens = !/--/.test(lowerValue);
    
    setDomainRequirements({
      length: lengthValid,
      validChars,
      hyphens: hyphensValid,
      consecutiveHyphens,
    });
    
    setIsValidDomain(lengthValid && validChars && hyphensValid);
    setDomainStatus(null); // Reset status when domain changes
  }, [domain]);

  // Password validation
  useEffect(() => {
    const requirements = {
      length: password.length >= 12,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numeric: /[0-9]/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    setPasswordRequirements(requirements);
  }, [password]);

  const checkDomain = async (domain, checkDomainAvailability) => {
    try {
      const payload = { subdomain: domain };
      const apiResponse = await checkDomainAvailability(payload);
      
      if (apiResponse?.payload?.statusCode === "10000") {
        toast.success(apiResponse?.payload?.message || "Domain is available");
        return "available";
      }
      
      if (apiResponse?.payload?.statusCode === "10001") {
        toast.error(apiResponse?.payload?.message || "Domain is unavailable");
        return "unavailable";
      }
    } catch (error) {
      toast.error("Error checking domain availability");
    }
    return null;
  };
  
  const onSubmit = async (data) => {
  
    if (!isValidDomain) {
      toast.error("Invalid domain format");
      return;
    }
    
    setIsCheckingDomain(true);
    const domainStatus = await checkDomain(domain, checkDomainAvailability);
    setDomainStatus(domainStatus);
    setIsCheckingDomain(false);
    
    if (domainStatus !== "available") return;
  
    if (!Object.values(passwordRequirements).every(Boolean)) {
      toast.error("Password doesn't meet all requirements");
      return;
    }
  
    const domainBodyData = { businessId, userId, password: data?.password, subdomain: domain };
    await addBusinessByUserStep3(domainBodyData);
    updateBusinessGuestData({ ...guestData, domainAndPass: { ...data, domain } });
    setParams({ step: "5", businessId, userId });
  };
  

  return (
    <div className={`${Styles.signUpMain} ${Styles.dFlexRow}`}>
      <div className={Styles.w100}>
        <Heading
          label="Create Account"
          variant="heading2"
          className="text-start"
        />
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={Styles.signUpForm}>
            <Heading
              label="Your domain will be"
              variant="heading3"
              className="f16 graphik-reg"
            />

            <div className="d-flex justify-content-between align-items-center">
              <p className={`c-gray graphik-reg f20 py-1 oneline-text ${
                domainStatus === "available" ? 'c-primary' : 
                domainStatus === "unavailable" ? 'c-red' : 'c-gray'
              }`}>
                {`${domain}.${domainConfig?.baseAppDomain ?? "stretegic.app"}`}
              </p>
              {domainStatus === "available" && <FaCheckIcon color="green" />}
              {domainStatus === "unavailable" && <FaTimes color="red" />}
            </div>

            <div className={`${Styles.loginInps_main} mt-2`}>
              <InputField
                control={control}
                tag="domainName"
                type="text"
                name="domain"
                placeholder={`${domainConfig?.brandName ?? "stretegic"} Domain Name`}
                color="colored"
                varaint="round"
                page="login"
                value={domain}
                onChange={(e) => {
                  const value = e.target.value.toLowerCase();
                  setDomain(value);
                }}
              />
            </div>

            {domain && (
              <div className="domain-validation mt-2">
                <ul className="graphik-reg c-gray2 f14 list-unstyled">
                  <li>
                    {domainRequirements.length ? <FaCheck color="green" /> : <FaTimes color="red" />}
                    <span className="ms-2">3-25 characters</span>
                  </li>
                  <li>
                    {domainRequirements.validChars ? <FaCheck color="green" /> : <FaTimes color="red" />}
                    <span className="ms-2">Lowercase letters, numbers, and hyphens only</span>
                  </li>
                  <li>
                    {domainRequirements.hyphens ? <FaCheck color="green" /> : <FaTimes color="red" />}
                    <span className="ms-2">No leading/trailing hyphens</span>
                  </li>
                  <li>
                    {domainRequirements.consecutiveHyphens ? <FaCheck color="green" /> : <FaTimes color="red" />}
                    <span className="ms-2">No consecutive hyphens</span>
                  </li>
                </ul>
              </div>
            )}

            <div className={`${Styles.loginInps_main}`}>
              <InputField
                control={control}
                tag="password"
                type="password"
                name="password"
                placeholder="Password"
                color="colored"
                varaint="round"
                page="login"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <p className="my-2 graphik-reg c-gray2 f16">
              Password Requirements:
            </p>
            <ul className="graphik-reg c-gray2 f14 list-unstyled">
              <li>
                {passwordRequirements.length ? <FaCheck color="green" /> : <FaTimes color="red" />}
                <span className="ms-2">Minimum of 12 characters</span>
              </li>
              <li>
                {passwordRequirements.uppercase ? <FaCheck color="green" /> : <FaTimes color="red" />}
                <span className="ms-2">At least 1 uppercase letter</span>
              </li>
              <li>
                {passwordRequirements.lowercase ? <FaCheck color="green" /> : <FaTimes color="red" />}
                <span className="ms-2">At least 1 lowercase letter</span>
              </li>
              <li>
                {passwordRequirements.numeric ? <FaCheck color="green" /> : <FaTimes color="red" />}
                <span className="ms-2">At least 1 number</span>
              </li>
              <li>
                {passwordRequirements.specialChar ? <FaCheck color="green" /> : <FaTimes color="red" />}
                <span className="ms-2">At least 1 special character</span>
              </li>
            </ul>
          </div>

          <div className="mt-3">
            <Button
              type="submit"
              variant="filled"
              color="black"
              label="Next"
              size="large"
              className="f20 graphik-medium"
              customClasses="w-84 c-white"
              isLoading={isCheckingDomain}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Domain;