import { lazy } from "react";
import Heading from 'src/components/common/Heading';
import { Link, useNavigate } from "react-router-dom";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Styles from './styles.module.scss'
import { useState } from "react";
import AuthSlider from "../AuthSlider";
import { useEventSchedule } from "src/hooks/form/useEventSchedule";
import { domainConfig } from "src/hooks/useDomainConfig";

interface IJoinEvent {
  handleDonePress?: any;
  guestUserWaitingForApproval?: any;
  guestUserRequestRejected?: any;
  user?: any;
  onNameChange?: any;
}

const JoinMeetingPassword = ({ onNameChange, handleDonePress, guestUserWaitingForApproval, guestUserRequestRejected, user }: IJoinEvent) => {
  const [name, setName] = useState('');
  const {
    joinMeeting: {
      control,
      handleSubmit,
      watch,
      formState: { errors }, },
    store: { status },
  } = useEventSchedule(null);
  const watchPassword = watch('password');
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const value = e.target.value;
    setName(value);
    onNameChange(value);
  };
  const onSubmit = (body: any) => {
    handleDonePress(body);
  };

  return (
    <>
      <div>
        <div className={Styles.mainAuthLayout}>
          <div className={`${Styles.mediaDsiplay} ${Styles.authLayoutChildrens} `}>
            <AuthSlider />
          </div>
          <div className={Styles.authLayoutChildrens}>
            <div className={`${Styles.signUpMain} ${Styles.dFlexRow} `}>
              <div className={Styles.w100}>
                <Heading label="Join Meeting" variant="heading1" customClasses="mb-3" />
                {
                  guestUserWaitingForApproval || guestUserRequestRejected ? (
                    <>
                      {
                        guestUserWaitingForApproval ? (
                          <>
                            <Heading label="Please hang tight. We have sent your request to the admin for approval. Once approved, you will be redirected to the meeting." variant="heading3" />
                            <Button
                              variant="learning"
                              label="loading"
                              size="learning"
                              isLoading={true}
                              customClasses="c-white mt-4"
                            />
                          </>
                        ) : null
                      }
                      {
                        guestUserRequestRejected ? (
                          <>
                            <Heading label="Admin rejected your request to join please close the meeting" variant="heading3" />
                            <Button
                              variant="learning"
                              label="Close Window"
                              size="learning"
                              customClasses="c-white mt-4"
                              onClick={() => navigate(-1)}
                            />
                          </>
                        ) : null
                      }
                    </>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className={Styles.signUpForm}>
                        <p className={Styles.rememText}>
                          <span>Please enter the meeting password.</span>
                        </p>

                        <div className={`${Styles.loginInps_main}`}>
                          <InputField control={control} tag="password" type="password" name="password" placeholder="Password" color="colored" varaint="round" page="login" />
                        </div>

                        <Button
                          type='submit'
                          variant="filled"
                          color={watchPassword === '' ? 'gray' : "primary"}
                          label="Join"
                          size="large"
                          disable={watchPassword === ''}
                          isLoading={status === "pending"}
                          className="f20 graphik-medium"
                          customClasses="c-white mt-5"
                        />


                      </div>
                    </form>
                  )
                }
              </div>
              <div className={Styles.privacyTermsSection}>
                <p>
                  <Link to={domainConfig?.urls?.privacy} target="_blank" rel="noopener noreferrer" className={Styles.privacyLink}>
                    Privacy
                  </Link>
                  <span className={Styles.dot}></span>
                  <Link to={domainConfig?.urls?.termsOfService} target="_blank" rel="noopener noreferrer" className={Styles.termsLink}>
                    Terms of Service
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JoinMeetingPassword;
