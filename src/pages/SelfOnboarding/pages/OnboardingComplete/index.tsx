import { useNavigate, useSearchParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { domainConfig } from "src/hooks/useDomainConfig";


const OnboardingComplete = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const subdomain = params.get("subdomain") || "";
  const baseAppDomain = domainConfig?.baseAppDomain ?? "stretegic.app";

  const handleReturnToSignIn = () => {
    if (subdomain) {
      window.location.href = `https://${subdomain}.${baseAppDomain}`;
    } else {
      navigate("/auth/login", { state: { fromOnboarding: true }, replace: false });
    }
  };

  return (
    <>
      <Heading
        label="Onboarding Complete!"
        variant="heading2"
        className="text-start my-5"
      />
      <div>
        <p className="f20 graphik-reg my-2">
          You can now sign in with your new account
        </p>
      </div>

      <div className="d-flex justify-content-center">
        <Button
          type="button"
          variant="filled"
          color="secondary"
          customClasses="w-100 m-0 c-white"
          label="Return to Sign In"
          size="large"
          className="graphik-medium px-5"
          onClick={handleReturnToSignIn}
        />
      </div>
    </>
  );
};

export default OnboardingComplete;
