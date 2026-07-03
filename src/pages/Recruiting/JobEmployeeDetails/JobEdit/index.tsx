import { lazy, useState } from "react";
import { useSelector } from "react-redux";
import { Form, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import cloneDeep from "lodash/cloneDeep";
import isEqual from "lodash/isEqual";
import { ILocation } from "src/types/global";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import QuillEditorComponent from "src/components/QuillEditorComponent";
const LocationField = lazy(() => import("src/components/common/Form/LocationField"));
import Button from 'src/components/common/Button'

const JobEdit = ({ jobDetail, submitHandler }) => {
  const { departments, salary_frequency, job_type } = useSelector(
    (state: any) => state.global
  );
  const {
    jobEdit: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
  } = useRecruitment(null);
  const [selectedDepartment, setSelectedDepartment] = useState([]);
  const [selectedSalaryRate, setSelectedSalaryRate] = useState([]);
  const [selectedJobType, setSelectedJobType] = useState([]);
  const [location, setLocation] = useState<ILocation>({
    type: "Point",
    coordinates: [0, 0],
    formattedAddress: jobDetail?.location,
    street: "",
    zipcode: "",
    city: "",
    state: "",
    country: "",
  });
  const editorContent = watch("jobDescription");
  const onEditorStateChange = (editorState) => {
    setValue("jobDescription", editorState);
    clearErrors("jobDescription");
  };
  const dropdownOnChange = (selectedOption, type) => {
    if (type == "department") {
      setSelectedDepartment(selectedOption);
      setValue("department", selectedOption?._id);
      clearErrors("department");
    } else if (type == "salaryRate") {
      setSelectedSalaryRate(selectedOption);
      setValue("salaryRate", selectedOption?._id);
      clearErrors("salaryRate");
    } else if (type == "jobType") {
      setSelectedJobType(selectedOption);
    }
  };
  const onSubmit = (data) => {
    if (data) {
      const payload = cloneDeep(data);
      if (isEqual(payload, jobDetail)) {
        toast.error("Please update any field for save changes");
      }
      data["salary"] = String(data?.salary);
      submitHandler(data);
    }
  };
  return (
    <Form
      className={`needs-validation editJobForm mt-4`}
      onSubmit={handleSubmit((data) => onSubmit(data))}
    >
      <div className="employee_details">
        <table>
          <tr className="employee_description_tr">
            <td className="employee_description">Job Title</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <InputField
                  control={control}
                  type="text"
                  name="jobTitle"
                  placeholder="Job Title"
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Department</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <SelectOne
                  value={selectedDepartment}
                  options={departments}
                  variant="withoutOutLine"
                  placeholder={
                    jobDetail?.department
                      ? jobDetail?.department
                      : "Select Department"
                  }
                  getOptionLabel={(option) => option.title}
                  getOptionValue={(option) => option.title}
                  onChange={(e: any) => dropdownOnChange(e, "department")}
                  customClasses="changeTheFontSizeAndPadding"
                />
                <p className="c-secondary f16" id={`validation-schema-jobId`}>
                  {errors?.department ? "Please select a department" : ""}
                </p>
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Start Date</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <InputField
                  control={control}
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  name="startDate"
                  placeholder="Select start date"
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Location</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <LocationField
                  placeholder="Location"
                  showLabel={false}
                  haveMarginVertical={false}
                  locationObj={location}
                  setLocationObj={(place) => {
                    setValue("location", place?.formattedAddress);
                    setLocation(place);
                    clearErrors("location");
                  }}
                />
                {errors.location && (
                  <p className="error-msg">
                    <Form.Control.Feedback type="invalid">
                      Please select a job location
                    </Form.Control.Feedback>
                  </p>
                )}
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Salary</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <InputField
                  control={control}
                  type="number"
                  name="salary"
                  placeholder="Enter Salary"
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Salary rate</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <SelectOne
                  value={selectedSalaryRate}
                  options={salary_frequency}
                  placeholder={
                    jobDetail?.salaryRate
                      ? jobDetail?.salaryRate
                      : "Select salary rate"
                  }
                  variant="withoutOutLine"
                  getOptionLabel={(option) => option.name}
                  getOptionValue={(option) => option.name}
                  onChange={(e: any) => dropdownOnChange(e, "salaryRate")}
                  customClasses="changeTheFontSizeAndPadding"
                />
                <p className="c-secondary f16" id={`validation-schema-jobId`}>
                  {errors?.salaryRate ? " Please select a salary rate" : ""}
                </p>
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Job Openings</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <InputField
                  control={control}
                  type="number"
                  name="openings"
                  placeholder="Job Openings"
                  haveMarginVertical={false}
                  color="transparent"
                  min="1"
                  varaint="square"
                />
              </Form.Group>
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Job Type</td>
            <td className="__employee__">
              <Form.Group as={Col} md="12">
                <SelectOne
                  value={selectedJobType}
                  options={job_type}
                  variant="withoutOutLine"
                  placeholder={
                    jobDetail?.jobType ? jobDetail?.jobType : "Select job type"
                  }
                  getOptionLabel={(option) => option.name}
                  getOptionValue={(option) => option.name}
                  onChange={(e: any) => dropdownOnChange(e, "jobType")}
                  customClasses="changeTheFontSizeAndPadding"
                />
                <p className="c-secondary f16" id={`validation-schema-jobId`}>
                  {errors?.jobType ? " Please select a job type" : ""}
                </p>
              </Form.Group>
            </td>
          </tr>
        </table>
      </div>
      <div className="job_job_decription_cont">
        <div className="job_job_decription">Job Description</div>
        <div className="__employee__det">
          <Form.Group as={Col} md="12">
            <QuillEditorComponent
              defaultValue={jobDetail?.jobDescription}
              value={editorContent}
              setValue={onEditorStateChange}
              placeholder={""}
              customClass="addFontsizeAndColor"
            />
            {errors.jobDescription && (
              <p className="error-message f16 c-secondary">
                Job Description is required
              </p>
            )}
          </Form.Group>
        </div>
      </div>
      <Button
        variant="filled"
        label="Save Changes"
        color="primary"
        size="medium"
        type="submit"
        customClasses="adjustTheJobsSaveChnagesBtnHeightWidth"
      />
    </Form>
  );
};

export default JobEdit;
