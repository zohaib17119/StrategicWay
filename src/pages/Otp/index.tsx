import { lazy, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Styles from "./styles.module.scss"
import { useAuth } from "src/hooks/useAuth";
import { getFCMToken } from "src/config/firebase";
import { useNotification } from "src/hooks/form/useNotification";
import cookies from "src/utils/cookies";
import Heading from 'src/components/common/Heading';
const OtpInputComponent = lazy(() => import("src/components/OtpInputComponent"));
import Button from 'src/components/common/Button'

const formatMMSS = (total: number) => {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const OTP = () => {
  const navigate = useNavigate();
  const { registerFirebaseDevice } = useNotification()
  const { AuthenticatedUserOTP, ResendOTP, OTPStatus, OTPDetails } = useAuth()
  const [OTPCode, setOTPCode] = useState("");
  const [showError, setShowError] = useState(false);
  const [remaining, setRemaining] = useState(0);
  const [overrideExpiry, setOverrideExpiry] = useState<string | null>(null);
  const onSubmit = async () => {
    if (OTPCode.length !== 6) return setShowError(true)
    setShowError(false)
    const res = await AuthenticatedUserOTP({ userId: OTPDetails?.userId, otp: OTPCode, otp_type: OTPDetails.flow })
    if (res?.statusCode == "10001") return;
    if (OTPDetails.flow === "LOGIN") {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        let fcmToken = await getFCMToken()
        let { payload: { result } } = await registerFirebaseDevice({ type: "Web", deviceToken: fcmToken, authToken: res.data.tokens.accessToken })
        if (result) {
          cookies.set("userDeviceIdentifier", result?.deviceIdentifier, {
            path: "/",
          })
        }
      }
    } else if (OTPDetails.flow === "FORGET_PASSWORD") {
      navigate("/auth/resetPassword");
    }
  };

  const handleResendOTP = async () => {
    const res = await ResendOTP({ userId: OTPDetails?.userId, otp_type: OTPDetails.flow });
    if (remaining > 0) return;
    const newExpiry = res?.data?.expired_at || res?.expired_at || res?.payload?.expired_at;
    if (newExpiry) setOverrideExpiry(newExpiry);
    setOTPCode("");
    setShowError(false);
  }

  useEffect(() => {
    if (OTPDetails?.token) navigate('/auth/resetPassword')
    if (OTPDetails?.flow) return
    navigate("/auth/login")
  }, [OTPDetails])

  useEffect(() => {
    const expiryISO = overrideExpiry ?? OTPDetails?.expired_at;
    if (!expiryISO) return;

    const compute = () => {
      const now = Date.now();
      const exp = new Date(expiryISO).getTime();
      const diffSec = Math.max(0, Math.floor((exp - now) / 1000));
      setRemaining(diffSec);
    };

    compute();
    const id = setInterval(compute, 1000);
    return () => clearInterval(id);
  }, [OTPDetails?.expired_at, overrideExpiry]);

  return (
    <>
      <div className={`${Styles.OTPMainWrapper}`}>
        <div className={Styles.w100}>
          <Heading label="Verify OTP" variant="heading1" />
          <Heading label={remaining > 0 ? `Expires in ${formatMMSS(remaining)}` : "Code expired"} variant="heading4" />
          <div className="mt-2">
            <div className="my-2">Please enter the verification code sent to your {OTPDetails?.phoneNumber ? "phone number" : "email"}</div>
            <div className="my-2">{OTPDetails?.phoneNumber ? `********${String(OTPDetails?.phoneNumber)?.slice(-4)}` : OTPDetails?.email}</div>
          </div>
          <div className={Styles.signUpForm}>
            <div className="my-5 ">
              <OtpInputComponent
                otp={OTPCode}
                setOtp={setOTPCode}
                inpLength={6}
              />
              {showError ? <div className="c-secondary mt-5 c-red">Please enter full OTP</div> : null}
            </div>
            <Button
              variant="filled"
              label="Verify"
              size="large"
              disable={OTPStatus === "pending"}
              isLoading={OTPStatus === "pending"}
              onClick={onSubmit}
              className="f20 graphik-medium"
              customClasses="c-white"
            />
            <div className={`${Styles.BackToLogin} ${remaining > 0 ? 'c-gray' : ""}`} onClick={handleResendOTP}>Didn't receive code? Resend</div>
          </div>
        </div>
        <div className={Styles.PrivacyTermSection}>
          <div>
            <Link to="https://www.stretegic.com/Privacy-Use-and-Disclosure-Policy-HIPAA" target="_blank" rel="noopener noreferrer" className={Styles.RedirectLink}>
              Privacy
            </Link>
            <span className={Styles.dot}></span>
            <Link to="https://www.stretegic.com/Terms-of-Service" target="_blank" rel="noopener noreferrer" className={Styles.RedirectLink}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default OTP;