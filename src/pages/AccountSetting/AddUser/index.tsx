import { Row, Col, Container } from "react-bootstrap";
import { lazy, useEffect, useState } from "react";
import Button from "../../../components/common/Button";
import { useProfile } from "src/hooks/form/useProfile";
import Heading from 'src/components/common/Heading';
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const PhoneNumberField = lazy(() => import("src/components/common/Form/PhoneNumberField"));
const ControlledRadioGroup = lazy(() => import("src/components/common/Form/ControlledRadioGroup"));
import { IUser } from "src/types/auth";
import { ILocation } from "src/types/global";
import { booleanChk, genderArr } from "src/constants/user";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import { toast } from "react-toastify";
import { useDepartment } from "src/hooks/form/useDepartment";
import { useRole } from "src/hooks/form/useRoles";
import { Ethnicity_Codes_Array, jobLevel_Enums_Array } from "src/enums/user";
import { useAuth } from "src/hooks/useAuth";
import SelectCustom from "src/components/common/Form/SelectCustom";
import ControlledLocationField from "src/components/common/Form/ControlledLocationFIeld";
import UserListSelect from "src/components/UserListSelect";
import { useNavigate } from "react-router-dom";

const AddUser = () => {
  const {
    addForm: {
      control,
      handleSubmit,
      watch,
      setValue,
      formState: {
        errors
      }
    },
    addProfileByAdmin,
    store: { status }
  } = useProfile(null);


  const { getRoles, store: { roles } } = useRole(null)
  const { getDepartments, addDepartment, store: { departments } } = useDepartment(null)
  const { permission, ThemeSettings } = useAuth();
  const isSupervisorRequired = ThemeSettings?.onboarding?.isSupervisorRequired;
  const showEmployeeFields =
    ThemeSettings?.themeSetting?.showEmployeeFields ??
    ThemeSettings?.onboarding?.showEmployeeFields ??
    true;
  const navigate = useNavigate();

  const genderValue = watch("gender");
  const customGender = watch("customGender");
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

  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedEthnicity, setSelectedEthnicity] = useState(null);
  const [JobLevel, setJobLevel] = useState(null);
  const [selectedSupervisor, setSelectedSupervisor] = useState([])

  const onSubmit = (data: IUser) => {
    if (!selectedRole?._id) return toast.error("Select Role")
    if (!selectedDepartment?._id) return toast.error(`Select ${ThemeSettings?.onboarding?.departmentKey || 'Department'}`)
    if (isSupervisorRequired && !selectedSupervisor.length) return toast.error("Select Supervisor")
    if (locationInpVal !== undefined && locationInpVal !== location.formattedAddress) return null
    data.location = location
    data.roleId = selectedRole?._id
    data.departmentId = selectedDepartment?._id
    if (isSupervisorRequired && selectedSupervisor[0]?._id) {
      data.supervisorId = selectedSupervisor[0]._id
    }
    if (selectedEthnicity?._id) {
      data.ethnicity = selectedEthnicity?._id
    }
    if (JobLevel?._id) {
      data.jobLevel = JobLevel?._id
    }
    if (genderValue === "Custom") {
      data['gender'] = customGender
    }
    delete (data as any).customGender
    addProfileByAdmin(data).then(() => {
    })
  };

  useEffect(() => {
    getRoles()
    getDepartments()
  }, [])

  const departmentOnChange = (selectedOption) => {
    setSelectedDepartment(selectedOption);
  };


  const onSaveOption = (option: string) => {
    const data = { title: option };
    addDepartment(data);
  };


  const onCancel = () => {
    navigate('/setting/manage-users')
  }

  return (
    <>
      <Container>
        <Row>
          <Col md={9}>
            <Heading label="Add User" variant="heading2" />

            <form onSubmit={handleSubmit(onSubmit)}>
              <Row>
                <Col md={6}>
                  <InputField control={control} name="firstName" label="First Name *" placeholder="Enter first name here.." />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="lastName" label="Last Name *" placeholder="Enter last name here.." />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="email" name="email" label="Email *" placeholder="Enter email here.." />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="employeeId" label="User ID" placeholder="Enter user id here.." />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="date" name="dateOfBirth" label="Date Of Birth" />
                </Col>
                <Col md={6}>
                  <PhoneNumberField label="Phone Number" name="phoneNumber" control={control} errorMessage={errors?.phoneNumber?.message.toString() || ""} />
                </Col>
                <Col md={6}>
                  <ControlledLocationField
                    locationObj={location}
                    setLocationObj={setLocation}
                    control={control}
                    name="location"
                    value={locationInpVal}
                    setValue={setValue}
                  />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="position" label={`${ThemeSettings?.onboarding?.jobTitleKey || 'Job Title'} *`} placeholder="Enter job title here.." />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="website" label="Website" placeholder="Enter website here.." />
                </Col>
                {
                  showEmployeeFields && (
                    <>
                      <Col md={6}>
                        <InputField
                          control={control}
                          type="number"
                          name="tenure"
                          label="Tenure"
                          placeholder="Enter tenure here.."
                          step=".01"
                        />
                      </Col>
                      <Col md={6}>
                        <InputField control={control} type="number" name="salary" label="salary" placeholder="Enter salary here.." />
                      </Col>
                    </>
                  )
                }
                <Col md={6}>
                  <ControlledRadioGroup control={control} name="gender" label="Gender"
                    options={genderArr}
                  />
                  {genderValue == '' || genderValue == undefined || genderValue === "Male" || genderValue === "Female" ? (
                    ""
                  ) : (
                    <InputField control={control} name="customGender" placeholder="Enter gender..."
                    />
                  )}
                </Col>
                <Col md={6} className="my-2">
                  {
                    roles?.length ?
                    <>
                    <label className="pb-2 f16" htmlFor="labelSelect"> Select Role * </label>
                      <SelectOne
                        value={selectedRole}
                        // @ts-ignore have to resolve
                        options={roles}
                        onChange={(e) => setSelectedRole(e)}
                        variant="squared"
                        placeholder="Select Role"
                      />
                    </>
                      : ''
                  }
                </Col>
                <Col md={6} className="my-2">
                  {
                    Ethnicity_Codes_Array?.length ?
                    <>
                      <label className="pb-2 f16" htmlFor="labelSelect"> Select Ethnicity</label>
                      <SelectOne
                        value={selectedEthnicity}
                        options={Ethnicity_Codes_Array}
                        onChange={(e) => setSelectedEthnicity(e)}
                        variant="squared"
                        placeholder="Select Ethnicity"
                      />
                    </>
                      : ''
                  }
                </Col>
                <Col md={6} className="my-2">
                  <label className="pb-2 f16" htmlFor="labelSelect"> Select {ThemeSettings?.onboarding?.departmentKey || 'Department'} * </label>
                  <SelectCustom
                    value={selectedDepartment}
                    options={departments}
                    onChange={(e: any) => departmentOnChange(e)}
                    saveOption={(e: any) => onSaveOption(e)}
                    variant="squared"
                    placeholder={`Select ${ThemeSettings?.onboarding?.departmentKey || 'Department'}`}
                    addable={true}
                    customClass="addJobSelectField"
                  />
                </Col>

                <Col md={6}>
                  <ControlledRadioGroup
                    control={control}
                    name="disability"
                    label="Disability"
                    options={booleanChk}
                  />
                </Col>
                {
                  showEmployeeFields && (
                    <Col md={6}>
                      <InputField control={control} type="date" name="hireDate" label="Hire Date" />
                    </Col>
                  )
                }

                {isSupervisorRequired && (
                  <Col md={6}>
                    <UserListSelect
                      selectedUsers={selectedSupervisor}
                      setSelectedUsers={setSelectedSupervisor}
                      multiple={false}
                      label="Supervisor *"
                      varaint="squared"
                    />
                  </Col>
                )}

                {
                  permission['userPerformanceReview'] && showEmployeeFields ?
                    <>
                      <Col md={6} className="my-2">
                        {
                          jobLevel_Enums_Array?.length &&
                          <SelectOne
                            value={JobLevel}
                            options={jobLevel_Enums_Array}
                            onChange={(e) => setJobLevel(e)}
                            variant="squared"
                            label="Select Job Level"
                            placeholder="Select Job Level"
                          />
                        }
                      </Col>
                      <Col md={6}>
                        <InputField
                          control={control}
                          type="number"
                          name="satisfactionLevel"
                          label="Satisfaction Level"
                          placeholder="Enter Satisfaction Level here.."
                          step=".01"
                        />
                      </Col>
                      <Col md={6}>
                        <InputField
                          control={control}
                          type="number"
                          name="performanceLevel"
                          label="Performance Level"
                          placeholder="Enter Performance Level here.."
                          step=".01"
                        />
                      </Col>
                      <Col md={6}>
                        <InputField
                          control={control}
                          type="number"
                          name="enpsRating"
                          label="eNPS Rating"
                          placeholder="Enter eNPS Rating here.."
                          step=".01"
                        />
                      </Col>
                    </>
                    :
                    ''
                }



                <Col md={12} className="mt-2">
                  <Heading label="Social Link" />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="socialLinks.facebook" label="facebook" placeholder="Enter facebook link here..."
                  />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="socialLinks.twitter" label="twitter" placeholder="Enter twitter link here..."
                  />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="socialLinks.instagram" label="instagram" placeholder="Enter instagram link here..."
                  />
                </Col>
                <Col md={6}>
                  <InputField control={control} name="socialLinks.linkedin" label="linkedin" placeholder="Enter linkedin link here..."
                  />
                </Col>
                <Col md={12}>
                  <div className="text-right">
                    <Button
                      type="button"
                      color="black"
                      variant="transparent"
                      label="Cancel"
                      onClick={onCancel}
                    />
                    <Button
                      label="Save"
                      variant="filled"
                      color="secondary"
                      type="submit"
                      isLoading={status === 'pending' ? true : false}
                    />
                  </div>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default AddUser;
