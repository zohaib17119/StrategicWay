import type { LazyRoute } from "../helpers/mappers";
import { mapRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const appRightRoutes: LazyRoute[] = mapRightTab([
    {
        path: "tasks",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Tasks"), "Tasks"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "call-center/:id",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/components/Essity/CallCenter"), "CallCenter"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "goaldetails",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/GoalDetail"), "GoalDetail"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "go-live-detail/:id",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/components/GoLiveDetail"), "GoLiveDetail"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "transactions",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Transactions"), "Transactions"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "add-points",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/AddPoints"), "AddPoints"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "my-robi",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/MyRobiState"), "MyRobiState"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "edit-Consultant",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/MyRobiState/Component/EditConsultant"), "EditConsultant"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "rewards",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Rewards"), "Rewards"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "create-resource-group/:id?",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/resourceGroup/CreateResourceGroup"), "CreateResourceGroup"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "event-detail/:eventId",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Events/EventDetail"), "EventDetail"),
            handle: { showRightTab: true },
        }),
    },
    // {
    //     path: "robi",
    //     lazy: async () => ({
    //         Component: lazyWithRetry(() => import("src/pages/RobiChatBot"), "RobiChatBot"),
    //         handle: { showRightTab: true },
    //     }),
    // },
    {
        path: "gds-robi",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/DataMatching/Editor"), "Editor"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "create-a-survey",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Admin/Survey/CreateASurvey"), "CreateASurvey"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "create-template/:id?",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CreateSurvey"), "CreateSurvey"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "notification",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Notification"), "Notification"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "inbox",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Inbox"), "Inbox"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "surveys",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Surveys"), "Surveys"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "survey-form/:id",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/User/Survey/SurveyFormUser"), "SurveyFormUser"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "complete-survey",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/User/Survey/SurveyEndPage"), "SurveyEndPage"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "surveys-tabs",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SurveyList"), "SurveyList"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "create-new-event",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Events/CreateNewEvent"), "CreateNewEvent"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "mentorship",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Community/mentorshipPage"), "mentorshipPage"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "mentorship/mentors",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Community/MentorsList"), "MentorsList"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "mentorship/mentees",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Community/MenteesList"), "MenteesList"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "dashboardanalysis",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/DashboardAnalysis/DashboardAnalaysis"), "DashboardAnalaysis"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "playeranalysis/:PlayerSlug/:sportsTeam",
        lazy: async () => ({
            Component: lazyWithRetry(
                () => import("src/pages/Admin/AdminHome/Components/RobiAnalyze/PlayerAnalyzeReport/PlayerAnalyzeReport"),
                "PlayerAnalyzeReport"
            ),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "robi-presentation",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiPresentation"), "RobiPresentation"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "robi-consultant",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiConsultant"), "RobiConsultant"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "student-advisor",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiStudentAdvisor"), "RobiStudentAdvisor"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "student-counselor",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiStudentConselor"), "RobiStudentConselor"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "/interactive-tutor-ai",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiTutor"), "RobiTutor"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "robi-support",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiSupport"), "RobiSupport"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "robi-it-support",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RobiITSupport"), "RobiITSupport"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "presentation-disruption",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/PresentationDisruption"), "PresentationDisruption"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "presentation-disruption/v2",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/PresentationDisruptionV2"), "PresentationDisruptionV2"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "presentation-builder",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/PresentationBuilder"), "PresentationBuilder"),
            handle: { showRightTab: true },
        }),
    },
    {
        path: "presentations",
        lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Presentations"), "Presentations"),
            handle: { showRightTab: true },
        }),
    },
]);
