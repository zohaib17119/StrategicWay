import { Row, Col, Container } from "react-bootstrap";
import { lazy, useEffect, useState } from "react";
import Button from "../../../components/common/Button";
import { useProfile } from "src/hooks/form/useProfile";
import Heading from 'src/components/common/Heading';
import { useAuth } from "src/hooks/useAuth";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const PhoneNumberField = lazy(() => import("src/components/common/Form/PhoneNumberField"));
const ControlledRadioGroup = lazy(() => import("src/components/common/Form/ControlledRadioGroup"));
import { IUser } from "src/types/auth";
import { ILocation } from "src/types/global";
import UserProfileImage from "./userProfileImage";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));
import { Ethnicity_Codes_Array } from "src/enums/user";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import { genderArr } from "src/constants/user";
import { dateInputFormat } from "src/utils/date";
import ControlledLocationField from "src/components/common/Form/ControlledLocationFIeld";
import { BusinessStatus } from "src/enums/businessStatus";
import { useNavigate } from "react-router-dom";
import CommonModal from "src/components/Modals/CommonModal";
import Styles from './styles.module.scss'
import { RxCross2 } from "react-icons/rx";
import { domainConfig } from "src/hooks/useDomainConfig";

const ProfileSetting = () => {
  const {
    form: {
      control,
      handleSubmit,
      watch,
      setValue,
      formState: {
        errors
      }
    },
    updateProfile,
    store: { status }
  } = useProfile(null, "editProfile");

  const { permission, user, ThemeSettings } = useAuth();
  const navigate = useNavigate()


  const genderValue = watch("gender");
  const customGender = watch("customGender");
  const locationInpVal = watch("location");
  const jobTitleKey = ThemeSettings?.onboarding?.jobTitleKey || 'Job Title';
  const welcomeBannerImgUrl = ThemeSettings?.ai_detail?.welcome_banner || 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/WelcomeBanner.png';


  const [location, setLocation] = useState<ILocation>({
    type: "Point",
    coordinates: [0, 0],
    formattedAddress: "",
    street: "",
    zipcode: "",
    city: "",
    state: "",
    country: "",
  });

  const [selectedEthnicity, setSelectedEthnicity] = useState(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  const onSubmit = (data: IUser) => {
    if (locationInpVal !== undefined && locationInpVal !== location.formattedAddress) return null
    delete data.email
    data.location = location
    if (selectedEthnicity?._id) {
      data.ethnicity = selectedEthnicity?._id
    }
    if (genderValue === "Custom") {
      data['gender'] = customGender
    }
    delete (data as any).customGender
    updateProfile(data).then(() => {
      //if business status is not Active redirect to manage business
      if (user?.business?.status !== BusinessStatus.active) {
        navigate("/setting/manage-business?step=1")
      }
    })
  };


  const onCancel = () => {
    if (user?.ethnicity) {
      const ethnicutyObj = Ethnicity_Codes_Array.find((item) => item._id == user?.ethnicity)
      setSelectedEthnicity(ethnicutyObj)
    }
    if (user?.location?.formattedAddress) {
      setLocation(user?.location)
    }
    setValue("firstName", user?.firstName || '');
    setValue("lastName", user?.lastName || '');
    setValue("email", user?.email || '');
    setValue("dateOfBirth", dateInputFormat(user?.dateOfBirth) || undefined);
    setValue("phoneNumber", user?.phoneNumber || '');
    setValue("position", user?.position || '');
    setValue("website", user?.website || '');
    setValue("gender", user?.gender || undefined);
    setValue("socialLinks.facebook", user?.socialLinks?.facebook || '');
    setValue("socialLinks.instagram", user?.socialLinks?.instagram || '');
    setValue("socialLinks.linkedin", user?.socialLinks?.linkedin || '');
    setValue("socialLinks.twitter", user?.socialLinks?.twitter || '');
  }

  useEffect(() => {
    if (user?.location?.formattedAddress)
      setLocation(user?.location)
    if (user?.ethnicity) {
      const ethnicutyObj = Ethnicity_Codes_Array.find((item) => item._id == user?.ethnicity)
      setSelectedEthnicity(ethnicutyObj)
    }
    if (user?.gender !== "Male" && user?.gender !== "Female") {
      setValue('gender', "Custom")
      setValue('customGender', user?.gender)
    }
  }, [user])

  //show welcome modal logic
  useEffect(() => {
    const isFirstLogin = localStorage.getItem("stretegic_first_login_shown");

    if (!isFirstLogin && user?.business?.status !== BusinessStatus.active) {
      setShowWelcomeModal(true);
      localStorage.setItem("stretegic_first_login_shown", "true");
    }
  }, [user?.business?.status]);

  return (
    <>
      {permission['editProfile'] ? (
        <Container>
          <Row>
            <Col xxl={9} xl={12}>
              <Heading label="Edit Profile" />
              <UserProfileImage />

              <form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="firstName" label="First Name *" />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="lastName" label="Last Name *" />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" type="email" name="email" label="Email *" disabled={true} />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" type="date" name="dateOfBirth" label="Date Of Birth *" />
                  </Col>
                  <Col xl={6} lg={12}>
                    <PhoneNumberField name="phoneNumber" control={control} errorMessage={errors?.phoneNumber?.message.toString()} />
                  </Col>
                  <Col xl={6} lg={12}>
                    <ControlledLocationField
                      locationObj={location}
                      setLocationObj={setLocation}
                      control={control}
                      name="location"
                      value={locationInpVal}
                      setValue={setValue}
                    />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="position" label={`${jobTitleKey} *`} placeholder="Enter job title here..." />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="website" label="Website" placeholder="Enter website link..." />
                  </Col>
                  <Col xl={6} lg={12}>
                    <ControlledRadioGroup control={control} name="gender" label="Gender"
                      options={genderArr}
                    />
                    {genderValue == undefined || genderValue == '' || genderValue === "Male" || genderValue === "Female" ? (
                      ""
                    ) : (
                      <InputField control={control} customClass="ChangeInputFieldGenderSize" name="customGender" placeholder="Enter gender..."
                      />
                    )}
                  </Col>
                  <Col xl={6} lg={12}>
                    <div className="my-2">
                      <label className="pb-2">Ethnicity</label>
                      {
                        Ethnicity_Codes_Array?.length ?
                          <SelectOne
                            value={selectedEthnicity}
                            options={Ethnicity_Codes_Array}
                            onChange={(e) => setSelectedEthnicity(e)}
                            placeholder="Select Ethnicity"
                            variant="squared"
                            customClasses="ChangeInputFieldSize"
                          />
                          : ''
                      }
                    </div>
                  </Col>
                  <Col md={12}>
                    <Heading label="Social Link"
                      customClasses="SocialLinkMarginTop"
                      variant="heading8" />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="socialLinks.facebook" label="facebook" placeholder="Enter facebook link..."
                    />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="socialLinks.twitter" label="twitter" placeholder="Enter twitter link..."
                    />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="socialLinks.instagram" label="instagram" placeholder="Enter instagram link..."
                    />
                  </Col>
                  <Col xl={6} lg={12}>
                    <InputField control={control} customClass="ChangeInputFieldSize" name="socialLinks.linkedin" label="linkedin" placeholder="Enter linkedin link..."
                    />
                  </Col>
                  <Col md={12}>
                    <div className="text-right mt-4">
                      <Button
                        color="black"
                        variant="transparent"
                        label="Cancel"
                        customClasses="ChangeCancelButtonColor"
                        onClick={onCancel}
                      />
                      <Button
                        label={user?.business?.status !== BusinessStatus.active ? "Save & Continue" : "Save"}
                        variant="filled"
                        color="secondary"
                        customClasses="ChangeSaveButtonSize"
                        type="submit"
                      />
                    </div>
                  </Col>
                </Row>
              </form>
            </Col>
          </Row>
          {
            status === 'pending' ?
              <UploadLoader text="Updating" />
              : ''
          }
          <CommonModal
            show={showWelcomeModal}
            setShow={setShowWelcomeModal}
            completeProfileModal={true}
            size='w-600'
            Component={
              <div className={`${Styles.welcomeBox}`}>
                <div className={`${Styles.TopHeadBanner}`} style = {{backgroundImage: `url(${welcomeBannerImgUrl})`}}>
                  <h2 className={`text-white f40 graphik-medium`}>Welcome to {domainConfig.brandName}!</h2>
                  <span className={Styles.crossIcon} onClick={() => setShowWelcomeModal(false)} ><RxCross2 /></span>
                </div>
                <div className={`${Styles.welcomeInnerBox}`}>
                  <p className={`my-4 mx-3 f20 graphik-reg`}>
                    Please finish your profile and set up your business information to unlock full access to the platform.
                  </p>
                  <Button
                    label="Complete Profile"
                    size="large"
                    variant="filled"
                    color="primary"
                    customClasses="ChangeSaveButtonSize"
                    type="button"
                    onClick={() => setShowWelcomeModal(false)}
                  />
                </div>
              </div>
            }
          />
        </Container>
      ) : null}
    </>
  );
};

export default ProfileSetting;