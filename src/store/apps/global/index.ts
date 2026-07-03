
// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Service from "../../../Services/global.service";
import { Pagination } from "src/types/api";
import { toast } from "react-toastify";
import  { slice as authSlice } from "src/store/apps/auth";


type FetchCategoriesArgs = { [key: string]: any } | void;

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}
interface GlobalState {
  position_goals: [];
  brand_audits: [];
  brandAuditsMeta: [];
  posses_cards: [];
  instructors: [];
  synthesiaLanguages: [];
  synthesiaAvatars: [];
  templates: [];
  work_goals: [];
  business_goals: [];
  remaining_business_goals: [];
  life_experiences: [];
  culture_groups: [];
  skills: [];
  departments: [];
  salary_frequency: [];
  job_type: [];
  open_job: [];
  applicant_job: [];
  loadedImages: {};
  enps_score: {
    detractor: number;
    eNpsScore: number;
    passive: number;
    promotor: number;
  };
  status: "pending" | "error" | "success" | "idle";
  isWorkSpaceConnected: boolean;
  directChatRedirectURL:string | any;
  directChatRedirectState: any;
}


// ** Fetch Brand Culture Strategy Position Goals
export const positionGoalsFetchAction = createAsyncThunk(
  "postion_goals",
  async (dispatch: Dispatch) => {
    const response = await Service.getPositionGoals();
    dispatch(slice.actions.handlPositionGoals(response.data.data.entities));
  }
);

// ** Fetch Brand Culture Strategy Employer Brand Audit
export const employerBrandAuditFetchAction = createAsyncThunk(
  "employer_brandaudit",
  async (dispatch: Dispatch) => {
    const response = await Service.getEmployerBrandAudits();
    dispatch(
      slice.actions.handlEmployerBrandAudits(response.data.data.entities)
    );
  }
);


// ** Fetch Brand Culture Strategy Posses Cards
export const possesCardsFetchAction = createAsyncThunk(
  "possess_cards",
  async (body: FetchCategoriesArgs = {}, { dispatch, getState }: Redux) => {
    const response = await Service.getPossesCards(body);
    dispatch(slice.actions.handlePossesCards(response.data.data.entities));
  }
);

// ** Fetch Instructors Create New Course
export const getInstructorsAction = createAsyncThunk(
  "instructors",
  async (dispatch: Dispatch) => {
    const response = await Service.getBusinessInstructors();
    dispatch(slice.actions.handleInstructors(response.data.data.instructors));
  }
);

// ** Fetch Synthesia Languages Create an AI Video
export const getSynthesiaLanguagesAction = createAsyncThunk(
  "synthesiaLanguages",
  async (dispatch: Dispatch) => {
    const response = await Service.getSynthesiaLanguages();
    dispatch(slice.actions.handleSynthesiaLanguages(response.data.data));
  }
);

// ** Fetch Synthesia Avatars Create an AI Video
export const getSynthesiaAvatarsAction = createAsyncThunk(
  "synthesiaAvatars",
  async (dispatch: Dispatch) => {
    dispatch(slice.actions.handleStatus("pending"));
    const response = await Service.getSynthesiaAvatars();
    dispatch(slice.actions.handleSynthesiaAvatars(response.data.data));
    dispatch(slice.actions.handleStatus("success"));
  }
);

// FETCH AI VIDEO TEMPLATES
export const getTemplatesAction = createAsyncThunk(
  "synthesiaTemplates",
  async (dispatch: Dispatch) => {
    const response = await Service.getVideoTemplates();
    dispatch(slice.actions.handleGetTemplatesAction(response.data.data));
  }
);

////////    ******************** USER MODULE ACTIONS ********************    ////////


// Life Experiences
export const lifeExperiencesFetchAction = createAsyncThunk(
  "life_experiences",
  async (pagination: Pagination, { dispatch, getState }: Redux) => {
    const response = await Service.getLifeExperiences(pagination);
    dispatch(slice.actions.handleLifeExperiences(response.data.data.entities));
    return response.data.data.entities
  }
);

export const saveLifeExperiences = createAsyncThunk(
  "life_experiences",
  async (data: any, { dispatch, getState }: Redux) => {
    try {
      const response = await Service.saveLifeExperiences(data);
      dispatch(getSkills({ page: 1, limit: 10, query: '' }))
      toast.success(response.data.message)
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!")
    }
  }
);


// Culture Groups
export const cultureGroupsFetchAction = createAsyncThunk(
  "culture_groups",
  async (pagination: Pagination, { dispatch, getState }: Redux) => {
    const response = await Service.getCultureGroups(pagination);
    dispatch(slice.actions.handleCulturegroups(response.data.data.entities));
    return response.data.data.entities
  }
);

// Culture Groups
export const skillsFetchAction = createAsyncThunk(
  "culture_groups",
  async (pagination: Pagination, { dispatch, getState }: Redux) => {
    const response = await Service.getSkills(pagination);
    dispatch(slice.actions.handleSkills(response.data.data.entities));
    return response.data.data.entities
  }
);
// Recruitment Departments
export const getDepartments = createAsyncThunk(
  "departments",
  async (dispatch: Dispatch) => {
    const response = await Service.getDepartments();
    dispatch(slice.actions.handleDepartments(response.data.data));
  }
);
// Recruitment Save Departments
export const saveDepartments = createAsyncThunk(
  "saveDepartments",
  async (data: any, { dispatch, getState }: Redux) => {
    const response = await Service.saveDepartments(data);
  }
);
// Recruitment Skills
export const getSkills = createAsyncThunk(
  "skills",
  async (pagination: Pagination, { dispatch, getState }: Redux) => {
    const response = await Service.getSkills(pagination);
    let finalisedSkills = [];
    let resultForSkills = response.data.data.entities?.map((item, i) => {
      const skiils = { id: item?._id, value: item?.title, label: item?.title };
      finalisedSkills.push(skiils);
    });
    await Promise.all(resultForSkills);
    dispatch(slice.actions.handleSkills(finalisedSkills));
  }
);
// Recruitment Save Skills
export const saveSkills = createAsyncThunk(
  "saveSkills",
  async (data: any, { dispatch, getState }: Redux) => {
    try {
      const response = await Service.saveSkills(data);
      dispatch(getSkills({ page: 1, limit: 10, query: '' }))
      toast.success(response.data.message)
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!")
    }
  }
);
// Recruitment Salary Frequency
export const salaryFrequencyFetchAction = createAsyncThunk(
  "salary_frequency",
  async (dispatch: Dispatch) => {
    const response = await Service.getSalaryFrequency();
    dispatch(slice.actions.handleSalaryFrequency(response.data.data));
  }
);
// Recruitment Save Salary Frequency
export const saveSalaryFrequency = createAsyncThunk(
  "saveSkills",
  async (data: any, { dispatch, getState }: Redux) => {
    const response = await Service.saveSalaryFrequency(data);
  }
);
// Recruitment Job Type
export const jobTypeFetchAction = createAsyncThunk(
  "job_type",
  async (dispatch: Dispatch) => {
    const response = await Service.getJobTypeFrequency();
    dispatch(slice.actions.handleJobType(response.data.data));
  }
);
// Recruitment Save Job Type
export const saveJobType = createAsyncThunk(
  "saveJobType",
  async (data: any, { dispatch, getState }: Redux) => {
    const response = await Service.saveJobTypeFrequency(data);
  }
);
// Application Open Job
export const openJobFetchAction = createAsyncThunk(
  "open_job",
  async (dispatch: Dispatch) => {
    const response = await Service.getOpenJob();
    dispatch(slice.actions.handleOpenJob(response.data.data));
  }
);
// Applicant against the open job
export const applicantsAgainstJob = createAsyncThunk(
  "applicant_job",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getApplicantAgainstOpenJob(params);
    dispatch(slice.actions.handleApplicationForJobs(response.data.data));
  }
);

// Business Goals
export const getBusinessGoalsFetchAction = createAsyncThunk(
  "business_goals",
  async (data: FetchCategoriesArgs = {}, { dispatch }: Redux) => {
    const response = await Service.getBusinessGoals(data);
    dispatch(slice.actions.handleBusinessGoal(response.data.data));
  }
);

// Remaining Business Goals
export const getRemainingBusinessGoalsFetchAction = createAsyncThunk(
  "remaining/business_goals",
  async (dispatch: Dispatch) => {
    const response = await Service.getRemainingBusinessGoals();
    dispatch(slice.actions.handleRemainingBusinessGoal(response.data.data));
  }
);

export const createBusinessGoalAction = createAsyncThunk(
  "createBusinessGoal",
  async (data: any, { dispatch }: Redux) => {
    const response = await Service.createBusinessGoal(data);
    const response2 = await Service.getBusinessGoals();
    dispatch(slice.actions.handleBusinessGoal(response2.data.data));
    return response
  }
);

// User Business Goals
export const getUserBusinessGoalsFetchAction = createAsyncThunk(
  "business_goals",
  async (dispatch: Dispatch) => {
    const response = await Service.getUserBusinessGoals();
    dispatch(slice.actions.handleBusinessGoal(response.data.data));
  }
);

// User Business Goals
export const getRemainingUserBusinessGoalsFetchAction = createAsyncThunk(
  "remaining/user/business_goals",
  async (dispatch: Dispatch) => {
    const response = await Service.getRemainingUserBusinessGoals();
    dispatch(slice.actions.handleRemainingBusinessGoal(response.data.data));
  }
);




// update configuration
export const updateConfigurationMetaById = createAsyncThunk(
  "configuration/updateOne",
  async ({ id, data }: { id: string, data: any }, { dispatch }: Redux) => {
    const response = await Service.updateConfigMetaById(id, data);
    if (response?.data?.status === 200) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }
);

// add configuration
export const addConfigurationMeta = createAsyncThunk(
  "configuration/addOne",
  async (data: any, { dispatch }: Redux) => {
    const response = await Service.addConfigMeta(data);
    if (response?.data?.status === 200) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }
);

// get all configuration
export const fetchAllConfigurationMeta = createAsyncThunk(
  "configuration/fetchAll",
  async (data: any, { dispatch }: Redux) => {
    const response = await Service.getAllConfigMeta();
    if (response?.data?.status === 200 && response?.data?.data?.result) {
      dispatch(authSlice.actions.handleConfigurations(response?.data?.data?.result));
      return response?.data?.data?.result
    }
  }
);

export const slice = createSlice({
  name: "global",
  initialState: {
    position_goals: [],
    brand_audits: [],
    brandAuditsMeta: [],
    posses_cards: [],
    instructors: [],
    synthesiaLanguages: [],
    synthesiaAvatars: [],
    templates: [],
    work_goals: [],
    business_goals: [],
    remaining_business_goals: [],
    life_experiences: [],
    culture_groups: [],
    skills: [],
    departments: [],
    salary_frequency: [],
    job_type: [],
    open_job: [],
    applicant_job: [],
    enps_score: {},
    loadedImages: {},
    isWorkSpaceConnected:false,
    directChatRedirectURL : null,
      directChatRedirectState : null,
  } as GlobalState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handlPositionGoals: (state, action) => {
      return { ...state, position_goals: action.payload };
    },
    handleBusinessGoal: (state, action) => {
      return { ...state, business_goals: action.payload };
    },
    handleRemainingBusinessGoal: (state, action) => {
      return { ...state, remaining_business_goals: action.payload };
    },
    handlEmployerBrandAudits: (state, action) => {
      return { ...state, brandAuditsMeta: action.payload };
    },
    handlBrandAudits: (state, action) => {
      return { ...state, brand_audits: action.payload };
    },
    handlePossesCards: (state, action) => {
      return { ...state, posses_cards: action.payload };
    },
    handleInstructors: (state, action) => {
      return { ...state, instructors: action.payload };
    },
    handleSynthesiaLanguages: (state, action) => {
      return { ...state, synthesiaLanguages: action.payload };
    },
    handleSynthesiaAvatars: (state, action) => {
      return { ...state, synthesiaAvatars: action.payload };
    },
    handleGetTemplatesAction: (state, action) => {
      return { ...state, templates: action.payload };
    },
    handleWorkGoals: (state, action) => {
      return { ...state, work_goals: action.payload };
    },
    handleLifeExperiences: (state, action) => {
      return { ...state, life_experiences: action.payload };
    },
    handleCulturegroups: (state, action) => {
      return { ...state, culture_groups: action.payload };
    },
    handleSkills: (state, action) => {
      return { ...state, skills: action.payload };
    },
    handleDepartments: (state, action) => {
      return { ...state, departments: action.payload };
    },
    handleSalaryFrequency: (state, action) => {
      return { ...state, salary_frequency: action.payload };
    },
    handleJobType: (state, action) => {
      return { ...state, job_type: action.payload };
    },
    handleOpenJob: (state, action) => {
      return { ...state, open_job: action.payload };
    },
    handleApplicationForJobs: (state, action) => {
      return { ...state, applicant_job: action.payload };
    },
    handleENPSScore: (state, action) => {
      const { result } = action.payload;
      return { ...state, enps_score: result.length ? result[0] : {} };
    },
    handleLoadedImage: (state, action) => {
      const { imageSrc, validStatus } = action.payload
      let usersImageData = state?.loadedImages;
      usersImageData[imageSrc] = validStatus
      state.loadedImages = usersImageData;
    },
    handleWorkSpaceConnected: (state, action) => {
      const { isconnected } = action.payload
      state.isWorkSpaceConnected = isconnected;
    },
     handleUrlRedirect: (state, action) => {
      const { url,urlstate } = action.payload
      state.directChatRedirectURL = url;
      state.directChatRedirectState = urlstate;
    },
  },
});
export const { handleLoadedImage,handleWorkSpaceConnected, handleUrlRedirect } = slice.actions

export default slice.reducer;
