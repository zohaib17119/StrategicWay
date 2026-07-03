const brandStrategy =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Brand Strategy Icon.png";
const salesAndMarketIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Sales & Marketing Icon.png";
const customerExperinces =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Customer Experience Icon.png";
const technologyAndDigital =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Techology And Digital Icon.png";
const operationIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Operations Icon.png";
const peopleAndOrganization =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/People And Organization Icon.png";
interface Navigate {
  id?: string;
  title: string;
  modifier?: string;
  link?: string;
  secondaryTitle?: string;
  secondaryLink?: string;
  adminPermission?: string;
  children?: Navigate[]; // Allow nesting of navigation items
}

interface INavigations {
  id: string;
  modifier?: string;
  title: string;
  icon: any;
  children: Navigate[];
}

export const navigation: INavigations[] = [
  {
    id: "brand-strategy",
    modifier: "BrandStrategy",
    title: "Brand Strategy",
    icon: brandStrategy,
    children: [
      {
        id: "culture-check",
        title: "Culture Check",
        modifier: "cultureCheck",
        secondaryTitle: "Personal Culture Check",
        secondaryLink: "/brand-culture-strategy",
        adminPermission: "BCSAdmin",
        children: [
          {
            title: "Employer-Facing",
            link: "/brand-culture-strategy?facing=EMPLOYEE",
            modifier: "cultureCheckEmployerFacing",
          },
          {
            title: "Customer-Facing",
            link: "/brand-culture-strategy?facing=CUSTOMER",
            modifier: "cultureCheckCustomerFacing",
          },
        ],
      },
      {
        id: "presentation",
        title: "Strategic Briefings",
        modifier: "presentation",
        link: "/presentations",
      },
      {
        id: "consultant",
        title: "Consultant",
        modifier: "consultant",
        link: "/robi-consultant",
      },
    ],
  },
  {
    id: "people-and-organization",
    modifier: "peopleAndOrganization",
    title: "People & Organization",
    icon: peopleAndOrganization,
    children: [
      {
        id: "assessmesnt",
        title: "Assessment",
        modifier: "assessment",
        children: [
          {
            title: "Surveys",
            link: "/surveys",
            modifier: "surveys",
          },
          {
            title: "Polls",
            link: `/workspacesfile/workspacepoll?workspace_id=${localStorage.getItem("workspaceRoom") ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId : ""}`,
            modifier: "polls",
          },
        ],
      },
      {
        id: "development",
        title: "Development",
        modifier: "Development",
        children: [
          {
            title: "Learning",
            link: "/learning",
            modifier: "learning",
          },
          {
            title: "Tutor",
            link: "/interactive-tutor-ai",
            modifier: "tutor",
          },
          {
            title: "Certificates",
            link: "/certifications",
            modifier: "certifications",
          },
        ],
      },
      {
        id: "community",
        title: "Community",
        modifier: "community",
        children: [
          {
            title: "Social Feed",
            link: "/social-feed",
            modifier: "socialFeed",
          },
          {
            title: "Profile",
            link: "/Community",
            modifier: "SocialProfile",
          },
          {
            title: "Resource Group",
            link: "/resource-group",
            modifier: "resourceGroup",
          },
          {
            title: "Mentorship",
            link: "/mentorship",
            modifier: "mentorship",
          },
          {
            title: "Rewards",
            link: "/rewards",
            modifier: "rewards",
          },
        ],
      },
      {
        id: "talent",
        title: "Talent",
        modifier: "talent",
        children: [
          {
            title: "Recruitment",
            link: "/recruiting/dashboard",
            modifier: "recruitment",
          },
        ],
      },
    ],
  },
  {
    id: "sales-and-marketing",
    modifier: "SalesAndMarketing",
    title: "Sales & Marketing",
    icon: salesAndMarketIcon,
    children: [
      {
        id: "crm",
        title: "CRM",
        link: "/crm",
        modifier: "crmManager||crmRepresentative",
      },
      {
        id: "engagement",
        title: "Engagement",
        modifier: "engagement",
        link: "/sequence",
      },
      {
        id: "callCenter",
        title: "Call Center",
        modifier: "callCenter",
        link: "/robi-call-center",
      },
      {
        id: "campaign",
        title: "Campaign",
        modifier: "campaign",
        link: "/campaign/view",
      },
      {
        id: "social-strategy-engine",
        title: "Social Strategy Engine",
        modifier: "socialStrategyEngine",
        link: "/social-strategy-engine/insights",
      },
    ],
  },
  {
    id: "operations",
    modifier: "operations",
    title: "Operations",
    icon: operationIcon,
    children: [
      {
        id: "performanceGoal",
        title: "Performance Goals",
        link: "/goal",
        modifier: "performanceGoals",
      },
      // {
      //   id: "financial",
      //   title: "Financial",
      //   link: "/financial",
      //   modifier: "financial",
      // },
      // {
      //   id: "bookkeeping-dashboard",
      //   title: "Bookkeeping Dashboard",
      //   link: "/dashboard-financial",
      //   modifier: "bookkeepingDashboard",
      // },
      {
        id: "projects",
        title: "Projects",
        link: "/campaign/workspace-list",
        modifier: "projects",
      },
      {
        id: "task",
        title: "Tasks",
        link: "/tasks",
        modifier: "tasks",
      },
      {
        id: "sequence",
        title: "Sequences",
        link: "/sequence",
        modifier: "sequences",
      },
      // {
      {
        id: "accounts-payables",
        title: "Account Payables",
        modifier: "accountPayables",
        children: [
          {
            title: "AP Dashboard",
            link: "/apdashboard",
            modifier: "APDashboard",
          },
          {
            title: "Data Matching",
            link: "/data-matching",
            modifier: "dataMatching",
          },
          {
            title: "Summary Report",
            link: "/ap-discrepancy-review",
            modifier: "summaryReport",
          },
          {
            title: "View Uploaded Files",
            link: "/uploaded-files",
            modifier: "APDashboard",
          },
        ],
      },
      {
        id: "financial",
        title: "Financial",
        link: "/financial?tab=overview",
        modifier: "bookKeeping",
        children: [
          {
            id: "financial-overview",
            title: "Overview",
            link: "/financial?tab=overview",
            modifier: "financialOverview",
          },
          {
            id: "financial-account-payables",
            title: "Account Payables",
            link: "/financial?tab=ap",
            modifier: "accountPayable",
          },
          {
            id: "financial-account-receivables",
            title: "Account Receivables",
            link: "/financial?tab=ar",
            modifier: "accountRecievables",
          },
          {
            id: "financial-bank-reconciliation",
            title: "Bank Reconciliation",
            link: "/financial?tab=br",
            modifier: "bankReconciliation",
          },
        ],
      },
    ],
  },
  {
    id: "customer-experience",
    modifier: "customerExperience",
    title: "Customer Experience",
    icon: customerExperinces,
    children: [
      {
        id: "service",
        title: "Service",
        link: "/robi-call-center",
        modifier: "service",
      },
      {
        id: "feedback",
        title: "Feedback",
        link: "/feedback",
        modifier: "feedback",
      },
      {
        id: "success",
        title: "Success",
        link: "/",
        modifier: "success",
      },
    ],
  },
  {
    id: "technology-and-digital",
    modifier: "TechnologyAndDigital",
    title: "Technology & Digital",
    icon: technologyAndDigital,
    children: [
      {
        id: "digitalBuilder",
        title: "Digital Builder",
        link: "/career/careersite/templates-list",
        modifier: "digitalBuilder",
      },
      {
        id: "integrations",
        title: "Integrations",
        link: "/setting/getcrmdata",
        modifier: "integrations",
      },
      {
        id: "aiagents",
        title: "AI Agents",
        link: "/ai-agents",
        modifier: "aiagents",
      },
    ],
  },
];

export const headersAdmin = new Map<string, string>([
  ["/", "Welcome, Dr. John Doe"],
  ["/financial", "Financial"],
  ["/dashboard-financial", "Bookkeeping Dashboard"],
  ["/brand-culture-strategy", "Brand Culture Strategy"],
  ["/surveys", "Surveys"],
  ["/surveys-tabs", "Surveys"],
  ["/goal", "Goals"],
  ["/allgoals", "Goals"],
  ["/goaldetails", "Goal Detail"],
  ["/create-goal", "New Goal"],

  ["/learning", "Learning"],
  ["/presentations", "Strategic Briefings"],
  ["/presentation-disruption/v2", "Strategic Briefing"],
  ["/certifications", "Certifications"],
  ["/created-modules-tabs", "Explore Courses"],
  ["/rewards", "Rewards"],
  ["/community", "Account"],
  ["/resource-group", "My Resource Groups"],
  ["/social-feed", "Social Feed"],
  ["/setting/notification", "Account Settings"],
  ["/notification", "Notifications"],
  ["/admin/create-survey", "Create a Survey"],
  ["/admin/edit-survey/:id", "Update Survey"],
  ["/learning-course", "Create New Module"],
  ["/admin/campaign", "Campaign"],
  ["/campaign/create-campaigns", "Create Campaign"],
  ["/campaign/view", "Campaigns"],
  ["/campaign/search-campaign", "Search Results"],
  ["/campaign/editcampaign", "Campaigns"],
  ["/campaign/workspace-list", "Workspaces"],
  ["/video-course-form", "Create New Course"],
  ["/admin/create-ai-video", "Create an Ai Video"],
  ["/admin/create-new-course/:id", "Create New Module"],
  ["/admin/create-new-course/:id", "Create New Module"],

  ["/add-points", "Add Points"],
  ["/recruiting/dashboard", "Recruiting Dashboard"],
  ["/recruiting/jobs", "Jobs"],
  ["/recruiting/candidates", "Candidates"],
  ["/recruiting/interview", "Interviews"],
  ["/recruiting/offer-letter", "Offer Letters"],
  ["/career/careersite", "Career Site Builder"],
  ["/messages", "Messages"],
  ["/transactions", "Rewards"],
  ["/add-points/:status/:id/:points", "Rewards"],
  ["/resource-group-page/:id", "My Resource Group"],
  ["/go-live-detail", "Live Video"],
  ["/mentorship", "Mentorship"],
  ["/create-resource-group", "New Resource Group"],
  ["/create-a-survey", "Create a Survey"],
  ["/create-template", "Create a Template"],
  ["/review-survey", "Review Survey"],
  ["/access", "Access"],
  ["/create-new-event", "New Event"],
  ["/spaces", "Spaces"],
  ["/workspaces/createworkspaces", "Create Workspace"],
  ["/connections", "Connections"],
  ["/following", "Following"],
  ["/followers", "Followers"],

  ["/events", "My Events"],
  ["/event/live/", ""],

  ["/robi", "Robi"],

]);

export const headersUser = new Map<string, string>([
  ["/", "Dashboard"],
  ["/financial", "Financial"],
  ["/dashboard-financial", "Bookkeeping Dashboard"],
  ["/brand-culture-strategy", "Personal Brand Culture Strategy"],
  ["/surveys", "My Surveys"],
  ["/goal", "Performance Goal"],
  ["/goaldetails", "Goal Detail"],
  ["/learning", "Learning"],
  ["/created-modules-tabs", "Explore Courses"],
  ["/rewards", "Rewards"],
  ["/transactions", "Rewards"],
  ["/community", "Account"],
  ["/resource-group", "My Resource Groups"],
  ["/setting/notification", "Account Settings"],
  ["/notification", "Notification"],
  ["/admin/create-survey", "Create a Survey"],
  ["/learning-course", "Create New Module"],
  ["/admin/campaign", "Campaign"],
  ["/create-campaigns", "Create Campaign"],
  ["/certifications", "Certifications"],
  ["/allgoals", "Goals"],
  ["/campaign/workspace-list", "Workspaces"],
  ["/video-course-form", "Create New Course"],
  ["/admin/create-ai-video", "Create an Ai Video"],
  ["/admin/create-new-course/:id", "Create New Module"],
  ["/add-points/:status/:id/:points", "Rewards"],

  ["/events", "My Events"],
  ["/event/live/", ""],

  ["/robi", "Robi"],
]);

