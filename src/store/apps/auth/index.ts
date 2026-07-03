import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import AuthServices from "../../../Services/auth.service";
// ** Redux Imports
import { Dispatch } from "redux";
// ** Types Imports
import {
  IAuth,
  IUserAPI,
  IPermission,
  IUserSurveyPermissionAPI,
  IScoreCardAPI,
  IConfigurations,
} from "../../../types/auth";
import ProfileServices from "../../../Services/profile.service";
import cookies from "src/utils/cookies";
import { toast } from "react-toastify";
import { Pagination } from "src/types/api";

interface InitialState {
  auths: IAuth[] | [];
  auth: IAuth | {};
  total: number;
  totalWithMyProfile: number;
  params: {};
  status: "pending" | "error" | "success" | "idle";
  logoutStatus: "pending" | "error" | "success" | "idle";
  forgetPasswordStatus: "pending" | "error" | "success" | "idle";
  loginStatus: "pending" | "error" | "success" | "idle";
  otpStatus: "pending" | "error" | "success" | "idle";
  scorcardStatus: "pending" | "error" | "success" | "idle";
  user: IUserAPI;
  userList: any;
  userWithMyProfile: any;
  session: {};
  followers: any;
  followersLoading: boolean;
  refreshToken: string;
  accessToken: string;
  uAccessToken: string;
  lateNodeToken?: string;
  permission: IPermission;
  scorecard: IScoreCardAPI;
  usersWithSurveyPermissions: IUserSurveyPermissionAPI[] | [];
  selectedSportsModule:
    | "washington-wizards"
    | "atlanta-falcons"
    | "atlanta-braves"
    | "philadelphia-phillies"
    | "minnesota-timberwolves"
    | "la-clippers"
    | "atlanta-hawks";
  selectedDashboard:
    | "Employer NPS"
    | "Customer NPS"
    | "Sports IQ"
    | "RCM Dashboard"
    | "Financial Dashboard";
  selectedSports: "nba" | "nfl" | "mlb";
  selectedRecruitingDashboard: "Employee" | "Sports";
  configurations: IConfigurations[];
}

const permissionObj = {
  BrandStrategy: false,
  cultureCheck: false,
  cultureCheckEmployerFacing: false,
  cultureCheckCustomerFacing: false,
  personalCultureCheck: false,
  presentation: false,
  consultant: false,
  brandStrategyPossessCardEmployee: false,
  peopleAndOrganizationPossessCardEmployee: false,
  salesAndMarketingPossessCardEmployee: false,
  operationsPossessCardEmployee: false,
  technologyAndDigitalPossessCardEmployee: false,
  customerExperiencePossessCardEmployee: false,
  brandStrategyPossessCardCustomer: false,
  peopleAndOrganizationPossessCardCustomer: false,
  salesAndMarketingPossessCardCustomer: false,
  operationsPossessCardCustomer: false,
  TechnologyAndDigitalPossessCardCustomer: false,
  customerExperiencePossessCardCustomer: false,
  brandStrategyPossessCardUser: false,
  peopleAndOrganizationPossessCardUser: false,
  salesAndMarketingPossessCardUser: false,
  operationsPossessCardUser: false,
  technologyAndDigitalPossessCardUser: false,
  customerExperiencePossessCardUser: false,
  peopleAndOrganization: false,
  assessment: false,
  surveys: false,
  polls: false,
  Development: false,
  learning: false,
  certifications: false,
  community: false,
  socialFeed: false,
  SocialProfile: false,
  resourceGroup: false,
  mentorship: false,
  rewards: false,
  talent: false,
  recruitment: false,
  SalesAndMarketing: false,
  crm: false,
  engagement: false,
  callCenter: false,
  campaign: false,
  operations: false,
  financial: false,
  bookKeeping: false,
  financialOverview: false,
  accountPayable: false,
  accountRecievables: false,
  bankReconciliation: false,
  performanceGoals: false,
  projects: false,
  tasks: false,
  sequences: false,
  customerExperience: false,
  service: false,
  feedback: false,
  success: false,
  TechnologyAndDigital: false,
  digitalBuilder: false,
  integrations: false,
  settings: false,
  account: false,
  business: false,
  editProfile: false,
  passwordReset: false,
  twoFactorAuthentication: false,
  accountSync: false,
  manageBusiness: false,
  manageEmployees: false,
  rolesAndPermissions: false,
  JobsAndDepartments: false,
  integrateExternalData: false,
  eventTypesAndLayouts: false,
  addUser: false,
  importUsers: false,
  exportUsers: false,
  deleteUsers: false,
  resetUsersPassword: false,
  editUserDetails: false,
  createNewRoles: false,
  manageUsersPermissions: false,
  addJobs: false,
  editdeleteJobs: false,
  addDepartments: false,
  editdeleteDepartment: false,
  dashboardFeatures: false,
  employeeDashboard: false,
  customerDashboard: false,
  rcmDashboard: false,
  employerNetPromoterScore: false,
  employeeCultureScorecard: false,
  sportsIQDashboard: false,
  robiAnalyzeData: false,
  Promoters: false,
  passives: false,
  detractors: false,
  NPSENPS: false,
  exportData: false,
  NetPromoterScore: false,
  customerCultureScorecard: false,
  pacsLogs: false,
  vendorLogs: false,
  teamIQ: false,
  sportsScorecard: false,
  conversationsLog: false,
  statistics: false,
  pageViews: false,
  generalPermissions: false,
  createNewButtonInSideNavbar: false,
  uploadFileButtonInSideNavbar: false,
  robiAi: false,
  inbox: false,
  directMessage: false,
  spacesMessages: false,
  robiCustomerSupport: false,
  sportsPermissions: false,
  matchups: false,
  revenueCycleManagementPermissions: false,
  billingAndReconciliation: false,
  accountPayables: false,
  dataMatching: false,
  summaryReport: false,
  APDashboard: false,
  adminPermissions: false,
  socialStrategyEngine: false,
  BCSAdmin: false,
  SurveysAdmin: false,
  pollsAdmin: false,
  learningAdmin: false,
  resourceGroupAdmin: false,
  mentorshipAdmin: false,
  rewardsAdmin: false,
  recruitmentAdmin: false,
  CRMAdmin: false,
  callCenterAdmin: false,
  campaignAdmin: false,
  socialStrategyEngineAdmin: false,
  performanceGoalsAdmin: false,
  projectsAdmin: false,
  tasksAdmin: false,
  sequencesAdmin: false,
  events: false,
  scheduleMeeting: false,
  instantMeeting: false,
  AiScheduleMeeting: false,
  adminDashboardPermission: false,
  recommendations: false,
  peoples: false,
  recents: false,
  files: false,
  comments: false,
  brandAssests: false,
  addPoints: false,
  myRobi: false,
  certificationsAdmin: false,
};

interface DataParams {
  q: string;
  role: string;
  status: string;
  currentPlan: string;
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// ** Fetch Client
export const fetchAction = createAsyncThunk(
  "auth/fetch",
  async (id: string) => {
    return { id };
  }
);

// ** Add Client

export const getAllMyFollowers = createAsyncThunk(
  "auth/getAllMyFollowers",
  async (data: any, { getState, dispatch }: Redux) => {
    try {
      let response = await AuthServices.getAllMyFollowers();
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


export const businessInformationAction = createAsyncThunk(
  "auth/business",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await AuthServices.businessAdd(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const profileAction = createAsyncThunk(
  "setting/profile",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.update(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const getScoreCardData = createAsyncThunk(
  "auth/scorecard",
  async (query: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleScorecardStatus("pending"));
    try {
      const response = await AuthServices.getScoreCardData(query);
      dispatch(slice.actions.handleScorecardStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleScorecardStatus("error"));
      return error.response.data;
    }
  }
);


export const getUsers = createAsyncThunk(
  "auth/users",
  async (pagination: Pagination) => {
    const { data } = await AuthServices.getUsers(pagination, false);
    return data.data;
  }
);

export const getAllUsersIncludingMyProfile = createAsyncThunk(
  "auth/userswithmyprofile",
  async ({
    pagination,
    includeMyProfile,
  }: {
    pagination: Pagination;
    includeMyProfile: any;
  }) => {
    const { data } = await AuthServices.getUsers(pagination, includeMyProfile);
    return data.data;
  }
);

export const getUsersWithSurveyPermission = createAsyncThunk(
  "auth/users/survey/permission",
  async (query: any, { getState, dispatch }: Redux) => {
    try {
      let response = await AuthServices.getUsersWithSurveyPermission(query);
      return response.data;
    } catch (error) {
      return error.response.data;
    }
  }
);

export const createUser = createAsyncThunk(
  "auth/addUser",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await AuthServices.addUser(data);
      if (response.data.statusCode === "10000") {
        dispatch(slice.actions.handleStatus("success"));
        return response.data;
      }
    } catch (error) {
      console.log(error);

      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
;

export const resetPasswordByAdminAction = createAsyncThunk(
  "auth/reset-password/byadmin",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      let response = await AuthServices.resetPasswordByAdmin(id, data);
      toast.success(response.data.message);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const bulkPasswordResetAction = createAsyncThunk(
  "auth/bulk-password-reset",
  async (
    data: { userIds: string[]; password: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      let response = await AuthServices.bulkPasswordReset(data);
      toast.success(response.data.message || "Passwords reset successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const authenticatedUserSendPhoneVerificationOtpAction = createAsyncThunk(
  "authenticated/user/resendOtp",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleOtpStatus("pending"));
    try {
      let response = await AuthServices.resendPhoneVerficationOtpsendOtp(data);
      toast.success(response.data.message);
      dispatch(slice.actions.handleOtpStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleOtpStatus("error"));
      return error.response.data;
    }
  }
);

export const authenticatedUserVerifyPhoneVerificationOtpAction = createAsyncThunk(
  "authenticated/user/resendOtp",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleOtpStatus("pending"));
    try {
      let response = await AuthServices.verifyPhoneVerficationOtpsendOtp(data);
      toast.success(response.data.message);
      dispatch(slice.actions.handleOtpStatus("success"));
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleOtpStatus("error"));
      return error.response.data;
    }
  }
);

// @ts-ignore
export const slice = createSlice({
  name: "auth",
  initialState: {
    auths: [],
    auth: {},
    total: 0,
    params: {},
    user: null,
    userList: null,
    session: {},
    followers: [],
    followersLoading: true,
    refreshToken: null,
    lateNodeToken: null,
    accessToken: null,
    status: "idle",
    logoutStatus: "idle",
    scorcardStatus: "idle",
    scorecard: {},
    usersWithSurveyPermissions: [],
    permission: { ...permissionObj },
    selectedSportsModule: "washington-wizards",
    selectedSports: "nba",
    selectedDashboard: "Employer NPS",
    selectedRecruitingDashboard: "Employee",
    configurations: [],
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleOtpStatus: (state, action) => {
      state.otpStatus = action.payload;
    },
    handleScorecardStatus: (state, action) => {
      state.scorcardStatus = action.payload;
    },
    sportsModuleSelectionHandler: (state, action) => {
      return {
        ...state,
        selectedSportsModule: action.payload.modifier,
        selectedSports: action.payload.sportsname,
      };
    },
    sportsDashboardHandler: (state, action) => {
      return {
        ...state,
        selectedDashboard: action.payload,
      };
    },
    recruitingDashboardHandler: (state, action) => {
      return {
        ...state,
        selectedRecruitingDashboard: action.payload,
      };
    },
    handleConfigurations: (state, action) => {
      return { ...state, configurations: action.payload || [] };
    },
    handleSession: (state, action) => {
      return {
        ...state,
        session: action.payload,
      };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUsers.fulfilled, (state, action) => {
      const { result, count } = action.payload;
      state.userList = result || [];
      state.total = count || 0;
    });

    builder.addCase(
      getAllUsersIncludingMyProfile.fulfilled,
      (state, action) => {
        const { result, count } = action.payload;
        const hasRobiUser = result?.some(
          (user) => user.email === "robi@stretegic.com"
        );
        let sortedUsers = result || [];
        if (hasRobiUser) {
          sortedUsers = result?.sort((a, b) => {
            if (a?.email === "robi@stretegic.com") return -1;
            if (b?.email === "robi@stretegic.com") return 1;
            return 0;
          });
        }
        state.userWithMyProfile = sortedUsers;
        state.totalWithMyProfile = count || 0;
      }
    );
    builder.addCase(getAllMyFollowers.fulfilled, (state, action) => {
      const { data } = action.payload;
      if (data) {
        state.followers = [...data];
        state.followersLoading = false;
      }
    });
    builder.addCase(getScoreCardData.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.scorecard = data;
    });
  },
});

export const {
  sportsModuleSelectionHandler,
  sportsDashboardHandler,
  recruitingDashboardHandler,
} = slice.actions;

export default slice.reducer;

