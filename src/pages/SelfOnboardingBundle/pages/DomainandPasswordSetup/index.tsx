import { lazy, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";
import { FaCheck as FaCheckIcon } from "react-icons/fa6";
import FieldRequirementsHint from "src/components/common/FieldRequirementsHint";
import { useSearchParams, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "src/store";
import { configureBusinessDomainAndPasswordAction, AcknowledgementOfTermsAndConditionsAction } from "src/store/apps/businessBundleOnboarding";

const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { Checkbox } from "src/components/common/Checkbox";
import { useBusinessBundleOnboarding } from "src/hooks/form/useBusinessBundleOnboarding";
import { useDomainConfig } from "src/hooks/useDomainConfig";

const DomainandPasswordSetup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { id: bundleId } = useParams<{ id: string }>();
  const domainConfig = useDomainConfig();
  const navigate = useNavigate();
  const { checkDomainAvailability } = useBusinessBundleOnboarding();
  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      domain: "",
      password: ""
    }
  });
  const [params] = useSearchParams();
  const businessId = params.get('businessId') || "";

  const domain = watch("domain");
  const password = watch("password");
  const [domainStatus, setDomainStatus] = useState<"available" | "unavailable" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [termsError, setTermsError] = useState("");

  const lowerDomain = domain?.toLowerCase() || "";
  const domainRequirements = {
    length: lowerDomain.length >= 3 && lowerDomain.length <= 12,
    validChars: /^[a-z-]+$/.test(lowerDomain),
    noNumbers: !/\d/.test(lowerDomain),
    hyphens: !lowerDomain.startsWith('-') && !lowerDomain.endsWith('-'),
    consecutiveHyphens: !/--/.test(lowerDomain),
  };
  const isValidDomain = domainRequirements.length && domainRequirements.validChars && domainRequirements.noNumbers && domainRequirements.hyphens;
  const passwordRequirements = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numeric: /[0-9]/.test(password),
    specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
  const isPasswordValid = Object.values(passwordRequirements).every(Boolean);

  const domainRequirementItems = [
    { label: "3-12 characters", met: domainRequirements.length },
    { label: "Lowercase letters and hyphens only", met: domainRequirements.validChars },
    { label: "No numbers allowed", met: domainRequirements.noNumbers },
    { label: "No leading/trailing hyphens", met: domainRequirements.hyphens },
    { label: "No consecutive hyphens", met: domainRequirements.consecutiveHyphens },
  ];

  const passwordRequirementItems = [
    { label: "Minimum of 12 characters", met: passwordRequirements.length },
    { label: "At least 1 uppercase letter", met: passwordRequirements.uppercase },
    { label: "At least 1 lowercase letter", met: passwordRequirements.lowercase },
    { label: "At least 1 number", met: passwordRequirements.numeric },
    { label: "At least 1 special character", met: passwordRequirements.specialChar },
  ];

  useEffect(() => {
    setDomainStatus(null);
  }, [domain]);

  const handleCheckDomain = async (): Promise<"available" | "unavailable" | null> => {
    if (!isValidDomain) {
      toast.error("Invalid domain format");
      return null;
    }
    const status = await checkDomainAvailability({
      subdomain: domain,
      businessId: businessId
    });
    setDomainStatus(status);
    return status;
  };

  const onTermsCheckboxChange = () => {
    setTermsChecked((prev) => !prev);
    if (termsError) setTermsError("");
  };

  const onSubmit = async () => {
    if (!isValidDomain) return toast.error("Invalid domain format");
    if (!isPasswordValid) return toast.error("Password doesn't meet all requirements");
    if (!termsChecked) {
      setTermsError("Please accept the Terms and Policies to continue.");
      return;
    }
    if (!bundleId) return;
    setIsSubmitting(true);
    setTermsError("");

    let currentDomainStatus = domainStatus;
    if (currentDomainStatus !== "available") {
      currentDomainStatus = await handleCheckDomain();
      if (currentDomainStatus !== "available") {
        setIsSubmitting(false);
        return;
      }
    }
    try {
      const result = await dispatch(configureBusinessDomainAndPasswordAction({
        baseUrl: `${window.location.origin}`,
        businessId,
        subdomain: domain,
        password: password
      }));
      const payload = (result as { payload?: { statusCode?: string, status?: number } })?.payload;
      if (payload?.statusCode === "10000" || payload?.status === 200) {
        await dispatch(AcknowledgementOfTermsAndConditionsAction({ baseUrl: `${window.location.origin}`, businessId }));
        const subdomainQuery = domain ? `&subdomain=${encodeURIComponent(domain)}` : "";
        navigate(`/self-onboarding/bundles/${bundleId}/account-creation-process?businessId=${businessId}${subdomainQuery}`);
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(err?.response?.data?.message || "Error configuring domain and password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Heading label="Create Account" variant="heading2" className="text-start" />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <div className="f16 graphik-reg mt-3"> Your domain will be</div>
          <div className="d-flex justify-content-between align-items-center">
            <div className={`graphik-reg f20 mb-2 oneline-text ${domainStatus === "available" ? 'c-primary' : domainStatus === "unavailable" ? 'c-red' : 'c-primary'}`}>
              {`${domain}.${domainConfig?.baseAppDomain ?? "stretegic.app"}`}
            </div>
            {domainStatus === "available" && <FaCheckIcon color="green" />}
            {domainStatus === "unavailable" && <FaTimes color="red" />}
          </div>
          <div className={Styles.inputWithRequirementsHint}>
            <div className={Styles.inputWithRequirementsHintInput}>
              <div className={`${Styles.loginInps_main} mt-2`}>
                <InputField
                  control={control}
                  tag="domainName"
                  type="text"
                  name="domain"
                  placeholder={`${domainConfig?.brandName} Domain Name`}
                  color="colored"
                  varaint="round"
                  page="login"
                  onChange={(e) => setValue("domain", e.target.value.toLowerCase().replace(/\s+/g, ""))}
                />
              </div>
            </div>
            <FieldRequirementsHint
              title="Domain requirements"
              a11yLabel="View domain name requirements"
              items={domainRequirementItems}
              hasIssue={lowerDomain.length > 0 && !isValidDomain}
            />
          </div>
          <div className={Styles.inputWithRequirementsHint}>
            <div className={Styles.inputWithRequirementsHintInput}>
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
                />
              </div>
            </div>
            <FieldRequirementsHint
              title="Password requirements"
              a11yLabel="View password requirements"
              items={passwordRequirementItems}
              hasIssue={password.length > 0 && !isPasswordValid}
            />
          </div>
        </div>
        <div className="mt-5 mb-3">
          <div className="f20 graphik-medium my-2">
            Please accept the
            <Link to={domainConfig?.urls?.termsOfService ?? "#"} target="_blank" rel="noopener noreferrer" className="c-primary">Terms of Service</Link>
            to continue using {domainConfig?.brandName}.
          </div>
          <div className={Styles.terms}>
            <Checkbox id="terms-checkbox-bundle" checked={termsChecked} onChange={onTermsCheckboxChange} label="I agree to the Terms of Service." />
          </div>
          {termsError && <p className="f14 graphik-reg c-red mt-2">{termsError}</p>}
        </div>
        <div className="mt-3 d-flex justify-content-center">
          <Button
            type="submit"
            variant="filled"
            color="secondary"
            label="Next"
            size="large"
            className="f20 graphik-medium px-5"
            customClasses="w-100 m-0 c-white"
            isLoading={isSubmitting}
            disable={!isValidDomain || !isPasswordValid || !termsChecked || domainStatus === "unavailable" || isSubmitting}
          />
        </div>
      </form>
    </>
  );
};

export default DomainandPasswordSetup;
