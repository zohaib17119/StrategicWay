import { useState, useRef, useLayoutEffect, useEffect, lazy } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Col, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import { HiOutlineBuildingOffice } from "react-icons/hi2";
import { AiOutlineClockCircle } from "react-icons/ai";
import { BiDetail } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "src/store";
import { openJobAssociatedWithUrlAction } from "src/store/apps/recruitment";
import { uploadToS3 } from "src/utils/s3";
import { ILocation } from "src/types/global";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const LocationField = lazy(() => import("src/components/common/Form/LocationField"));
import Loading from "src/components/Loading";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
import Styles from "./styles.module.scss";
import "./OpenJobApplication.css";
import SuccessfullyJopAppliedPopup from "src/components/SuccessfullyJopAppliedPopup";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import { CiCalendar, CiLocationOn } from "react-icons/ci";
import { domainConfig } from "src/hooks/useDomainConfig";

const OpenJobApplication = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { submitJobApplicationOpenForPublic } = useRecruitment(null);
  const navigate = useNavigate();
  const store = useSelector((state: any) => state.recruitment);
  const { openJobAssociatedWithUrl } = useSelector(
    (state: any) => state.recruitment
  );
  let jobApplicationForm = useRef<HTMLFormElement | null>(null);
  const resumeRef = useRef(null);
  const coverLetterRef = useRef(null);

  const [jobApplicationFromFields, setJobApplicationFromFields] =
    useState(null);
  const [showSuccessFullyJopAppliedPopup, setShowSuccessFullyJopAppliedPopup] =
    useState(false);
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState("idle");
  const [jobQuestions, setJobQuestions] = useState([]);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState(null);
  const [isUploadingCoverLetter, setIsUploadingCoverLetter] = useState(false);
  const [active, setActive] = useState("write");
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

  const uploadDocument = (event, type) => {
    event.preventDefault();
    if (type == "resume") {
      resumeRef.current.click();
    } else if (type == "coverLetter") {
      coverLetterRef.current.click();
    }
  };
  const handleChange = (event, type) => {
    const fileUploaded = event.target.files[0];
    if (type == "resume") {
      setResume(fileUploaded);
    } else if (type == "coverLetter") {
      setCoverLetter(fileUploaded);
    }
  };
  const changeHandlerForInput = (event, questions, index) => {
    const { value, name } = event.target;
    if (questions) {
      setJobApplicationFromFields((previousValues) => {
        if (previousValues && previousValues[name]) {
          if (previousValues[name][index]) {
            let currentSavedQuestions = previousValues[name];
            let currentSavedQuestion = previousValues[name][index];
            currentSavedQuestion = { question: questions, answer: value };
            currentSavedQuestions?.splice(index, 1, currentSavedQuestion);
            return {
              ...previousValues,
              [name]: currentSavedQuestions,
            };
          } else {
            let currentSavedQuestion = previousValues[name];
            currentSavedQuestion?.push({ question: questions, answer: value });
            return {
              ...previousValues,
              [name]: currentSavedQuestion,
            };
          }
        } else {
          return {
            ...previousValues,
            [name]: [{ question: questions, answer: value }],
          };
        }
      });
    } else {
      setJobApplicationFromFields((previousValues) => {
        return {
          ...previousValues,
          [name]: value,
        };
      });
    }
  };
  const handleSubmit = async (event) => {
    const form = event.currentTarget;
    event.preventDefault();
    event.stopPropagation();
    if (form.checkValidity() === false) {
      setValidated(true);
    } else {
      let payload = { ...jobApplicationFromFields };
      if (typeof resume === "object" && resume == null) {
        toast.error("Please upload resume");
        return;
      }
      if (
        typeof coverLetter === "object" &&
        coverLetter == null &&
        active == "upload"
      ) {
        toast.error("Please upload cover letter");
        return;
      }
      if (active == "write" && payload?.coverLetter == "") {
        toast.error("Please enter cover letter");
        return;
      }
      payload["jobId"] = openJobAssociatedWithUrl?._id;
      payload["location"] = location;
      let uploadedResume = null,
        uploadedCoverLetter = null;

      if (typeof resume === "object" && resume !== null) {
        setLoading("pending");
        uploadedResume = await uploadToS3(resume).then(
          (res) => res.data.source
        );
      }
      if (typeof coverLetter === "object" && coverLetter !== null) {
        setLoading("pending");
        uploadedCoverLetter = await uploadToS3(coverLetter).then(
          (res) => res.data.source
        );
      }
      if (uploadedResume && typeof uploadedResume == "string") {
        setLoading("success");
        payload["resume"] = uploadedResume;
        if (uploadedCoverLetter && typeof uploadedCoverLetter == "string") {
          payload["coverLetter"] = uploadedCoverLetter;
        }
        submitJobApplicationOpenForPublic(
          payload,
          jobApplicationForm,
          resetValues,
          setShowSuccessFullyJopAppliedPopup
        );
      } else {
        setLoading("idle");
      }
    }
  };
  const resetValues = () => {
    setValidated(false);
    setResume(null);
  };
  const toggleCoverLetterAction = (check) => {
    if (check == "upload") {
      setIsUploadingCoverLetter(true);
      setActive("upload");
    } else {
      setIsUploadingCoverLetter(false);
      setActive("write");
    }
  };
  const navigateTobackJobPage = () => {
    navigate("/recruiting/jobs");
  };
  useLayoutEffect(() => {
    const jobUrl = window.location.pathname?.slice(10);
    dispatch(openJobAssociatedWithUrlAction(jobUrl));
  }, []);
  useEffect(() => {
    const currentJobInfo = { ...openJobAssociatedWithUrl };
    const currentInterviewQuestions =
      currentJobInfo?.applicationQuestions?.enteredQuestions?.length > 0
        ? currentJobInfo?.applicationQuestions?.enteredQuestions
        : [];
    const mergedQuestions = [
      ...currentInterviewQuestions,
    ];
    setJobQuestions(mergedQuestions);
  }, [openJobAssociatedWithUrl]);
  return (
    // <PreviewLayout>
    <Loading
      loaded={store.status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row>
        <Col md={12} lg={12} xl={6} className={`${Styles.jobDiscription} pt-4`}>
          <div
            className={`${Styles.jobDiscriptionWrapper} adjust-overflowLeft`}
          >
            <img
              src={openJobAssociatedWithUrl?.businessId?.logo}
              className="image-logo my-3"
            />
            <Heading
              label={openJobAssociatedWithUrl?.jobTitle}
              variant="heading2"
              customClasses="text-start"
            />

            <div className={`${Styles.jobDiscContent}`}>
              <div className={Styles.ContentTitle}>
                <span className="componyDetailsIcons">
                  <HiOutlineBuildingOffice className="c-gray f22" />
                </span>
                <Heading label="Department" />
              </div>
              <div className={Styles.ContentTitleDisc}>
                <p className="jobText">
                  {openJobAssociatedWithUrl?.department}
                </p>
              </div>
            </div>

            <div className={`${Styles.jobDiscContent}`}>
              <div className={Styles.ContentTitle}>
                <span className="componyDetailsIcons">
                  <CiCalendar className="c-gray f22" />
                </span>
                <Heading label="Start Date" />
              </div>
              <div className={Styles.ContentTitleDisc}>
                <p className="jobText">{openJobAssociatedWithUrl?.startDate}</p>
              </div>
            </div>

            <div className={`${Styles.jobDiscContent}`}>
              <div className={Styles.ContentTitle}>
                <span className="componyDetailsIcons">
                  <CiLocationOn className="c-gray f22" />
                </span>
                <Heading label="Location" />
              </div>
              <div className={Styles.ContentTitleDisc}>
                <p className="jobText">{openJobAssociatedWithUrl?.location}</p>
              </div>
            </div>

            <div className={`${Styles.jobDiscContent}`}>
              <div className={Styles.ContentTitle}>
                <span className="componyDetailsIcons">
                  <RiMoneyDollarBoxLine className="c-gray f22" />
                </span>
                <Heading label="Salary" />
              </div>
              <div className={Styles.ContentTitleDisc}>
                <p className="jobText">
                  {"$" + openJobAssociatedWithUrl?.salary}
                </p>
              </div>
            </div>

            <div className={`${Styles.jobDiscContent}`}>
              <div className={Styles.ContentTitle}>
                <span className="componyDetailsIcons">
                  <AiOutlineClockCircle className="c-gray f22" />
                </span>
                <Heading label="Job Type" />
              </div>
              <div className={Styles.ContentTitleDisc}>
                <p className="jobText">{openJobAssociatedWithUrl?.jobType}</p>
              </div>
            </div>

            <div className="my-4">
              <div
                className={`d-flex align-items-center ${Styles.ContentTitle}`}
              >
                <span className="componyDetailsIcons">
                  <BiDetail className="c-gray f22" />
                </span>
                <Heading label="Job Description" />
              </div>
              <p className="jobText mt-4 jobDiscription">
                {openJobAssociatedWithUrl?.jobDescription}
              </p>
            </div>
          </div>
        </Col>
        <Col md={12} lg={12} xl={6} className="mt-5">
          <Button
            variant="transparent"
            label="Back"
            color="secondary"
            size="medium"
            type="button"
            customClasses="backButtonFOrJobApplication"
            onClick={navigateTobackJobPage}
          />
          <div
            className={`${Styles.signUpMain} ${Styles.dFlexRow} justify-content-start align-items-start`}
            style={{ maxWidth: "initial" }}
          >
            <Form
              className={`${Styles.w100} needs-validation openJobForm`}
              noValidate
              validated={validated}
              onSubmit={handleSubmit}
              ref={jobApplicationForm}
            >
              <div className="d-flex flex-column adjusTheRightSideHeader mt-2">
              
                <Heading
                  label={openJobAssociatedWithUrl?.jobTitle + " Application"}
                  variant="heading3"
                  customClasses="text-start"
                />
                <Form.Group
                  as={Col}
                  md="12"
                  lg="6"
                  className="d-flex align-items-center justify-content-center  mt-3 mb-3"
                >
                  <p
                    className={`Options_Selector_Btn ${
                      active === "write" ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e?.preventDefault();
                      toggleCoverLetterAction("write");
                    }}
                  >
                    Write Cover Letter
                  </p>
                  <p className="c-gray">----Or----</p>
                  <p
                    className={`Options_Selector_Btn ${
                      active === "upload" ? "active" : ""
                    }`}
                    onClick={(e) => {
                      e?.preventDefault();
                      toggleCoverLetterAction("upload");
                    }}
                  >
                    Upload Cover Letter
                  </p>
                </Form.Group>
                <Row>
                  {openJobAssociatedWithUrl?.applicationQuestions
                    ?.isResumeRequired ? (
                    <>
                      <Form.Group
                        as={Col}
                        md="3"
                        sm="12"
                        className="text-left my-2"
                        controlId="resumeValidation"
                      >
                        <Button
                          variant="filled"
                          label={
                            resume !== null
                              ? `${String(resume?.name)?.slice(0, 23)}...`
                              : "Upload Resume"
                          }
                          color="primary"
                          size="medium"
                          type="button"
                          customClasses="documentSubmissionResume"
                          onClick={(e) => uploadDocument(e, "resume")}
                        />
                        <Form.Control
                          type="file"
                          required
                          ref={resumeRef}
                          name="resume"
                          className="d-none"
                          accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          onChange={(e) => handleChange(e, "resume")}
                        />
                        <Form.Control.Feedback type="invalid">
                          Please upload resume
                        </Form.Control.Feedback>
                      </Form.Group>

                      {isUploadingCoverLetter ? (
                        <Form.Group
                          as={Col}
                          md="3"
                          sm="12"
                          className="text-left my-2 addSomeMarginLeftForCoverLetter"
                          controlId="coverLetterValidation"
                        >
                          <Button
                            variant="filled"
                            label={
                              coverLetter !== null
                                ? `${String(coverLetter?.name)?.slice(
                                    0,
                                    23
                                  )}...`
                                : "Upload Cover Letter"
                            }
                            color="primary"
                            size="medium"
                            type="button"
                            customClasses="documentSubmissionCoverLetter"
                            onClick={(e) => uploadDocument(e, "coverLetter")}
                          />
                          <Form.Control
                            type="file"
                            required
                            ref={coverLetterRef}
                            name="resume"
                            className="d-none"
                            accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            onChange={(e) => handleChange(e, "coverLetter")}
                          />
                          <Form.Control.Feedback type="invalid">
                            Please upload cover letter
                          </Form.Control.Feedback>
                        </Form.Group>
                      ) : null}
                    </>
                  ) : null}
                </Row>
              </div>
              <div className="adjust-overflowRight">
                <div className="jobs_preview_container mt-1 mb-2">
                  <Row className="mb-3">
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isNameRequired ? (
                      <>
                        <Form.Group
                          as={Col}
                          md="12"
                          className="text-left my-2"
                          controlId="firstNameValidation"
                        >
                          <Form.Label className="jobsFormfieldLabel">
                            Name
                          </Form.Label>
                          <Form.Control
                            required
                            type="text"
                            placeholder="Name"
                            className="form-control"
                            name="applicantName"
                            minLength={3}
                            onChange={(event) =>
                              changeHandlerForInput(event, null, null)
                            }
                            isInvalid={false}
                          />
                          <Form.Control.Feedback type="invalid">
                            Please enter name
                          </Form.Control.Feedback>
                        </Form.Group>
                      </>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isEmailRequired ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="emailValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Email
                        </Form.Label>
                        <Form.Control
                          required
                          type="email"
                          placeholder="Email"
                          className="form-control"
                          name="email"
                          onChange={(event) =>
                            changeHandlerForInput(event, null, null)
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter email
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isPhoneNumberRequired ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="phoneNumberValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Phone Number
                        </Form.Label>
                        <Form.Control
                          required
                          type="tel"
                          placeholder="Phone Number"
                          className="form-control"
                          name="phoneNumber"
                          onChange={(event) =>
                            changeHandlerForInput(event, null, null)
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter phone number
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isHomeAddressRequired ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="addressValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Address
                        </Form.Label>
                        {/* <Form.Control
                        required
                        type="text"
                        placeholder="Address"
                        className="form-control"
                        name="homeAddress"
                        onChange={(event) =>
                          changeHandlerForInput(event, null, null)
                        }
                      /> */}
                        <LocationField
                          placeholder="Address"
                          showLabel={false}
                          haveMarginVertical={false}
                          locationObj={location}
                          setLocationObj={(place) => {
                            let newEventLocation = {
                              target: {
                                name: "homeAddress",
                                value: place?.formattedAddress,
                              },
                            };
                            changeHandlerForInput(newEventLocation, null, null);
                            setLocation(place);
                          }}
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter address
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isPortfolioLinkRequired ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="portfolioLinkValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Portfolio Link
                        </Form.Label>
                        <Form.Control
                          required
                          type="url"
                          placeholder="Portfolio Link"
                          className="form-control"
                          name="portFolioLink"
                          onChange={(event) =>
                            changeHandlerForInput(event, null, null)
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter portfolio link
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isApplicationSourceRequired ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="applicationSourceValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Application Source
                        </Form.Label>
                        <Form.Select
                          required
                          className="form-control"
                          name="applicationSource"
                          onChange={(event) =>
                            changeHandlerForInput(event, null, null)
                          }
                        >
                          <option value={""}>Select Application Source</option>
                          <option value={domainConfig.brandName}>{domainConfig.brandName}</option>
                          <option value={"Indeed"}>Indeed</option>
                          <option value={"Linkedin"}>Linkedin</option>
                          <option value={"ZipRecrutier"}>ZipRecruiter</option>
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          Please select application source
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {openJobAssociatedWithUrl?.applicationQuestions
                      ?.isCoverLetterRequired &&
                    isUploadingCoverLetter === false ? (
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left my-2"
                        controlId="portfolioLinkValidation"
                      >
                        <Form.Label className="jobsFormfieldLabel">
                          Cover Letter
                        </Form.Label>
                        <Form.Control
                          required
                          as="textarea"
                          rows={6}
                          placeholder="Cover Letter"
                          className="form-control"
                          name="coverLetter"
                          onChange={(event) =>
                            changeHandlerForInput(event, null, null)
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter cover letter
                        </Form.Control.Feedback>
                      </Form.Group>
                    ) : null}
                    {jobQuestions?.length > 0
                      ? jobQuestions?.map((question, index) => {
                          return (
                            <Form.Group
                              as={Col}
                              md="12"
                              className="text-left my-2"
                              controlId={`enteredQuestionValidation${index}`}
                              key={index + 1}
                            >
                              <Form.Label className="jobsFormfieldLabel">
                                {question}
                              </Form.Label>
                              <Form.Control
                                required
                                as="textarea"
                                rows={6}
                                placeholder={question}
                                className="form-control"
                                maxLength={255}
                                name={"questionAnswer"}
                                onChange={(event) =>
                                  changeHandlerForInput(event, question, index)
                                }
                              />
                              <Form.Control.Feedback type="invalid">
                                Please enter answer of the question
                              </Form.Control.Feedback>
                            </Form.Group>
                          );
                        })
                      : null}
                  </Row>
                </div>
                <Row className="my-2">
                  <Form.Group
                    as={Col}
                    md="12"
                    sm="12"
                    className="text-right submit-btn"
                  >
                    <Button
                      variant="filled"
                      label="Submit Application"
                      color="secondary"
                      size="medium"
                      type="submit"
                      customClasses="documentSubmission"
                    />
                  </Form.Group>
                </Row>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
      <SuccessfullyJopAppliedPopup
        show={showSuccessFullyJopAppliedPopup}
        setShow={setShowSuccessFullyJopAppliedPopup}
      />
    </Loading>
    // </PreviewLayout>
  );
};

export default OpenJobApplication;
