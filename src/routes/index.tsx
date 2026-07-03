import { createBrowserRouter } from "react-router-dom";

// Guards
import AuthGuard from "src/guards/AuthGuard";

// HOC
import WorkSpaceRoomHOC from "src/components/WorkspaceRoomHOC";

import { NotificationProvider } from "src/context/NotificationContext";
import { RobiAiProvider } from "src/context/RobiAiContext";
import { ToastProvider } from "src/context/ToastContext";
import { PresenceStatus } from "src/PresenceStatus";
import { InvoiceProvider } from "src/context/InvoiceContext";
import RobiDashboard from "src/components/RobiDashboard";

// Route modules
import { appCoreRoutes } from "./sections/appCore.routes";
import { settingsRoutes } from "./sections/settings.routes";
import { socialStrategyRoutes } from "./sections/socialStrategy.routes";
import { workspaceFileRoutes } from "./sections/workspaceFile.routes";
import { crmRoutes } from "./sections/crm.routes";
import { matchupFileRoutes } from "./sections/matchupFile.routes";
import { careerRoutes } from "./sections/career.routes";
import { appRightRoutes } from "./sections/appRight.routes";
import { sportsRecruitingRoutes } from "./sections/sportsRecruiting.routes";
import { recruitingRoutes } from "./sections/recruiting.routes";
import { campaignRoutes } from "./sections/campaign.routes";
import { guestRoutes } from "./sections/guest.routes";
import { publicRoutes } from "./sections/public.routes";
import { vendorRoutes } from "./sections/vendor.routes";
import { adminRoutes } from "./sections/admin.routes";
import lazyWithRetry from "src/utils/lazyWithRetry";
import AppLayout from "src/Layout/AppLayout";

import RouteErrorElement from "src/components/RouteErrorElement";
import RobiEditor from "src/pages/RobiEditor";

export const router = createBrowserRouter([

  {
    element: <ToastProvider />,
    errorElement: <RouteErrorElement />,
    children: [
      {
        element: <AuthGuard />,
        children: [
          {
            element: <PresenceStatus />,
            children: [
              {
                element: <NotificationProvider />,
                children: [
                  {
                    element: <RobiAiProvider />,
                    children: [
                      {
                        element: <WorkSpaceRoomHOC />,
                        children: [
                          {
                            path: "/robi-ai",
                            element: <AppLayout />,
                            children: [
                              {
                                path: "",
                                element: <RobiDashboard />,
                              },
                            ],
                          },
                          {
                            path: "/robi",
                            element: <AppLayout />,
                            children: [
                              {
                                path: "",
                                element: <RobiEditor />,
                              },
                            ],
                          },


                          {
                            path: "/",
                            element: <AppLayout />,
                            children: [
                              // -----------------------------
                              // HOME + TOP-LEVEL PAGES
                              // -----------------------------
                              ...appCoreRoutes,
                              // -----------------------------
                              // CAMPAIGN
                              // -----------------------------
                              campaignRoutes,
                              // -----------------------------
                              // SPORTS RECRUITING
                              // -----------------------------
                              sportsRecruitingRoutes,
                              // -----------------------------
                              // RECRUITING
                              // -----------------------------
                              recruitingRoutes,
                              // -----------------------------
                              // ADMIN
                              // -----------------------------
                              adminRoutes,
                              // -----------------------------
                              // SETTINGS (GUARDED)
                              // -----------------------------
                              settingsRoutes,
                              // -----------------------------
                              // SINGLE-PAGE ROUTES
                              // -----------------------------
                              {
                                path: "data-matching",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/DataMatching"), "DataMatching"),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "view-pacs-log",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/Admin/AdminHome/Components/FacilityTable/ViewPacsLog"),
                                    "ViewPacsLog"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "view-vendors-log",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/Admin/AdminHome/Components/VendorsLog/ViewVendorsLog"),
                                    "ViewVendorsLog"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "uploaded-files",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/DataMatching/UploadedFiles"), "UploadedFiles"),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "billing-dashboard",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/BillingDashboard"), "BillingDashboard"),
                                  handle: { showRightTab: false },
                                }),
                              },

                              // -----------------------------
                              // WORKSPACES
                              // -----------------------------
                              {
                                path: "workspaces",
                                children: [
                                  {
                                    path: "createworkspaces",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/CreateWorkspace"), "CreateWorkspace"),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // SALES
                              // -----------------------------
                              {
                                path: "sales",
                                children: [
                                  {
                                    path: "schedule-meeting/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/SalesScheduleMeeting"), "SalesScheduleMeeting"),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // CAREER PATH
                              // -----------------------------
                              {
                                path: "careerpath",
                                children: [
                                  {
                                    path: "career-recommendations",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/CareerPath/CareerRecommendations"),
                                        "CareerRecommendations"
                                      ),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // PERFORMANCE REVIEW
                              // -----------------------------
                              {
                                path: "performance-review",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/Layout/PerformanceReviewLayout"), "PerformanceReviewLayout"),
                                  handle: { showRightTab: false },
                                }),
                                children: [
                                  {
                                    path: "dashboard/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/PerformanceReview/Dashboard"), "Dashboard"),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                  {
                                    path: "past-reviews/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/PerformanceReview/PastPerformanceReviews"),
                                        "PastPerformanceReviews"
                                      ),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                  {
                                    path: "past-reviews/:id/:reviewId",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/PerformanceReview/PastPerformanceReviewDetails"),
                                        "PastPerformanceReviewDetails"
                                      ),
                                      handle: { showRightTab: false },
                                    }),
                                  },
                                ],
                              },

                              // Performance Review Plan (Standalone - No PerformanceReviewLayout)
                              {
                                path: "performance-review/plan/:id",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/PerformanceReview/PlanReview"), "PlanReviewStandalone"),
                                  handle: { showRightTab: false },
                                }),
                              },

                              // Performance Review Self-Assessment (No Layout)
                              {
                                path: "performance-review/self-assessment",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/SelfAssessment"),
                                    "SelfAssessment"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "performance-review/self-assessment/:id",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/SelfAssessment"),
                                    "SelfAssessmentById"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },

                              // Performance Review (Admin scheduled review - No Layout)
                              {
                                path: "performance-review/review/:id",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/Review"),
                                    "PerformanceReview"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "submittedseflassesment",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/AllPerformanceReviewForAdmin"),
                                    "submittedseflassesment"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "submitted-selfassessments",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/AllPerformanceReviewForAdmin"),
                                    "submitted-selfassessments"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },
                              {
                                path: "performance-review-meeting/:id",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/PerformanceReview/PerformanceReviewMeeting"),
                                    "performance-review-meeting"
                                  ),
                                  handle: { showRightTab: false },
                                }),
                              },

                              // -----------------------------
                              // AP DISCREPANCY
                              // -----------------------------
                              {
                                path: "ap-discrepancy-review",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/APDiscrepancyReview"), "APDiscrepancyReview"),
                                  handle: { showRightTab: false },
                                }),
                              },

                              // -----------------------------
                              // RIGHT-TAB PAGES (showRightTab: true)
                              // -----------------------------
                              ...appRightRoutes,
                              // -----------------------------
                              // ROSTER
                              // -----------------------------
                              {
                                path: "roster",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/PlayerRoster"), "PlayerRoster"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "rosterbyid",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/PlayerRoster/PlayerRosterById"),
                                        "PlayerRosterById"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "playerstats/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/PlayerStats"), "PlayerStats"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "player-prospect/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/RecruitingPlayerProspect"), "RecruitingPlayerProspect"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "playervideopreview",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import(
                                          "src/pages/PlayerStats/components/PlayerStatsTabs/VideoPreview/VideoPreview"
                                        ),
                                        "VideoPreview"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // ERP + CRM
                              // -----------------------------
                              {
                                path: "erp",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/ERP"), "ERP"),
                                  handle: { showRightTab: true },
                                }),
                              },
                              crmRoutes,
                              // -----------------------------
                              // BRAND CULTURE STRATEGY
                              // -----------------------------
                              {
                                path: "brand-culture-strategy",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/BrandCultureStrategy"), "BrandCultureStrategy"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "create-b2b-persona",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/Admin/BrandCultureStrategyAdmin/CreateB2BPersona"),
                                        "CreateB2BPersona"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "create-b2c-persona",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/Admin/BrandCultureStrategyAdmin/CreateB2CPersona"),
                                        "CreateB2CPersona"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // MESSAGES
                              // -----------------------------
                              {
                                path: "messages",
                                children: [
                                  {
                                    path: "direct/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/DirectMessage"), "DirectMessage"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "workspaces/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/WSChat"), "WSChat"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "workspaces/:workspaceId/subspaces/:subspaceId",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/SubSpaceChat"), "SubSpaceChat"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // CAREER SITE
                              // -----------------------------
                              careerRoutes,
                              // -----------------------------
                              // ADMIN (REPORT)
                              // -----------------------------
                              {
                                path: "admin",
                                children: [
                                  {
                                    path: "survey-report/:id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Admin/Survey/Report"), "Report"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // CALENDAR
                              // -----------------------------
                              {
                                path: "calendar",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar"), "Calendar"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: ":id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar"), "Calendar"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "list",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar/listMode"), "listMode"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },
                              {
                                path: "calender",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar"), "Calendar"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: ":id",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar"), "Calendar"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "list",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Calendar/listMode"), "listMode"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },
                              // -----------------------------
                              // RECRUITING (DETAIL SUBTREE)
                              // -----------------------------
                              //recruiting routes up
                              // -----------------------------
                              // RESOURCE GROUP PAGE
                              // -----------------------------
                              {
                                path: "resource-group-page/:id",
                                lazy: async () => ({
                                  Component: lazyWithRetry(
                                    () => import("src/pages/Community/resourceGroup/ResourceGroupPage"),
                                    "ResourceGroupPage"
                                  ),
                                  handle: { showRightTab: true },
                                }),
                                children: [
                                  {
                                    path: "dashboard",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/components/ResourceDashboard"), "ResourceDashboard"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "chat",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/components/MessageScreen"), "MessageScreen"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "feed",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/components/ResourceFeed"), "ResourceFeed"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "events",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/components/ResourceEvents"), "ResourceEvents"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "about",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/components/ResourceAbout"), "ResourceAbout"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // WORKSPACES FILE AREA
                              // -----------------------------
                              workspaceFileRoutes,
                              // -----------------------------
                              // MATCHUP FILE
                              // -----------------------------
                              matchupFileRoutes,
                              // -----------------------------
                              // ENGAGEMENT + SEQUENCE + CALL CENTER
                              // -----------------------------
                              {
                                path: "engagement",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/Engagement"), "Engagement"),
                                  handle: { showRightTab: true },
                                }),
                              },
                              {
                                path: "sequence",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Sequence"), "Sequence"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "create-sequence",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/CreateSequence"), "CreateSequence"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "edit-sequence",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/EditSequence"), "EditSequence"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },
                              {
                                path: "robi-call-center",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/RobiCallCenter"), "RobiCallCenter"),
                                  handle: { showRightTab: true },
                                }),
                              },

                              // -----------------------------
                              // CAREER PATH
                              // -----------------------------
                              {
                                path: "careerpath",
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/CareerPath"), "CareerPath"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                              // -----------------------------
                              // SOCIAL STRATEGY ENGINE
                              // -----------------------------
                              socialStrategyRoutes,

                              // -----------------------------
                              // FACEBOOK ADS DASHBOARD
                              // -----------------------------
                              {
                                path: "facebook-ads",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/FacebookAds"), "FacebookAdsPage"),
                                  handle: { showRightTab: true },
                                }),
                              },

                              // -----------------------------
                              // AI AGENTS
                              // -----------------------------
                              {
                                path: "ai-agents",
                                lazy: async () => ({
                                  Component: lazyWithRetry(() => import("src/pages/LateNodePage"), "LateNodePage"),
                                  handle: { showRightTab: true },
                                }),
                              },
                              // 🔒 Invoice-only provider (loads ONLY on invoice pages)
                              {
                                path: "invoice",
                                element: <InvoiceProvider />,
                                children: [
                                  {
                                    index: true,
                                    lazy: async () => ({
                                      Component: lazyWithRetry(() => import("src/pages/Invoice"), "Invoice"),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "select",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/Invoice/selection/InvoiceSelection"),
                                        "InvoiceSelection"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                  {
                                    path: "download",
                                    lazy: async () => ({
                                      Component: lazyWithRetry(
                                        () => import("src/pages/Invoice/InvoiceDownload"),
                                        "InvoiceDownload"
                                      ),
                                      handle: { showRightTab: true },
                                    }),
                                  },
                                ],
                              },

                            ],
                          },
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // Guest routes (guarded)
  guestRoutes,

  // Public routes
  ...publicRoutes,

  // Vendor routes
  vendorRoutes,

]);
