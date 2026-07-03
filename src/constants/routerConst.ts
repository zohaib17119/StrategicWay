export const routeConstants = [

    {
        path: "/brand-culture-strategy",
        matchSearch: (searchParams) => searchParams.get("facing") === "EMPLOYEE",
        permission: "cultureCheckEmployerFacing",
    },
    {
        path: "/brand-culture-strategy",
        matchSearch: (searchParams) => searchParams.get("facing") === "CUSTOMER",
        permission: "cultureCheckCustomerFacing",
    },
    // Performance Goals
    {
        path: "/goal",
        permission: "performanceGoals",
    },
    {
        path: "/crm",
        permission: ["crmManager", "crmRepresentative"],
    },
    {
        path: "/robi-call-center",
        permission: "callCenter",
    },
    {
        path: "allgoals",
        permission: "performanceGoals",
    },
    {
        path: "/goaldetails", // The base path
        matchSearch: (searchParams) => {
            return searchParams.has("id");
        },
        permission: "performanceGoals",
    },

    // Survey
    {
        path: "/surveys",
        permission: "surveys",
    },
    {
        path: "/surveys-tabs",
        permission: "surveys",

    },
    {
        path: "/create-template/:id?",
        permission: "SurveysAdmin",
    },
    {
        path: "/create-a-survey",
        permission: "SurveysAdmin",
    },

    // Tasks
    {
        path: "/tasks",
        permission: "tasks",
    },

    // Learning
    {
        path: "/learning",
        permission: "learning",
    },
    {
        path: "/create-new-course",
        permission: "learningAdmin"
    },
    {
        path: "/video-course-form",
        permission: "learningAdmin"
    },
    {
        path: "create-new-course-video",
        permission: "learningAdmin"
    },
    {
        path: "/created-modules-tabs",
        matchSearch: (searchParams) => searchParams.get("tab") === "courses",
        permission: "learningAdmin",
    },
    {
        path: "/created-modules-tabs",
        matchSearch: (searchParams) => searchParams.get("tab") === "videos",
        permission: "videos",
    },
    {
        path: "/created-modules-tabs",
        matchSearch: (searchParams) => searchParams.get("tab") === "archived",
        permission: "archived",
    },
    {
        path: "/certifications",
        permission: "certifications",
    },

    // Rewards
    {
        path: "/rewards",
        permission: "rewards",
    },
    {
        path: "/add-point",
        permission: "addPoints",
    },
    {
        path: "/transactions",
    },
    {
        path: "/access",
        permission: "access",
    },

    // Resource Group
    {
        path: "/resource-group",
        permission: "resourceGroup",
    },
    {
        path: "/create-resource-group",
        permission: "resourceGroupAdmin",
    },

    // Events
    {
        path: "/events",
        permission: "events",
    },
    {
        path: "/create-new-event",
        permission: ["instantMeeting", "scheduleMeeting", "AiScheduleMeeting"]
    },

    // Recruiting
    {
        path: "/recruiting/interview",
        permission: "recruitment"
    },
    {

        path: "/recruiting/schedule-interview",
        permission: "recruitmentAdmin"
    },
    {

        path: "/recruiting",
        permission: "recruitment"
    },
    {

        path: "/recruiting/dashboard",
        permission: "recruitment"
    },
    {

        path: "/recruiting/jobs",
        permission: "recruitmentAdmin"
    },
    {

        path: "/recruiting/candidates",
        permission: "recruitmentAdmin"
    },
    {

        path: "/recruiting/addjobs",
        permission: "recruitmentAdmin"
    },

    // MentorShip
    {
        path: "/mentorship",
        permission: "mentorship",
    },
    {
        path: "/social-feed",
        permission: "socialFeed",
    },

    // Workspace
    {
        path: "/campaign/view",
        permission: "campaign",
    },
    {
        path: "/campaign/create-campaigns",
        permission: "campaignAdmin",
    },
    {
        path: "/campaign/workspace-list",
        permission: "projects",
    },
    {
        path: "/workspaces/createworkspaces",
        permission: "projectsAdmin",
    },

    // Financial / Book Keeping
    {
        path: "/financial",
        permission: "bookKeeping",
    },
    {
        path: "/dashboard-financial",
        permission: "bookKeeping",
    },

    // Setting
    {
        path: "/setting",
        end: true,
        permission: "settings",
    },
    {
        path: "/setting/reset-password",
        permission: "passwordReset",
    },
    {
        path: "/setting/password-reset",
        permission: "passwordReset",
    },
    {
        path: "/setting/otp",
        permission: "passwordReset",
    },
    {
        path: "/setting/new-password",
        permission: "passwordReset",
    },
    {
        path: "/setting/twofactor-auth",
        permission: "twoFactorAuthentication",
    },
    {
        path: "/setting/account-sync",
        permission: "accountSync",
    },
    {
        path: "/setting/manage-business",
        permission: "manageBusiness",
    },
    {
        path: "/setting/manage-users",
        permission: "manageEmployees",
    },
    {
        path: "/setting/add-user",
        permission: "addUser",
    },
    {
        path: "/setting/backup-users",
        permission: "editUserDetails",
    },
    {
        path: "/setting/jobs",
        permission: "JobsAndDepartments"
    },
    {
        path: "/setting/getcrmdata",
        permission: "integrateExternalData"
    },
    {
        path: "/setting/event-type",
        permission: "eventTypesAndLayouts"
    },
    {
        path: "/setting/templates-editor",
        permission: "manageBusiness",
    },
    {
        path: "/setting/content-organization",
        matchSearch: (searchParams) => searchParams.get("tab") === "surveys",
        permission: "SurveysAdmin",
    },
    {
        path: "/setting/content-organization",
        matchSearch: (searchParams) => searchParams.get("tab") === "learning-modules",
        permission: "learningAdmin",
    },

    // Sequence
    {
        path: "/sequence",
        end: true,
        permission: "sequences",
    },
    {
        path: "/sequence/create-sequence",
        permission: "sequencesAdmin",
    },

    // Engagement
    {
        path: "/sequence",
        permission: "engagement",
    },
    {
        path: "create-new",
        permission: "createNewButtonInSideNavbar",
    },

    {
        path: "/vendor-log",
        permission: "vendorLogs",
    },

];
