import React, { useEffect, useLayoutEffect, useState } from "react";
import { useForm } from "react-hook-form";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { Autocomplete, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { AppDispatch, useAppSelector } from "src/store";
import { useAuth } from "src/hooks/form/useAuth";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import Loading from "src/components/Loading";
import Button from 'src/components/common/Button'
import "./UpdateScheduledInterview.css";

const UpdateScheduledInterview = (props) => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const interviewInfo = state?.interviewInfo;
  const dispatch = useDispatch<AppDispatch>();
  const {
    fetchAllUsers,
  } = useAuth(null);
  const userList = useAppSelector((state) => state.auth.userList);

  const { updateScheduledInterviewForCandidate } = useRecruitment(null);
  const store = useSelector((state: any) => state.recruitment);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    control,
    watch,
  } = useForm({
    defaultValues: {
      hosts: [],
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
    },
  });
  const [currentPageForHostPaging, setCurrentPageForHostPaging] = useState(1);
  const [remainingUsers, setRemainingUsers] = useState([]);
  const [currentPresentHosts, setCurrentPresentHosts] = useState([]);
  const [presentInvitedCandidates, setPresentInvitedCandidates] = useState([]);
  const [scheduleInterview, setScheduleInterview] = useState(null);
  const filterUsers = async () => {
    let allFilteredUsers = [];
    if (userList?.result?.length > 0) {
      let users = await userList?.result?.map((user) => {
        if (
          interviewInfo?.data?.hosts?.filter((host) => host?._id !== user?._id)
            ?.length == 0
        ) {
          allFilteredUsers?.push(user);
        }
      });
      await Promise.all(users);
      if (allFilteredUsers?.length > 0) {
        if (remainingUsers?.length > 0) {
          setRemainingUsers((previousRemainingUsers) => [
            ...previousRemainingUsers,
            ...allFilteredUsers,
          ]);
        } else {
          setRemainingUsers(allFilteredUsers);
        }
      } else {
        setRemainingUsers(userList?.result);
      }
    } else {
      setRemainingUsers([]);
    }
  };
  const saveHostAndCandidateInfo = async () => {
    let currentHosts = [],
      invitedCandidates = [];
    const resultHost = interviewInfo?.data?.hosts?.map((hostInfo) => {
      currentHosts.push(hostInfo?._id);
    });
    const resultCandidates = interviewInfo?.data?.invitedCandidates?.map(
      (candidateInfo) => {
        invitedCandidates.push(candidateInfo?._id);
      }
    );
    await Promise.all([resultHost, resultCandidates]);
    setCurrentPresentHosts(currentHosts);
    setPresentInvitedCandidates(invitedCandidates);
  };
  const handleHostSelect = (event, values) => {
    setValue(
      "hosts",
      values.map((option) => option?._id)
    );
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
    const { hosts, startDate, startTime, endDate, endTime } = data;
    if (
      hosts?.length == 0 &&
      startDate == "" &&
      startTime == "" &&
      endDate == "" &&
      endTime == ""
    )
      return toast.error("Please update any field for save changes");
    const payload = { ...data };
    let convertStartTime = 0,
      convertedStartDateTime = "",
      convertedEndDateTime = "",
      convertEndTime = 0;
    if (payload?.startDate !== "" && payload?.startTime !== "") {
      convertedStartDateTime = dateTimeConversionInIso(
        payload?.startDate,
        payload?.startTime
      )?.toISOString();
      convertStartTime = dateTimeConversionInIso(
        payload?.startDate,
        payload?.startTime
      )?.getTime();
    } else if (payload?.startDate !== "" && payload?.startTime == "") {
      convertedStartDateTime = dateTimeConversionInIso(
        payload?.startDate,
        moment(interviewInfo?.fromTime).format("MMMM DD,YYYY HH:mm:a")
      )?.toISOString();
      convertStartTime = dateTimeConversionInIso(
        payload?.startDate,
        moment(interviewInfo?.fromTime).format("MMMM DD,YYYY HH:mm:a")
      )?.getTime();
    } else if (payload?.startDate == "" && payload?.startTime !== "") {
      convertedStartDateTime = dateTimeConversionInIso(
        new Date(interviewInfo?.fromTime).toISOString().split("T")[0],
        payload?.startTime
      )?.toISOString();
      convertStartTime = dateTimeConversionInIso(
        new Date(interviewInfo?.fromTime).toISOString().split("T")[0],
        payload?.startTime
      )?.getTime();
    }
    if (payload?.endDate !== "" && payload?.endTime !== "") {
      convertedEndDateTime = dateTimeConversionInIso(
        payload?.endDate,
        payload?.endTime
      )?.toISOString();
      convertEndTime = dateTimeConversionInIso(
        payload?.endDate,
        payload?.endTime
      )?.getTime();
    } else if (payload?.endDate !== "" && payload?.endTime == "") {
      convertedEndDateTime = dateTimeConversionInIso(
        payload?.endDate,
        moment(interviewInfo?.toTime).format("MMMM DD,YYYY HH:mm:a")
      )?.toISOString();
      convertEndTime = dateTimeConversionInIso(
        payload?.endDate,
        moment(interviewInfo?.toTime).format("MMMM DD,YYYY HH:mm:a")
      )?.getTime();
    } else if (payload?.endDate == "" && payload?.endTime !== "") {
      convertedEndDateTime = dateTimeConversionInIso(
        new Date(interviewInfo?.toTime).toISOString().split("T")[0],
        payload?.endTime
      )?.toISOString();
      convertEndTime = dateTimeConversionInIso(
        new Date(interviewInfo?.toTime).toISOString().split("T")[0],
        payload?.endTime
      )?.getTime();
    }
    delete payload?.startDate,
      delete payload?.startTime,
      delete payload?.endDate,
      delete payload?.endTime;
    if (hosts?.length == 0) {
      delete payload?.hosts;
    }
    if (convertedStartDateTime !== "") {
      const fromTime = new Date(
        convertStartTime + 5 * 60 * 60 * 1000
      )?.toISOString();
      payload["fromTime"] = fromTime;
    } else {
      payload["fromTime"] = interviewInfo?.fromTime;
    }
    if (convertedEndDateTime !== "") {
      const toTime = new Date(
        convertEndTime + 5 * 60 * 60 * 1000
      )?.toISOString();
      payload["toTime"] = toTime;
    } else {
      payload["toTime"] = interviewInfo?.toTime;
    }
    payload["_id"] = interviewInfo?._id;
    payload["jobId"] = interviewInfo?.data?.jobId?._id;
    payload["email"] = interviewInfo?.data?.invitedCandidates[0]?.email;
    payload["hosts"] = hosts?.length > 0 ? hosts : currentPresentHosts;
    payload["invitedCandidates"] = presentInvitedCandidates;
    payload["data"] = {
      hosts: hosts?.length > 0 ? hosts : currentPresentHosts,
      jobId: interviewInfo?.data?.jobId?._id,
      invitedCandidates: presentInvitedCandidates,
      urlCode: interviewInfo?.data?.urlCode,
      meetingStatus: "pending",
      roomId: interviewInfo?.data?.roomId,
      meetingPassword: interviewInfo?.data?.meetingPassword,
      rating: {
        rate: 0,
        note: "",
      },
    };
    updateScheduledInterviewForCandidate(payload, true, true);
  };
  const getMoreHost = () => {
    fetchAllUsers({ page: currentPageForHostPaging, limit: 10 });
  };
  useLayoutEffect(() => {
    fetchAllUsers({ page: currentPageForHostPaging, limit: 10 });
    saveHostAndCandidateInfo();
  }, []);
  useEffect(() => {
    setCurrentPageForHostPaging((prevState) => prevState + 1);
    filterUsers();
  }, [userList]);
  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="schedule_interview_main_wrapper">
        <div className="schedule_interview">
          <div className="schedule_interview_form">
            <h1 className="schedule_interview_title">
              Update Scheduled Interview
            </h1>
            <form
              className="createInterview"
              onSubmit={handleSubmit(submitHandler)}
            >
              <div className="field_wrapper">
                <label htmlFor="">Hosts</label>
                <Autocomplete
                  disablePortal
                  id="combo-box-demo-1"
                  multiple
                  options={remainingUsers}
                  defaultValue={interviewInfo?.data?.hosts}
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
                  ListboxProps={{
                    onScroll: (event: React.SyntheticEvent) => {
                      const listboxNode = event.currentTarget;
                      if (
                        listboxNode.scrollTop + listboxNode.clientHeight ===
                          listboxNode.scrollHeight &&
                        userList?.count !== remainingUsers?.length - 1
                      ) {
                        getMoreHost();
                      }
                    },
                  }}
                />
              </div>
              <div className="field_wrapper">
                <label htmlFor="">Interview Date and Time</label>
                <div className="date_time">
                  <input
                    type="date"
                    name="startDate"
                    min={new Date().toISOString().split("T")[0]}
                    defaultValue={
                      new Date(interviewInfo?.fromTime)
                        .toISOString()
                        .split("T")[0]
                    }
                    onChange={(e) => handleScheduleInterviewData(e, "date")}
                  />
                  <input
                    type="time"
                    name="startTime"
                    defaultValue={moment(
                      new Date(interviewInfo?.fromTime)?.getTime() -
                        5 * 60 * 60 * 1000
                    ).format("HH:mm")}
                    onChange={(e) => handleScheduleInterviewData(e, "time")}
                  />
                  <span> To </span>
                  <input
                    type="date"
                    name="endDate"
                    disabled={true}
                    min={new Date().toISOString().split("T")[0]}
                    value={
                      scheduleInterview?.startDate
                        ? new Date(scheduleInterview?.startDate)
                            .toISOString()
                            .split("T")[0]
                        : new Date(interviewInfo?.toTime)
                            .toISOString()
                            .split("T")[0]
                    }
                    onChange={(e) => handleScheduleInterviewData(e, "date")}
                  />
                  <input
                    type="time"
                    name="endTime"
                    defaultValue={moment(
                      new Date(interviewInfo?.toTime)?.getTime() -
                        5 * 60 * 60 * 1000
                    ).format("HH:mm")}
                    onChange={(e) => handleScheduleInterviewData(e, "time")}
                  />
                </div>
              </div>

              <div className="buttons mt-4">
                <Button
                  variant="filled"
                  label="Save Changes"
                  color="primary"
                  size="medium"
                  type="submit"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </Loading>
  );
};

export default UpdateScheduledInterview;
