import React, { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PreviewLayout from "src/Layout/JobPreviewLayout";
import Heading from 'src/components/common/Heading';
const Logo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/authImages/images/logo-black.png";
const BackIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/recruitment/icon/back-arrow.png";
import Styles from "./styles.module.scss";
import "./JobPreview.css";

const JobPreview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let {
    jobTitle,
    askApplicantFor,
    questionForApplication,
    interviewQuestions,
  } = location.state;
  const resumeFile = useRef(null);
  const coverLetterFile = useRef(null);

  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState(null);

  const uploadDocument = (event, type) => {
    event.preventDefault();
    if (type == "resume") {
      resumeFile.current.click();
    } else if (type == "coverLetter") {
      coverLetterFile.current.click();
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
  const uploadDocuments = (documentType) => {
    if (documentType == "resume") {
      const conditionToPrintResumeUploadBtn = askApplicantFor?.filter(
        (item, index) => item?.label == "Resume"
      );
      if (
        conditionToPrintResumeUploadBtn &&
        conditionToPrintResumeUploadBtn[0]?.value
      ) {
        return (
          <>
            <button
              className="job_save"
              onClick={(e) => uploadDocument(e, "resume")}
              type="button"
            >
              {resume !== null ? resume?.name : "Upload Resume"}
            </button>
            <input
              type="file"
              ref={resumeFile}
              onChange={(e) => handleChange(e, "resume")}
              className="d-none"
              accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
          </>
        );
      }
    } else if (documentType == "coverLetter") {
      const conditionToPrintCoverLetterUploadBtn = askApplicantFor?.filter(
        (item, index) => item?.label == "Cover Letter"
      );
      if (
        conditionToPrintCoverLetterUploadBtn &&
        conditionToPrintCoverLetterUploadBtn[0]?.value
      ) {
        return (
          <>
            <button
              className="job_save"
              onClick={(e) => uploadDocument(e, "coverLetter")}
              type="button"
            >
              {coverLetter !== null ? coverLetter?.name : "Upload Cover Letter"}
            </button>
            <input
              type="file"
              ref={coverLetterFile}
              onChange={(e) => handleChange(e, "coverLetter")}
              className="d-none"
              accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
          </>
        );
      }
    }
  };
  const printFieldsForApplicationForm = (appliationQuestion) => {
    if (appliationQuestion?.label == "Name" && appliationQuestion?.value) {
      return (
        <>
          <div className="jobs_preview_container my-2">
            <div className="inner_input_container">
              <label htmlFor="">First Name</label>
            </div>
            <input
              type="text"
              placeholder="First Name"
              className="form-control"
            />
          </div>
          <div className="jobs_preview_container my-2">
            <div className="inner_input_container">
              <label htmlFor="">Last Name</label>
            </div>
            <input
              type="text"
              placeholder="Last Name"
              className="form-control"
            />
          </div>
        </>
      );
    } else if (
      appliationQuestion?.label == "Email" &&
      appliationQuestion?.value
    ) {
      return (
        <div className="jobs_preview_container my-2">
          <div className="inner_input_container">
            <label htmlFor="">Email</label>
          </div>
          <input type="email" placeholder="Email" className="form-control" />
        </div>
      );
    } else if (
      appliationQuestion?.label == "Phone Number" &&
      appliationQuestion?.value
    ) {
      return (
        <div className="jobs_preview_container my-2">
          <div className="inner_input_container">
            <label htmlFor="">Phone Number</label>
          </div>
          <input
            type="tel"
            placeholder="Phone Number"
            className="form-control"
          />
        </div>
      );
    } else if (
      appliationQuestion?.label == "Home Addresses" &&
      appliationQuestion?.value
    ) {
      return (
        <div className="jobs_preview_container my-2">
          <div className="inner_input_container">
            <label htmlFor="">Address</label>
          </div>
          <input type="text" placeholder="Address" className="form-control" />
        </div>
      );
    } else return null;
  };
  return (
    <PreviewLayout>
      <div
        className={`${Styles.signUpMain} ${Styles.dFlexRow} justify-content-start align-items-start`}
        style={{ maxWidth: "initial" }}
      >
        <div className={`${Styles.w100} ApplyOverAllScrollBar`}>
          <div className="jobs_preview_container d-flex flex-column pb-3">
            <span
              className="back-text text-start mt-5"
              onClick={() => navigate(-1)}
            >
              <img fetchPriority="high" decoding="async"loading="lazy" src={BackIcon} className="back-icon" />
              Back
            </span>
            <img fetchPriority="high" decoding="async"loading="lazy" src={Logo} className="image-logo my-2" />
            <Heading
              label={jobTitle}
              variant="heading3"
              customClasses="text-start"
            />
            <div className="jobs_assets_upload_buttons">
              {uploadDocuments("resume")}
              {uploadDocuments("coverLetter")}
            </div>
          </div>
          <div className="adjust-overflow preview_form">
            {askApplicantFor?.map((applicantQuestion, index) => {
              return (
                <React.Fragment key={index + 1}>
                  {printFieldsForApplicationForm(applicantQuestion)}
                </React.Fragment>
              );
            })}
            {questionForApplication?.length &&
              questionForApplication[0]?.question !== "" &&
              questionForApplication?.map((question, index) => {
                return (
                  <div className="jobs_preview_container my-2" key={index + 1}>
                    <div className="inner_input_container">
                      <label htmlFor="">{question?.question}</label>
                    </div>
                    <textarea
                      placeholder={question?.question}
                      className="form-control"
                      rows={6}
                      maxLength={255}
                    />
                  </div>
                );
              })}
            {interviewQuestions?.length &&
              interviewQuestions[0]?.question !== "" &&
              interviewQuestions?.map((question, index) => {
                return (
                  <div className="jobs_preview_container my-2" key={index + 1}>
                    <div className="inner_input_container">
                      <label htmlFor="">{question?.question}</label>
                    </div>
                    <textarea
                      placeholder={question?.question}
                      className="form-control"
                      rows={6}
                      maxLength={255}
                    />
                  </div>
                );
              })}

            <div className="jobs_submit_buttons">
              <button className="job_save">Submit Application</button>
            </div>
          </div>
          
        </div>
      </div>
    </PreviewLayout>
  );
};

export default JobPreview;
