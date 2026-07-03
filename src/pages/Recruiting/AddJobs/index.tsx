import { useState, useEffect, useLayoutEffect, lazy } from "react";
import { useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { Col, Row, Form } from "react-bootstrap";
import { ILocation } from "src/types/global";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const LocationField = lazy(() => import("src/components/common/Form/LocationField"));
import ControlledCheckboxGroup from "src/components/common/Form/ControlledCheckboxGroup";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import {
  getDepartments,
  saveDepartments,
  salaryFrequencyFetchAction,
  saveSalaryFrequency,
  jobTypeFetchAction,
  saveJobType,
} from "src/store/apps/global";
import {
  openJobSkillsAction,
  saveJobScreenData,
} from "src/store/apps/recruitment";
import Loading from "src/components/Loading";
import QuillEditorComponent from "src/components/QuillEditorComponent";
import SelectCustom from "src/components/common/Form/SelectCustom";
import "./Jobs.css";

let regexForRemovingHTMLElements = /(<([^>]+)>)/gi;

const index = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const routerLocation = useLocation();
  const robiJobData = routerLocation.state;

  const {
    jobAdd: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
    addNewJobSkill,
    addNewJobApplication,
    store: { jobSkills },
  } = useRecruitment(null);
  const store = useSelector((state: any) => state.recruitment);
  const { departments, skills, salary_frequency, job_type } = useSelector(
    (state: any) => state.global
  );
  const [askApplicantFor, setAskApplicantFor] = useState([
    {
      id: 1,
      label: "Name",
      value: "name",
      name: "Name",
      required: true,
    },
    {
      id: 2,
      label: "Email",
      value: "email",
      name: "Email",
      required: true,
    },
    {
      id: 3,
      label: "Phone Number",
      value: "phoneNumber",
      name: "PhoneNumber",
      required: true,
    },
    {
      id: 4,
      label: "Home Addresses",
      value: "homeAddresses",
      name: "HomeAddress",
      required: false,
    },
    {
      id: 5,
      label: "Resume",
      value: "resume",
      name: "Resume",
      required: true,
    },
    {
      id: 6,
      label: "Cover Letter",
      value: "coverLetter",
      name: "CoverLetter",
      required: true,
    },
    {
      id: 7,
      label: "Portfolio Link",
      value: "portfolioLink",
      name: "PortfolioLink",
      required: false,
    },
    {
      id: 8,
      label: "Application Source",
      value: "applicationSource",
      name: "ApplicationSource",
      required: false,
    },
  ]);
  const {
    fields: applicationQuestionsFields,
    append: applicationQuestionsAppend,
    remove: applicationQuestionsRemove,
  } = useFieldArray({
    name: "applicationQuestions",
    control,
  });
  const {
    fields: interviewQuestionsFields,
    append: interviewQuestionsAppend,
    remove: interviewQuestionsRemove,
  } = useFieldArray({
    name: "interviewQuestions",
    control,
  });
  const [selectedDepartment, setSelectedDepartment] = useState(
    store?.jobScreenData !== null
      ? [
          {
            value: store?.jobScreenData?.department,
            label: store?.jobScreenData?.department,
            title: store?.jobScreenData?.department,
          },
        ]
      : []
  );
  const [selectedSkills, setSelectedSkills] = useState(
    store?.jobScreenData !== null ? store?.jobScreenData?.skills : []
  );
  const [jobType, setJobType] = useState(
    store?.jobScreenData !== null
      ? [
          {
            label: store?.jobScreenData?.jobType,
            value: store?.jobScreenData?.jobType,
            name: store?.jobScreenData?.jobType,
            title: store?.jobScreenData?.jobType,
          },
        ]
      : []
  );
  const [salaryRate, setSalaryRate] = useState(
    store?.jobScreenData !== null
      ? [
          {
            label: store?.jobScreenData?.salaryRate,
            value: store?.jobScreenData?.salaryRate,
            name: store?.jobScreenData?.salaryRate,
            title: store?.jobScreenData?.salaryRate,
          },
        ]
      : []
  );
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
  const editorContent = watch("jobDescription");
  const onEditorStateChange = (editorState) => {
    setValue("jobDescription", editorState);
    clearErrors("jobDescription");
  };
  const departmentOnChange = (selectedOption) => {
    setSelectedDepartment(selectedOption);
    setValue("department", selectedOption?.label);
    clearErrors("department");
  };
  const skillsOnChange = (selectedOption) => {
    setSelectedSkills(selectedOption);
    setValue("skills", selectedOption);
    clearErrors("skills");
  };
  const onSaveOption = (option, ofType) => {
    if (ofType == "department") {
      let payload = { title: option };
      dispatch(saveDepartments(payload));
    } else if (ofType == "skills") {
      let payload = { name: [option] };
      addNewJobSkill(payload);
    } else if (ofType == "jobType") {
      let payload = { name: option };
      dispatch(saveJobType(payload));
    } else if (ofType == "salaryRate") {
      let payload = { name: option };
      dispatch(saveSalaryFrequency(payload));
    }
  };
  const onSubmit = async (data) => {
    if (data) {
      let applicationQuestions = [];
      let interviewQuestions = [];
      let resultApplicationQuestions = data?.applicationQuestions?.map(
        (question, i) => {
          applicationQuestions.push(question?.question);
        }
      );
      let resultInterviewQuestions = data?.interviewQuestions?.map(
        (question, i) => {
          interviewQuestions.push(question?.question);
        }
      );
      await Promise.all([
        resultApplicationQuestions,
        resultInterviewQuestions,
      ]);
      let payload = { ...data };
      payload["skills"] = payload?.skills?.map((skill) => skill?.label);
      payload["salary"] = String(payload?.salary);
      payload["jobDescription"] = data?.jobDescription.replace(
        regexForRemovingHTMLElements,
        ""
      );
      payload["applicationQuestions"] = {
        isNameRequired: payload?.Name == "true" ? true : false,

        isEmailRequired: payload?.Email == "true" ? true : false,

        isPhoneNumberRequired: payload?.PhoneNumber == "true" ? true : false,

        isHomeAddressRequired: payload?.HomeAddress == "true" ? true : false,

        isResumeRequired: payload?.Resume == "true" ? true : false,

        isCoverLetterRequired: payload?.CoverLetter == "true" ? true : false,

        isPortfolioLinkRequired:
          payload?.PortfolioLink == "true" ? true : false,

        isApplicationSourceRequired:
          payload?.ApplicationSource == "true" ? true : false,

        enteredQuestions: applicationQuestions,
      };
      payload["enteredInterviewQuestions"] = interviewQuestions;
      delete payload?.interviewQuestions;
      delete payload?.Name;
      delete payload?.Email;
      delete payload?.PhoneNumber;
      delete payload?.HomeAddress;
      delete payload?.Resume;
      delete payload?.CoverLetter;
      delete payload?.PortfolioLink;
      delete payload?.ApplicationSource;
      if (payload) {
        addNewJobApplication(payload);
        dispatch(saveJobScreenData(null));
      }
    }
  };
  const onPreview = (data) => {
    const currentSavedFormData = { ...data };
    dispatch(saveJobScreenData(currentSavedFormData));
    navigate("/recruiting/addjobs/jobpreview", {
      state: {
        jobTitle: data?.jobTitle,
        askApplicantFor: askApplicantFor,
        questionForApplication: data?.applicationQuestions,
        interviewQuestions: data?.interviewQuestions,
      },
    });
  };
  const getAndSaveDepartments = (departmentName) => {
    setValue("department", departmentName);
    const foundDepartment = departments.find((department : any) => String(department?.title).toLowerCase() === String(departmentName).toLowerCase());
    if (foundDepartment) {
      setSelectedDepartment([{...foundDepartment,value: foundDepartment?.title, label: foundDepartment?.title}]);
    } else {
      onSaveOption(departmentName, "department");
      setSelectedDepartment([{
        title: departmentName,
        label: departmentName,
        value: departmentName,
      }]);
    }
  }
  const getAndSaveJobType = (jobType) => {
    setValue("jobType", jobType);
    const foundJobType = job_type.find((job_Type : any) => String(job_Type?.name).toLowerCase() === String(jobType).toLowerCase());
    if (foundJobType) {
      setJobType([{...foundJobType,value: foundJobType?.name, label: foundJobType?.name, name: foundJobType?.name, title: foundJobType?.name }]);
    } else {
      onSaveOption(jobType, "jobType");
      setJobType([{
        title: jobType,
        label: jobType,
        value: jobType,
        name: jobType
      }]);
    }
  }
  const getAndSaveSalaryType = (salaryType) => {
    setValue("salaryRate", salaryType);
    const foundSalaryType = salary_frequency.find((salaryFrequency : any) => String(salaryFrequency?.name).toLowerCase() === String(salaryType).toLowerCase());
    if (foundSalaryType) {
      setSalaryRate([{...foundSalaryType, value: foundSalaryType?.name, label: foundSalaryType?.name, title: foundSalaryType?.name, name: foundSalaryType?.name}]);
    } else {
      onSaveOption(salaryType, "salaryRate");
      setSalaryRate([{
        title: salaryType,
        label: salaryType,
        value: salaryType,
        name: salaryType
      }]);
    }
  }
  const getAndSaveSkills = async (skills: string[]) => {
    let foundMatches: any[] = [];
    let notFoundMatches: Set<string> = new Set();
  
    if (skills?.length) {
      for (const searchString of skills) {
        let found = false;
  
        // Check each skill in the jobSkills array
        for (const item of jobSkills) {
          // @ts-ignore
          if (item?.name?.toLowerCase() === searchString.toLowerCase()) {
            found = true;
  
            // Avoid duplicates in foundMatches
            // @ts-ignore
            if (!foundMatches.some(match => match.value === item._id)) {
              foundMatches.push({
                // @ts-ignore
                value: item._id,
                label: searchString,
                title: searchString,
                name: searchString,
              });
            }
            break; // Exit loop once the match is found
          }
        }
  
        // If the skill was not found, add it to notFoundMatches
        if (!found) {
          notFoundMatches.add(searchString);
        }
      }
    }
  
    // If notFoundMatches has any skills, save them and add to foundMatches
    if (notFoundMatches.size > 0) {
      const savePromises = Array.from(notFoundMatches).map(async (skill) => {
        // Save the skill (or perform other logic)
        onSaveOption(skill, "skills");
  
        // Add to foundMatches after saving
        foundMatches.push({
          value: skill, // Use the skill name as the value for newly saved items
          label: skill,
          title: skill,
          name: skill,
        });
      });
  
      // Await all saving operations
      await Promise.all(savePromises);
    }
  
    // Deduplicate skills before updating state
    const uniqueSkills = foundMatches.reduce((accumulator, current) => {
      if (!accumulator.find(item => item.name === current.name)) {
        accumulator.push(current);
      }
      return accumulator;
    }, []);
  
    // Handle found matches and set them in the state
    if (uniqueSkills.length > 0) {
      setValue("skills", uniqueSkills);
      setSelectedSkills(uniqueSkills);
      clearErrors("skills");
    } else {
      console.log("No matches found.");
    } 
  };
  
  
  
  useLayoutEffect(() => {
    dispatch(getDepartments(dispatch));
    dispatch(openJobSkillsAction(null));
    dispatch(salaryFrequencyFetchAction(dispatch));
    dispatch(jobTypeFetchAction(dispatch));
  }, []);
  useEffect(() => {
    register("jobDescription", { required: true });
  }, [register]);

  useEffect(() => {
    if (robiJobData) {
    if (robiJobData.department) getAndSaveDepartments(robiJobData.department);
    if (robiJobData.location) setLocation({
      type: "Point",
      coordinates: [0, 0],
      formattedAddress: robiJobData?.location,
      street: "",
      zipcode: "",
      city: "",
      state: "",
      country: "",
    });
    if (robiJobData.jobType) getAndSaveJobType(robiJobData.jobType);
    if (robiJobData.salaryRate) getAndSaveSalaryType(robiJobData.salaryRate);
    if (robiJobData.skills) getAndSaveSkills(robiJobData.skills);
    setValue("Name" , 'true');
    setValue("Email" , 'true');
    setValue("PhoneNumber", 'true');
    setValue("Resume" , 'true');
    setValue("CoverLetter" , 'true');
  }
}, [robiJobData]);
  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row className="w-100 px-5">
        <Col md={12}>
          <Heading
            label="Add a Job"
            variant="heading2"
            customClasses="graphik-medium mb-4"
          />
          <Form
            className="createJobsForm"
            onSubmit={handleSubmit(async (data) => await onSubmit(data))}
          >
            <Row>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Job Title</Form.Label>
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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Department</Form.Label>
                <SelectCustom
                  {...register("department", { required: true })}
                  value={selectedDepartment}
                  options={departments}
                  onChange={(e: any) => departmentOnChange(e)}
                  saveOption={(e: any) => onSaveOption(e, "department")}
                  variant="squared"
                  placeholder={"Select Department"}
                  addable={true}
                  customClass="addJobSelectField"
                />
                {errors.department && (
                  <p className="error-msg">
                    <Form.Control.Feedback type="invalid">
                      Please select a department
                    </Form.Control.Feedback>
                  </p>
                )}
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Skill</Form.Label>
                <SelectCustom
                  {...register("skills", { required: true })}
                  value={selectedSkills}
                  options={jobSkills}
                  onChange={(e: any) => skillsOnChange(e)}
                  saveOption={(e: any) => onSaveOption(e, "skills")}
                  variant="squared"
                  placeholder={"Select Skills"}
                  addable={true}
                  multiple={true}
                  customClass="addJobSelectField addjobsskills"
                />
                {errors.skills && (
                  <p className="error-msg">
                    <Form.Control.Feedback type="invalid">
                      Please select a skill
                    </Form.Control.Feedback>
                  </p>
                )}
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Location</Form.Label>
                <LocationField
                  placeholder="Job Location"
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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Start Date</Form.Label>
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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Job Type</Form.Label>
                <SelectCustom
                  {...register("jobType", { required: true })}
                  value={jobType}
                  options={job_type}
                  onChange={(e: any) => {
                    setValue("jobType", e?.label);
                    setJobType(e);
                    clearErrors("jobType");
                  }}
                  saveOption={(e: any) => onSaveOption(e, "jobType")}
                  variant="squared"
                  placeholder={"Select Job Type"}
                  addable={true}
                  customClass="addJobSelectField"
                />
                {errors.jobType && (
                  <p className="error-msg">
                    <Form.Control.Feedback type="invalid">
                      Please select a job type
                    </Form.Control.Feedback>
                  </p>
                )}
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Salary</Form.Label>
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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Salary Rate</Form.Label>
                <SelectCustom
                  {...register("salaryRate", { required: true })}
                  value={salaryRate}
                  options={salary_frequency}
                  onChange={(e: any) => {
                    setValue("salaryRate", e?.label);
                    setSalaryRate(e);
                    clearErrors("salaryRate");
                  }}
                  saveOption={(e: any) => onSaveOption(e, "salaryRate")}
                  variant="squared"
                  placeholder={"Select Salary Rate"}
                  addable={true}
                  customClass="addJobSelectField"
                />
                {errors.salaryRate && (
                  <p className="error-msg">
                    <Form.Control.Feedback type="invalid">
                      Please select a salary rate
                    </Form.Control.Feedback>
                  </p>
                )}
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="jobsFormTitles">Openings</Form.Label>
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
              <Form.Group as={Col} md="12" className="my-1">
                <Form.Label className="jobsFormTitles">
                  Job Description
                </Form.Label>
                <QuillEditorComponent
                  value={editorContent}
                  setValue={onEditorStateChange}
                  placeholder={""}
                  customClass="addjustThefontsizeOfDescription"
                />
                {errors.jobDescription && (
                  <p className="f16 c-secondary">Job Description is required</p>
                )}
                <Heading
                  label="Application Questions"
                  variant="heading4"
                  customClasses="mt-4  mb-4"
                />
                <Heading
                  label="Ask Applicant for..."
                  variant="heading4"
                  customClasses="mt-4 graphik-reg "
                />
              </Form.Group>

              <Form.Group as={Col} md="12" className="jobCreatorChecks">
                {askApplicantFor.map((option, index) => (
                  <div key={index + 1} className="checksWrapper">
                    <ControlledCheckboxGroup
                      control={control}
                      name={option?.name}
                      label={option?.label}
                      variant="borderLess"
                      options={askApplicantFor}
                    />
                  </div>
                ))}
              </Form.Group>
              <Form.Group as={Col} md="12" className="my-2">
                <Form.Label>Applicant Questions</Form.Label>
              </Form.Group>
              {applicationQuestionsFields?.map((field, index) => {
                return (
                  <Form.Group
                    as={Col}
                    md="12"
                    className="my-1 interviewQuests"
                    key={field.id}
                  >
                    <Row>
                      <Col md={2}>
                        <Form.Label className="roboto-med f16 mb-0">
                          Question {index + 1}
                        </Form.Label>
                      </Col>
                      <Col md={applicationQuestionsFields?.length > 0 ? 9 : 9}>
                        <Form.Control
                          type="text"
                          className="form-control p-1 jobsFormTitles"
                          name="openings"
                          {...register(
                            `applicationQuestions.${index}.question`,
                            {
                              required: true,
                            }
                          )}
                        />
                      </Col>
                      <Col md={applicationQuestionsFields?.length == 0 ? 1 : 1}>
                        <div
                          className="que_cancle"
                          onClick={() => applicationQuestionsRemove(index)}
                        >
                          <span className="cross que_cancle_btn">x</span>
                        </div>
                      </Col>
                    </Row>
                  </Form.Group>
                );
              })}
              <div
                className="add_application_question"
                onClick={(e) =>
                  applicationQuestionsAppend({
                    question: "",
                  })
                }
              >
                <p>Add Question +</p>
              </div>
              <Form.Group as={Col} md="12" className="my-2">
                <Form.Label>Interview Questions</Form.Label>
              </Form.Group>
              {interviewQuestionsFields?.map((field, index) => {
                return (
                  <Form.Group
                    as={Col}
                    md="12"
                    className="interviewQuests my-1"
                    key={field.id}
                  >
                    <Row>
                      <Col md={2}>
                        <Form.Label className="roboto-med f16 mb-0">
                          Question {index + 1}
                        </Form.Label>
                      </Col>
                      <Col md={applicationQuestionsFields?.length > 0 ? 9 : 9}>
                        <Form.Control
                          type="text"
                          className="form-control p-1 jobsFormTitles"
                          name="openings"
                          {...register(`interviewQuestions.${index}.question`, {
                            required: true,
                          })}
                        />
                      </Col>
                      <Col md={applicationQuestionsFields?.length == 0 ? 1 : 1}>
                        <div
                          className="que_cancle"
                          onClick={(e) => interviewQuestionsRemove(index)}
                        >
                          <span className="cross que_cancle_btn">x</span>
                        </div>
                      </Col>
                    </Row>
                  </Form.Group>
                );
              })}

              <div
                className="add_question"
                onClick={(e) =>
                  interviewQuestionsAppend({
                    question: "",
                  })
                }
              >
                <p>Add Question +</p>
              </div>
            </Row>
            <Row className="mt-5">
              <Col md={6} className="offset-md-6 text-right mb-3">
                <Button
                  variant="outlined"
                  color="grey"
                  label="Cancel"
                  size="medium"
                  type="reset"
                  onClick={() => navigate(-1)}
                />
                <Button
                  variant="filled"
                  label="Preview"
                  color="primary"
                  size="medium"
                  type="button"
                  onClick={handleSubmit(onPreview)}
                />
                <Button
                  variant="filled"
                  label="Save"
                  color="secondary"
                  size="medium"
                  type="submit"
                />
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </Loading>
  );
};

export default index;
