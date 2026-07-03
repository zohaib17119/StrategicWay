/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import Service from "../../../Services/recruitment.service";

interface InitialState {
  countForJobApplicationStatus: null;
  scheduleInterviews: [];
  scheduleInterviewDetail: any;
  scheduleInterviewToken: "";
  offerLetters: [];
  offerLetterDetail: {};
  offerLetterEdit: any;
  jobSkills: [];
  openJobs: [];
  candidateRating: [];
  jobDetail: any;
  jobEdit: any;
  applicantDetail: null;
  editApplicantDetail: any;
  openJobAssociatedWithUrl: {};
  jobApplicants: [];
  candidateSearchInfo: [];
  hostSearchInfo: [];
  jobScreenData: null;
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// Get count for DashBoard Job Status
export const getCountForJobApplicationFetchAction = createAsyncThunk(
  "getCountForDashBoardJobStatus",
  async (dispatch: Dispatch) => {
    const response = await Service.countForDashBoardRegardingJobStatus();
    dispatch(
      slice.actions.handleCountForJobApplicationStatus(
        response?.data?.data?.data
      )
    );
  }
);
// Post Job Skill
export const postAJobSkillAction = createAsyncThunk(
  "postAJobSkill",
  async (data: any, { getState, dispatch }: Redux) => {
    try {
      const response = await Service.postJobSkills(data);
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Post Job
export const postAJobAction = createAsyncThunk(
  "postAJob",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postJobs(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const postAddRatingAction = createAsyncThunk(
  "AddRating",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postAddRating(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Job
export const deleteJobAction = createAsyncThunk(
  "deleteJob",
  async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteJob(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Job
export const editJobAction = createAsyncThunk(
  "editJob",
  async (payload: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.editJob(payload);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Post Candidate Application
export const postAJobApplicationAction = createAsyncThunk(
  "postAJobApplication",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postJobApplication(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Post Candidate Application
export const editAJobApplicationAction = createAsyncThunk(
  "editAJobApplicationAction",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.editJobApplication(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Candidate Application
export const deleteCandidateApplicationAction = createAsyncThunk(
  "deleteCandidateApplicationAction",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteJobApplication(params);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Post Interview Schedule
export const postInterviewScheduleAction = createAsyncThunk(
  "postInterviewSchedule",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postScheduleInterview(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      return response?.data?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Interview Schedule
export const updateScheduledInterviewAction = createAsyncThunk(
  "updateScheduledInterviewAction",
  async (payload: any, { getState, dispatch }: Redux) => {
    if (payload?.showLoader) dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateScheduledInterview(payload?.data);
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("success"));
      if (payload?.showToast) toast.success(response.data.message);
    } catch (error) {
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Interview Schedule
export const deleteScheduleInterviewAction = createAsyncThunk(
  "deleteScheduleInterview",
  async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteScheduledInterview(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Post Offer Letter
export const postOfferLetterAction = createAsyncThunk(
  "postOfferLetter",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postOfferLetter(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Offer Letter
export const editOfferLetterAction = createAsyncThunk(
  "editOfferLetter",
  async (payload: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.editOfferLetter(payload);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Offer Letter
export const deleteOfferLetterAction = createAsyncThunk(
  "deleteOfferLetter",
  async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteOfferLetter(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Get All Schedule Interviews
export const userAllScheduleInterviews = createAsyncThunk(
  "getUserAllScheduleInterviews",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getScheduleInterview(
      params?.startDate,
      params?.endDate
    );
    const mergedAllScheduleInterviews = [
      ...params?.existingScheduleInterview,
      response?.data?.data,
    ];
    dispatch(slice.actions.handleScheduleInterviews(response?.data?.data));
  }
);
// Get Schedule Interview Detail
export const scheduleInterviewDetailAction = createAsyncThunk(
  "schedule_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getScheduleInterviewDetail(params);
    dispatch(slice.actions.handleScheduleInterviewDetail(response.data.data));
  }
);
// Empty Schedule Interview Detail
export const saveInterviewDetailAction = createAsyncThunk(
  "empty_schedule_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleInterviewDetail(params));
  }
);
// Get Schedule Interview Detail For UnAuthenticated User
export const openScheduleInterviewDetailAction = createAsyncThunk(
  "open_schedule_interview_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getOpenScheduleInterviewDetail(params);
    dispatch(slice.actions.handleScheduleInterviewDetail(response.data.data));
  }
);
// Join Schedule Interview Detail
export const joinScheduleInterviewAction = createAsyncThunk(
  "join_schedule_interview_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.joinScheduleInterviewMeeting(params);
    dispatch(slice.actions.handleScheduleInterviewToken(response.data.data));
  }
);
// Join Schedule Interview Detail
export const joinSportsScheduleInterviewAction = createAsyncThunk(
  "join_schedule_interview_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.joinSportsScheduleInterviewMeeting(params);
    dispatch(slice.actions.handleScheduleInterviewToken(response.data.data));
  }
);
// Leave Schedule Interview Detail
export const leaveScheduleInterviewAction = createAsyncThunk(
  "leave_schedule_interview_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleInterviewToken(params));
  }
);
// Join Schedule Interview Detail As Guest
export const joinScheduleInterviewAsGuestAction = createAsyncThunk(
  "join_schedule_interview_as_guest_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.joinScheduleInterviewAsGuestMeeting(params);
    dispatch(slice.actions.handleScheduleInterviewToken(response.data.data));
  }
);
// Get All Offer Letters
export const userAllOfferLetter = createAsyncThunk(
  "getUserAllOfferLetters",
  async (page: any, { dispatch, getState }: Redux) => {
    const response = await Service.getOfferLetters(page);
    dispatch(slice.actions.handleAllOfferLetter(response?.data?.data));
  }
);
// Get Offer Letter Detail
export const userOfferLetterDetail = createAsyncThunk(
  "getUserOfferLetterDetail",
  async (id: any, { dispatch, getState }: Redux) => {
    const response = await Service.getOfferLetterDetail(id);
    dispatch(slice.actions.handleOfferLetterDetail(response?.data?.data));
  }
);
// Get All Job Applicants
export const userJobApplicants = createAsyncThunk(
  "getUserJobApplicants",
  async (page: any, { dispatch, getState }: Redux) => {
    const response = await Service.getJobApplicants(page);
    dispatch(slice.actions.handleAllJobApplicant(response?.data?.data));
  }
);
// Get All Jobs Applicants By Status
export const userJobApplicantsByStatus = createAsyncThunk(
  "getUserJobApplicantsByStatus",
  async (payload: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getJobApplicantsByStatus(payload);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleAllJobApplicant(response?.data?.data));
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Get Applicants against the job id with pagination
export const allApplicantsAgainstJob = createAsyncThunk(
  "allApplicantsAgainstJob",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getApplicantsByJobWithPagination(params);
    dispatch(slice.actions.handleAllJobApplicant(response.data.data));
  }
);
// Get Applicants against the job id
export const applicantsAgainstJob = createAsyncThunk(
  "applicant_against_job",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getApplicantAgainstJob(params);
    dispatch(slice.actions.handleAllJobApplicant(response.data.data));
  }
);
// Get Applicant Detail
export const applicantDetailAction = createAsyncThunk(
  "applicant_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getApplicantsDetail(params);
    dispatch(slice.actions.handleApplicantDetail(response.data.data));
    let schedule = {
      data: {
        invitedCandidates: [response?.data?.data],
        jobId: response?.data?.data?.jobId,
      },
    };
    dispatch(slice.actions.handleScheduleInterviewDetail(schedule));
  }
);
// Get Open Job Skills
export const openJobSkillsAction = createAsyncThunk(
  "open_job_skills",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getOpenJobSkills();
    dispatch(slice.actions.handleAllJobSkills(response.data.data));
  }
);
// Get Open Jobs
export const openJobsAction = createAsyncThunk(
  "open_jobs",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getOpenJobs(params);
    dispatch(slice.actions.handleAllOpenJobs(response.data.data));
  }
);
// Get Job Detail
export const jobDetailAction = createAsyncThunk(
  "job_detail_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.jobDetail(params);
    dispatch(slice.actions.handleJobDetail(response.data.data));
  }
);
// Change Current Job Status
export const changeJobStatusAction = createAsyncThunk(
  "change_job_status",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.changeCurrentJobStatus(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Open Job Associated With Job Url
export const openJobAssociatedWithUrlAction = createAsyncThunk(
  "openJobAssociatedWithUrlAction",
  async (jobUrl: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getOpenJobAssociatedWithUrl(jobUrl);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(
        slice.actions.handleOpenJobAssociatedWithUrl(response.data.data)
      );
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Submit Open Job Application Open for Public
export const postJobOpenForPublic = createAsyncThunk(
  "postJobOpenForPublic",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postJobApplicationOpenForPublic(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const saveJobScreenData = createAsyncThunk(
  "saveInfoForJobScreen",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleSaveJobScreenData(data));
  }
);
export const saveEditJobScreenData = createAsyncThunk(
  "saveInfoForJobEditScreen",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleJobEdit(data));
  }
);
export const saveEditApplicantDetailScreenData = createAsyncThunk(
  "saveInfoForApplicantEditScreen",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleEditApplicantDetail(data));
  }
);
export const saveEditOfferLetterScreenData = createAsyncThunk(
  "saveInfoForOfferLetterEditScreen",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleEditOfferLetterDetail(data));
  }
);
export const slice = createSlice({
  name: "recruitment",
  initialState: {
    countForJobApplicationStatus: null,
    scheduleInterviews: [],
    scheduleInterviewDetail: {},
    scheduleInterviewToken: "",
    offerLetters: [],
    offerLetterDetail: {},
    offerLetterEdit: {},
    jobApplicants: [],
    jobSkills: [],
    openJobs: [],
    jobDetail: {},
    jobEdit: {},
    applicantDetail: {},
    editApplicantDetail: {},
    openJobAssociatedWithUrl: {},
    candidateSearchInfo: [],
    hostSearchInfo: [],
    jobScreenData: null,
    status: "idle",
  } as InitialState,
  reducers: {
    handleCountForJobApplicationStatus: (state, action) => {
      return { ...state, countForJobApplicationStatus: action.payload };
    },
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleScheduleInterviews: (state, action) => {
      return {
        ...state,
        scheduleInterviews: action?.payload,
      };
    },
    handleAllOfferLetter: (state, action) => {
      return { ...state, offerLetters: action.payload };
    },
    handleOfferLetterDetail: (state, action) => {
      return { ...state, offerLetterDetail: action.payload };
    },
    handleEditOfferLetterDetail: (state, action) => {
      return { ...state, offerLetterEdit: action.payload };
    },
    handleAllJobApplicant: (state, action) => {
      return { ...state, jobApplicants: action.payload };
    },
    handleAllJobSkills: (state, action) => {
      return { ...state, jobSkills: action.payload };
    },
    handleAllOpenJobs: (state, action) => {
      return { ...state, openJobs: action.payload };
    },
    handleJobDetail: (state, action) => {
      return { ...state, jobDetail: action.payload };
    },
    handleJobEdit: (state, action) => {
      return { ...state, jobEdit: action.payload };
    },
    handleApplicantDetail: (state, action) => {
      return { ...state, applicantDetail: action.payload };
    },
    handleEditApplicantDetail: (state, action) => {
      return { ...state, editApplicantDetail: action.payload };
    },
    handleScheduleInterviewDetail: (state, action) => {
      return { ...state, scheduleInterviewDetail: action.payload };
    },
    handleScheduleInterviewToken: (state, action) => {
      return { ...state, scheduleInterviewToken: action.payload };
    },
    handleOpenJobAssociatedWithUrl: (state, action) => {
      return { ...state, openJobAssociatedWithUrl: action.payload };
    },
    handleSaveJobScreenData: (state, action) => {
      return { ...state, jobScreenData: action.payload };
    },
  },
});

export const { handleStatus } = slice.actions;

export default slice.reducer;
