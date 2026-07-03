import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "src/store";

import { scheduleEventSchema } from "src/schema";
import { isSuccessResponse } from "src/constants/apiResponses";
// ** Actions Imports
import { createInstantMeetingForUsers, createScheduleMeetingEventForUsers, endMeetingAsHost, endMeetingViaGuest, joinMeetingViaGuest, joinMeetingViaUser, scheduleInfoFirebase } from "src/store/apps/scheduleEvent";
import { useFireStore } from "../useFirestore";

const scheduleEventDefaultValues = {
  eventName: "",
  eventPrivacy: "",
  eventInvitedPeoples: [],
  externalUserEmails: [],
  fromTime: "",
  toTime: "",
  eventDescription: "",
  workspaceId: "",
  workspaceFolderId: "",
};
const joinMeetingDefaultValues = {
  password: "",
};

export const useEventSchedule = (data: string | null) => {
  const navigate = useNavigate();
  // ** Hook
  const store = useSelector((state: RootState) => state.scheduleEvent);
  const { subscribeToRealtimeUpdatesWithPaginationInFireStore } =
    useFireStore();
  const scheduleEvent = useForm({
    defaultValues: scheduleEventDefaultValues,
    mode: "onChange",
    resolver: yupResolver(scheduleEventSchema.scheduleEvent),
  });
  const joinMeeting = useForm({
    defaultValues: joinMeetingDefaultValues,
    mode: "onChange",
    resolver: yupResolver(scheduleEventSchema.joinMeeting),
  });

  const dispatch = useDispatch<AppDispatch>();

  //   add new job skill
  const addNewJobSkill = async (data: any) => {

  };

  const createInstantMeeting = async (
    data: any,
  ) => {
    dispatch(createInstantMeetingForUsers({ ...data })).then(
      ({ payload }: any) => {
        try {
          if (!isSuccessResponse(payload)) return;
          window.open(`/event/instant-meeting/${payload?.data?._id}`, "_blank");
        } catch (error) {
          console.log("============API_ERROR===============");
        }
      }
    );
  };
  const createScheduleMeetingEvent = async (
    data: any,
    setShow: any,
    getScheduleOfSelectedDate: any,
    calendarStartDate: any,
    calendarEndDate: any,
    reset: any,
    setSelectedUsers: any,
  ) => {
    dispatch(createScheduleMeetingEventForUsers({ ...data })).then(
      ({ payload }: any) => {
        try {
          if (!isSuccessResponse(payload)) return;
          setShow(false);
          reset();
          setSelectedUsers([]);
          getScheduleOfSelectedDate(calendarStartDate, calendarEndDate);
        } catch (error) {
          console.log("============API_ERROR===============");
        }
      }
    );
  };
  const joinMeetingAsUser = async (
    params: any,
  ) => {
    dispatch(joinMeetingViaUser(params))
  };
  const joinMeetingAsGuest = async (
    params: any,
  ) => {
    dispatch(joinMeetingViaGuest(params))
  };
  const endMeeting = async (
    params: any,
  ) => {
    dispatch(endMeetingAsHost(params)).then(
      ({ payload }: any) => {
        try {
          if (!isSuccessResponse(payload)) return;
          navigate(-1);
        } catch (error) {
          console.log("============API_ERROR===============");
        }
      }
    );
  };
  const endMeetingAsGuest = async () => {
    dispatch(endMeetingViaGuest(null));
  };

  const realtimeScheduleMeetingHandler = async (
    collectionRef,
    queries,
    innerDataFetching,
    meetingId
  ) => {
    const unsubscribe = subscribeToRealtimeUpdatesWithPaginationInFireStore(
      collectionRef,
      queries,
      innerDataFetching,
      meetingId,
      (meetingInfo: any[]) => {
        if (meetingInfo?.length > 0) {
          if (Array.isArray(meetingInfo)) {
            dispatch(scheduleInfoFirebase(meetingInfo[0]));
          } else if (meetingInfo !== null) {
            dispatch(scheduleInfoFirebase(meetingInfo));
          }
        }
      }
    );
    return unsubscribe;
  };

  return {
    store,
    scheduleEvent,
    joinMeeting,
    createScheduleMeetingEvent,
    addNewJobSkill,
    createInstantMeeting,
    joinMeetingAsUser,
    joinMeetingAsGuest,
    endMeeting,
    endMeetingAsGuest,
    realtimeScheduleMeetingHandler
  };
};
