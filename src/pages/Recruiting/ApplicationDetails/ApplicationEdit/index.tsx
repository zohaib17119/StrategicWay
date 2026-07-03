import { useState, useRef, lazy } from "react";
import { Form, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { ILocation } from "src/types/global";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const PhoneNumberField = lazy(() => import("src/components/common/Form/PhoneNumberField"));
import QuillEditorComponent from "src/components/QuillEditorComponent";
const LocationField = lazy(() => import("src/components/common/Form/LocationField"));
import Button from 'src/components/common/Button'
import "./ApplicationEdit.css";

const ApplicationEdit = ({ candidateApplicationDetail, submitHandler }) => {
  const {
    candidateApplicationEdit: {
      control,
      handleSubmit,
      watch,
      setValue,
      clearErrors,
      formState: { errors },
    },
  } = useRecruitment(null);
  const resumeFile = useRef(null);
  const coverLetterFile = useRef(null);
  let applicationStatus = [
    {
      _id: 1,
      title: "Applied",
    },
    {
      _id: 2,
      title: "Potential Candidate",
    },
    {
      _id: 3,
      title: "Interviewed",
    },
    {
      _id: 4,
      title: "Hired",
    },
    {
      _id: 5,
      title: "Rejected",
    },
  ];
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState(null);
  const [selectedApplicationStatus, setSelectedApplicationStatus] = useState(
    []
  );
  const [location, setLocation] = useState<ILocation>(
    candidateApplicationDetail?.location
  );
  const editorContent = watch("coverLetter");
  const uploadDocument = (event, type) => {
    event.preventDefault();
    if (type == "resume") {
      resumeFile.current.click();
    } else if (type == "coverLetter") {
      coverLetterFile.current.click();
    }
  };
  const dropdownOnChange = (selectedOption, type) => {
    if (type == "status") {
      setSelectedApplicationStatus(selectedOption);
      setValue("status", selectedOption?.title);
      clearErrors("status");
    }
  };
  const handleChange = (event, type) => {
    const fileUploaded = event.target.files[0];
    if (type == "resume") {
      setResume(fileUploaded);
    } else if (type == "coverLetter") {
      setCoverLetter(fileUploaded);
      setValue("coverLetter", "coverLetter");
    }
  };
  const onEditorStateChange = (editorState) => {
    setValue("coverLetter", editorState);
    clearErrors("coverLetter");
  };
  const onSubmit = (data) => {
    if (data) {
      if (data == null && resume == null)
        return toast.error("Please update any field for save changes");
      let payload = { ...data };
      payload["location"] = location;
      submitHandler(payload, resume, coverLetter);
    }
  };
  return (
    <Form
      className={`needs-validation editJobApplicationForm mt-4`}
      onSubmit={handleSubmit(async (data) => await onSubmit(data))}
    >
      <div className="applicantJobEditDetailsTable">
        <div className="candidateDetails">
          <table>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Applicant Name</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="text"
                    name="applicantName"
                    placeholder="Applicant Name"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Email</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="email"
                    name="email"
                    placeholder="Email"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Location</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  <LocationField
                    placeholder="Location"
                    showLabel={false}
                    haveMarginVertical={false}
                    locationObj={location}
                    setLocationObj={(place) => {
                      const event = {
                        target: {
                          value: place,
                          name: "location",
                        },
                      };
                      setLocation(place);
                      setValue("location", place?.formattedAddress);
                    }}
                  />
                  <p
                    className="c-secondary f16"
                    id={`validation-schema-location`}
                  >
                    {errors?.location ? "Please enter a location" : ""}
                  </p>
                </Form.Group>
              </td>
            </tr>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Phone Number</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  <PhoneNumberField
                    name="phoneNumber"
                    control={control}
                    haveMarginVertical={false}
                    showLabel={false}
                  />
                  <p
                    className="c-secondary f16"
                    id={`validation-schema-phoneNumber`}
                  >
                    {errors?.phoneNumber ? "Please enter phone number" : ""}
                  </p>
                  <Form.Control.Feedback type="invalid">
                    Please enter phone number
                  </Form.Control.Feedback>
                </Form.Group>
              </td>
            </tr>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Status</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  <SelectOne
                    value={selectedApplicationStatus}
                    options={applicationStatus}
                    placeholder={
                      candidateApplicationDetail?.status
                        ? candidateApplicationDetail?.status
                        : "Select Application Status"
                    }
                    variant="squared"
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.name}
                    onChange={(e: any) => dropdownOnChange(e, "status")}
                  />
                  <p className="c-secondary f16" id={`validation-schema-jobId`}>
                    {errors?.status ? "Please select a status" : ""}
                  </p>
                </Form.Group>
              </td>
            </tr>
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Cover Letter</td>
              <td className="__candidateEntities__">
                <Form.Group as={Col} md="12">
                  {String(candidateApplicationDetail?.coverLetter)?.includes(
                    "https"
                  ) ? (
                    <>
                      <Button
                        variant="outlined"
                        label={
                          coverLetter !== null
                            ? `${String(coverLetter?.name)?.slice(0, 15)}...`
                            : `${String(
                                candidateApplicationDetail?.coverLetter
                              )?.slice(0, 15)}...`
                        }
                        color="primary"
                        size="medium"
                        type="button"
                        customClasses="documentSubmission"
                        onClick={(e) => uploadDocument(e, "coverLetter")}
                      />
                      <Form.Control
                        type="file"
                        ref={coverLetterFile}
                        name="coverLetter"
                        className="d-none"
                        accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={(e) => handleChange(e, "coverLetter")}
                      />
                    </>
                  ) : (
                    <>
                      <QuillEditorComponent
                        value={editorContent}
                        setValue={onEditorStateChange}
                        placeholder={"Cover Letter"}
                        customClass="addFontsizeAndColor"
                      />
                      <p
                        className="c-secondary f16"
                        id={`validation-schema-coverLetter`}
                      >
                        {errors?.coverLetter ? "Please enter cover letter" : ""}
                      </p>
                    </>
                  )}
                </Form.Group>
              </td>
            </tr>
            {/* <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Cover Letter</td>
              <td className="__candidateEntities__">
                <Button
                  variant="outlined"
                  label={
                    "Coverletter.pdf"
                  }
                  color="primary"
                  size="medium"
                  type="button"
                  customClasses="documentSubmission"
                  onClick={(e) => uploadDocument(e, "resume")}
                />
                <Form.Control
                  type="file"
                  ref={resumeFile}
                  name="resume"
                  className="d-none"
                  accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => handleChange(e, "resume")}
                />
              </td>
            </tr> */}
            <tr className="candidateDescriptionTbaleRow">
              <td className="candidateDescription">Resume</td>
              <td className="__candidateEntities__">
                <Button
                  variant="outlined"
                  label={
                    resume !== null
                      ? `${String(resume?.name)?.slice(0, 15)}...`
                      : `${String(candidateApplicationDetail?.resume)?.slice(
                          0,
                          15
                        )}...`
                  }
                  color="primary"
                  size="medium"
                  type="button"
                  customClasses="documentSubmission"
                  onClick={(e) => uploadDocument(e, "resume")}
                />
                <Form.Control
                  type="file"
                  ref={resumeFile}
                  name="resume"
                  className="d-none"
                  accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => handleChange(e, "resume")}
                />
              </td>
            </tr>
          </table>
        </div>
      </div>
      <Button
        variant="filled"
        label="Save Changes"
        color="primary"
        size="medium"
        type="submit"
        customClasses="adjustTheJobsSaveChnagesBtnHeightWidth mt-5 ms-4"
      />
    </Form>
  );
};

export default ApplicationEdit;
