import { lazy, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row, Form, Dropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const LocationField = lazy(() => import("src/components/common/Form/LocationField"));
const PhoneNumberField = lazy(() => import("src/components/common/Form/PhoneNumberField"));
import QuillEditorComponent from "src/components/QuillEditorComponent";
import { ILocation } from "src/types/global";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import { openJobFetchAction } from "src/store/apps/global";
import { uploadToS3 } from "src/utils/s3";
import "./AddApplication.css";
import { IoIosArrowDown } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

let regexForRemovingHTMLElements = /(<([^>]+)>)/gi;

const AddApplication = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const {
    candidateApplicationAdd: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
    addNewCandidateApplication,
  } = useRecruitment(null);
  const store = useSelector((state: any) => state.recruitment);
  const { open_job } = useSelector((state: any) => state.global);
  const resumeRef = useRef(null);
  const coverLetterRef = useRef(null);

  const editorContent = watch("coverLetter");
  const [files, setFiles] = useState({
    resume: null,
    coverLetter: null,
  });
  const [loading, setLoading] = useState("idle");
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
  const [selectedJob, setSelectedJob] = useState([]);
  const [isUploadingCoverLetter, setIsUploadingCoverLetter] = useState(false);
  const [active, setActive] = useState("write");
  const [selectedCoverLetterType,setSelectedCoverLetterType] = useState("Write Cover Letter");
  const jobOnChange = (selectedOption) => {
    setSelectedJob(selectedOption);
    setValue("jobId", selectedOption?._id);
    clearErrors("jobId");
  };
  const submitHandler = async (data: any) => {
    if (data) {
      let uploadedResume = null,
        uploadedCoverLetter = null;
      if (typeof files?.resume === "object" && files?.resume == null) {
        toast.error("Please upload resume");
        return;
      }
      if (
        typeof files?.coverLetter === "object" &&
        files?.coverLetter == null &&
        active == "upload"
      ) {
        toast.error("Please upload cover letter");
        return;
      }
      if (active == "write" && data?.coverLetter == "") {
        toast.error("Please enter cover letter");
        return;
      }
      if (typeof files?.resume === "object" && files?.resume !== null) {
        setLoading("pending");
        uploadedResume = await uploadToS3(
          files?.resume,
          `s3Service/${new Date().getTime()}_${files?.resume?.name}`
        ).then((res) => res.data.source);
      }
      if (
        typeof files?.coverLetter === "object" &&
        files?.coverLetter !== null &&
        active == "upload"
      ) {
        setLoading("pending");
        uploadedCoverLetter = await uploadToS3(
          files?.resume,
          `s3Service/${new Date().getTime()}_${files?.resume?.name}`
        ).then((res) => res.data.source);
      }
      if (uploadedResume && typeof uploadedResume == "string") {
        setLoading("success");
        let payload = { ...data };
        payload["location"] = location;
        payload["coverLetter"] =
          active == "upload"
            ? uploadedCoverLetter
            : data?.coverLetter.replace(regexForRemovingHTMLElements, "");
        payload["resume"] = uploadedResume;
        if (payload) {
          addNewCandidateApplication(payload);
        }
      } else {
        setLoading("idle");
        toast.error("Couldn't upload document please try again");
      }
    }
  };
  const onEditorStateChange = (editorState) => {
    setValue("coverLetter", editorState);
    clearErrors("coverLetter");
  };
  const uploadDocuments = (e, documentType) => {
    e.preventDefault();
    if (documentType == "resume") {
      setFiles((previousFiles) => ({
        ...previousFiles,
        resume: e.target.files[0],
      }));
    } else if (documentType == "coverLetter") {
      setFiles((previousFiles) => ({
        ...previousFiles,
        coverLetter: e.target.files[0],
      }));
      setValue("coverLetter", "coverLetter");
    }
  };
  const toggleCoverLetterAction = (check) => {
    if (check == "upload") {
      setIsUploadingCoverLetter(true);
      setActive("upload");
      setSelectedCoverLetterType("Upload Cover Letter");
    } else {
      setIsUploadingCoverLetter(false);
      setActive("write");
      setSelectedCoverLetterType("Write Cover Letter");
    }
  };
  useEffect(() => {
    dispatch(openJobFetchAction(dispatch));
  }, []);
  useEffect(() => {
    register("coverLetter", { required: true });
  }, [register]);

  return (
    <Loading
      loaded={store.status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <Row className="w-100 px-5 addApplicationContainer">
        <Col md={12}>
          <Heading
            label="New Application"
            variant="heading2"
            customClasses="graphik-medium f28 mb-4"
          />
          <Form
            className="createJobsForm"
            onSubmit={handleSubmit(async (data) => await submitHandler(data))}
          >
            <Row>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="ApplicantFormTitles">
                  Applicant Name
                </Form.Label>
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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="ApplicantFormTitles">Job</Form.Label>
                <SelectOne
                  value={selectedJob}
                  options={open_job}
                  variant="squared"
                  getOptionLabel={(option) => option.jobTitle}
                  getOptionValue={(option) => option.jobTitle}
                  onChange={(e: any) => jobOnChange(e)}
                  customClasses="adjustTheFontSizeAccToXD"
                />
                <p className="c-secondary f16" id={`validation-schema-jobId`}>
                  {errors?.jobId?.message}
                </p>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="ApplicantFormTitles">Email</Form.Label>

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
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="ApplicantFormTitles">
                  Location
                </Form.Label>
                <LocationField
                  placeholder="Location"
                  showLabel={false}
                  haveMarginVertical={false}
                  locationObj={location}
                  setLocationObj={(place) => {
                    setValue("location", place?.formattedAddress);
                    setLocation(place);
                  }}
                />
                <p
                  className="c-secondary f16"
                  id={`validation-schema-location`}
                >
                  {errors?.location?.message}
                </p>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="ApplicantFormTitles">
                  Phone Number
                </Form.Label>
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
                  {errors?.phoneNumber?.message}
                </p>
              </Form.Group>
              <Form.Group
                as={Col} md="12" lg="4" className="my-2"
              >
                <Form.Label className="ApplicantFormTitles">Select Cover Letter Type</Form.Label>
                <Dropdown className="selectCoverLetterTypeDropdown">
                  <Dropdown.Toggle id="dropdown-basic">
                    <div className="w-100 d-flex justify-content-between">
                      <div>{selectedCoverLetterType}</div>
                      <div>
                        <IoIosArrowDown className="DropDownIcon" />
                      </div>
                    </div>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    {["Write Cover Letter", "Upload Cover Letter"].map(
                      (status) => (
                        <Dropdown.Item
                          key={status}
                          eventKey={status}
                          className="alignTheDotAndOption"
                          onClick={() => {
                            if (status === "Write Cover Letter") {
                              toggleCoverLetterAction("write");
                            } else if (status === "Upload Cover Letter") {
                              toggleCoverLetterAction("upload");
                            }
                          }}
                        >
                          <span className="addSpacingBetweenDotsAndTitle">
                            {status}
                          </span>
                        </Dropdown.Item>
                      )
                    )}
                  </Dropdown.Menu>
                </Dropdown>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="12" xl="12" className=" mt-4 mb-3">
                <section className="d-flex flex-wrap align-items-center">
                  <div>
                    <button
                      className="Application_Upload_btn"
                      onClick={(e) => {
                        e?.preventDefault();
                        resumeRef.current.click();
                      }}
                      type="button"
                    >
                      Upload Documents
                    </button>
                  </div>
                  {files?.resume ? (
                    <div className="mx-2 f20 graphik-reg c-primary d-inline text-truncate">
                      {files?.resume?.name}
                      <IoMdClose onClick={() => {
                         setFiles((previousFiles) => ({
                          ...previousFiles,
                          resume: null,
                        }));
                      }} className="mx-3 cursor-pointer" />
                    </div>
                  ) : ""}
                </section>
                <input
                  type="file"
                  ref={resumeRef}
                  onChange={(e) => uploadDocuments(e, "resume")}
                  className="d-none"
                  accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />
              </Form.Group>

              {isUploadingCoverLetter ? (
                <>
                  <Form.Group
                    as={Col}
                    md="12"
                    lg="12"
                    xl="12"
                    className="mb-3"
                  >
                    <section className="d-flex flex-wrap align-items-center">
                      <div>
                        <button
                          className="Application_Upload_btn"
                          onClick={(e) => {
                            e?.preventDefault();
                            coverLetterRef.current.click();
                          }}
                          type="button"
                        >
                          Upload Cover Letter
                        </button>
                      </div>
                      {files?.coverLetter ? (
                        <div className="mx-2 f20 graphik-reg c-primary d-inline text-truncate">
                          {files?.coverLetter?.name}
                          <IoMdClose onClick={() => {
                            setFiles((previousFiles) => ({
                              ...previousFiles,
                              coverLetter: null,
                            }));
                          }} className="mx-3 cursor-pointer" />
                        </div>
                      ) : ""}
                    </section>
                    <input
                      type="file"
                      ref={coverLetterRef}
                      onChange={(e) => uploadDocuments(e, "coverLetter")}
                      className="d-none"
                      accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    />
                  </Form.Group>
                </>
              ) : (
                <Form.Group as={Col} md="12" className="my-1">
                  <Form.Label className="ApplicantFormTitles">
                    Cover Letter
                  </Form.Label>
                  <QuillEditorComponent
                    value={editorContent}
                    setValue={onEditorStateChange}
                    placeholder={"Cover Letter"}
                    customClass="addjustThefontsizeOfDescription"
                  />
                  <p
                    className="c-secondary f16"
                    id={`validation-schema-coverLetter`}
                  >
                    {errors?.coverLetter?.message}
                  </p>
                </Form.Group>
              )}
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
                  customClasses="action_btn_font border-0"
                />
                <Button
                  variant="filled"
                  label="Save"
                  color="secondary"
                  size="small"
                  type="submit"
                  customClasses="action_btn_font application__save__btn"
                />
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </Loading>
  );
};

export default AddApplication;
