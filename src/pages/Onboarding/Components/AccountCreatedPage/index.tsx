import { useEffect, useState, useRef, useCallback } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import { useSearchParams } from "react-router-dom";
import Player from "@vimeo/player";
import { useBusiness } from "src/hooks/form/useBusiness";
import { toast } from "react-toastify";
import { domainConfig } from "src/hooks/useDomainConfig";

const AccountCreatedPage = () => {
  const [params, setParams] = useSearchParams();

  //Get userId and businessId from params
  const businessId = params.get('businessId') || "";
  const userId = params.get('userId') || "";
  const OnboardingStep = params.get('step') || "";
  //loader State
  const [loading, setLoading] = useState(false);
  
  const [timer, setTimer] = useState(15); // Countdown timer state
  const videoRef = useRef(null); // Reference to the iframe element
  const { addBusinessByUserStep5,verifyUserIdAndBusinessId } = useBusiness(null);

  useEffect(() => {
    // Timer countdown logic
    if (timer > 0) {
      const countdown = setTimeout(() => {
        setTimer(timer - 1);
      }, 1000);

      return () => clearTimeout(countdown); // Cleanup timeout
    }
  }, [timer]);

  const updateOnbaordingStatus = async () => {
      const AccountInfoBodyData = { 
        businessId: businessId
      }
      try {
          const response = await addBusinessByUserStep5(AccountInfoBodyData);
      } catch (error) {
          console.error('Failed to submit data:', error);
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
        if(step == 5){
          const player = new Player(videoRef.current);
          player.on("ended", () => {
            updateOnbaordingStatus();
            setParams({ step: "6",userId, businessId }); // Move to step 6
          });
          return () => {
            player.destroy(); // Clean up the player on component unmount
          };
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
      verifyUserAndBusinessId();
    }, [verifyUserAndBusinessId]);

  return (
    <div className={`${Styles.signUpMain} ${Styles.dFlexRow}`}>
      <div className={Styles.w100}>
        <Heading
          label={`Great Job!`}
          variant="heading2"
          className="text-start f16 c-primary graphik-reg"
        />
        <Heading
          label={`We're building your account.`}
          variant="heading2"
          className="text-start"
        />
        <Heading
          label={`This should only take a couple of minutes.`}
          variant="heading2"
          className="text-start f14 c-gray2 graphik-reg"
        />
        <div className={Styles.signUpForm}>
          <Heading
            label="Discover how Fused Intelligence™ enables leaders to strategically enhance operational efficiency, drive revenue growth, and propel brand performance, in order to achieve market dominance."
            variant="heading3"
            className="f17 graphik-reg"
          />
          <div className={Styles.demoVideo}>
            <iframe
              ref={videoRef}
              src="https://player.vimeo.com/video/1016211501?h=5ae4b4e694&autoplay=1&muted=1&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=0"
              width="100%"
              height="300"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              title={`${domainConfig.brandName} - Fused Intelligence™`}
            ></iframe>
          </div>
        </div>

        {/* Timer-enabled Skip Button */}
        {/* <div className="mt-2">
          <Button
            type="button"
            variant="filled"
            color="black"
            label={timer > 0 ? `Skip in (${timer})` : "Skip"}
            size="large"
            className="f20 graphik-medium"
            customClasses="w-84 c-white"
            disable={timer > 0} // Disable button while timer is active
            onClick={() => {
              updateOnbaordingStatus();
              setParams({ step: "6",  businessId, userId })
            }}
          />
        </div> */}
      </div>
    </div>
  );
};

export default AccountCreatedPage;
