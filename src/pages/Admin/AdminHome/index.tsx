import { useNavigate } from "react-router-dom";
import { lazy, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Heading from 'src/components/common/Heading';
import { useGoals } from "src/hooks/form/useGoals";
import { getOneMonthPrevDateForInput, getTodayDateForInput, } from "src/utils/date";
import { PerformanceReviewNotifier } from "src/components/PerformanceReview/Notifier";
import { usePerformanceReviewDashboard } from "src/hooks/form/usePerformanceReview";
import BadgesCards from "./Components/BadgesCards/BadgesCards";
import { makePDF, saveAsPNG } from "src/business/Auth";
import TodayEvent from "./Components/TodayEvent/TodayEvent";
import PerformanceGoalGraph from "src/components/Graphs/PerformanceGoalGraph";
import GoalTask from "./Components/GoalTask/GoalTask";
import GoalSlides from "./Components/GoalSlides/GoalSlides";
import ScoreCards from "./Components/ScoreCards";
import WebSiteStatistics from "./Components/ConversationLogs/Components/WebSiteStatistics";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss"
import ConversationLogs from "./Components/ConversationLogs";
import { Col, Row } from "react-bootstrap";
import PlayersStatistics from "./Components/PlayersStatistics";
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import { useDashboard } from "src/hooks/form/useDashboard";
import FacilityTable from "./Components/FacilityTable";
import Button from "src/components/common/Button";
import VendorsLog from "./Components/VendorsLog";
import RobiDataAnalyze from "./Components/RobiAnalyze";
import YellowTagline from "./Components/YellowTagline";
import SpeedoMeterChartEmployee from "./Components/SpeedoMeterGraphEmployee";
import SpeedoMeterChartCustomer from "./Components/SpeedoMeterGraphCustomer";
import SpeedoMeterChartSportIQ from "./Components/SpeedoMeterGraphSportIQ";
import SpeedoMeterChartRCM from "./Components/SpeedoMeterGraphRCM";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { store } from 'src/store';
import { makeXLS } from "src/utils/DashboardExportxlsFormat";
import { useGds } from "src/hooks/form/useGds";
import CustomSelect from "./Components/CustomSelect";
import SearchableSelect from "./Components/SearchableSelect";
import { useAuth } from "src/hooks/useAuth";
import DashboardStats from "src/components/common/DashboardStats";
import { useCourse } from "src/hooks/form/useCourse";
import SocketService from 'src/Services/socket.service';
import SpeedoMeterChartFinancial from "./Components/SpeedoMeterGraphFinancial";
import FinanceStats from "src/components/common/FinanceStats";
import { FaFire, FaChartArea } from "react-icons/fa";
import { CgStopwatch } from "react-icons/cg";
import { AiOutlineLineChart } from "react-icons/ai";
import BookkeepingService from "src/Services/bookkeeping.service";


function AdminHome() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const ref = useRef();
  const { permission, user } = useAuth() as any;
  const { store: { stats: { graphStats }, }, getGoalStats } = useGoals(null);
  const { store: { eNPS, NPS, status: BadgeLoading }, getAlleNPS, getAllNPS } = useDashboard();
  const { store: { allBusinessMail },
    getNewDashboardData,
    setStartDateRedux, setEndDateRedux, setVendorIdRedux } = useGds();
  const { getUserStats } = useCourse(null);
  const userStats = useAppSelector((state) => state.courses.userStats);
  const userStatsStatus = useAppSelector((state) => state.courses.userStatsStatus);
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  const selectedDashboard = useAppSelector((state) => state.auth.selectedDashboard);

  const formatDateForApi = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getFinancialDefaultRange = () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return {
      startDate: formatDateForApi(startOfMonth),
      endDate: formatDateForApi(today),
    };
  };

  const [show, setShow] = useState(false);
  const [pdfDownloadLoading, setPdfDownloadLoading] = useState(false);
  const [xlsDownloadLoading, setXlsDownloadLoading] = useState(false);
  const [pngDownloadLoading, setPngDownloadLoading] = useState(false);
  const [disabledAnalyzeBtn, setDisabledAnalyzeBtn] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(null);
  const [dateFilter, setDateFilter] = useState({
    startDate: getOneMonthPrevDateForInput(),
    endDate: getTodayDateForInput(),
  });
  const [SpeedoMeterYear, setSpeedoMeterYear] = useState(new Date().getFullYear());
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [financialDashboardData, setFinancialDashboardData] = useState<any | null>(null);
  const [financialSummaryTiles, setFinancialSummaryTiles] = useState<any[]>([]);
  const [financialDashboardLoading, setFinancialDashboardLoading] = useState(false);
  const [financialDateRange, setFinancialDateRange] = useState(() => getFinancialDefaultRange());

  const {
    fetchAdminDashboardCompletedSelfAssessments,
    adminDashboardCompletedSelfAssessments,
    isLoading: isReviewNotifierLoading,
  } = usePerformanceReviewDashboard();
  // Calculate percentage change helper
  const calculatePercentageChange = (current: number, average: number) => {
    if (average === 0) return current > 0 ? "+100%" : "0%";
    const change = ((current - average) / average) * 100;
    return change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`;
  };

  // Dynamic data for dashboard stats component from API
  const dashboardStatCards = [
    {
      title: "Total Students",
      value: userStats?.totalUsers || 0,
      change: calculatePercentageChange(userStats?.newUsersThisMonth || 0, userStats?.newUsersAveragePercentage || 0),
      changeType: (userStats?.newUsersThisMonth || 0) >= (userStats?.newUsersAveragePercentage || 0) ? "increase" as const : "decrease" as const,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    },
    {
      title: "Active Courses",
      value: userStats?.totalActiveCourses || 0,
      change: "0%",
      changeType: "increase" as const,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
    },
    {
      title: "Completion Rate",
      value: userStats?.courseCompletionRatio ? `${(userStats.courseCompletionRatio * 100).toFixed(1)}%` : "0%",
      change: calculatePercentageChange(
        userStats?.courseCompletionRatio || 0,
        userStats?.lastMonthCompletionRatio || 0
      ),
      changeType: (userStats?.courseCompletionRatio || 0) >= (userStats?.lastMonthCompletionRatio || 0) ? "increase" as const : "decrease" as const,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
    },
    {
      title: "Avg. Study Time",
      value: `${userStats?.averageStudyTimeHours || 0}h`,
      change: "0%",
      changeType: "increase" as const,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    }
  ];

  const formatCurrency = (raw: any) => {
    if (raw === null || raw === undefined) return "$0";
    if (typeof raw === "string") return raw.length ? raw : "$0";
    if (typeof raw === "number") {
      try {
        return raw.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
      } catch {
        return `$${raw.toLocaleString()}`;
      }
    }
    return String(raw);
  };

  const stripDeltaSuffix = (value: string) => {
    if (!value) return "0%";
    return value.replace(/from last month/i, "").trim();
  };

  const resolveChangeType = (tone?: string) => {
    if (tone === "danger") return "decrease" as const;
    return "increase" as const;
  };

  const financeStatCards = useMemo(() => {
    const tiles = financialSummaryTiles?.length ? financialSummaryTiles : financialDashboardData?.summaryTiles;
    if (!tiles?.length) {
      return [
        {
          title: "Burn Rate",
          value: "$0",
          change: "0%",
          changeType: "increase" as const,
          icon: <FaFire size={20} />,
        },
        {
          title: "Runway",
          value: "0 mo",
          change: "0%",
          changeType: "increase" as const,
          icon: <CgStopwatch size={20} />,
        },
        {
          title: "Gross Margin",
          value: "0%",
          change: "0%",
          changeType: "increase" as const,
          icon: <AiOutlineLineChart size={20} />,
        },
        {
          title: "Net Margin",
          value: "0%",
          change: "0%",
          changeType: "increase" as const,
          icon: <FaChartArea size={20} />,
        },
      ];
    }

    const iconMap: Record<string, ReactNode> = {
      "burn rate": <FaFire size={20} />,
      runway: <CgStopwatch size={20} />,
      "gross margin": <AiOutlineLineChart size={20} />,
      "net margin": <FaChartArea size={20} />,
    };

    return tiles.map((tile) => {
      const label = tile?.label ?? "Metric";
      const lower = label.toLowerCase();
      const rawValue = Number(tile?.value ?? 0);
      const value = lower.includes("burn rate")
        ? formatCurrency(rawValue)
        : lower.includes("runway")
          ? `${rawValue.toFixed(1)} mo`
          : lower.includes("margin")
            ? `${Math.round(rawValue)}%`
            : String(tile?.value ?? "-");

      return {
        title: label,
        value,
        change: stripDeltaSuffix(tile?.delta ?? "0%"),
        changeType: resolveChangeType(tile?.tone),
        icon: iconMap[lower] ?? <AiOutlineLineChart size={20} />,
      };
    });
  }, [financialDashboardData, financialSummaryTiles]);

  // Transform coursewiseStats from API into chart data
  const dashboardChartData = useMemo(() => {

    if (!userStats?.courseWiseStats || userStats.courseWiseStats.length === 0) {
      // Fallback data when no courses available
      return [
        { label: "No courses yet", enrolled: 0, completed: 0, notCompleted: 0 }
      ];
    }

    const chartData = userStats.courseWiseStats.map((course: any) => ({
      label: course.courseTitle || "Untitled Course",
      enrolled: course.enrolled || 0,
      completed: course.completed || 0,
      notCompleted: course.notCompleted || 0
    }));

    console.log('Mapped chart data:', chartData);
    return chartData;
  }, [userStats]);

  // Function to get date range from first day of two months ago to today (timezone-safe)
  const getCurrentAndPastTwoMonthsRange = () => {
    // Use UTC to avoid timezone issues across different countries
    const today = new Date();
    const currentYear = today.getUTCFullYear();
    const currentMonth = today.getUTCMonth(); // 0-indexed

    // Get first day of two months ago in UTC
    let twoMonthsAgo = currentMonth - 2;
    let yearForTwoMonthsAgo = currentYear;

    if (twoMonthsAgo < 0) {
      twoMonthsAgo = 12 + twoMonthsAgo; // Handle negative months
      yearForTwoMonthsAgo = currentYear - 1;
    }

    // Create dates in UTC
    const startDate = new Date(Date.UTC(yearForTwoMonthsAgo, twoMonthsAgo, 1));
    const endDate = new Date(Date.UTC(currentYear, currentMonth, today.getUTCDate()));

    // Format in local timezone but use UTC calculations
    const formatDate = (date: Date) => {
      const year = date.getUTCFullYear();
      const month = String(date.getUTCMonth() + 1).padStart(2, '0');
      const day = String(date.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    return {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate)
    };
  };
  const dateRange = getCurrentAndPastTwoMonthsRange();
  const [startDate, setStartDate] = useState<string>(dateRange.startDate);
  const [endDate, setEndDate] = useState<string>(dateRange.endDate);
  const vendorsWithDefault = [
    {
      key: "all-vendors",
      label: "All Vendors",
      _id: null,
    },
    ...(allBusinessMail || []).map((email: any) => ({
      key: email._id,
      label: email.email,
      _id: email._id,
    })),
  ];

  // robi Toggle button permission
  const robiPermission = checkpermissionFunction(permission, 'robiAnalyzeData', user?.role_code);
  // Course Performance Overview permission
  const studentDashboardPermission = checkpermissionFunction(permission, 'studentDashboard', user?.role_code);

  const generatePNG = () => {
    saveAsPNG(ref, setPngDownloadLoading)
  }

  useEffect(() => {
    fetchAdminDashboardCompletedSelfAssessments();
  }, [fetchAdminDashboardCompletedSelfAssessments]);

  const completedSelfAssessments = adminDashboardCompletedSelfAssessments ?? [];
  const notifierText = useMemo(() => {
    if (!completedSelfAssessments.length) return "";

    const sorted = [...completedSelfAssessments].sort((a: any, b: any) => {
      const aTime = a?.completedAt ? new Date(a.completedAt).getTime() : 0;
      const bTime = b?.completedAt ? new Date(b.completedAt).getTime() : 0;
      return bTime - aTime;
    });

    const latest = sorted[0];
    const latestUser = latest?.user ?? latest?.userId ?? latest?.userData;
    const latestName =
      latestUser?.fullName ||
      `${latestUser?.firstName ?? ""} ${latestUser?.lastName ?? ""}`.trim() ||
      "Latest employee";

    const otherCount = Math.max(0, completedSelfAssessments.length - 1);
    if (otherCount === 0) return `${latestName} filled out their self-assessment!`;
    return `${latestName} and ${otherCount} other employee${otherCount === 1 ? "" : "s"} filled out their self-assessments!`;
  }, [completedSelfAssessments]);

  const generatePDF = () => {
    makePDF(ref, setPdfDownloadLoading);
  }

  const generateXLS = () => {
    makeXLS(ref, setXlsDownloadLoading, store);
  };

  const handleGoalClick = (index) => {
    setActiveSlideIndex(index);
  };

  const fetchGoalStats = useCallback(() => {
    getGoalStats({
      startDate: dateFilter.startDate,
      endDate: dateFilter.endDate
    });
  }, [dateFilter.startDate, dateFilter.endDate, getGoalStats]);

  useEffect(() => {
    fetchGoalStats()
  }, [dateFilter.startDate, dateFilter.endDate]);

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [])

  useEffect(() => {
    getUserStats();
  }, []);

  useEffect(() => {
    if (selectedDashboard === "Customer NPS") {
      getAllNPS({ year: null })
    } else if (selectedDashboard === "Employer NPS") {
      getAlleNPS({ dateFilter: SpeedoMeterYear })
    } else {
      getAlleNPS({ dateFilter: SpeedoMeterYear })
    }
  }, [selectedDashboard, SpeedoMeterYear]);

  const handleFinancialDateRangeChange = useCallback((startDate: string, endDate: string) => {
    setFinancialDateRange((previous) => {
      if (previous.startDate === startDate && previous.endDate === endDate) {
        return previous;
      }
      return { startDate, endDate };
    });
  }, []);

  useEffect(() => {
    let isActive = true;
    const loadFinancialSummary = async () => {
      if (selectedDashboard !== "Financial Dashboard") return;
      setFinancialDashboardLoading(true);
      try {
        const response = await BookkeepingService.getFinancialDashboard({
          start: financialDateRange.startDate,
          end: financialDateRange.endDate,
        });
        if (!isActive) return;
        const data = response?.data?.data ?? null;
        setFinancialDashboardData(data);
        setFinancialSummaryTiles(data?.summaryTiles ?? []);
      } catch {
        if (!isActive) return;
        setFinancialDashboardData(null);
        setFinancialSummaryTiles([]);
      } finally {
        if (!isActive) return;
        setFinancialDashboardLoading(false);
      }
    };

    loadFinancialSummary();
    return () => {
      isActive = false;
    };
  }, [selectedDashboard, financialDateRange.startDate, financialDateRange.endDate]);


  useEffect(() => {
    if (BadgeLoading === 'pending') {
      setDisabledAnalyzeBtn(true);
      return;
    }
    switch (selectedDashboard) {
      case "Employer NPS":
        setDisabledAnalyzeBtn(
          eNPS?.eNpsScore === null || eNPS?.eNpsScore === undefined
        );
        break;
      case "Customer NPS":
        setDisabledAnalyzeBtn(
          NPS?.NpsScore === null || NPS?.NpsScore === undefined
        );
        break;
      case "RCM Dashboard":
        setDisabledAnalyzeBtn(false);
        break;
      case "Sports IQ":
        setDisabledAnalyzeBtn(true);
        break;
      default:
        setDisabledAnalyzeBtn(true);
    }
  }, [eNPS?.eNpsScore, NPS?.NpsScore, BadgeLoading, selectedDashboard]);

  const [pendingStart, setPendingStart] = useState<string>(startDate);
  const [pendingEnd, setPendingEnd] = useState<string>(endDate);
  const [dateError, setDateError] = useState<string>("");
  const [selectedVendor, setSelectedVendor] = useState<any>(vendorsWithDefault[0]);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastApiCallParams = useRef<{ start: string, end: string, vendorId: string | null } | null>(null);

  useEffect(() => {
    setPendingStart(startDate);
    setPendingEnd(endDate);
  }, []);

  const isRangeExceedingLimit = (start: string, end: string) => {
    if (!start || !end) return false;
    const startDateObj = new Date(start);
    const endDateObj = new Date(end);
    const diffTime = endDateObj.getTime() - startDateObj.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays > 93;
  };
  useEffect(() => {

    if (
      pendingStart &&
      pendingEnd &&
      new Date(pendingEnd) >= new Date(pendingStart) &&
      !isRangeExceedingLimit(pendingStart, pendingEnd)
    ) {
      setDateError("");

      const currentParams = {
        start: pendingStart,
        end: pendingEnd,
        vendorId: selectedVendor?._id || null
      };

      const hasParamsChanged = !lastApiCallParams.current ||
        lastApiCallParams.current.start !== currentParams.start ||
        lastApiCallParams.current.end !== currentParams.end ||
        lastApiCallParams.current.vendorId !== currentParams.vendorId;

      if (hasParamsChanged) {
        lastApiCallParams.current = currentParams;
        getNewDashboardData(currentParams.start, currentParams.end, currentParams.vendorId);
      }
    }
  }, [pendingStart, pendingEnd, selectedVendor]);
  useEffect(() => {
    const socket = SocketService.connect();
    return () => {
      socket?.offAny();
    };
  }, []);

  useEffect(() => {
    const handleGoalUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleUserGoalStatsUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskCreated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskDeleted = (payload: any) => {
      fetchGoalStats();
    };

    SocketService.on("goal-updated", handleGoalUpdated);
    SocketService.on("user-goal-stats-updated", handleUserGoalStatsUpdated);
    SocketService.on("task-created", handleTaskCreated);
    SocketService.on("task-updated", handleTaskUpdated);
    SocketService.on("task-deleted", handleTaskDeleted);

    return () => {
      SocketService.off("goal-updated", handleGoalUpdated);
      SocketService.off("user-goal-stats-updated", handleUserGoalStatsUpdated);
      SocketService.off("task-created", handleTaskCreated);
      SocketService.off("task-updated", handleTaskUpdated);
      SocketService.off("task-deleted", handleTaskDeleted);
    };
  }, [fetchGoalStats]);
  console.log(selectedDashboard, "selectedDashboard")
  return (
    <>

      {/* <div className={`mt-4 ps-3 pb-4 `} >
          <Heading
            label={`Welcome, ${user?.firstName} ${user?.lastName}!`}
            variant="heading1"
            className="graphik-medium" />
        </div> */}
      {/* {
        selectedDashboard === "RCM Dashboard" ? <YellowTagline /> : null
      } */}

      <div className={Styles.DashboardMainWrapper} ref={ref}>
        {isReviewNotifierLoading || completedSelfAssessments?.length ? (
          <div className={"mt-4"}>
            <PerformanceReviewNotifier
              reviewText={notifierText}
              onClick={() => navigate("/submitted-selfassessments")}
              isLoading={isReviewNotifierLoading}
            />
          </div>
        ) : null}

        {robiPermission === 'show' ? <div className={`my-4`}><RobiDataAnalyze disabledAnalyzeBtn={disabledAnalyzeBtn} /></div>
          // : robiPermission === 'lock' ? <div className={`my-4`}><RobiDataAnalyze disabledAnalyzeBtn={disabledAnalyzeBtn} lock={true} /></div>
          : null}
        {
          selectedDashboard === "RCM Dashboard" &&
          <div className={Styles.DatePickerWrapper}>
            <input
              type="date"
              value={pendingStart}
              onChange={(e) => {
                const newStart = e.target.value;
                setPendingStart(newStart);
                // If range is valid, update both Redux dates
                if (
                  newStart && pendingEnd &&
                  new Date(pendingEnd) >= new Date(newStart) &&
                  !isRangeExceedingLimit(newStart, pendingEnd)
                ) {
                  setDateError("");
                  setStartDateRedux(newStart);
                  setEndDateRedux(pendingEnd);
                } else if (isRangeExceedingLimit(newStart, pendingEnd)) {
                  setDateError("Date range cannot exceed 93 days.");
                } else {
                  setDateError("");
                }
              }}
              max={pendingEnd || undefined}
            />

            <input
              type="date"
              value={pendingEnd}
              onChange={(e) => {
                const newEnd = e.target.value;
                setPendingEnd(newEnd);
                // If range is valid, update both Redux dates
                if (
                  pendingStart && newEnd &&
                  new Date(newEnd) >= new Date(pendingStart) &&
                  !isRangeExceedingLimit(pendingStart, newEnd)
                ) {
                  setDateError("");
                  setStartDateRedux(pendingStart);
                  setEndDateRedux(newEnd);
                } else if (isRangeExceedingLimit(pendingStart, newEnd)) {
                  setDateError("Date range cannot exceed 93 days.");
                } else {
                  setDateError("");
                }
              }}
              min={pendingStart || undefined}
            />
            {dateError && (
              <div style={{ color: 'red', marginTop: 4 }}>{dateError}</div>
            )}
            <SearchableSelect
              select_list={vendorsWithDefault}
              selectedItem={selectedVendor}
              setSelectedItem={(val) => {
                setSelectedVendor(val);
                setVendorIdRedux(val?._id || null);

              }}
              customClass="verificationSearchSelect"
              isSearchable={true}
              disabled={!allBusinessMail || allBusinessMail.length === 0}
            />
          </div>
        }
        < BadgesCards
          value={selectedDashboard === "Employer NPS" ? eNPS : NPS}
          BadgeLoading={BadgeLoading}
          generatePDF={generatePDF}
          generatePNG={generatePNG}
          generateXLS={generateXLS}
          pdfDownloadLoading={pdfDownloadLoading}
          xlsDownloadLoading={xlsDownloadLoading}
          pngDownloadLoading={pngDownloadLoading}
        />


        <Row className="p-0 mx-0 mt-4">
          {selectedDashboard === "Employer NPS" && permission['employerNetPromoterScore'] ?
            <Col lg={12} xl={5} >
              <SpeedoMeterChartEmployee
                setSpeedoMeterYear={setSpeedoMeterYear}
                SpeedoMeterYear={SpeedoMeterYear}
                selectedDashboard={selectedDashboard}
              />
            </Col>
            : selectedDashboard === "Customer NPS" && permission['NetPromoterScore'] ?
              <Col lg={12} xl={5} >
                <SpeedoMeterChartCustomer
                  setSpeedoMeterYear={setSpeedoMeterYear}
                  SpeedoMeterYear={SpeedoMeterYear}
                  selectedDashboard={selectedDashboard}
                />
              </Col>
              : selectedDashboard === "RCM Dashboard" ?
                <Col lg={12} xl={5} >
                  <SpeedoMeterChartRCM
                    setSpeedoMeterYear={setSpeedoMeterYear}
                    SpeedoMeterYear={SpeedoMeterYear}
                    selectedDashboard={selectedDashboard}
                  />
                </Col>
                : selectedDashboard === "Sports IQ" ?
                  <Col lg={12} xl={5} >
                    <SpeedoMeterChartSportIQ
                      setSpeedoMeterYear={setSpeedoMeterYear}
                      SpeedoMeterYear={SpeedoMeterYear}
                      selectedDashboard={selectedDashboard}
                    />
                  </Col>
                  : selectedDashboard === "Financial Dashboard" ?
                    <Col lg={12} xl={5} >
                      <SpeedoMeterChartFinancial
                        setSpeedoMeterYear={setSpeedoMeterYear}
                        SpeedoMeterYear={SpeedoMeterYear}
                        selectedDashboard={selectedDashboard}
                        loading={financialDashboardLoading}
                        revenuePerformance={financialDashboardData?.revenuePerformance}
                        periodLabel={financialDashboardData?.period?.label}
                        selectedStartDate={financialDateRange.startDate}
                        selectedEndDate={financialDateRange.endDate}
                        onDateRangeChange={handleFinancialDateRangeChange}
                      />
                    </Col>
                    : null}

        <ScoreCards
          selectedDashboard={selectedDashboard}
          setShow={setShow}
          show={show}
          financialKpiTrends={financialDashboardData?.kpiTrends}
        />
        </Row>

        {/* {studentDashboardPermission === "show" ? (
          <Row>
            <DashboardStats
              statCards={dashboardStatCards}
              chartData={dashboardChartData}
              chartTitle="Course Performance Overview"
              chartSubtitle="Student enrollment and completion status by course"
            />
          </Row>
        ) : null} */}
        {selectedDashboard === "Financial Dashboard" ?
          <Row>
            <FinanceStats
              statCards={financeStatCards}
            />
          </Row>
          : studentDashboardPermission === "show" ? (
            <Row>
              <DashboardStats
                statCards={dashboardStatCards}
                chartData={dashboardChartData}
                chartTitle="Course Performance Overview"
                chartSubtitle="Student enrollment and completion status by course"
              />
            </Row>
          ) : null}
        {
          selectedDashboard == "Sports IQ" ? <PlayersStatistics /> : selectedDashboard === "Employer NPS" ? (permission['events'] ? <TodayEvent /> : null) : null
        }
        {selectedDashboard === "Customer NPS" ?
          <>
            {permission['conversationsLog'] &&
              <ConversationLogs
                global={global}
                Styles={Styles}
              />}

            <WebSiteStatistics />

          </>
          : null
        }

        {
          selectedDashboard == "RCM Dashboard" ?
            <>
              <FacilityTable name={"PACS LOG"} />
              <VendorsLog name={"VENDORS LOG"} forVendor={"VendorLogForAdmin"} />
            </>
            : null
        }

        {selectedDashboard === "Customer NPS" || selectedDashboard === "RCM Dashboard" || selectedDashboard === "Financial Dashboard" ? null :
          <>
            <Row className="p-0 m-0 mt-4">

              {
                permission['performanceGoals'] ? (
                  <Col md={12} lg={permission['performanceGoals'] && !permission['tasks'] ? 12 : 7} className="p-0">
                    <PerformanceGoalGraph
                      dateFilter={dateFilter}
                      setDateFilter={setDateFilter}
                      graphStats={graphStats}
                    />
                  </Col>
                ) : null
              }
              {
                permission['tasks'] && permission['tasksAdmin'] ? (
                  <Col md={12} lg={permission['tasksAdmin'] && permission['tasks'] && !permission['performanceGoals'] ? 12 : 5} className={`${graphStats?.length > 0 ? 'MarginTopwhenIsResponsive' : 'd-flex justify-content-center align-items-center MarginTopwhenIsResponsive'} p-0`}>
                    <GoalTask
                      graphStats={graphStats}
                      handleGoalClick={handleGoalClick}
                      activeSlideIndex={activeSlideIndex}
                    />
                  </Col>) : null
              }

            </Row>

            <GoalSlides
              fetchGoalStats={fetchGoalStats}
              activeSlideIndex={activeSlideIndex}
              graphStats={graphStats}
              setActiveSlideIndex={setActiveSlideIndex}
            />
          </>
        }
        {/* <UploadFileToVendorData
          show={ShowUploadModal}
          setShow={setShowUploadModal}
          varient="messagesScreenFileUploader"
          setFileAttachments={setFileAttachments}
          clearAttachmentModal={clearAttachmentModal}
          setClearAttachmentModal={setClearAttachmentModal}

        /> */}

      </div >
    </>
  );
}

export default AdminHome;
