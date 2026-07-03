/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Toolkit imports
import { configureStore } from "@reduxjs/toolkit";
import { combineReducers, Dispatch } from "redux";
// ** Reducers
import example from "./apps/example";
import tutorAI from "./apps/tutorAI";
import learningAI from "./apps/learningAI";
import sports from "./apps/sports";
import survey from "./apps/survey";
import surveytemplate from "./apps/surveytemplate";
import surveycategory from "./apps/surveycategory";
import surveytransmission from "./apps/surveytransmission";
import surveyresponse from "./apps/surveyresponse";
import auth from "./apps/auth";
import profile from "src/store/apps/profile";
import category from "src/store/apps/categories";
import global from "src/store/apps/global";
import learningModule from "src/store/apps/NewCourseForm";
import learningcategory from "./apps/learningcategory";
import courses from "src/store/apps/courses";
import synthesia from "src/store/apps/synthesia";
import businessQuestions from "./apps/businessQuestions";
import businessAnswers from "./apps/businessAnswers";
import communityFeed from "./apps/communityFeed";
import recommendations from "./apps/recommendations";
import inboxChat from "./apps/inboxChat";
import campaign from "./apps/campaign";
import recruitment from "./apps/recruitment";
import scheduleEvent from "./apps/scheduleEvent";
import taskslice from "./apps/Taskapi";
import certificates from "./apps/certificate";
import transaction from "./apps/transaction";
import goal from "./apps/Goals/index";
import Task from "./apps/Taskapi/index";
import Workspace from "./apps/workspace/index";
import LiveStream from "./apps/livestream";
import Chat from "./apps/chat";
import Event from './apps/event/index'
import LayoutActions from "./apps/LayoutActions";
import community from "./apps/community";
import business from "./apps/business";
import search from "./apps/Search"
import department from "./apps/department";
import roles from "./apps/roles";
import features from "./apps/features";
import careerSite from "./apps/careerSite";
import toggleButtonSlice from './apps/ToggleRecommendationButton';
import mentorship from "./apps/mentorship";
import performanceReviews from "./apps/performanceReview";
import notification from "./apps/notification";
import resourceGroup from "./apps/resourceGroup";
import calendar from "./apps/calendar";
import salesAssistantCallSchedule from './apps/salesAssistantCallSchedule';
import Robi from "./apps/Robi"
import salesAssistant from "./apps/SalesAssistant";
import transcript from "./apps/transcript";
import cultureScorecard from "./apps/cultureScorecard";
import salesStatistics from './apps/salesStatistics';
import kpisGraphDataReducer from './apps/kpisGraphData';
import productStatistics from './apps/productStatistics';
import presence from "./apps/presence/index";
import persona from "./apps/persona/index";
import industry from "./apps/industry/index";
import channel from "./apps/channel/index";
import JobTitle from "./apps/jobTitle/index";
import sequence from "./apps/sequence/index"
import presentationDisruption from "./apps/presentationDisruption/index"
import sportsRecruitment from "./apps/sportsRecruitment";
import crm from "./apps/crm/index"
import engagement from "./apps/engagement/index"
import CareerPath from "./apps/careerPath/index"
import dashboard from "./apps/dashboard/index"
import callReducer from "./apps/CallClient";
import SportsRecommendationAction from "./apps/SportsRecommendationAction";
import gds from "./apps/Gds/index";
import socialStrategy from "./apps/socialStrategy/index";
import adminFilters from "./apps/adminFilters/index";
import template from "./apps/template/index";
import performanceReviewDashboard from "./apps/performanceReviewDashboard";

import { useSelector, useDispatch, TypedUseSelectorHook } from "react-redux";
import { cfyAPI, cfyCategoriesAPI, cfyLearningAPI, cfyRecommendationsAPI, cfySequenceAPI } from "src/Services/RTK/cfyAPI";
import businessSelfOnboarding from "./apps/businessSelfOnboarding";
import businessBundleOnboarding from "./apps/businessBundleOnboarding";

const appReducer = combineReducers({
  example,
  tutorAI,
  sports,
  survey,
  surveytemplate,
  surveycategory,
  learningcategory,
  surveytransmission,
  surveyresponse,
  salesAssistant,
  transcript,
  presentationDisruption,
  salesStatistics,
  kpisGraphData: kpisGraphDataReducer,
  productStatistics,
  auth,
  profile,
  category,
  global,
  inboxChat,
  campaign,
  recruitment,
  scheduleEvent,
  learningModule,
  courses,
  goal,
  Task,
  taskslice,
  synthesia,
  businessQuestions,
  businessAnswers,
  recommendations,
  communityFeed,
  certificates,
  Workspace,
  LiveStream,
  Event,
  toggleButton: toggleButtonSlice,
  Chat,
  LayoutActions,
  community,
  business,
  search,
  department,
  roles,
  features,
  careerSite,
  mentorship,
  performanceReviews,
  transaction,
  notification,
  resourceGroup,
  presence,
  calendar,
  salesAssistantCallSchedule,
  cultureScorecard,
  Robi,
  persona,
  industry,
  channel,
  JobTitle,
  learningAI,
  sequence,
  sportsRecruitment,
  crm,
  engagement,
  CareerPath,
  SportsRecommendationAction,
  dashboard,
  gds,
  call: callReducer,
  socialStrategy,
  adminFilters,
  template,
  performanceReviewDashboard,
  businessSelfOnboarding,
  businessBundleOnboarding,
  [cfyAPI.reducerPath]: cfyAPI.reducer,
  [cfyCategoriesAPI.reducerPath]: cfyCategoriesAPI.reducer,
  [cfyRecommendationsAPI.reducerPath]: cfyRecommendationsAPI.reducer,
  [cfySequenceAPI.reducerPath]: cfySequenceAPI.reducer,
  [cfyLearningAPI.reducerPath]: cfyLearningAPI.reducer,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === "RESET_STORE") {
    state = undefined;
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(cfyAPI.middleware, cfyCategoriesAPI.middleware, cfyRecommendationsAPI.middleware, cfySequenceAPI.middleware, cfyLearningAPI.middleware),
});


// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}


// Use throughout your app instead of plain `useDispatch` and `useSelector`
type DispatchFunc = () => AppDispatch;
export const useAppDispatch: DispatchFunc = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
