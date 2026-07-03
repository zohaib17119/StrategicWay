import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import moment from 'moment';
// ** Store Imports
import { useDispatch, useSelector } from "react-redux";

// ** Types import
import { RootState, AppDispatch } from "src/store";

import { recruitmentSchema } from "src/schema";
// ** Actions Imports
import {
  openJobsAction,
  changeJobStatusAction,
  postAJobSkillAction,
  postAJobAction,
  deleteJobAction,
  editJobAction,
  postAJobApplicationAction,
  editAJobApplicationAction,
  deleteCandidateApplicationAction,
  postInterviewScheduleAction,
  updateScheduledInterviewAction,
  deleteScheduleInterviewAction,
  postOfferLetterAction,
  editOfferLetterAction,
  deleteOfferLetterAction,
  postAddRatingAction,
  postJobOpenForPublic,
} from "src/store/apps/recruitment";
import { useMemo } from "react";

const jobAddDefaultValues = {
  jobTitle: "",
  department: "",
  skills: [],
  location: "",
  startDate: "",
  jobType: "",
  salaryRate: "",
  jobDescription: "",
  Name: "",
  Email: "",
  PhoneNumber: "",
  HomeAddress: "",
  Resume: "",
  CoverLetter: "",
  PortfolioLink: "",
  ApplicationSource: "",
  applicationQuestions: [{ question: "" }],
  interviewQuestions: [{ question: "" }],
};
const candidateAddDefaultValues = {
  applicantName: "",
  jobId: "",
  email: "",
  location: "",
  phoneNumber: "",
  coverLetter: "",
};
const scheduleInterviewAddDefaultValues = {
  jobId: "",
  hosts: undefined,
  invitedCandidates: undefined,
  externalUserEmails: [],
  startDate: "",
  startTime: "",
  endDate: "",
  endTime: "",
};
const offerLetterAddDefaultValues = {
  jobId: "",
  applicantId: "",
  applicantEmail: "",
  startDate: "",
  salaryRateId: "",
  offerExpires: "",
};

export const useRecruitment = (data: string | null) => {
  const routerLocation = useLocation();
  const robiJobData = routerLocation.state;
  const navigate = useNavigate();
  // ** Hook
  const store = useSelector((state: RootState) => state.recruitment);
  const jobAdd = useForm({
    defaultValues:
      store?.jobScreenData !== null
        ? store?.jobScreenData
        : jobAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.jobAdd),
  });
  const jobEdit = useForm({
    defaultValues:
      store?.jobEdit !== null ? store?.jobEdit : jobAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.jobEdit),
  });
  const candidateApplicationAdd = useForm({
    defaultValues: candidateAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.candidateAdd),
  });
  const candidateApplicationEdit = useForm({
    defaultValues:
      store?.editApplicantDetail !== null
        ? store?.editApplicantDetail
        : jobAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.candidateEdit),
  });
  const interviewAdd = useForm({
    defaultValues: scheduleInterviewAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.interviewAdd),
  });
  const offerLetterAdd = useForm({
    defaultValues: offerLetterAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.offerLetterAdd),
  });
  const offerLetterEdit = useForm({
    defaultValues:
      store?.offerLetterEdit !== null
        ? store?.offerLetterEdit
        : offerLetterAddDefaultValues,
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.offerLetterEdit),
  });

  const addNewEventForm = useForm({
    mode: "onChange",
    resolver: yupResolver(recruitmentSchema.addNewEventForm),
  });

  useMemo(() => {
    if (robiJobData) {
      if (robiJobData.jobTitle) jobAdd.setValue("jobTitle", robiJobData.jobTitle);
      if (robiJobData.description) jobAdd.setValue("jobDescription", robiJobData?.description);
      if (robiJobData.startDate) jobAdd.setValue("startDate", moment(robiJobData.startDate).format("YYYY-MM-DD"));
      // @ts-ignore
      if (robiJobData.salary) jobAdd.setValue("salary", robiJobData.salary);
      // @ts-ignore
      if (robiJobData.openings) jobAdd.setValue("openings", robiJobData.openings);
      jobAdd.setValue("Name", 'true');
      jobAdd.setValue("Email", 'true');
      jobAdd.setValue("PhoneNumber", 'true');
      jobAdd.setValue("Resume", 'true');
      jobAdd.setValue("CoverLetter", 'true');
      jobAdd.setValue("applicationQuestions", [{ question: robiJobData?.q1 }]);
      jobAdd.setValue("interviewQuestions", [{ question: robiJobData?.q2 }]);
      jobAdd.setValue("location", robiJobData?.location);
    }

  }, [robiJobData]);

  const dispatch = useDispatch<AppDispatch>();

  //   change status of job
  const changeStatusOfJobApplication = async (data: any, currentPage: any) => {
    dispatch(changeJobStatusAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        dispatch(openJobsAction(currentPage));
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   add new job skill
  const addNewJobSkill = async (data: any) => {
    dispatch(postAJobSkillAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   add new job
  const addNewJobApplication = async (data: any) => {
    dispatch(postAJobAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/jobs");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   delete current job
  const deleteJobApplication = async (data: any) => {
    dispatch(deleteJobAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/jobs");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   edit current job
  const editJobApplication = async (data: any) => {
    dispatch(editJobAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/jobs");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   add new candidate application
  const addNewCandidateApplication = async (data: any) => {
    dispatch(postAJobApplicationAction({ ...data })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          navigate("/recruiting/candidates");
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   edit candidate application
  const editCandidateApplication = async (data: any) => {
    dispatch(editAJobApplicationAction({ ...data })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          navigate("/recruiting/candidates");
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   delete candidate application
  const deleteCandidateApplication = async (data: any) => {
    dispatch(deleteCandidateApplicationAction(data)).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          navigate("/recruiting/candidates");
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   schedule Interview
  const scheduleInterviewForCandidate = async (
    data: any,
    callbackForGettingMeetingInfo: Function,
    setScheduleInterviewSuccessModal: any
  ) => {
    dispatch(postInterviewScheduleAction({ ...data })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          callbackForGettingMeetingInfo(payload);
          setScheduleInterviewSuccessModal(true);
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   update schedule Interview
  const updateScheduledInterviewForCandidate = async (
    data: any,
    isNavigateAllow?: boolean,
    showToast?: boolean,
    showLoader?: boolean,
  ) => {
    dispatch(updateScheduledInterviewAction({ data, showToast, showLoader })).then(
      ({ payload }: any) => {
        try {
          if (payload?.statusCode == "10001") return;
          if (isNavigateAllow) navigate("/recruiting/interview");
        } catch (error) {
          console.log("============API_ERROR===============");
         
        }
      }
    );
  };
  //   delete schedule Interview
  const deleteScheduledInterview = async (data: any) => {
    dispatch(deleteScheduleInterviewAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/interview");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   add new offer letter
  const addOfferLetter = async (data: any) => {
    dispatch(postOfferLetterAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/offer-letter");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   edit offer letter
  const editOfferLetterApplication = async (data: any) => {
    dispatch(editOfferLetterAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/offer-letter");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  //   delete offer letter
  const deleteOfferLetter = async (data: any) => {
    dispatch(deleteOfferLetterAction(data)).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        navigate("/recruiting/offer-letter");
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  // add job open for public
  const submitJobApplicationOpenForPublic = async (
    data: any,
    formReset: any,
    resetValues: any,
    setShowSuccessFullyJopAppliedPopup: any
  ) => {
    dispatch(postJobOpenForPublic({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        formReset?.current?.reset();
        resetValues();
        setShowSuccessFullyJopAppliedPopup(true);
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  const addCandidateRating = async (data: any) => {
    dispatch(postAddRatingAction({ ...data })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
      } catch (error) {
        console.log("============API_ERROR===============");

      }
    });
  };
  return {
    store,
    jobAdd,
    jobEdit,
    candidateApplicationAdd,
    candidateApplicationEdit,
    interviewAdd,
    offerLetterAdd,
    offerLetterEdit,
    changeStatusOfJobApplication,
    addNewJobSkill,
    addNewJobApplication,
    deleteJobApplication,
    editJobApplication,
    addNewCandidateApplication,
    editCandidateApplication,
    deleteCandidateApplication,
    scheduleInterviewForCandidate,
    updateScheduledInterviewForCandidate,
    deleteScheduledInterview,
    addOfferLetter,
    editOfferLetterApplication,
    deleteOfferLetter,
    submitJobApplicationOpenForPublic,
    addCandidateRating,
    addNewEventForm
  };
};
