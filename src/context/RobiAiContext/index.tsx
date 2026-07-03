import React, { createContext, useEffect, useState, useMemo } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import ApolloService from "src/Services/apollo.service";
import EngagementService from "src/Services/engagement.service";
import { useAuth } from "src/hooks/useAuth";
import Vapi from "@vapi-ai/web";
import { useAppSelector } from "src/store";
import {
  gotomarketStrategyPresentation,
  makingPresentationForMeetingPrep,
  operationsStrategyPresentation,
  scoutingBriefPresentation,
  feasibilityStudyPresentation,
  makingPresentationForSocialMediaStrategy,
  studentEngagementAndRetentionPresentation,
  financialPerformancePresentation,
  studentFutureReadinessPresentation,
  salesAndMarketingPresentation,
  stretegicDemoPresentation,
  strategicBusinessPlanPresentation,
  marketAnalysisPresentation,
  graduationStatusPresentation,
  marketEntryAnalysisPresentation,
  businessCasePresentation,
  peopleOrganizationStrategyPresentation,
  aiBrandAuditPresentation,
  financialPulseCheckPresentation,
} from "src/business/presentationDisruption";
import RobiService from "src/Services/robi.service";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import cookies from "src/utils/cookies";
import { getSessionToken } from "src/Services/http.service";
import { normalizeApolloId } from "src/utils/normalizeApolloId";
import { getDomainConfig } from "src/config/domain.config";
import { getVapiPrivateKey } from "src/config/env";

import type {
  robiAction,
  IApplicationRoute,
  ChatMessage,
  ChatApiResponse,
  ChatResponse,
  StreamCallback,
  AssistantOverrides
} from "./context.type";

const defaultProvider =
// : NotificationContextValues
{
  vapi: null,
  RobiConnection: false,
  RobiTextInputOpen: false,
  setRobiConnection: null,
  setRobiTextInputOpen: null,
  ConnectingToVapi: false,
  organizationList: [],
  setOrganizationList: null,
  setSelectedOrganinzation: null,
  selectedOrganization: null,
  setSelectedOrganizationEmployees: null,
  selectedOrganizationEmployees: null,
  SelectedOrganizationLoading: false,
  isFetching: false,
  setSelectedPeoplesForSequence: null,
  SelectedPeoplesForSequence: [],
  FetchSingleOrganizationDetail: null,
  addActionToRobiList: null,

  handleScorecardStartDateChange: null,
  handleScorecardEndDateChange: null,
  handleScorecardFacilityNameChange: null,
  handleRobiQueryChange: null,

  robiQuery: "",
  setRobiQuery: null,

  start_date: "",
  setStartDate: null,

  end_date: "",
  setEndDate: null,

  facility_name: { label: "", value: "", _id: null },
  fetchOrganizationWithPersona: null,

  // Vapi Chat API
  sendChatMessage: null,
  getRobiAnswer: null,
  currentChatId: null,
  setCurrentChatId: null,
  chatLoading: false,

  // Pending message for navigation
  pendingMessage: null,
  setPendingMessage: null,
};

const RobiAiContext = createContext(defaultProvider);
export const vapi = new Vapi(import.meta.env.VITE_VAPI_API_KEY);
const robiActionsList: robiAction[] = [];

// MCP Server Configuration - moved outside component for better performance
const MCP_BASE_URL = import.meta.env.VITE_MCP_SERVER_URL ||
  "https://robi-mcp-server.azurewebsites.net";

const MCP_ENDPOINTS = [
  {
    path: "/stretegic/mcp",
    requiresPermission: false,
    description: "It includes stretegic core tools",
  },
  {
    path: "/crm/mcp",
    requiresPermission: true,
    modifier: "crm" as const,
    description: "Customer relationship management tools and data access",
  },
  {
    path: "/sequence/mcp",
    requiresPermission: true,
    modifier: "sequences" as const,
    description: "Marketing sequence and campaign automation tools",
  },
  {
    path: "/sales_and_marketing/mcp",
    requiresPermission: true,
    modifier: "socialStrategyEngine" as const,
    description: "Sales and marketing tools and analytics",
  },
  {
    path: "/operations/mcp",
    requiresPermission: false,
    modifier: "performanceGoals" as const,
    description: "Operations management tools and utilities",
  },
  {
    path: "/course/mcp",
    requiresPermission: false,
    modifier: "course" as const,
    description: "Course management tools and utilities",
  }
] as const;

const RobiAiProvider = () => {
  const navigate = useNavigate();
  const { user, permission }: any = useAuth();
  const selectedSportsModule = useAppSelector(
    (state) => state.auth.selectedSportsModule
  );

  // Vapi States
  const [RobiConnection, setRobiConnection] = useState(false);
  const [cleanAssistantWithTools, setCleanAssistantWithTools] = useState(null);
  const [RobiTextInputOpen, setRobiTextInputOpen] = useState(false);
  const [CallConnect, setCallConnected] = useState(false);
  const [ConnectingToVapi, setConnectingToVapi] = useState(false);
  const [AssistantIsSpeaking, setAssistantIsSpeaking] = useState(false);
  const [vapiCallId, setVapiCallId] = useState(null);
  const [robiQuery, setRobiQuery] = useState("");
  const [start_date, setStartDate] = useState("");
  const [end_date, setEndDate] = useState("");
  const [facility_name, setFacilityName] = useState(null);

  // Vapi Chat API states
  // Start with null - Vapi will create a new chat and return an ID
  // Retrieve from localStorage to persist across navigations (but not hard refresh)
  const [currentChatId, setCurrentChatId] = useState<string | null>(() => {
    return localStorage.getItem("currentChatId") || null;
  });
  const [chatLoading, setChatLoading] = useState(false);

  // Pending message state for navigation from main page to chat page
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);

  const [applicationRoutes] = useState<IApplicationRoute[]>([
    {
      name: "Presentation Module",
      path: "/presentations",
      disabledRobiAfterRedirection: true,
      modifier: "presentation",
    },
    {
      name: "Tutor Module",
      path: "/robi-tutor",
      disabledRobiAfterRedirection: true,
      modifier: "tutor",
    },
    {
      name: "Consultant Module",
      path: "/robi-consultant",
      disabledRobiAfterRedirection: true,
      modifier: "consultant",
    },
    {
      name: "Counselor Module",
      path: "/student-counselor",
      disabledRobiAfterRedirection: true,
      modifier: "counselor",
    },
    {
      name: "Advisor Module",
      path: "/student-advisor",
      disabledRobiAfterRedirection: true,
      modifier: "advisor",
    },
    { name: "Calendar", path: "/calendar" },
    { name: "Settings", path: "/setting" },
    { name: "Notification", path: "/notification" },
    { name: "Surveys", path: "/surveys", modifier: "surveys" },
    { name: "Learning", path: "/learning", modifier: "learning" },
    {
      name: "Certifications",
      path: "/certifications",
      modifier: "certifications",
    },
    { name: "Social Feed", path: "/social-feed", modifier: "socialFeed" },
    { name: "Mentorship", path: "/mentorship", modifier: "mentorship" },
    {
      name: "Recruitment Dashboard",
      path: "/recruiting/dashboard",
      modifier: "recruitment",
    },
    { name: "CRM", path: "/crm", modifier: "crm" },
    { name: "Engagement", path: "/engagement", modifier: "engagement" },
    { name: "Call Center", path: "/robi-call-center", modifier: "callCenter" },
    { name: "Campaign", path: "/campaign/view", modifier: "campaign" },
    {
      name: "Social Strategy Engine",
      path: "/social-strategy-engine/insights",
      modifier: "socialStrategyEngine",
    },
    {
      name: "Goals / Performance Goals",
      path: "/goal",
      modifier: "performanceGoals",
    },
    {
      name: "Workspaces / Projects",
      path: "/campaign/workspace-list",
      modifier: "projects",
    },
    { name: "Tasks", path: "/tasks", modifier: "tasks" },
    { name: "Sequence", path: "/sequence", modifier: "sequences" },
    {
      name: "Digital Builder",
      path: "/career/careersite/templates-list",
      modifier: "digitalBuilder",
    },
    {
      name: "Integrations",
      path: "/setting/getcrmdata",
      modifier: "integrations",
    },
    { name: "AI Agents", path: "/ai-agents", modifier: "aiagents" },
    {
      name: "Customer Support",
      path: "/robi-support",
      disabledRobiAfterRedirection: true,
      modifier: "robiCustomerSupport",
    },
    { name: "My Robi Page", path: "/my-robi", modifier: "myRobi" },
    {
      name: "Brand Culture Startegy Page Employee Facing",
      path: "brand-culture-strategy?facing=EMPLOYEE",
      modifier: "cultureCheckEmployerFacing",
    },
    {
      name: "Brand Culture Startegy Page Customer Facing",
      path: "brand-culture-strategy?facing=CUSTOMER",
      modifier: "cultureCheckCustomerFacing",
    },
    { name: "9-Dot-Menu", path: "9-Dot-Menu" },
    { name: "close-9-Dot-Menu", path: "close-9-Dot-Menu" },
    { name: "go-back", path: "go-back" },
  ]);

  // Filtering application routes based on user permissions
  const allowedApplicationRoutes = useMemo(() => {
    return applicationRoutes.filter((route) => {
      // Routes without modifiers (utility routes like 9-Dot-Menu, go-back, etc.) are always allowed
      if (!route.modifier) {
        return true;
      }

      // Check permission using checkpermissionFunction
      const permissionStatus = checkpermissionFunction(
        permission,
        route.modifier,
        user?.role_code || ""
      );

      // Only include routes that have "show" permission
      return permissionStatus === "show";
    });
  }, [applicationRoutes, permission, user?.role_code]);

  // Engagement Tab Propects And Organizations List ApolloOrganization
  const [organizationList, setOrganizationList] = useState([]);
  const [SelectedPeoplesForSequence, setSelectedPeoplesForSequence] = useState(
    []
  );

  const addActionToRobiList = (action: robiAction) => {
    // Using List of actions to avoid duplicate actions.
    // Check if the action already exists in the list with toolCallId
    const actionIndex = robiActionsList.findIndex(
      (el) => el.toolCallId === action.toolCallId
    );
    // if action exists, do not add it to the list
    if (actionIndex === -1) {
      robiActionsList.push(action);
      console.log("🤖 Robi Action Received", action);
      if (!action?.result?.type) {
        action.result.type = action.name;
      }
      handleDetailsFromRobi(action.result);
    }
  };

  // Organizations Domain Array State Use For Apollo Api
  const [organizationDomainArray, setOrganizationDomainArray] = useState([]);
  const [PeoplesIdsArray, setPeoplesIdsArray] = useState([]);

  // Selected Organizations Primary Domain State Use For Apollo Api
  const [selectedOrganization, setSelectedOrganinzation] = useState({});
  const [selectedOrganizationEmployees, setSelectedOrganizationEmployees] =
    useState(null);

  // Loading
  const [SelectedOrganizationLoading, setSelectedOrganizationLoading] =
    useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const saveVapiCallId = (callId) => {
    setVapiCallId(callId);
    // Save the call id to the local storage.
    localStorage.setItem("vapiCallId", callId);
  };

  const centralize_trigger = (routeName: string) => {
    if (routeName === "9-Dot-Menu" || routeName === "/9-Dot-Menu") {
      const isMenuOpen = Array.from(document.querySelectorAll("span")).some(
        (span) =>
          ["Tasks", "Sequences", "Files", "Recent"].includes(
            span.textContent?.trim() || ""
          )
      );

      if (!isMenuOpen) {
        setTimeout(() => {
          const el = document.querySelector(
            'button[aria-label="More options"]'
          ) as HTMLButtonElement | null;
          if (el) el.click();
          else console.warn("9 Dot Button element not found");
        }, 600);
      } else {
        console.log("Element exists!");
        vapi.say("9 dot menu is already open.");
      }

      return;
    }

    if (routeName === "close-9-Dot-Menu" || routeName === "/close-9-Dot-Menu") {
      // Detect if the menu is open by checking visible text labels
      const isMenuOpen = Array.from(document.querySelectorAll("span")).some(
        (span) =>
          ["Tasks", "Sequences", "Files", "Recent", "Call Center"].includes(
            span.textContent?.trim() || ""
          )
      );

      if (isMenuOpen) {
        console.log("Menu is open — closing it...");

        setTimeout(() => {
          const el = document.querySelector(
            'button[aria-label="More options"]'
          ) as HTMLButtonElement | null;

          if (el) {
            el.click(); // closes the menu
          } else {
            console.warn("9 Dot Button element not found");
          }
        }, 600);
      } else {
        console.log("Menu is already closed.");
        vapi.say("9 dot menu is already closed.");
      }

      return;
    }

    if (routeName === "go-back" || routeName === "/go-back") {
      //  1) Detect if 9-dot menu is open
      const nineMenuOpen = Array.from(document.querySelectorAll("span")).some(
        (span) =>
          ["Tasks", "Sequences", "Files", "Recent"].includes(
            span.textContent?.trim() || ""
          )
      );

      if (nineMenuOpen) {
        vapi.say("You are already inside the 9 button menu.");
        return;
      }

      //  2) Now check for back button on screen
      const backBtn = document.querySelector<HTMLDivElement>(
        "div._backButton_e7ajh_461"
      );

      // If NOT found
      if (!backBtn) {
        vapi.say("Back button not found.");
        return;
      }

      // If FOUND
      vapi.say("Back to main menu.");

      setTimeout(() => {
        backBtn.click();
      }, 600);

      return;
    }

    console.warn("No match found in centralize_trigger for:", routeName);
  };

  function openChatAndSearch(username: string): void {
    const normalizedUsername = username.trim().toLowerCase();

    // INNER SEARCH FUNCTION
    const inspectSearchResults = () => {
      let attempts = 0;
      const maxAttempts = 30;

      const interval = setInterval(() => {
        attempts++;

        const listContainer = document.querySelector(
          "div.infinite-scroll-component"
        );

        if (!listContainer) {
          console.log(
            `[openChatAndSearch] waiting for container… ${attempts}/${maxAttempts}`
          );
          if (attempts >= maxAttempts) {
            clearInterval(interval);
            vapi.say("Sorry, I could not load the chat list.");
          }
          return;
        }

        const wrappers = Array.from(
          document.querySelectorAll<HTMLDivElement>(
            "div._ChatBoxMainWrapper_db2fi_1"
          )
        );

        if (wrappers.length === 0) {
          console.log(
            `[openChatAndSearch] results loading… ${attempts}/${maxAttempts}`
          );

          if (attempts >= maxAttempts) {
            clearInterval(interval);
            vapi.say("Sorry, I could not find the person.");
          }

          return;
        }

        for (const wrapper of wrappers) {
          const userNameDiv = wrapper.querySelector<HTMLDivElement>(
            "div._UserInfo_db2fi_34 div._UserNameMain_db2fi_45 div._UserName_db2fi_45"
          );

          if (!userNameDiv) continue;

          const text = userNameDiv.textContent?.trim() || "";
          const lower = text.toLowerCase();
          const parts = lower.split(" ");

          const prefixMatch =
            normalizedUsername.length >= 3 &&
            lower.slice(0, 3) === normalizedUsername.slice(0, 3);

          const isMatch =
            lower.includes(normalizedUsername) ||
            parts.some((p) => p === normalizedUsername) ||
            parts.some((p) => p.includes(normalizedUsername)) ||
            prefixMatch;

          if (isMatch) {
            console.log(`[openChatAndSearch] FOUND USER: "${text}"`);

            const clickableDiv = wrapper.querySelector<HTMLDivElement>(
              "div._ChatBoxMain_db2fi_1"
            );

            if (clickableDiv) {
              clickableDiv.click();
              vapi.say(`The chat with ${text} is now open.`);
            }

            clearInterval(interval);
            return;
          }
        }

        console.log(
          `[openChatAndSearch] still searching… ${attempts}/${maxAttempts}`
        );

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          vapi.say("Sorry, I could not find that person.");
        }
      }, 200);
    };

    // 0) IF SEARCH INPUT IS ALREADY OPEN
    const existingInput = document.querySelector<HTMLInputElement>(
      'input[placeholder="Search keyword..."]'
    );

    if (existingInput) {
      console.log("[openChatAndSearch] Chat already open → searching");

      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set;

      setter?.call(existingInput, "");
      existingInput.dispatchEvent(new Event("input", { bubbles: true }));
      existingInput.dispatchEvent(new Event("change", { bubbles: true }));

      setter?.call(existingInput, username);
      existingInput.dispatchEvent(new Event("input", { bubbles: true }));
      existingInput.dispatchEvent(new Event("change", { bubbles: true }));

      const searchBtn = document.querySelector<HTMLButtonElement>(
        'button[aria-label="Submit search"]'
      );
      searchBtn?.click();

      setTimeout(inspectSearchResults, 500);
      return;
    }

    // 1) CHECK IF NINE-DOTS MENU IS ALREADY OPEN
    const openMenuChatBtn = Array.from(
      document.querySelectorAll<HTMLDivElement>(
        "div._nineDotsItemContent_e7ajh_549"
      )
    ).find((el) => el.querySelector("span")?.textContent?.trim() === "Chat");

    if (openMenuChatBtn) {
      console.log("[openChatAndSearch] Menu already open → Clicking Chat");

      openMenuChatBtn.click();

      // Continue to search after opening Chat
      setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>(
          'input[placeholder="Search keyword..."]'
        );

        if (!input)
          return console.warn("Search input not found after clicking Chat");

        const setter = Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value"
        )?.set;

        setter?.call(input, "");
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));

        setter?.call(input, username);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));

        document
          .querySelector<HTMLButtonElement>(
            'button[aria-label="Submit search"]'
          )
          ?.click();

        setTimeout(inspectSearchResults, 500);
      }, 500);

      return;
    }

    // 2) NORMAL FLOW → OPEN 9 DOTS
    const nineDotsBtn = document.querySelector<HTMLButtonElement>(
      'button[aria-label="More options"]'
    );

    if (!nineDotsBtn) return console.warn("9-dots button not found");

    console.log("[openChatAndSearch] Opening 9 dots…");
    nineDotsBtn.click();

    setTimeout(() => {
      const chatBtn = Array.from(
        document.querySelectorAll<HTMLSpanElement>(
          "div._nineDotsMenuItem_e7ajh_511 span"
        )
      ).find((el) => el.textContent?.trim() === "Chat");

      if (!chatBtn) return console.warn("Chat button not found");

      chatBtn.click();

      setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>(
          'input[placeholder="Search keyword..."]'
        );

        if (!input) return console.warn("Search input not found");

        const setter = Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value"
        )?.set;

        setter?.call(input, "");
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));

        setter?.call(input, username);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));

        document
          .querySelector<HTMLButtonElement>(
            'button[aria-label="Submit search"]'
          )
          ?.click();

        setTimeout(inspectSearchResults, 500);
      }, 600);
    }, 400);
  }

  const handleDetailsFromRobi = (data) => {
    try {
      if (data) {
        setRobiTextInputOpen(false);
      }
    } catch (error) {
      console.error("Error handling details from Robi: ", error);
    }

    const navigationMap = {
      "stretegic-web-app-navigation": {
        action: () => {
          const uiTriggerRoutes = ["9-Dot-Menu", "go-back", "close-9-Dot-Menu"];
          if (uiTriggerRoutes.includes(data?.route)) {
            vapi.say(`just a moment.`);
            centralize_trigger(data?.route);
            return;
          }
          if (data?.route) {
            navigate(data.route);
            // Disabling Robi Connection After Redirection if the flag is true for that route
            const appRoute = applicationRoutes.find(
              ({ path }) => path === data.route && !!path
            );
            if (appRoute?.disabledRobiAfterRedirection) {
              setRobiConnection(false);
            }
          }
        },
      },
      people: {
        condition: data?.response?.length > 0,
        action: () => {
          setPeoplesIdsArray(data?.response?.map((el) => el?.id));
          navigate("/sequence/create-sequence");
        },
      },
      chat: {
        action: () => {
          const username = data?.response?.username;
          vapi.say("Let me find the person for you.");
          setTimeout(() => {
            openChatAndSearch(username);
          }, 1200);
        },
      },
      organization: {
        condition: data?.response?.length > 0,
        action: () => {
          setOrganizationDomainArray(
            data?.response?.map((el) => el?.primary_domain)
          );
          navigate("/sequence/create-sequence");
        },
      },
      jobDescription: {
        action: () =>
          navigate("/recruiting/add-job", { state: { ...data.response } }),
      },
      customerbrandcultureStrategy: {
        action: () =>
          navigate("/brand-culture-strategy?facing=CUSTOMER", {
            state: { ...data.response },
          }),
      },
      employeebrandcultureStrategy: {
        action: () =>
          navigate("/brand-culture-strategy?facing=EMPLOYEE", {
            state: { ...data.response },
          }),
      },
      fetchTeamId: {
        action: () =>
          navigate("/matchupfile/matchupfiles?id=66c498d18b02c7d30a230e59", {
            state: { ...data.response },
          }),
      },
      nbaPlayStrategy: {
        condition: data?.workspaceId,
        action: () => {
          const playFromRobi = data?.response?.message;
          if (playFromRobi?.workspaceFile_Id && playFromRobi?.workspace_Id) {
            const currentPath = window.location.pathname;
            const newPath = `/matchupfile/preview-nba?file_id=${playFromRobi.workspaceFile_Id}&workspace_id=${playFromRobi.workspace_Id}`;
            if (currentPath !== newPath) {
              navigate(newPath, {
                state: {
                  ...data.response,
                  strategyPaths: data?.strategy ? data.strategy : null,
                },
              });
            }
          }
        },
      },
      robiConvoSummary: {
        action: () => navigate("/robi", { state: { summary: data?.response } }),
      },
      robiAITutorNavigationHandler: {
        action: async () => {
          let response: any = data;
          if ("question" in response && response?.question?.length > 0) {
            console.log("response...", response);
            navigate(`/robi-tutor?question=${response?.question}`, {
              state: { ...data.response },
            });
            setRobiConnection(false);
            setRobiTextInputOpen(false);
          }
        },
      },
      cultureCheckUpdate: {
        action: async () => {
          let response: any = data;
          console.log("response...", response);

          let res: any = false;
          vapi.say("The Presentation is creating right now.");
          if (
            response?.presentationName === "meeting-prep-brief" ||
            response?.presentationType === "meeting-prep-brief" ||
            response?.presentationName === "meeting-preparation" ||
            response?.presentationType === "meeting-prep"
          ) {
            if (response?.topic) {
              res = await makingPresentationForMeetingPrep(response.topic);
            } else {
              vapi.say("You are not providing the Company name.");
            }
          } else if (
            response?.presentationName == "student-future-readiness-assessment"
          ) {
            console.log(
              "student future readiness assessments ...",
              response.topic
            );
            res = await studentFutureReadinessPresentation(response.topic);
          } else if (
            response?.presentationName == "financial-pulse-check"
          ) {
            console.log("financial pulse check ...", response.topic);
            res = await financialPulseCheckPresentation(response.topic);
            if (res) {
              const presentationId = res?.data?.presentationId || res?.presentationId;
              setRobiConnection(false);
              setRobiTextInputOpen(false);
              if (presentationId) {
                navigate(`/presentation-disruption/v2?presentation-id=${presentationId}`, {
                  state: { ...data.response },
                });
              } else {
                navigate(`/presentations`);
              }
            } else {
              vapi.say("Your request for making This Financial Pulse Check Presentation is not successfully made. Please try again.");
            }
            return;
          } else if (response?.presentationName == "financial-performance") {
            console.log("financial performance ...", response.topic);
            res = await financialPerformancePresentation(response.topic);
          } else if (response?.presentationName === "go-to-market-strategy") {
            res = await gotomarketStrategyPresentation(
              response.topic
            );
          } else if (response?.presentationName === "social-media-strategy") {
            res = await makingPresentationForSocialMediaStrategy(
              response.topic
            );
          } else if (response?.presentationName === "operations-strategy") {
            res = await operationsStrategyPresentation(response.topic);
          } else if (response?.presentationName === "feasibility-study") {
            setRobiConnection(false);
            setRobiTextInputOpen(false);
            res = await feasibilityStudyPresentation(response.topic);
          } else if (response?.presentationName === "scouting-brief") {
            setRobiConnection(false);
            setRobiTextInputOpen(false);
            res = await scoutingBriefPresentation(response.topic);
          } else if (
            response?.presentationName === "student-engagement" ||
            response?.presentationName === "student-engagement-and-retention"
          ) {
            setRobiConnection(false);
            setRobiTextInputOpen(false);
            res = await studentEngagementAndRetentionPresentation(
              response.topic
            );
          } else if (response?.presentationName === "sales-and-marketing") {
            res = await salesAndMarketingPresentation(response.topic);
          } else if (
            response?.presentationName === "stretegic-demo" ||
            response?.presentationName === "stretegic-demo-presentation"
          ) {
            res = await stretegicDemoPresentation();
          } else if (response?.presentationName === "strategic-business-plan") {
            res = await strategicBusinessPlanPresentation(response.topic);
          } else if (response?.presentationName === "market-analysis") {
            res = await marketAnalysisPresentation(response.topic);
          } else if (response?.presentationName === "graduation-status") {
            res = await graduationStatusPresentation(response.topic);
          } else if (response?.presentationName === "market-entry-analysis") {
            res = await marketEntryAnalysisPresentation(response.topic);
          } else if (response?.presentationName === "business-case") {
            res = await businessCasePresentation(response.topic);
          } else if (
            response?.presentationName === "people-organization-strategy"
          ) {
            res = await peopleOrganizationStrategyPresentation(response.topic);
          } else if (response?.presentationName === "ai-brand-audit") {
            res = await aiBrandAuditPresentation(response.topic);
          }
          // else if (response?.presentationName === 'scouting-brief') {
          //   setRobiConnection(false);
          //   setRobiTextInputOpen(false);
          //   navigate("/robi-presentation?presentation-type=SB")
          // }
          if (res) {
            const presentationId = res?.data?.presentationId || res?.presentationId;
            setRobiConnection(false);
            setRobiTextInputOpen(false);
            if (presentationId) {
              navigate(`/presentation-disruption/v2?presentation-id=${presentationId}`, {
                state: { ...data.response },
              });
            } else {
              navigate(`/presentations`);
            }
            // if ("createdPresentation" in res.data) {
            //   setRobiConnection(false);
            //   setRobiTextInputOpen(false);
            //   navigate(
            //     `/presentation-disruption/v2?presentation-id=${res?.data?._id}`,
            //     {
            //       state: { ...data.response },
            //     }
            //   );
            // } else {
            //   navigate(`/presentations`);
            // }
          } else {
            let presentationMessageType = "";
            switch (response?.presentationName) {
              case "go-to-market-strategy":
                presentationMessageType =
                  "Your request for making This Go To Market Strategy Presentation is not successfully make it. please try again what you need. ";
                break;
              case "financial-performance-roi-analysis":
                presentationMessageType =
                  "Your request for making This Financial Performance Presentation is not successfully make it. please try again what you need. ";
                break;
              case "scouting-brief":
                presentationMessageType =
                  "Your request for making This Scouting Brief Presentation is not successfully make it. please try again what you need. ";
                break;
              case "meeting-prep-brief":
              case "meeting-preparation":
              case "meeting-prep":
                presentationMessageType = `Sorry, we couldn't locate any information for ${response.topic}. Please check if the name is correct. Would you like to generate a presentation for another company?`;
                break;
              case "sales-and-marketing":
                presentationMessageType =
                  "Your request for making This Sales and Marketing Presentation is not successfully make it. please try again what you need. ";
                break;
              case "strategic-business-plan":
                presentationMessageType =
                  "Your request for making This Strategic Business Plan Presentation is not successfully make it. please try again what you need. ";
                break;
              case "market-analysis":
                presentationMessageType =
                  "Your request for making This Market Analysis Presentation is not successfully make it. please try again what you need. ";
                break;
              case "graduation-status":
                presentationMessageType =
                  "Your request for making This Graduation Status Presentation is not successfully make it. please try again what you need. ";
                break;
              case "market-entry-analysis":
                presentationMessageType =
                  "Your request for making This Market Entry Analysis Presentation is not successfully make it. please try again what you need. ";
                break;
              case "business-case":
                presentationMessageType =
                  "Your request for making This Business Case Presentation is not successfully make it. please try again what you need. ";
                break;
              case "people-organization-strategy":
                presentationMessageType =
                  "Your request for making This People Organization Strategy Presentation is not successfully make it. please try again what you need. ";
                break;
              case "ai-brand-audit":
                presentationMessageType =
                  "Your request for making This AI Brand Audit Presentation is not successfully make it. please try again what you need. ";
                break;
              case "stretegic-demo":
              case "stretegic-demo-presentation":
                presentationMessageType =
                  `Your request for making This ${getDomainConfig().brandName} Demo Presentation is not successfully make it. please try again what you need. `;
                break;
              default:
                presentationMessageType = `Sorry, we couldn't create the presentation. Please try again or check if the information provided is correct.`;
                break;
            }
            vapi.say(`${presentationMessageType}`);
          }

          // if (response.presentationName == 'KPMG' || response.topic == 'KPMG') {
          //   navigate(`/robi-presentation?presentation-type=${response.presentationName}`, {
          //     state: { ...data.response },
          //   });
          //   setRobiConnection(false);
          //   setRobiTextInputOpen(false);
          // }

          // let response: {
          //   presentationName: "go-to-market-strategy" | "financial-performance-roi-analysis";
          //   presentationType: "update" | "presentation";
          //   topic: string;
          // } = data;
          // if (res) {
          // if()

          //

          // setTimeout(() => {
          //
          //   // if ("createdPresentation" in res.data) {

          //   navigate(
          //     // `/presentation-disruption?presentation-id=${res.data.createdPresentation._id}`,
          //     `/presentation-disruption?presentation-id=67ab97e0da644ecc22c91296`,
          //     {
          //       state: { ...data.response },
          //     }
          //   );
          //   // }
          // }, 3000);
          // } else {
          //   vapi.say(
          //     "Your request for making new Presentation is not successfully make it. please try again what you need."
          //   );
          // }
        },
      },
      createGoal: {
        action: () => navigate("/create-goal", { state: { ...data.response } }),
      },
      createTask: {
        action: () => {
          if (window?.location?.pathname !== "/create-goal") {
            navigate("/create-goal", {
              state: { ...data.response, type: "createTask" },
            });
          }
        },
      },
      b2bPersona: {
        action: () =>
          navigate(
            "/brand-culture-strategy/create-b2b-persona?questionId=66c3b9ef39aa502dd4b70a6b",
            { state: { ...data.response } }
          ),
      },
      b2cPersona: {
        action: () =>
          navigate(
            "/brand-culture-strategy/create-b2c-persona?questionId=66c3b9ef39aa502dd4b70a6b",
            { state: { ...data.response } }
          ),
      },
      takeAction: {
        action: () => { },
      },
    };

    const navigationHandler = navigationMap[data?.type];
    if (
      navigationHandler &&
      (!navigationHandler.condition || navigationHandler.condition)
    ) {
      navigationHandler.action();
    }
  };

  const handleRobiQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setRobiQuery(e?.target?.value || "");
    } catch (error) {
      console.error("Error handling details from Robi: ", error);
    }
  };

  const handleScorecardStartDateChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      setStartDate(e?.target?.value || "");
    } catch (error) {
      console.error("Error handling details from Robi: ", error);
    }
  };
  const handleScorecardEndDateChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      setEndDate(e?.target?.value || "");
    } catch (error) {
      console.error("Error handling details from Robi: ", error);
    }
  };
  const handleScorecardFacilityNameChange = (facility: any) => {
    try {
      setFacilityName(facility || null);
    } catch (error) {
      console.error("Error handling details from Robi: ", error);
    }
  };

  const endRobiSession = async () => {
    try {
      const sessionId = localStorage.getItem("robiSessionId");
      if (!sessionId) return;
      await RobiService.endSession(sessionId).then(() => {
        localStorage.removeItem("robiSessionId");
        // Reset chat ID so a new conversation starts next time
        setCurrentChatId(null);
        // Clear cached assistant to force rebuild on next connection
        setCleanAssistantWithTools(null);
        // localStorage.removeItem("currentChatId");
      });
    } catch (error) {
      console.error("Error ending Robi session: ", error);
    }
  };

  // Shared function to build clean assistant with MCP tools
  const buildCleanAssistantWithTools = async () => {
    try {
      const VAPI_PRIVATE_KEY = getVapiPrivateKey();
      const assistantId = user?.business?.assistantId;

      if (!assistantId) {
        throw new Error("Assistant ID not found");
      }

      // Fetch the assistant object from Vapi API
      const assistantResponse = await fetch(
        `https://api.vapi.ai/assistant/${assistantId}`,
        {
          headers: {
            Authorization: `Bearer ${VAPI_PRIVATE_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!assistantResponse.ok) {
        throw new Error(
          `Failed to fetch assistant: ${assistantResponse.status}`
        );
      }

      const assistant = await assistantResponse.json();

      // Remove properties that should not exist
      const {
        id,
        orgId,
        createdAt,
        updatedAt,
        isServerUrlSecretSet,
        ...cleanAssistant
      } = assistant;

      // Fetch the tool from Vapi API
      const toolId = "852e5355-4a0f-477b-93ea-6b6daa0100df";
      const toolResponse = await fetch(`https://api.vapi.ai/tool/${toolId}`, {
        headers: {
          Authorization: `Bearer ${VAPI_PRIVATE_KEY}`,
          "Content-Type": "application/json",
        },
      });

      if (toolResponse.ok) {
        const tool = await toolResponse.json();

        // Get app token from cookies
        const appToken = cookies.get("accessToken") || "";

        // Initialize model.tools array if it doesn't exist
        if (!cleanAssistant.model) {
          cleanAssistant.model = {};
        }
        if (!cleanAssistant.model.tools) {
          cleanAssistant.model.tools = [];
        }

        // Filter and map endpoints based on permissions in one pass
        const authorizedTools = MCP_ENDPOINTS
          .filter((endpoint) => {
            // If no permission required, include it
            if (!endpoint.requiresPermission) return true;

            // Check user permission for this endpoint
            return checkpermissionFunction(
              permission,
              endpoint.modifier,
              user?.role_code || ""
            ) === "show";
          })
          .map((endpoint) => {
            // Create clean tool instance
            const { id: _, orgId: __, createdAt: ___, updatedAt: ____, ...cleanTool } = {
              ...tool,
              server: {
                ...tool.server,
                url: `${MCP_BASE_URL}${endpoint.path}`,
                headers: { Authorization: `Bearer ${appToken}` },
              },
              ...(tool.function && {
                function: {
                  ...tool.function,
                  description: endpoint.description,
                },
              }),
            };
            return cleanTool;
          });

        // Add all authorized tools to the model
        cleanAssistant.model.tools.push(...authorizedTools);

        console.log(
          `🚀 ~ buildCleanAssistant ~ Added ${cleanAssistant.model.tools.length} MCP tools`
        );
      } else {
        console.error("Failed to fetch tool:", toolResponse.status);
      }

      return cleanAssistant;
    } catch (error) {
      console.error("Error building clean assistant:", error);
      return null;
    }
  };

  // Vapi Chat API function with streaming support
  const sendChatMessage = async (
    message: string,
    previousChatId?: string,
    callbacks?: StreamCallback
  ): Promise<ChatResponse> => {
    setChatLoading(true);
    try {
      const VAPI_PRIVATE_KEY = getVapiPrivateKey();

      // Build or retrieve the clean assistant with tools
      let cleanAssistant = cleanAssistantWithTools;
      if (!cleanAssistant) {
        cleanAssistant = await buildCleanAssistantWithTools();
        if (cleanAssistant) {
          setCleanAssistantWithTools(cleanAssistant);
        } else {
          throw new Error("Failed to build assistant configuration");
        }
      }

      // Use the passed previousChatId, or fall back to currentChatId from state/localStorage
      const chatIdToUse =
        previousChatId ||
        currentChatId ||
        localStorage.getItem("currentChatId");

      const response = await fetch("https://api.vapi.ai/chat", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${VAPI_PRIVATE_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assistant: cleanAssistant,
          input: message,
          stream: true,
          assistantOverrides: assistantOverrides,
          ...(chatIdToUse && { previousChatId: chatIdToUse }),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let fullContent = "";
      let currentResponseChatId: string | undefined;
      let activeToolCalls = new Set<string>();

      // Set loading to false as soon as streaming starts
      setChatLoading(false);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter((line) => line.trim());

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const event = JSON.parse(line.slice(6));

              // Capture chat ID from the response
              if (event.id && !currentResponseChatId) {
                currentResponseChatId = event.id;
              }

              // Detect tool calls in real-time
              if (event.toolCall && event.path?.includes("toolCalls")) {
                const toolName = event.toolCall.function?.name || "Tool";
                const toolId = event.toolCall.id;

                // Only emit callback once per tool call
                if (!activeToolCalls.has(toolId)) {
                  activeToolCalls.add(toolId);
                  callbacks?.onToolCall?.(toolName);
                }
              }

              // Detect when tool calls complete (when content starts streaming after tools)
              if (event.path?.includes("content") && event.delta && activeToolCalls.size > 0) {
                callbacks?.onToolComplete?.();
                activeToolCalls.clear();
              }

              // Stream content deltas
              if (event.path && event.delta) {
                fullContent += event.delta;
                callbacks?.onChunk?.(event.delta);
              }
            } catch (parseError) {
              console.error("Error parsing SSE event:", parseError);
            }
          }
        }
      }

      // Always update chat ID with the latest one from the response
      // This ensures conversation continuity
      const finalChatId = currentResponseChatId || currentChatId || "";

      if (currentResponseChatId) {
        setCurrentChatId(currentResponseChatId);
        localStorage.setItem("currentChatId", currentResponseChatId);
      }

      // Call the onComplete callback if provided
      callbacks?.onComplete?.(fullContent, finalChatId);

      return {
        chatId: finalChatId,
        response: fullContent,
      };
    } catch (error) {
      console.error("Error sending chat message: ", error);
      callbacks?.onError?.(error as Error);
      setChatLoading(false);
      throw error;
    } finally {
      setChatLoading(false);
    }
  };

  // Wrapper function to get Robi answer using Chat API
  const getRobiAnswer = async (data: {
    user_id: string;
    business_id: string;
    query: string;
    user_role: string;
  }) => {
    try {
      const chatResponse = await sendChatMessage(
        data.query,
        currentChatId || undefined
      );

      return {
        meta: { arg: { query: data.query } },
        payload: { response: chatResponse.response },
        chatId: chatResponse.chatId,
        fullData: chatResponse.fullData,
      };
    } catch (error) {
      console.error("Error getting Robi answer: ", error);
      return null;
    }
  };

  const feedingDataToRobi = async () => {
    // Adding Apollo Organization Data to Robi Sidebar
    let sequenceOrgData = organizationList.map((org) => {
      return {
        id: org.id,
        name: org.name,
        primary_domain: org.primary_domain,
        website: org.website_url,
        industry: org.industry,
        city: org.city,
        country: org.country,
        market_cap: org.market_cap,
        short_description: org.short_description,
        peoples: org.peoples.map((person) => {
          return {
            name: person.name,
            id: person.id,
            title: person.title,
            email: person.email,
            headline: person.headline,
            city: person.city,
            country: person.country,
            state: person.state,
          };
        }),
      };
    });

    vapi.send({
      type: "add-message",
      message: {
        role: "system",
        content: `Available organization data for sequence operations. 
        Note: Contains confidential identifiers - do not expose IDs in responses. 
        Use this data to assist with user queries regarding organizations and companies., ${JSON.stringify(
          sequenceOrgData
        )}`,
      },
    });
  };

  // Vapi Event Listener
  useEffect(() => {
    vapi.on("call-start", () => {
      setCallConnected(true);

      // feedingDataToRobi();
    });

    vapi.on("call-end", () => {
      setCallConnected(false);
      setRobiConnection(false);
      saveVapiCallId(false);
      // End Robi Session
      endRobiSession();
    });

    vapi.on("speech-start", () => {
      setAssistantIsSpeaking(true);

      // If toggle is off, then turn it on.
      if (vapiCallId) {
        setRobiConnection(false);
      }
    });

    vapi.on("speech-end", () => {
      setAssistantIsSpeaking(false);
    });

    vapi.on("error", (error) => {
      console.error(error);
      setCallConnected(false);
      setConnectingToVapi(false);
      setRobiConnection(false);
      endRobiSession();
    });
    vapi.on("message", (message) => {
      if (message?.type === "conversation-update") {
        if (message?.messages?.length) {
          message?.messages?.forEach((msg) => {
            if (msg?.role === "tool_call_result") {
              addActionToRobiList(msg);
            }
          });
        }
      }
    });

    return () => {
      vapi.stop();
      setCallConnected(false);
      setConnectingToVapi(false);
    };
  }, []);

  // For Vapi Call Connection
  useEffect(() => {
    if (RobiConnection && !CallConnect) {
      CallConnection();
    } else if (!RobiConnection) {
      vapi.stop();
      setCallConnected(false);
      setConnectingToVapi(false);
      endRobiSession();
    }
  }, [RobiConnection]);

  const token = getSessionToken();

  const assistantOverrides: AssistantOverrides = {
    variableValues: {
      name: `${user?.firstName} ${user?.lastName}`,
      email: user?.email,
      phoneNumber: user?.phoneNumber,
      location: user?.location?.formattedAddress,
      selectedSportsModule: selectedSportsModule,
      businessId: user?.businessId,
      userId: user?._id,
      applicationRoutes: allowedApplicationRoutes.map(({ name, path }) => ({
        name,
        path,
      })),
      xOrigin: window.location.origin,
      appId: import.meta.env.VITE_APP_ID,
      token
    },
    clientMessages: [], // Or some actual message objects if needed
    serverMessages: [], // Or some actual message objects if needed
  };

  const CallConnection = async () => {
    try {
      if (CallConnect) return;
      setConnectingToVapi(true);

      // Build or retrieve the clean assistant with tools
      let cleanAssistant = cleanAssistantWithTools;
      if (!cleanAssistant) {
        cleanAssistant = await buildCleanAssistantWithTools();
        if (cleanAssistant) {
          setCleanAssistantWithTools(cleanAssistant);
        } else {
          throw new Error("Failed to build assistant configuration");
        }
      }

      // console.log("🚀 ~ CallConnection ~ cleanAssistant with tool:", cleanAssistant)

      // Start the call with the assistant object instead of just the ID
      await vapi
        .start(cleanAssistant, assistantOverrides)
        .then(async (call_details) => {
          if (call_details?.id) {
            saveVapiCallId(call_details.id);

            const createSession = await RobiService.startSession({
              userId: user?._id,
              sessionId: call_details.id,
              sessionType: "WEB_BOUND",
              sessionStatus: "ACTIVE",
              businessId: user?.businessId,
              createdBy: user?._id,
              updatedBy: user?._id,
            });

            // Save the session id.
            if (createSession?.data?._id) {
              localStorage.setItem("robiSessionId", createSession?.data?._id);
            }
          }
        });

      setConnectingToVapi(false);
      setCallConnected(true);
    } catch (error) {
      setConnectingToVapi(false);
      setCallConnected(false);
      console.error("Error connecting to Vapi:", error);
    }
  };

  // Fetch Organizations With Details In Bulk Using Primary Domains Key
  useEffect(() => {
    if (organizationDomainArray?.length) {
      fetchOrganizationInBulk();
    }
    if (PeoplesIdsArray?.length) {
      fetchPeoplesWithOrganizationsInBulk();
    }
  }, [organizationDomainArray, PeoplesIdsArray]);

  // useEffect(() => {
  //   fetchOrganizationWithPersona();
  // }, []);

  const fetchOrganizationWithPersona = async (
    page: number,
    limit: number,
    searchtext?: string
  ) => {
    setIsFetching(true);
    try {
      const response =
        await EngagementService.GetOrganizationsEnrichWithPersona({
          businessId: user?.businessId,
          page: page,
          limit: limit,
        });
      const raw = response?.data?.data ?? [];
      const normalized = raw.map((d: any) => normalizeApolloId(d));
      const groupedByOrganization = normalized.reduce(
        (acc: any[], personData: any) => {
          const { organization } = personData;
          const normOrg = normalizeApolloId(organization);
          let org = acc?.find((o: any) => o?.id === normOrg?.id);
          if (!org) {
            org = {
              ...normOrg,
              peoples: [],
            };
            acc.push(org);
          }
          org?.peoples?.push(personData);
          return acc;
        },
        []
      );
      setOrganizationList(groupedByOrganization);
      setIsFetching(false);
      return groupedByOrganization;
    } catch (error) {
      setIsFetching(false);
      console.log(error);
    }
  };

  const fetchOrganizationInBulk = async () => {
    setIsFetching(true); // Start fetching
    try {
      const response = await EngagementService.GetOrganizationsEnrich({
        domains: organizationDomainArray,
      });
      const orgs = response?.data?.data?.organizations ?? [];
      setOrganizationList(orgs.map((o: any) => normalizeApolloId(o)));
      setIsFetching(false);
      setOrganizationDomainArray([]);
    } catch (error) {
      setIsFetching(false);
      console.log(error);
    }
  };

  const fetchPeoplesWithOrganizationsInBulk = async () => {
    setIsFetching(true);
    try {
      const response = await EngagementService.GetPeoplesEnrich({
        people_ids: PeoplesIdsArray,
      });
      const peopleData = response?.data?.data?.people ?? [];
      const groupedByOrganization = peopleData.reduce(
        (acc: any[], personData: any) => {
          const person = normalizeApolloId(personData?.person);
          const organization = person?.organization ?? personData?.person?.organization;
          const normOrg = organization ? normalizeApolloId(organization) : organization;
          let org = acc?.find((o: any) => o?.id === normOrg?.id);
          if (!org) {
            org = {
              ...normOrg,
              peoples: [],
            };
            acc.push(org);
          }
          org?.peoples?.push(person);
          return acc;
        },
        []
      );
      setOrganizationList(groupedByOrganization);
      setIsFetching(false);
      setPeoplesIdsArray([]);
    } catch (error) {
      setIsFetching(false);
      console.log(error);
    }
  };

  useEffect(() => {
    if (!Object.keys(selectedOrganization).length) return;
    fetchOrganizationEmployees();
  }, [selectedOrganization]);

  const fetchOrganizationEmployees = async () => {
    try {
      const response = await ApolloService.searchPeople({
        // @ts-ignore
        q_organization_domains: selectedOrganization?.primary_domain,
        per_page: 10,
        page: 1,
      });
      setSelectedOrganizationEmployees(response?.data?.people);
    } catch (error) {
      console.log(error);
    }
  };
  const FetchSingleOrganizationDetail = async (domain) => {
    try {
      setSelectedOrganizationLoading(true);

      const response = await EngagementService.GetSingleOrganizationDetail({
        domain: domain,
      });
      setSelectedOrganinzation(response?.data?.data);
      setSelectedOrganizationLoading(false);
    } catch (error) {
      setSelectedOrganizationLoading(false);
      console.log(error);
    }
  };
  const values = {
    vapi,
    RobiConnection,
    setRobiConnection,
    RobiTextInputOpen,
    setRobiTextInputOpen,
    ConnectingToVapi,
    organizationList,
    setOrganizationList,
    setSelectedOrganinzation,
    selectedOrganization,
    setSelectedOrganizationEmployees,
    selectedOrganizationEmployees,
    SelectedOrganizationLoading,
    isFetching,
    setSelectedPeoplesForSequence,
    SelectedPeoplesForSequence,
    FetchSingleOrganizationDetail,
    addActionToRobiList,
    handleScorecardStartDateChange,
    handleScorecardEndDateChange,
    handleScorecardFacilityNameChange,
    handleRobiQueryChange,
    robiQuery,
    setRobiQuery,
    start_date,
    setStartDate,
    end_date,
    setEndDate,
    facility_name,
    setFacilityName,
    fetchOrganizationWithPersona,
    // Vapi Chat API functions
    sendChatMessage,
    getRobiAnswer,
    currentChatId,
    setCurrentChatId,
    chatLoading,

    // Pending message for navigation
    pendingMessage,
    setPendingMessage,
  };

  return (
    <RobiAiContext.Provider value={values}>
      <Outlet />
    </RobiAiContext.Provider>
  );
};

export { RobiAiContext, RobiAiProvider };
