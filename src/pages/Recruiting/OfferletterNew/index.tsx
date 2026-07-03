import { lazy, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Col, Row, Form } from "react-bootstrap";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import { toast } from "react-toastify";
import { AppDispatch } from "src/store";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import SelectCustom from "src/components/common/Form/SelectCustom";
import {
  openJobFetchAction,
  saveSalaryFrequency,
  applicantsAgainstJob,
  salaryFrequencyFetchAction,
} from "src/store/apps/global";
import { uploadToS3 } from "src/utils/s3";
import "./OfferletterNew.css";
import ScheduleInterviewRecruitmentModal from "src/components/Modals/ScheduleInterviewRecruitmentModal";
import { RxCross2 } from "react-icons/rx";
import InnerLoader from "src/components/InnerLoader";

const OfferLetterNew = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const {
    offerLetterAdd: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      clearErrors,
      formState: { errors },
    },
    addOfferLetter,
  } = useRecruitment(null);
  const store = useSelector((state: any) => state.recruitment);
  const { open_job, applicant_job, salary_frequency } = useSelector(
    (state: any) => state.global
  );
  const coverLetterRef = useRef(null);
  const [salaryRate, setSalaryRate] = useState([]);
  const [showScheduleInterviewPopUp, setShowScheduleInterviewPopUp] =
    useState(false);
  const jobId = register("jobId");
  const offerLetterStartDate = watch("startDate");
  const [selectedOfferLetterStartDate, setSelectedOfferLetterStartDate] =
    useState("");
  const [files, setFiles] = useState(null);
  const [loading, setLoading] = useState("idle");
  const [selectedJob, setSelectedJob] = useState([]);
  const [selectedApplicants, setSelectedApplicants] = useState([]);
  const uploadDocuments = (e, documentType) => {
    e.preventDefault();
    if (documentType == "letter") {
      setFiles(e.target.files[0]);
    }
  };
  const submitHandler = async (data: any) => {
    if (data) {
      let uploadImage;
      if (typeof files === "object" && files !== null) {
        setLoading("pending");
        uploadImage = await uploadToS3(files).then((res) => res.data.source);
      } else {
        toast.error("Please upload a document");
        return;
      }
      if (uploadImage && typeof uploadImage == "string") {
        setLoading("success");
        let payload = { ...data };
        payload["documentURL"] = uploadImage;
        if (payload) {
          addOfferLetter(payload);
        }
      } else {
        setLoading("idle");
        toast.error("Couldn't upload document please try again");
      }
    }
  };
  const getApplicationById = (params) => {
    if (params !== "") {
      dispatch(applicantsAgainstJob(params));
    }
  };
  const onSaveOption = (option, ofType) => {
    if (ofType == "salaryRate") {
      let payload = { name: option };
      dispatch(saveSalaryFrequency(payload));
    }
  };
  useEffect(() => {
    dispatch(openJobFetchAction(dispatch));
    dispatch(salaryFrequencyFetchAction(dispatch));
  }, []);
  useEffect(() => {
    if (offerLetterStartDate) {
      setSelectedOfferLetterStartDate(offerLetterStartDate);
    }
  }, [offerLetterStartDate]);
  const handleCloseScheduleInterviewPopUp = () => {
    setShowScheduleInterviewPopUp(!showScheduleInterviewPopUp);
  };
  return (
    <>
    {store.status === "pending" || loading == "pending" ? (
      <Row className="d-flex justify-content-center mx-auto">
      <Col md={12}>
        <InnerLoader />
      </Col>
    </Row>
    ) : (
      <Row className="w-100 px-3 offerLetterContainer">
        <Col md={11}>
          <Heading
            label="New Offer Letter"
            variant="heading2"
            customClasses="f28 graphik-medium mb-4"
          />
          <Form
            className="createOfferLetterForm"
            onSubmit={handleSubmit(async (data) => await submitHandler(data))}
          >
            <Row>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">Jobs</Form.Label>
                <SelectOne
                  value={selectedJob}
                  options={open_job}
                  variant="squared"
                  getOptionLabel={(option) => option?.jobTitle}
                  getOptionValue={(option) => option?.jobTitle}
                  onChange={(option: any) => {
                    setValue("jobId", option?._id);
                    clearErrors("jobId");
                    getApplicationById(option?._id); // my onChange
                    setSelectedJob(option);
                  }}
                />
                <p className="c-secondary f16" id={`validation-schema-jobId`}>
                  {errors?.jobId?.message}
                </p>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">
                  Jobs Applicant
                </Form.Label>
                <SelectOne
                  value={selectedApplicants}
                  options={applicant_job}
                  variant="squared"
                  getOptionLabel={(option) => option?.applicantName}
                  getOptionValue={(option) => option?.applicantName}
                  onChange={(option: any) => {
                    setValue("applicantId", option?._id);
                    setValue("applicantEmail", option?.email);
                    clearErrors("applicantId");
                    setSelectedApplicants(option);
                  }}
                />
                <p
                  className="c-secondary f16"
                  id={`validation-schema-applicantId`}
                >
                  {errors?.applicantId?.message}
                </p>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">
                  Sent to Email
                </Form.Label>
                <InputField
                  control={control}
                  type="email"
                  name="applicantEmail"
                  placeholder="Email"
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">
                  Start Date
                </Form.Label>
                <InputField
                  control={control}
                  type="date"
                  name="startDate"
                  placeholder="Start Date"
                  min={new Date().toISOString().split("T")[0]}
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">Salary</Form.Label>
                <InputField
                  control={control}
                  type="number"
                  name="salary"
                  placeholder="Salary"
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">
                  Salary Rate
                </Form.Label>
                <SelectCustom
                  {...register("salaryRateId", { required: true })}
                  value={salaryRate}
                  options={salary_frequency}
                  onChange={(e: any) => {
                    setValue("salaryRateId", e?._id);
                    clearErrors("salaryRateId");
                    setSalaryRate(e);
                  }}
                  saveOption={(e: any) => onSaveOption(e, "salaryRate")}
                  variant="squared"
                  placeholder={"Select Salary Rate"}
                  addable={true}
                  customClass="addJobSelectField"
                />
                <p
                  className="c-secondary f16"
                  id={`validation-schema-salaryRateId`}
                >
                  {errors?.salaryRateId?.message}
                </p>
              </Form.Group>
              <Form.Group as={Col} md="12" lg="4" className="my-1">
                <Form.Label className="OfferLetterFormTitle">
                  Offer Expires
                </Form.Label>

                <InputField
                  control={control}
                  type="date"
                  name="offerExpires"
                  placeholder="Offer Expires"
                  disabled={selectedOfferLetterStartDate ? false : true}
                  min={
                    selectedOfferLetterStartDate
                      ? new Date(selectedOfferLetterStartDate)
                          .toISOString()
                          .split("T")[0]
                      : new Date().toISOString().split("T")[0]
                  }
                  haveMarginVertical={false}
                  color="transparent"
                  varaint="square"
                />
              </Form.Group>
              <Form.Group as={Col} md="12" className="my-1 mt-5">
                <div className="alignTheUploadButtonAndAttachName">
                  <Button
                    onClick={(e) => {
                      e?.preventDefault();
                      coverLetterRef.current.click();
                    }}
                    className="f20 graphik-medium"
                    size="medium"
                    color="secondary"
                    label={"Upload Document"}
                    customClasses="adjustH-43W-250-OfferLetterUploadDocumentBtn"
                  />
                  <div>
                  {files && (
                    <div className="uploaded-file">
                      {/* <p>{files?.name}</p>
                      <button
                        className="remove-file"
                        onClick={() => setFiles(null)}
                      >
                        X
                      </button> */}
                      <Button
                        color="txtPrimary"
                        size="medium"
                        className="f20 graphik-reg"
                        type="reset"
                        label={files?.name}
                        icon={<RxCross2 />}
                        onClick={() => setFiles(null)}
                      />
                    </div>
                  )}
                  </div>
                </div>
                <input
                  type="file"
                  ref={coverLetterRef}
                  onChange={(e) => uploadDocuments(e, "letter")}
                  className="d-none"
                  accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />
              </Form.Group>
            </Row>
            <Row className="mt-5 offerLetterbutton">
              <Col md={6} className="offset-md-6 text-right">
                <Button
                  color="grey"
                  label="Cancel"
                  size="medium"
                  className="f16 roboto-med"
                  type="reset"
                  onClick={() => navigate(-1)}
                />
                <Button
                  variant="filled"
                  label="Continue"
                  color="secondary"
                  size="medium"
                  type="submit"
                  className="f16 roboto-med"
                  customClasses="adjustH-40W-90-OfferLetterContinueBtn"
                />
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
       )}
      
      <ScheduleInterviewRecruitmentModal
        show={showScheduleInterviewPopUp}
        onHide={handleCloseScheduleInterviewPopUp}
      />
      </>
  );
};

export default OfferLetterNew;
