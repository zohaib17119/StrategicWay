import { lazy, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Input from "src/components/Input";
import { useAuth } from "src/hooks/useAuth";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import Styles from "./styles.module.scss"
import ReCAPTCHA from "react-google-recaptcha";

const ForgetPassword = () => {
  const navigate = useNavigate()
  const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;
  const recaptchaRef = useRef<ReCAPTCHA | null>(null);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, }, } = useForm();
  const { handleForgetPassword, ForgetPasswordStatus } = useAuth();

  const onSubmit = (body: any) => {
    if (body?.email === "") return toast.error("Please enter email address");
    if (!recaptchaSiteKey) {
      toast.error("reCAPTCHA is not configured");
      return;
    }
    if (!recaptchaToken) {
      toast.error("Please complete the reCAPTCHA");
      return;
    }

    handleForgetPassword({ ...body, recaptchaToken }).then((res) => {
      if (res?.statusCode === "10000") {
        recaptchaRef.current?.reset();
        setRecaptchaToken(null);

        navigate("/auth/otp",);
        reset();
      }
    })
  };
  console.log(ForgetPasswordStatus, "ForgetPasswordStatus")

  return (
    <>
      <div className={`${Styles.SignupMainWrapper}`}>
        <div className={Styles.w100}>
          <Heading label="Forgot Password" variant="heading1" />
          <form onSubmit={handleSubmit(onSubmit)}>
            <div >
              <Input
                type="email"
                placeholder="Email"
                label="email"
                register={register}
                errors={errors?.email?.type}
                minLength={5}
              />

              {recaptchaSiteKey ? (
                <div className="mt-4">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={recaptchaSiteKey}
                    onChange={(token) => setRecaptchaToken(token)}
                    onExpired={() => setRecaptchaToken(null)}
                  />
                </div>
              ) : null}

              <Button
                type='submit'
                variant="filled"
                color="black"
                label="Continue"
                size="large"
                disable={
                  ForgetPasswordStatus === "pending" ||
                  (recaptchaSiteKey ? !recaptchaToken : false)
                }
                isLoading={ForgetPasswordStatus === "pending"}
                className="f20 graphik-medium"
                customClasses="c-white"
              />
              <div><Link to={"/auth/login"} className={Styles.BackToLogin}>Back To Login</Link> </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgetPassword;