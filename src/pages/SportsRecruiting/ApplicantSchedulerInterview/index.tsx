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
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { getUsers } from "src/store/apps/auth";

const SchedulerInterview = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const userList = useAppSelector((state) => state.auth.userList);
  const total = useAppSelector((state) => state.auth.total);
  const { user } = useAuth();

  const {
    interviewAdd: {
      handleSubmit,
      watch,
      register,
      setValue,
      clearErrors,
      formState: { errors },
    },
  } = useRecruitment(null);
  const [searchText, setSearchText] = useState("");
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);
  const {
    store: { recruitmentTeamNeeds, prospects, status },
    getRecruitmentSportsTeamNeeds,
    getSportsProspectsByPostion,
    scheduleSportsInterviewForCandidate,
  } = useSportsRecruitment();
  const fetchTasks = async () => {
    await getRecruitmentSportsTeamNeeds(`search=${searchText ?? ""}`);
  };
  const [positionId, setPositionId] = useState('');
  const [playerId, setPlayerId] = useState('');
  useEffect(() => {
    fetchTasks()
  }, [selectedSports]);
  useEffect(() => {
    if (!positionId) return;
    getSportsProspectsByPostion(positionId);
  }, [positionId]);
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
    setValue(
      "hosts",
      values.map((option) => option?._id)
    );
    clearErrors("hosts");
    setHostInfo(values.map((option) => option?.email));
  };
  const handleCandidateSelect = (event, values) => {
    setValue("invitedCandidates", [values?._id]);
    clearErrors("invitedCandidates");
    setCandidateInfo([values?.email]);
    setSelectedCandidateInfo(values);
    setPlayerId(values?._id)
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
      const payload: any = {}; // Initialize the payload object
      const convertedStartDateTime = dateTimeConversionInIso(
        data?.startDate,
        data?.startTime
      )?.getTime();
      const convertedEndDateTime = dateTimeConversionInIso(
        data?.endDate,
        data?.endTime
      )?.getTime();

      // Convert the times to ISO strings with the offset
      const fromTime = new Date(
        convertedStartDateTime + 5 * 60 * 60 * 1000
      )?.toISOString();
      const toTime = new Date(
        convertedEndDateTime + 5 * 60 * 60 * 1000
      )?.toISOString();

      // Construct only the required fields
      payload["positionId"] = positionId; // Use your actual positionId variable
      payload["playerId"] = playerId; // Use your actual playerId variable
      payload["hosts"] = [user?._id]; // Assuming user ID is required as an array
      payload["email"] = ["stretegic@yopmail.com"]; // Static value as per your example
      payload["fromTime"] = fromTime;
      payload["toTime"] = toTime;

      // Set the schedule payload and handle close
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
      scheduleSportsInterviewForCandidate(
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
    if (allUsers?.length > 0 && !isEqual(allUsers, userList)) {
      setUsers((previousUsers) => [...previousUsers, ...userList]);
    } else {
      setUsers(userList);
    }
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
        <div className="sports_applicant_schedule_interview">
          <div className="schedule_interview_form">
            <h1 className="schedule_interview_title">Schedule Interview</h1>
            <form
              className="createInterview"
              onSubmit={handleSubmit(submitHandler)}
            >
              <div className="field_wrapper">
                <label htmlFor="">Position</label>
                <div className="select_plus wrapper_dropdown">
                  <select
                    name="jobId"
                    className="sect_select w-100"
                    {...register("jobId", { required: true })}
                    onChange={(e) => setPositionId(e.target.value)} // Save the selected id
                  >
                    <option value="">Position</option>
                    {recruitmentTeamNeeds?.total > 0 &&
                      recruitmentTeamNeeds?.positions?.map((item, i) => (
                        <option key={i} value={item?._id}>
                          {item?.positionTitle}
                        </option>
                      ))}
                  </select>
                  <p
                    className="c-secondary f16"
                    id={`validation-schema-salaryRateId`}
                  >
                    {errors?.jobId?.message}
                  </p>
                </div>
              </div>
              <div className="field_wrapper">
                <label htmlFor="">Hosts</label>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo-1"
                  multiple={true}
                  options={allUsers?.length > 0 ? allUsers : []}
                  onChange={handleHostSelect}
                  getOptionLabel={(option) =>
                    `${option?.firstName} ${option?.lastName}`
                  }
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
              <div className="field_wrapper">
                <label htmlFor="">Invite Prospect</label>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo-1"
                  multiple={false}
                  options={prospects}
                  value={selectedCandidateInfo}
                  onChange={handleCandidateSelect}
                  getOptionLabel={(option) => option?.playerId?.meta?.fullName}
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
              <div className="field_wrapper">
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
                {/* <Button
                  variant="filled"
                  label="Generate Link"
                  color="primary"
                  size="medium"
                  type="button"
                /> */}
                <button
                  className="Skip-btn"
                  onClick={() => navigate(-1)}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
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
      />
      <CopyEmailAndlinkINterviewModal
        show={showScheduleInterviewSuccessModal}
        onHide={handleCloseScheduleInterviewSuccessModal}
        link={scheduleInterviewMeetingInfo?.meetingLink}
        password={scheduleInterviewMeetingInfo?.meetingPassword}
        module={"SportsRecruiting"}
      />
    </Loading>
  );
};

export default SchedulerInterview;