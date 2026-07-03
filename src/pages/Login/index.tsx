import { lazy, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";
import { domainConfig } from "src/hooks/useDomainConfig";
import Styles from "./styles.module.scss";
import { useAuth } from "src/hooks/useAuth";
import { deleteFCMToken } from "src/config/firebase";
import { cleanupRecaptchaBadge, ensureRecaptchaBadge } from "src/utils/recaptcha";

import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import Loader from "src/components/Loader";
const InputField = lazy(() => import("src/components/common/Form/InputField"));


const Login = () => {
  const { form: { control, watch, handleSubmit, setValue }, handleLogin, loginStatus } = useAuth()
  const navigate = useNavigate()
  const location = useLocation();

  const [rememberMe, setRememberMe] = useState(false);
  const [credentials, setCredentials] = useState(null);
  const [isRedirectingAfterLogin, setIsRedirectingAfterLogin] = useState(false);

  const watchEmail = watch('email');
  const watchPassword = watch('password');

  // Save credentials from localStorage
  const handleSavecreds = async () => {
    let securityKey = localStorage.getItem('securityKey')
    let sessionStory = localStorage.getItem('sessionStory')
    if (securityKey && sessionStory) {
      let decrypted = await CryptoJS.AES.decrypt(sessionStory, securityKey).toString(CryptoJS.enc.Utf8);
      setValue('email', JSON.parse(decrypted).email)
      setValue('password', JSON.parse(decrypted).password)
      setRememberMe(JSON.parse(decrypted).rememberMe)
      setCredentials(JSON.parse(decrypted))
      return decrypted;
    }
    return null
  }

  useEffect(() => {
      localStorage.removeItem(`deviceId`);
      localStorage.removeItem(`pushToken`);
      deleteFCMToken();
    

    handleSavecreds();
  }, [location]);

  useEffect(() => {
    ensureRecaptchaBadge().catch(() => {});
    return () => {
      cleanupRecaptchaBadge();
    };
  }, []);

  const onSubmit = async (body: any) => {
    const res = await handleLogin({ ...body, rememberMe });
    if (res?.data?.mfa_enabled && res?.statusCode === "10000") {
      setIsRedirectingAfterLogin(true);
      navigate("/auth/otp");
    } else if (res?.statusCode === "10000") {
      setIsRedirectingAfterLogin(true);
      navigate("/");
    }
  };

  if (isRedirectingAfterLogin) {
    return <Loader customLoaderContainer="" customLoaderWrapper="" />;
  }

  return (
    <>
      <div className={`${Styles.signUpMain} ${Styles.dFlexRow}`}>
          <div className={Styles.w100}>
            <Heading label="Sign In" variant="heading1" />
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className={Styles.signUpForm}>
                <div className={Styles.loginInps_main}>
                  <InputField
                    control={control}
                    tag="email"
                    type="email"
                    defaultValue={credentials?.email}
                    name="email"
                    placeholder="youremail@example.com"
                    color="colored"
                    varaint="round"
                    page="login"
                  />
                </div>
                <div className={Styles.loginInps_main}>
                  <InputField
                    control={control}
                    tag="password"
                    type="password"
                    name="password"
                    defaultValue={credentials?.password}
                    placeholder="Password"
                    color="colored"
                    varaint="round"
                    page="login"
                  />
                </div>

                <main className={`${Styles.rememText} ${Styles.dFlexRow} mt-5 mb-5`}>
                  <span>Remember me next time</span>
                  <div
                    onClick={() => setRememberMe(!rememberMe)}
                    className={Styles.customCheckbox}
                  >
                    <input
                      type="checkbox"
                      id="rememberMeLogin"
                      name="rememberMeLogin"
                      checked={rememberMe}
                      className={Styles.rememberMe}
                    />
                    <label htmlFor="rememberMeLogin" className={Styles.rememberCustom}></label>
                  </div>
                </main>

                <Button
                  type="submit"
                  variant="filled"
                  label="Sign In"
                  size="large"
                  disable={
                    watchEmail === "" && watchPassword === "" || loginStatus === "pending"
                  }
                  isLoading={loginStatus === "pending"}
                  className="f20 graphik-medium"
                  customClasses="c-white"
                />
                <p className={Styles.accountProcesses}>
                  <Link to={domainConfig.urls.createAccount} target="_blank" className="c-primary">
                    Create Account
                  </Link>
                  <Link to="/auth/forgetPassword" className="c-gray2">
                    Forgot password?
                  </Link>
                </p>
              </div>
            </form>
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

export default Login;