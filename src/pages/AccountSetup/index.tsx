import { lazy, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const PhoneNumberField = lazy(() => import("src/components/common/Form/PhoneNumberField"));
import Heading from 'src/components/common/Heading';
import { useProfile } from "src/hooks/form/useProfile";
import { useRole } from "src/hooks/form/useRoles";
import { IRole, IUser } from "src/types/auth";
import { ILocation } from "src/types/global";
import './accSetup.css';
import { toast } from 'react-toastify';
import ControlledLocationField from "src/components/common/Form/ControlledLocationFIeld";
const TooltipCustom = lazy(() => import("src/components/common/TooltipCustom"));

const AccountSetup = () => {
  const {
    accAddByInvLink_form: {
      control,
      handleSubmit,
      formState: {
        errors
      },
      setValue,
      watch
    },
    store: { profileByHash },
    addProfile,
    getBusinessByHash,
  } = useProfile(null);

  const [params] = useSearchParams();
  const hash = params.get("hash");
  const navigate = useNavigate();
  const locationInpVal = watch("location");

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

  const { getRolesByBusinessId, store: { roles } } = useRole(null)

  const onSubmit = (data: IUser) => {
    delete data.confirmPassword;
    if(!location.formattedAddress) return null
    if (data?.email !== profileByHash.email) return toast.error("Email cant be changed")
    const adminRol = roles?.find((role: IRole) => role?.code === 'ADMIN')
    data.location = location;
    data.businessId = profileByHash?.businessId
    // @ts-ignore  //have to remove this as its getting in this way from backend
    data.roleId = profileByHash?.role?._id || adminRol?._id
    addProfile(data);
  };

  useEffect(() => {
    getBusinessByHash(hash);
  }, [hash]);


  useEffect(() => {
    if (!profileByHash?.businessId) return;
    getRolesByBusinessId(profileByHash?.businessId)
  }, [profileByHash])




  return (
    <div className="p-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Row className="p-4 accountSetupContainer">
          <Col md={12}>
            <Heading
              label="Account Setup"
              variant="heading1"
              customClasses="text-center my-2"
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField control={control} name="firstName" label="First Name *" />
          </Col>
          <Col md={12} lg={6}>
            <InputField control={control} name="lastName" label="Last Name *" />
          </Col>
          <Col md={12} lg={6}>
            <InputField
              control={control}
              type="email"
              name="email"
              label="Email *"
              disabled={true}
            />
          </Col>
          <Col md={12} lg={6}>
            <PhoneNumberField name="phoneNumber" label='Phone Number *' control={control} errorMessage={errors?.phoneNumber?.message.toString()} />
          </Col>
          <Col md={12} lg={6} className="my-2">
            <label className="w-100">
              <span>Password *</span>
              <span>
                <TooltipCustom
                  content={
                    <div>
                      <p>Must contain at least 12 characters</p>
                      <p>Must contain an upper case and lower case alphabet</p>
                      <p>Must contain at least one number </p>
                      <p>Must contain at least one special character</p>
                    </div>
                  }
                  key="objective-tooltip-1"
                />
              </span>
            </label>
            <InputField
              control={control}
              type="password"
              name="password"
              customClass="m-0"
            />

          </Col>
          <Col md={12} lg={6}>
            <InputField
              control={control}
              type="password"
              name="confirmPassword"
              label="Confirm Password *"
            />
          </Col>
          <Col md={12} lg={6}>
            <ControlledLocationField
              locationObj={location}
              setLocationObj={setLocation}
              label="Location * "
              control={control}
              name="location"
              value={locationInpVal}
              setValue={setValue}
            />
          </Col>
          <Col md={12} lg={6}>
            <InputField control={control} name="position" label="Position  *" />
          </Col>
          <Col md={12}>
            <div className="dflexCenter justify-content-end mt-4 gap-3">
              <Button
                label="Register"
                variant="filled"
                color="secondary"
                type="submit"
              />
            </div>
            <div className="text-right mt-3">
              <span
                onClick={() => navigate('/auth/login')}
                className="c-primary cursor-pointer onhover-c-secondary"
              >
                Already have an account?
              </span>
            </div>
          </Col>
        </Row>
      </form>
    </div>
  );
};

export default AccountSetup;
