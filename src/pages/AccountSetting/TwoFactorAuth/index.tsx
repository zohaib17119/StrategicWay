import { useState, useEffect } from "react";
import styles from "./style.module.scss";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import { FiEdit } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import InputField from "src/components/common/Form/InputField";
import ResetPhoneNoModal from "src/components/Modals/ResetPhoneNoModal";
import { useForm } from "react-hook-form";

const TwoFactorAuth = () => {
  const { user, UpdateMfa, UpdateMFAStatus } = useAuth();
  const { control, handleSubmit, setValue } = useForm({
    mode: "onChange"
  });
  const [IsMFAEnable, setIsMFAEnable] = useState(user?.mfa_enabled)
  const [mfaType, setMfaType] = useState(user?.mfa_type);
  const [showModal, setShowModal] = useState(false);
  const handleOpen = (e) => {
    e?.preventDefault()
    setShowModal(true)
    setMfaType("PHONE_NUMBER")
  };
  const handleClose = () => setShowModal(false)

  const handleMethodChange = (type) => {
    setMfaType(type)
  };

  const handleSave = async (data: any) => {
    UpdateMfa({ mfa_status: true, type: mfaType });
  }

  const handleFMAonChange = async () => {
    if (IsMFAEnable === false) {
      setIsMFAEnable(true)
    } else {
      if (user?.mfa_enabled) UpdateMfa({ mfa_status: false, type: mfaType });
      setIsMFAEnable(false)
    }
  }

  useEffect(() => {
    if (!user) return
    setIsMFAEnable(user?.mfa_enabled);
    setMfaType(user?.mfa_type);
    setValue('email', user?.email)
    setValue('phoneNumber', user?.phoneNumber)
  }, [user]);

  return (
    <div className={styles.container}>
      <Heading
        label="Two Factor Authentication"
        variant="heading3"
        className="mb-5 f20 graphik-semibold"
      />
      <div className={styles.toggle}>
        <input
          type="checkbox"
          id="enableAuth"
          className="enableAuth"
          checked={IsMFAEnable}
          onChange={handleFMAonChange}
        />
        <label htmlFor="enableAuth" className="f17 graphik-light">Enable Two-Factor Authentication</label>
      </div>

      {IsMFAEnable && (
        <form onSubmit={handleSubmit(async (data) => await handleSave(data))}>
          <div className={styles.TwoFactorMainWrapper}>
            <Heading
              label="How do you want to receive your verification code?"
              variant="heading3"
              className="mb-5 f18 graphik-medium"
            />
            <div className={styles.MFAOptionsMainWrapper}>
              <div className="d-flex align-items-center">
                <input
                  type="radio"
                  id="phone"
                  name="method"
                  value="phone"
                  checked={mfaType === "PHONE_NUMBER"}
                  onChange={() => handleMethodChange('PHONE_NUMBER')}
                />
                <label htmlFor="phone" className="f20 graphik-light">
                  Phone Number
                </label>
              </div>
              <div className={styles.MFAOptionsInputMainWrapper}>
                <InputField
                  control={control}
                  disabled
                  name="phoneNumber"
                  placeholder="Enter Phone Number"
                  varaint="borderBottom"
                />
                <div className={`${user?.phone_verified ? styles.VerifiedBadge : styles.UnVerifiedBadge}`}>{user?.phone_verified ? "VERIFIED" : "UNVERIFIED"}</div>
                <button className={styles.editBtn}
                  onClick={handleOpen}
                >
                  <FiEdit />
                </button>
              </div>
            </div>
            <div className={styles.MFAOptionsMainWrapper}>
              <div className="d-flex align-items-center">
                <input
                  type="radio"
                  id="email"
                  name="method"
                  value="email"
                  checked={mfaType === "EMAIL"}
                  onChange={() => handleMethodChange("EMAIL")}
                />
                <label htmlFor="email" className="f20 graphik-light">
                  Email
                </label>
              </div>
              <div className={styles.MFAOptionsInputMainWrapper}>
                <InputField
                  control={control}
                  disabled
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  varaint="borderBottom"
                />
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-end mt-2">
            <Button
              label="Save"
              type="submit"
              variant="filled"
              color="primary"
              size="smallBtn"
              customClasses="m-0"
              isLoading={UpdateMFAStatus === "pending"}
            />
          </div>
        </form>
      )}
      <ResetPhoneNoModal show={showModal} handleClose={handleClose} onVerify={handleSave} />
    </div>
  );
};

export default TwoFactorAuth;
