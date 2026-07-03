import { lazy, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";
import { ToastContainer } from "react-toastify";
import { cleanupRecaptchaBadge, ensureRecaptchaBadge } from "src/utils/recaptcha";

const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { ResetPassword, OTPStatus, handleLogout, VerifyOTPToken, OTPDetails, resetPasswordForm: { control, handleSubmit, reset } } = useAuth()


  useEffect(() => {
    if (!OTPDetails?.token) navigate('/auth/login')
    VerifyOTPToken({ token: OTPDetails?.token }).then((res) => {
      if (res?.statusCode === "10001") return navigate('/auth/login')
    })
  }, [OTPDetails?.token])

  useEffect(() => {
    ensureRecaptchaBadge().catch(() => {});
    return () => {
      cleanupRecaptchaBadge();
    };
  }, []);

  const onSubmit = (body: any) => {
    if (body && body?.password !== "") {
      const payload = {
        newPassword: body?.password,
        token: OTPDetails.token
      };
      ResetPassword(payload).then((res) => {
        if (res?.statusCode == "10001") return;
        if (res?.statusCode === "10000") {
          reset()
          if (location.pathname === '/setting/new-password' && res?.statusCode !== "10001") {
            handleLogout()
          }
          else if (location.pathname === '/setting/new-password' && res?.statusCode === "10001") {
            navigate('/setting/otp')
          }
          else if (location.pathname === '/auth/resetPassword' && res?.statusCode === "10001") {
            return;
          }
          else if (location.pathname === '/auth/resetPassword' && res?.statusCode !== "10001") {
            navigate("/auth/login");
          } else {
            return
          }
        }
      })
    }
  };

  return (
    <>
      <div className="p-4 dflexCenter justify-content-center" style={{ height: '100vh' }}>
        <div style={{ maxWidth: '450px', width: '80%' }}>
          <Heading label="Reset Password" variant="heading1" />
          <p className="my-3 py-2 graphik-reg">
            Your password must meet the following criteria:{" "}
          </p>
          <ul className="graphik-reg">
            <li>Minimum of 12 characters</li>
            <li>At least 1 uppercase and 1 lowercase letter</li>
            <li>The password must contain a numeric character</li>
            <li>At least 1 special character</li>
          </ul>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
            <div className="my-3">
              <InputField
                tag="password"
                control={control}
                type="password"
                name="password"
                label="New password"
                color="colored"
                varaint="round"
              />
            </div>
            <div className="my-3">
              <InputField
                tag="password"
                control={control}
                type="password"
                name="confirmPassword"
                label="Confirm password"
                color="colored"
                varaint="round"
              />
            </div>
            <div className="my-3 pt-3">
              <Button
                type='submit'
                variant="filled"
                color="black"
                label="Reset"
                size="large"
                disable={OTPStatus === "pending" ? true : false}
                isLoading={OTPStatus === "pending" ? true : false}
                className="f20 graphik-medium"
                customClasses="c-white"
              />
              {/* <p className="text-center my-2"> or </p> */}
              {/* <p className="text-center c-secondary cursor-pointer"> <span onClick={() => navigate('/auth/forgetPassword')}>Get verification code again</span> </p> */}
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default ResetPassword;
