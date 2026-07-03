import { useEffect, useState } from "react";
import { Modal, Form } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";
import OtpInputComponent from "src/components/OtpInputComponent";
import PhoneNumberField from "src/components/common/Form/PhoneNumberField";
import { Link } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";
import { authenticatedUserSendPhoneVerificationOtpAction, authenticatedUserVerifyPhoneVerificationOtpAction } from "src/store/apps/auth";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useForm } from "react-hook-form";

const ResetPhoneNoModal = ({ show, handleClose, onVerify }) => {
  const dispatch = useDispatch<AppDispatch>()
  const { user } = useAuth();
  const [otp, setOtp] = useState("");
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [VerifyOTPScreen, setVerifyOTPScreen] = useState(false)

  const { control, setValue, formState: { errors, }, getValues } = useForm({
    mode: "onChange"
  });

  const proceedNext = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const { payload } = await dispatch(authenticatedUserSendPhoneVerificationOtpAction({ phoneNumber: getValues().phoneNumber, }));
      setLoading(false);
      if (payload.statusCode === "10000") {
        setVerifyOTPScreen(true)
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const { payload } = await dispatch(authenticatedUserVerifyPhoneVerificationOtpAction({ phoneNumber: getValues().phoneNumber, otp: otp, }));
      setLoading(false);
      if (payload.statusCode === "10000") {
        onVerify?.(getValues());
        handleClose();
      }
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return
    setValue("phoneNumber", user?.phoneNumber)
  }, [user])

  return (
    <Modal
      show={show}
      onHide={handleClose}
      contentClassName="p-4"
      centered
      dialogClassName="modal-760px"
    >
      <Modal.Body>
        <Heading customClasses="mb-3" label={VerifyOTPScreen ? 'Verify OTP' : 'Update Phone Number'} variant="heading2" />
        <Form>
          {VerifyOTPScreen ? (
            <>
              <div>
                <Heading label="" variant="heading2" />
                <div className="my-1">
                  We have sent you an sms containing 6 digit verification code.
                </div>
                <div>Please enter the code</div>
                <div className="my-3">
                  <OtpInputComponent otp={otp} setOtp={setOtp} inpLength={6} />
                  {showError && otp?.length !== 6 ? (
                    <p className="c-secondary mb-3 c-red">Please enter full OTP</p>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="f20 graphik-reg">Enable SMS verification to enhance your account's security and receive one-time codes for secure logins, password recovery, and account updates. </div>
              <div className="my-2">
                <PhoneNumberField
                  name="phoneNumber"
                  control={control}
                  errorMessage={errors?.phoneNumber?.message.toString()}
                />
              </div>
              <div>
                <div className={Styles.toggle}>
                  <div>
                    <input
                      type="checkbox"
                      id="enableAuth"
                      className="enableAuth"
                      onChange={(e) => { setIsCheckboxChecked(e.target.checked) }}
                    />
                  </div>
                  <div className="f15 graphik-light">I agree to receive a code via SMS messagesfor security and verification purposes.</div>
                </div>
              </div>
              <div className="mt-2">
                <div className="f20 graphik-reg">
                  Message and data rates may apply. Choosing Next means that you agree to the<Link
                    to="https://www.stretegic.com/Privacy-Use-and-Disclosure-Policy-HIPAA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={'c-primary p-2'}>Privacy </Link> statement and<Link
                      to="https://www.stretegic.com/Terms-of-Service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={'c-primary p-2'}
                    >Terms of Service</Link>
                </div>
              </div>
            </>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => {
          handleClose?.()
          setVerifyOTPScreen(false)
        }} label="Cancel" />
        {VerifyOTPScreen ?
          <Button variant="Primary" isLoading={loading} style={{ opacity: loading ? .6 : 1 }} disable={loading} onClick={verifyOtp} label="Verify" />
          :
          <Button variant="Primary" isLoading={loading} style={{ opacity: !isCheckboxChecked ? .6 : 1 }} onClick={proceedNext} disable={!isCheckboxChecked || loading} label="Next" />
        }
      </Modal.Footer>
    </Modal>
  );
};

export default ResetPhoneNoModal;
