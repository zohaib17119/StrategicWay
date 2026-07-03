import React, { useEffect, useState } from "react";
import moment from "moment";
import isEqual from "lodash/isEqual";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Autocomplete, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { AppDispatch, useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import Loading from "src/components/Loading";
import Button from 'src/components/common/Button'
import ScheduleInterviewRecruitmentModal from "src/components/Modals/ScheduleInterviewRecruitmentModal";
import CopyEmailAndlinkINterviewModal from "src/components/Modals/CopyEmailAndlinkINterviewModal";
import {
  openJobFetchAction,
  applicantsAgainstJob,
} from "src/store/apps/global";
import "./SchedulerInterview.css";
import FileUploader from "src/components/common/Form/FileUploader";
import TextArea from "src/components/common/TextArea";
import { FaFile } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import CoursePreviewModal from "src/components/Modals/CoursePreviewModal";
import { IoMdResize } from "react-icons/io";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import { getUsers } from "src/store/apps/auth";
import Tags from "src/components/Tags";
GlobalWorkerOptions.workerSrc = new URL( 'pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url ).toString();

const SchedulerInterview = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const userList = useAppSelector((state) => state.auth.userList);
  const total = useAppSelector((state) => state.auth.total);
    const { user } = useAuth();

  const {
    interviewAdd: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
    scheduleInterviewForCandidate,
  } = useRecruitment(null);
  const [uploadedAssets, setUploadedAssets] = useState(null);
  const [showCouresPreviewModal, setShowCouresPreviewModal] = useState(false);  
  const { open_job, applicant_job } = useSelector((state: any) => state.global);
  const store = useSelector((state: any) => state.recruitment);
  const jobSelection = watch("jobId");
  const [currentPageForHostPaging, setCurrentPageForHostPaging] = useState(1);
  const [allUsers, setUsers] = useState([]);
  const [showScheduleInterviewPopUp, setShowScheduleInterviewPopUp] =
    useState(false);
  const [showScheduleInterviewSuccessModal, setScheduleInterviewSuccessModal] =
    useState(false);
  const [hostInfo, setHostInfo] = useState([]);
  const [selectedCandidateInfo, setSelectedCandidateInfo] = useState(null);
  const [candidateInfo, setCandidateInfo] = useState([]);
  const [knowledgeBase, setKnowledgeBase] = useState("");
  const [isRobiUserSelected, setIsRobiUserSelected] = useState(false);
  const [selectedHosts, setSelectedHosts] = useState<any[]>([]);
  const [selectedEmail] = useState<string[]>([]);
  const [emailInfo, setEmailInfo] = useState({
    emailContent: "Dear Candidate,",
    emailSubject: "",
  });
  const [scheduleInterview, setScheduleInterview] = useState(null);
  const [scheduleInterviewPayload, setScheduleInterviewPayload] =
    useState(null);
  const [minStartTime, setMinStartTime] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [scheduleInterviewMeetingInfo, setScheduleInterviewMeetingInfo] =
    useState(null);
  const handleCloseScheduleInterviewPopUp = () => {
    setShowScheduleInterviewPopUp(!showScheduleInterviewPopUp);
  };
  const handleCloseScheduleInterviewSuccessModal = () => {
    setScheduleInterviewSuccessModal(!showScheduleInterviewSuccessModal);
  };
  const handleHostSelect = (event, values) => {
    const isRobiSelected = values.some( (option) => option?.email === "robi@stretegic.com" );
    const finalSelection = isRobiSelected ? values.filter((option) => option?.email === "robi@stretegic.com") : values;
    setSelectedHosts(finalSelection);
    setValue( "hosts", finalSelection.map((option) => option?._id) );
    clearErrors("hosts");
    setHostInfo(finalSelection.map((option) => option?.email));
    setIsRobiUserSelected(isRobiSelected);
    // setValue(
    //   "hosts",
    //   values.map((option) => option?._id)
    // );
    // clearErrors("hosts");
    // setHostInfo(values.map((option) => option?.email));
    // setIsRobiUserSelected(values.some(option => option?.email === "robi@stretegic.com"));
  };

  const handleFileUpload = async (file: File) => {
    if (file.type !== "application/pdf") {
      toast.error("Please upload a valid PDF file.");
      setUploadedAssets(null);
      return;
    }
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (!event.target?.result) {
          toast.error("Failed to read file.");
          return;
        }
        const data = new Uint8Array(event.target.result as ArrayBuffer);
        const pdf = await getDocument({ data }).promise;
        let extractedText = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items
            .map((item) => ("str" in item ? item.str : ""))
            .join(" "); 
          extractedText += pageText + "\n";
        }
        setKnowledgeBase(extractedText.trim());
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error("Error extracting text from PDF:", error);
      toast.error("Failed to extract text from PDF. Please try again.");
    }
  };

  // const handleEmailAddition = (emails: string[]) => {
  //   setSelectedEmail(emails);
  //   setValue("externalUserEmails", emails);
  //   clearErrors("externalUserEmails");
  // };

  // const handleEmailDelete = (index: number) => {
  //   const updated = selectedEmail.filter((_, i) => i !== index);
  //   setSelectedEmail(updated);
  //   setValue("externalUserEmails", updated);
  // };

  // const validateEmail = (email: string) => {
  //   const value = email?.trim() || "";
  //   const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  //   if (!isValid) toast.error("Please enter a valid email");
  //   return isValid;
  // };

  const handleCandidateSelect = (event, values) => {
    setValue("invitedCandidates", [values?._id]);
    clearErrors("invitedCandidates");
    setCandidateInfo([values?.email]);
    setSelectedCandidateInfo(values);
  };
  const dateTimeConversionInIso = (date, time) => {
    return new Date(
      `${new Date(date).toDateString()} ${new Date(time).toTimeString()}`
    );
  };
  const handleScheduleInterviewData = (e, type) => {
    if (type == "date") {
      setScheduleInterview({
        ...scheduleInterview,
        [e.target.name]: new Date(e.target.value).toISOString(),
        ["endDate"]: new Date(e.target.value).toISOString(),
      });
      setValue(e.target.name, new Date(e.target.value).toISOString());
      setValue("endDate", new Date(e.target.value).toISOString());
    } else if (type == "time") {
      setScheduleInterview({
        ...scheduleInterview,
        [e.target.name]: moment(e.target.value, "hh:mm a").format("lll"),
      });
      setValue(e.target.name, moment(e.target.value, "hh:mm a").format("lll"));
    }
  };
  const submitHandler = async (data: any) => {
    if (data) {
      const payload = { ...data };
      const convertedStartDateTime = dateTimeConversionInIso(
        payload?.startDate,
        payload?.startTime
      )?.getTime();
      const convertedEndDateTime = dateTimeConversionInIso(
        payload?.endDate,
        payload?.endTime
      )?.getTime();
      const fromTime = moment(
        convertedStartDateTime
      ).utc(false)?.toISOString();
      const toTime = moment(
        convertedEndDateTime
      )?.utc(false)?.toISOString();
      delete payload?.startDate,
        delete payload?.startTime,
        delete payload?.endDate,
        delete payload?.endTime;
      payload["fromTime"] = fromTime;
      payload["toTime"] = toTime;
      payload["email"] = candidateInfo;
      payload["cc"] = hostInfo;
      if(payload["hosts"]) {
        if (!payload["hosts"].includes(user?._id)) {
          payload["hosts"].push(user?._id);
        }
        // payload["hosts"]?.push(user?._id);
      }else {
        payload["hosts"] = [user?._id]
      }
      if (isRobiUserSelected) {
        payload.interviewType = "ai";
        if (data.prompt || knowledgeBase) {
          payload.prompt = [data.prompt, knowledgeBase].filter(Boolean).join("\n");
        }        
      } else {
        delete payload.prompt;
        delete payload.knowledgeBase;
      }      
      setScheduleInterviewPayload(payload);
      handleCloseScheduleInterviewPopUp();
    }
  };
  const submitFormForScheduleInterview = (e) => {
    e.preventDefault();
    if (emailInfo?.emailSubject == "") {
      return toast.error("Please enter email subject");
    } else if (emailInfo?.emailContent == "") {
      return toast.error("Please enter email content");
    } else {
      handleCloseScheduleInterviewPopUp();
      const finalPayload = { ...scheduleInterviewPayload };
      finalPayload["emailSubject"] = emailInfo?.emailSubject;
      finalPayload["emailBody"] = emailInfo?.emailContent;
      scheduleInterviewForCandidate(
        finalPayload,
        callbackForGettingMeetingInfo,
        setScheduleInterviewSuccessModal
      );
    }
  };
  const callbackForGettingMeetingInfo = (meetingInfo) => {
    setScheduleInterviewMeetingInfo(meetingInfo);
  };
  const getMoreHost = () => {
     dispatch(getUsers({ page: currentPageForHostPaging, limit: 10 }))
  };
  useEffect(() => {
    setUsers([]);
     dispatch(getUsers({ page: currentPageForHostPaging, limit: 10 }))
    dispatch(openJobFetchAction(dispatch));
  }, []);
  useEffect(() => {
    setCurrentPageForHostPaging((prevState) => prevState + 1);
    const mergedUsers = allUsers?.length > 0 ? [...allUsers, ...(userList || [])] : [...(userList || [])];
    const uniqueUsers = mergedUsers.filter( (user, index, self) => index === self.findIndex((u) => u._id === user._id) );
    setUsers(uniqueUsers);
  }, [userList]);
  useEffect(() => {
    if (jobSelection !== "") {
      dispatch(applicantsAgainstJob(jobSelection));
    }
  }, [jobSelection]);

  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="schedule_interview_main_wrapper">
        <form
        className="createInterview"
        onSubmit={handleSubmit(submitHandler)}
        >
        <div className="schedule_interview gap-5 align-items-start">
          <div className="schedule_interview_form">
              <h1 className="schedule_interview_title">Schedule Interview</h1>
              <div className="field_wrapper">
                <label htmlFor="">Jobs</label>
                <div className="select_plus wrapper_dropdown">
                  <select
                    name="jobId"
                    className="sect_select w-100 f16 graphik-reg"
                    {...register("jobId", { required: true })}
                  >
                    <option value="" className="f16 graphik-reg" >Select a job</option>
                    {open_job.length > 0 &&
                      open_job.map((item, i) => {
                        return (
                          <option key={i} value={item._id} className="c-black">
                            {item.jobTitle}
                          </option>
                        );
                      })}
                  </select>
                  <p
                    className="c-secondary f16"
                    id={`validation-schema-salaryRateId`}
                  >
                    {errors?.jobId?.message}
                  </p>
                </div>
              </div>
              <div className="field_wrapper m-0">
                <label htmlFor="">Hosts</label>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo-1"
                  multiple={true}
                  className="f16 graphik-reg"
                  options={allUsers?.filter(val => val?.roleId?.code == "ADMIN").length > 0 ? allUsers.filter(val => val?.roleId?.code == "ADMIN") : []}
                  onChange={handleHostSelect}
                  getOptionLabel={(option) =>
                    `${option?.firstName} ${option?.lastName}`
                  }
                  getOptionDisabled={(option) => {
                    if ( selectedHosts.some(h => h.email === "robi@stretegic.com") && option.email !== "robi@stretegic.com" ) {
                      return true;
                    }
                    if ( selectedHosts.length > 0 && option.email === "robi@stretegic.com" && !selectedHosts.some(h => h.email === "robi@stretegic.com") ) {
                      return true;
                    }
                    return false;
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="standard"
                      placeholder="Search Names..."
                    />
                  )}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={`${option.id}${1}`}>
                        {`${option?.firstName} ${option?.lastName}`}
                      </li>
                    );
                  }}
                  disableListWrap
                  ListboxProps={{
                    onScroll: (event: React.SyntheticEvent) => {
                      const listboxNode = event.currentTarget;
                      if (
                        listboxNode.scrollTop + listboxNode.clientHeight ===
                          listboxNode.scrollHeight &&
                        total !== allUsers?.length - 1
                      ) {
                        getMoreHost();
                      }
                    },
                  }}
                />
                <p
                  className="c-secondary f16"
                  id={`validation-schema-salaryRateId`}
                >
                  {/* @ts-ignore */}
                  {errors?.hosts?.message}
                </p>
              </div>
              <div className="field_wrapper mb-0">
                <label htmlFor="">Invite Candidate</label>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo-1"
                  multiple={false}
                  options={applicant_job}
                  value={selectedCandidateInfo}
                  onChange={handleCandidateSelect}
                  getOptionLabel={(option) => option?.applicantName}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="standard"
                      placeholder="Search Names..."
                    />
                  )}
                />
                <p
                  className="c-secondary f16"
                  id={`validation-schema-salaryRateId`}
                >
                  {/* @ts-ignore */}
                  {errors?.invitedCandidates?.message}
                </p>
              </div>
              {/* <div className="mt-3 customTagStyleForDesignCampaign border-bottom border-dark">
                  <label htmlFor="">Invite External People</label>
                  <Tags
                    tags={selectedEmail}
                    name="externalUserEmails"
                    placeholder="Add Emails (Press Enter)"
                    customInputClasses="customTagInput"
                    customTagClasses="customTags"
                    beforeAddValidate={validateEmail}
                    handleAddition={handleEmailAddition}
                    handleDelete={handleEmailDelete}
                  />
              </div> */}
              <div className="field_wrapper mb-0">
                <label htmlFor="">Interview Date and Time</label>
                <div className="date_time">
                  <input
                    type="date"
                    name="startDate"
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => {
                      const currentDate = new Date();
                      const selectedDate = new Date(e.target.value);
                      if (
                        selectedDate.toDateString() ===
                        currentDate.toDateString()
                      ) {
                        // If selected date is today
                        const currentHours = currentDate.getHours();
                        const currentMinutes = currentDate.getMinutes();
                        const currentTimeString = `${currentHours
                          .toString()
                          .padStart(2, "0")}:${currentMinutes
                          .toString()
                          .padStart(2, "0")}`;

                        // Set the minimum time to the current time
                        setMinStartTime(currentTimeString);
                      }
                      handleScheduleInterviewData(e, "date");
                      clearErrors("startDate");
                    }}
                  />
                  <input
                    type="time"
                    name="startTime"
                    disabled={scheduleInterview?.startDate ? false : true}
                    onChange={(e) => {
                      const currentTime = new Date();

                      const selectedTime = e.target.value;

                      // Extract hours and minutes from selected time
                      const [selectedHours, selectedMinutes] =
                        selectedTime.split(":");
                      const selectedDate = new Date(
                        scheduleInterview?.startDate
                      );
                      selectedDate.setHours(parseInt(selectedHours, 10));
                      selectedDate.setMinutes(parseInt(selectedMinutes, 10));

                      // Compare selected time with current time
                      if (selectedDate < currentTime) {
                        // Selected time is in the past
                        console.error("Selected time is in the past!");
                        setValue("startTime", "");
                        toast.error("Please select time that is not past");
                        // Handle error scenario
                      } else {
                        // Selected time is valid
                        handleScheduleInterviewData(e, "time");
                        clearErrors("startTime");
                        // Proceed with the selected time
                      }
                    }}
                  />
                  <span> To </span>
                  <input
                    type="date"
                    name="endDate"
                    disabled={true}
                    min={
                      scheduleInterview?.startDate
                        ? new Date(scheduleInterview?.startDate)
                            .toISOString()
                            .split("T")[0]
                        : new Date().toISOString().split("T")[0]
                    }
                    value={
                      scheduleInterview?.startDate
                        ? new Date(scheduleInterview?.startDate)
                            .toISOString()
                            .split("T")[0]
                        : ""
                    }
                    onChange={(e) => {
                      handleScheduleInterviewData(e, "date");
                      clearErrors("endDate");
                    }}
                  />
                  <input
                    type="time"
                    name="endTime"
                    disabled={scheduleInterview?.startTime ? false : true}
                    onChange={(e) => {
                      const userSelectedStartTime = new Date(
                        scheduleInterview?.startTime
                      )?.getTime();
                      const selectedEndTime = moment(
                        e.target.value,
                        "hh:mm a"
                      ).format("lll");
                      const currentSelectedEndTime = new Date(
                        selectedEndTime
                      )?.getTime();
                      if (currentSelectedEndTime > userSelectedStartTime) {
                        handleScheduleInterviewData(e, "time");
                        clearErrors("endTime");
                      } else {
                        if (scheduleInterview?.endTime !== "") {
                          setScheduleInterview({
                            ...scheduleInterview,
                            endTime: "",
                          });
                          setValue("endTime", "");
                        }
                        toast.error(
                          "Please select end time greater than start time"
                        );
                      }
                    }}
                  />
                </div>
                <p
                  className="c-secondary f16"
                  id={`validation-schema-salaryRateId`}
                >
                  {errors?.startDate?.message ||
                    errors?.startTime?.message ||
                    errors?.endDate?.message ||
                    errors?.endTime?.message}
                </p>
              </div>

              <div className="buttons mt-4">
                <Button
                  variant="filled"
                  label="Continue"
                  color="secondary"
                  size="medium"
                  type="submit"
                />
                <button
                  className="Skip-btn"
                  onClick={() => navigate(-1)}
                  type="button"
                >
                  Cancel
                </button>
              </div>
          </div>
          {isRobiUserSelected && (
            <div>
              <div className={"formGroupVideo interviewPrompt"}>
                <label htmlFor="video_title" className="f24 c-primary">
                  Prompt
                </label>
                <TextArea
                  control={control}
                  labelfontSize="f20"
                  name="prompt"
                  placeholder="Define guidelines for how Robi will interact with users and respond to certain prompts."
                  variant="borderBottom"
                />
              </div>
              <br />
              <div className={"formGroupVideo"}>
                <label htmlFor="video_title" className="f24 c-primary">
                Knowledge Base
                </label>
                <p className="f16 graphik-reg c-gray">
                  Upload documents with information you want Robi to understand
                  and Use in the Interview.
                </p>
              </div>
              <div className="mb-2">
                <FileUploader
                  multiple={true}
                  size="size-10"
                  customClass="simpleButton"
                  labelOftheButton="Upload File"
                  acceptExtension={"pdf/*"}
                  getUploadedFile={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setUploadedAssets(file);
                      handleFileUpload(file);
                    }
                  }}
                />
                {uploadedAssets?.name ? (
                  <div className={`d-flex my-1 gap-2 align-items-center`}>
                    <FaFile className="f16 c-primary graphik-reg" />
                    <p className="f16 c-primary graphik-reg">
                      {uploadedAssets.name}
                    </p>
                    <RxCross1
                      onClick={() => {
                        setUploadedAssets(null);
                        setKnowledgeBase(null)
                      }}
                      className="cursor-pointer c-gray f16 graphik-reg"
                    />
                  </div>
                ) : (
                  ""
                )}
              </div>
              <div>
                <label htmlFor="video_title" className="f24 c-primary">
                  Preview
                </label>
                <div>
                  <img
                    style={{ maxHeight: "200px", objectFit: "cover" }}
                    className="w-100 h-100"
                    src="https://files2.heygen.ai/avatar/v3/a7c86cb77b3144948bf8020f6e734bbf_45640/preview_talk_1.webp"
                    alt="avatar image"
                  />
                </div>
                <p className="text-center  my-2 f16 c-primary">
                  <span
                    onClick={() => setShowCouresPreviewModal(true)}
                    className="cursor-pointer"
                  >
                    Preview Interactive Avatar <IoMdResize />
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
        </form>
      </div>
      <ScheduleInterviewRecruitmentModal
        show={showScheduleInterviewPopUp}
        onHide={handleCloseScheduleInterviewPopUp}
        hostInfo={hostInfo}
        candidateInfo={candidateInfo}
        emailInfo={emailInfo}
        setEmailInfo={setEmailInfo}
        setCandidateInfo={setCandidateInfo}
        setHostInfo={setHostInfo}
        setScheduleInterviewPayload={setScheduleInterviewPayload}
        scheduleInterviewPayload={scheduleInterviewPayload}
        sendEmail={(e) => submitFormForScheduleInterview(e)}
        externalEmails={selectedEmail.length > 0 ? selectedEmail : undefined}
      />
      <CopyEmailAndlinkINterviewModal
        show={showScheduleInterviewSuccessModal}
        onHide={handleCloseScheduleInterviewSuccessModal}
        link={scheduleInterviewMeetingInfo?.meetingLink}
        password={scheduleInterviewMeetingInfo?.meetingPassword}
      />
      <CoursePreviewModal
        show={showCouresPreviewModal}
        setShow={setShowCouresPreviewModal}
        imgSrc="https://files2.heygen.ai/avatar/v3/a7c86cb77b3144948bf8020f6e734bbf_45640/preview_talk_1.webp"
      />
    </Loading>
  );
};

export default SchedulerInterview;
