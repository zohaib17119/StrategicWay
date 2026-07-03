import { useEffect, useMemo, useRef, useState } from "react";
import { Col, Modal, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import Heading from "src/components/common/Heading";
import { FiCalendar } from "react-icons/fi";
import check from "src/assets/CHECK.png";
import Loader from "src/components/Loader";
import Skeleton from "react-loading-skeleton";

import OverviewStats from "src/pages/PerformanceReview/Dashboard/components/OverviewStats";
import GoalCard from "src/components/GoalCard";
import TaskCardUser from "src/components/TaskCardUser";

import CustomSelect from "src/pages/Admin/AdminHome/Components/CustomSelect";

import PlanReviewStyles from "src/pages/PerformanceReview/PlanReview/styles.module.scss";
import Styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import { usePerformanceReviewDashboard } from 'src/hooks/form/usePerformanceReviewDashboard';
import { dateFormatShort } from 'src/utils/date';
import { useGoals } from "src/hooks/form/useGoals";
import { useTask } from "src/hooks/form/useTask";
import { filterAssignee } from "src/business/Task";
import EditCanvas from "src/components/TaskOffCanvas/EditCanvas";
import moment from "moment";
import { dateInputFormat, getTodayDate } from "src/utils/date";
import SurveyReader from "src/components/Survey/SurveyReader";
import { useConfiguration } from 'src/hooks/useConfiguration';
import { useAuth } from "src/hooks/useAuth";
import PerformanceReviewServices from "src/Services/performancereview.service";
import { useUpdatePerformanceReview } from "src/hooks/form/usePerformanceReview";
import { fetchAllConfigurationMeta } from "src/store/apps/global";
import type { AppDispatch } from "src/store";

type QuestionDef = {
  name: string;
  type: string;
  title?: string;
  weight: number;
  rateMax?: number;
};

type ReviewQuestion = {
  name: string;
  type: string;
  weight: number;
  answers: Array<{ answer: any; weight: number }>;
};

function extractQuestionDefs(surveyJson: any): QuestionDef[] {
  const out: QuestionDef[] = [];
  const pages = Array.isArray(surveyJson?.pages) ? surveyJson.pages : [];

  const walk = (elements: any[]) => {
    if (!Array.isArray(elements)) return;
    for (const el of elements) {
      if (!el || typeof el !== "object") continue;
      if (Array.isArray(el.elements)) walk(el.elements);
      if (Array.isArray(el.questions)) walk(el.questions);

      const name = typeof el.name === "string" ? el.name : "";
      const type = typeof el.type === "string" ? el.type : "";
      if (!name || !type) continue;

      const titleRaw = (el as any).title ?? (el as any).questionTitle;
      const title = typeof titleRaw === "string" ? titleRaw : undefined;

      const weightRaw = (el as any).weight;
      const weight = typeof weightRaw === "number" ? weightRaw : 0;

      const rateMaxRaw = (el as any).rateMax;
      const rateMax = typeof rateMaxRaw === "number" ? rateMaxRaw : undefined;

      out.push({ name, type, title, weight, rateMax });
    }
  };

  for (const p of pages) {
    if (Array.isArray(p?.elements)) walk(p.elements);
  }

  return out;
}

function buildReviewQuestions(defs: QuestionDef[], data: Record<string, any>): ReviewQuestion[] {
  return defs
    .map((def) => {
      const value = data?.[def.name];
      if (value === undefined || value === null || value === "") return null;

      const isRating = def.type === "rating";
      const numeric = isRating ? Number(value) : NaN;
      const max = def.rateMax ?? 5;
      const answerWeight =
        isRating && Number.isFinite(numeric)
          ? Math.round((numeric / max) * 100)
          : 0;

      return {
        name: def.name,
        type: def.type,
        weight: def.weight,
        answers: [
          {
            answer: value,
            weight: answerWeight,
          },
        ],
      } as ReviewQuestion;
    })
    .filter(Boolean) as ReviewQuestion[];
}

function buildSurveyDataFromSavedQuestions(questions: any): Record<string, any> | undefined {
  if (!Array.isArray(questions)) return undefined;

  const data: Record<string, any> = {};

  for (const q of questions) {
    const name = q?.questionName ?? q?.name;
    if (typeof name !== "string" || !name) continue;

    const firstAnswer = Array.isArray(q?.answers) ? q.answers[0] : undefined;
    const answerValue = firstAnswer?.answer ?? q?.answer ?? q?.value;

    if (answerValue !== undefined && answerValue !== null && answerValue !== "") {
      data[name] = answerValue;
    }
  }

  return Object.keys(data).length ? data : undefined;
}

export default function PerformanceReview() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  // Meeting scheduling fields should be empty until user selects.
  const [meetingDate, setMeetingDate] = useState<string>("");
  const [meetingStartTime, setMeetingStartTime] = useState<string>("");
  const [meetingEndTime, setMeetingEndTime] = useState<string>("");
  const [meetingTimezone, setMeetingTimezone] = useState<string>("EST");
  const [showScheduledModal, setShowScheduledModal] = useState(false);
  const [meetingFieldErrors, setMeetingFieldErrors] = useState({
    date: false,
    startTime: false,
    endTime: false,
  });
  const dateFieldRef = useRef<HTMLInputElement | null>(null);
  const meetingDateRef = useRef<string>("");
  const meetingStartTimeRef = useRef<string>("");
  const meetingEndTimeRef = useRef<string>("");
  const validationToastShownRef = useRef<boolean>(false);
  const [goalFilter, setGoalFilter] = useState({ query: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSurveyLoading, setSelectedSurveyLoading] = useState(false);
  const [selectedSurveyJson, setSelectedSurveyJson] = useState<any | null>(null);
  const surveyRef = useRef<any>(null);
  const [isSurveyComplete, setIsSurveyComplete] = useState(false);
  const [selectedTaskGoal, setSelectedTaskGoal] = useState<any>(null);
  const [selectedTaskProgress, setSelectedTaskProgress] = useState<any>(null);
  const { store: statsStore, getGoalsStats, getTaskStats } = usePerformanceReviewDashboard();
  const { user } = useAuth() as any;
  const { id: performanceReviewId } = useParams();
  const [activeReview, setActiveReview] = useState<any>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const activeConfig = useConfiguration(activeReview?.templateIdentifier || "");

  const leftPaneLoading = reviewLoading || selectedSurveyLoading;
  const rightPaneLoading = reviewLoading;

  const computeIsSurveyComplete = (survey: any) => {
    try {
      if (!survey || typeof survey.getAllQuestions !== "function") return false;
      const questions = survey.getAllQuestions() as any[];
      if (!Array.isArray(questions) || questions.length === 0) return false;

      const isEmpty = (q: any) => {
        if (!q) return true;
        if (typeof q.isEmpty === "function") return Boolean(q.isEmpty());
        if (typeof q.isEmpty === "boolean") return q.isEmpty;
        const value = q.value;
        if (value === undefined || value === null || value === "") return true;
        if (Array.isArray(value) && value.length === 0) return true;
        return false;
      };

      for (const q of questions) {
        if (q?.isVisible === false) continue;
        if (q?.isRequired && isEmpty(q)) return false;
      }

      return true;
    } catch {
      return false;
    }
  };

  const isMeetingFieldsComplete = Boolean(meetingDate && meetingStartTime && meetingEndTime);

  const reviewPeriod = useMemo(() => {
    const fromRaw = activeReview?.reviewPeriodFrom;
    const toRaw = activeReview?.reviewPeriodTo;

    const from = typeof fromRaw === "string" && fromRaw ? moment.utc(fromRaw) : null;
    const to = typeof toRaw === "string" && toRaw ? moment.utc(toRaw) : null;

    const startDate = from?.isValid() ? from.format("YYYY-MM-DD") : "";
    const endDate = to?.isValid() ? to.format("YYYY-MM-DD") : "";

    return {
      startDate,
      endDate,
      fromDateLabel: from?.isValid() ? from.format("MMM D, YYYY") : "-",
      fromTimeLabel: from?.isValid() ? from.format("h:mm A") : "-",
      toDateLabel: to?.isValid() ? to.format("MMM D, YYYY") : "-",
      toTimeLabel: to?.isValid() ? to.format("h:mm A") : "-",
    };
  }, [activeReview?.reviewPeriodFrom, activeReview?.reviewPeriodTo]);

  const reviewUserId = useMemo(() => {
    const u = activeReview?.userId;
    return u?._id ?? u?.id ?? (typeof u === "string" ? u : undefined);
  }, [activeReview?.userId]);

  const { getAllGoalsUser, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus, }, deleteGoal, getUserGoalStats, } = useGoals(reviewUserId);
  const goalsLoading = String(goalStatus || "").toLowerCase().includes("load");

  const {
    isUpdating: isAdminUpdating,
    updatePerformanceReview: updatePerformanceReviewAdmin,
  } = useUpdatePerformanceReview();

  // const { review, reviewStatus } = store;

  useEffect(() => {
    const load = async () => {
      if (!performanceReviewId) return;
      setReviewLoading(true);
      try {
        const resp = await PerformanceReviewServices.getById(performanceReviewId);
        const payload: any = resp?.data;
        // API usually responds as { statusCode, message, data: { ...review } }
        const review = payload?.data?.data ?? payload?.data ?? payload;
        setActiveReview(review ?? null);

        const from = review?.meetingFromTime;
        const to = review?.meetingToTime;
        if (typeof from === "string" && from) {
          const m = moment(from);
          if (m.isValid()) {
            setMeetingDate(m.format("YYYY-MM-DD"));
            setMeetingStartTime(m.format("HH:mm"));
          }
        }
        if (typeof to === "string" && to) {
          const m = moment(to);
          if (m.isValid()) {
            setMeetingEndTime(m.format("HH:mm"));
          }
        }
      } catch (e: any) {
        toast.error(e?.message || "Failed to load performance review");
        setActiveReview(null);
      } finally {
        setReviewLoading(false);
      }
    };

    load();
  }, [performanceReviewId]);

  useEffect(() => {
    // Ensure configuration meta is loaded so useConfiguration(identifier) can find it.
    if (!activeReview?.templateIdentifier) return;
    if (activeConfig?._id) return;
    dispatch(fetchAllConfigurationMeta("getConfig"));
  }, [dispatch, activeConfig?._id, activeReview?.templateIdentifier]);

  // console.log(surveyJson , "surveyJson")

  /* -------- Submit -------- */

  const initialAdminSurveyData = useMemo(() => {
    return buildSurveyDataFromSavedQuestions(activeReview?.adminReview?.questions);
  }, [activeReview?.adminReview?.questions]);

  const hasAdminReviewed = useMemo(
    () => Array.isArray(activeReview?.adminReview?.questions) && activeReview.adminReview.questions.length > 0,
    [activeReview?.adminReview?.questions]
  );

  const handleSaveAndSchedule = async () => {
    if (hasAdminReviewed) {
      toast.info("This performance review has already been scored.");
      return;
    }

    if (!performanceReviewId) {
      toast.error("Missing performance review id");
      return;
    }
    if (!selectedSurveyJson) {
      toast.error("Form template is not configured");
      return;
    }
    if (!meetingDate || !meetingStartTime || !meetingEndTime) {
      toast.error("Please select meeting date and time");
      return;
    }

    const surveyData = (surveyRef.current?.data ?? {}) as Record<string, any>;
    const defs = extractQuestionDefs(selectedSurveyJson);
    const questions = buildReviewQuestions(defs, surveyData);

    const start = moment(`${meetingDate} ${meetingStartTime}`, "YYYY-MM-DD HH:mm");
    const end = moment(`${meetingDate} ${meetingEndTime}`, "YYYY-MM-DD HH:mm");

    if (!start.isValid() || !end.isValid()) {
      toast.error("Invalid meeting date/time");
      return;
    }

    if (meetingDate < getTodayDate()) {
      toast.error("Meeting date cannot be before today");
      return;
    }

    try {
      await updatePerformanceReviewAdmin(performanceReviewId, {
        status: "MEETING_SCHEDULED",
        meetingFromTime: start.toISOString(),
        meetingToTime: end.toISOString(),
        adminReview: {
          questions,
        },
      });

      setShowScheduledModal(true);
    } catch (e: any) {
      toast.error(e?.message || "Failed to schedule performance review");
    }
  };


  const { getTaskById } = useTask();
  const [showEditCanvas, setShowEditCanvas] = useState(false);
  const [canvasFormData, setCanvasFormData] = useState<any>({
    title: "",
    taskdueDate: getTodayDate(),
    percentage: 0,
    comments: [],
    history: [],
  });

  const [goalDetails, setGoalDetails] = useState<any>({
    performanceGoalId: "",
    businessGoal: {},
    dueDate: getTodayDate(),
  });

  const [selectedParticipants, setSelectedParticipants] = useState<any[]>([]);
  const [selectedAssignee, setSelectedAssignee] = useState<any[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<any[]>([]);
  const [description, setDescription] = useState("");
  const [comments, setComments] = useState<any[]>([]);

  const handleSelectTask = async (taskId: string) => {
    try {
      const {
        payload: { data: item },
      } = await getTaskById(taskId);
      if (!item) return;
      setCanvasFormData({
        _id: item._id,
        title: item.title,
        taskdueDate: dateInputFormat(item.taskdueDate),
        percentage: item.percentage,
        comments: item.comments,
        history: item.history,
        qaStatus: item.qaStatus,
        priority: item.priority,
      });
      setGoalDetails({
        performanceGoalId: item.performanceGoalId,
        businessGoal: item.businessGoal,
        dueDate: dateInputFormat(item.dueDate),
      });
      setDescription(item.description ?? "");
      setComments(
        item.comments?.map((el: any) => ({
          ...el,
          isOld: true,
          createdAt: moment(el.createdAt).format("MM-DD-YYYY hh:mm a"),
        })) ?? []
      );
      setSelectedWorkspace(item.workspace ?? []);
      setSelectedParticipants(item.participants?.filter((p: any) => p.type !== "Assignee") ?? []);
      setSelectedAssignee(item.participants?.filter((p: any) => p.type === "Assignee") ?? []);
      setShowEditCanvas(true);
    } catch (err) {
      console.error("Failed to open task", err);
    }
  };


  // For Task

  const { getAllTasks } = useTask();
  const [tasks, setTasks] = useState<any[]>([]);
  const [taskLoading, setTaskLoading] = useState(false);

  const buildTaskQuery = () => {
    const params = new URLSearchParams();
    if (selectedTaskGoal?.value && selectedTaskGoal.value !== "all") {
      params.append("goal", selectedTaskGoal.value);
    }
    if (selectedTaskProgress?.value && selectedTaskProgress.value !== "all") {
      params.append("progress", selectedTaskProgress.value.toUpperCase().replace("-", "_"));
    }

    if (reviewPeriod.startDate) params.append("startDate", reviewPeriod.startDate);
    if (reviewPeriod.endDate) params.append("endDate", reviewPeriod.endDate);

    return params.toString();
  };

  const fetchTasks = async () => {
    if (!reviewUserId) {
      setTasks([]);
      return;
    }
    try {
      setTaskLoading(true);
      const {
        payload: {
          data: { result },
        },
      } = await getAllTasks({
        page: 1,
        limit: 100,
        query: buildTaskQuery(),
      });
      // Filter tasks to show only those assigned to the reviewed user
      const userTasks = (result || []).filter((task: any) => {
        if (!task?.participants || !Array.isArray(task.participants)) return false;
        
        return task.participants.some((p: any) => {
          // Check if this is an assignee
          if (p?.type !== "Assignee") return false;
          
          // Try different ways to get the user ID
          const userId = p?.user?._id || p?.user?.id || p?.userId || p?._id;
          if (!userId) return false;
          
          // Compare with reviewUserId
          return String(userId) === String(reviewUserId);
        });
      });
      setTasks(userTasks);
    } catch (err) {
      console.error("Failed to load tasks", err);
      setTasks([]);
    } finally {
      setTaskLoading(false);
    }
  };

  useEffect(() => {
    if (!reviewUserId) return;
    if (!reviewPeriod.startDate || !reviewPeriod.endDate) return;
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTaskGoal, selectedTaskProgress, reviewPeriod.startDate, reviewPeriod.endDate, reviewUserId]);

  const taskGoalOptions = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      const goal = t?.performancegoal;
      if (goal && !map.has(goal._id)) {
        map.set(goal._id, {
          id: goal._id,
          value: goal._id,
          label: goal.title,
        });
      }
    });

    return [{ id: "all", value: "all", label: "All Goals" }, ...Array.from(map.values())];
  }, [tasks]);

  // const goalOverviewStats = useMemo(
  //   () => [
  //     { label: "Goals Created", value: "25%", count: "5 Goals", color: "var(--gray2)" },
  //     { label: "Goals Blocked", value: "25%", count: "5 Goals", color: "var(--secondary)" },
  //     { label: "Goals In Progress", value: "25%", count: "5 Goals", color: "var(--yellow)" },
  //     { label: "Goals Completed", value: "25%", count: "5 Goals", color: "var(--primary)" },
  //   ],
  //   []
  // );

  const STATUS_COLORS: Record<string, string> = {
    'NOT STARTED': '#666',
    'STARTED': '#D32F2F',
    'IN PROGRESS': '#F5A623',
    'ALMOST DONE': '#17a2b8',
    'COMPLETED': '#17a2b8',
    'BLOCKED': '#666'
  };

  const normalizeStatus = (status: string) => {
      return (status || '')
          .replace(/_/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .toUpperCase();
  };

  const formatTabLabel = (tab: 'goals' | 'tasks', status: string) => {
    const normalized = normalizeStatus(status);
    const prefix = tab === 'goals' ? 'GOALS' : 'TASKS';
    if (!normalized) return prefix;
    if (normalized.startsWith(prefix)) return normalized;
    return `${prefix} ${normalized}`;
  };

  const getStatusColor = (status: string) => {
    const normalized = normalizeStatus(status);
    if (normalized.includes('NOT') && normalized.includes('START')) return STATUS_COLORS['NOT STARTED'];
    if (normalized.includes('IN') && normalized.includes('PROGRESS')) return STATUS_COLORS['IN PROGRESS'];
    if (normalized.includes('ALMOST') && normalized.includes('DONE')) return STATUS_COLORS['ALMOST DONE'];
    if (normalized.includes('COMPLETE')) return STATUS_COLORS['COMPLETED'];
    if (normalized.includes('BLOCK')) return STATUS_COLORS['BLOCKED'];
    if (normalized.includes('START')) return STATUS_COLORS['STARTED'];
    return '#666';
  };

  const goalOverviewStats = useMemo(() => {
        const apiStats = statsStore.goals?.stats || [];
        return apiStats.map((s) => ({
            label: formatTabLabel('goals', s.status),
            value: `${Number(s.percentage ?? 0).toFixed(2)}%`,
            count: `${s.count ?? 0} Goals`,
            color: getStatusColor(s.status),
        }));
  }, [statsStore.goals?.stats]);  

  const mockTasks = useMemo(
    () => [
      {
        id: "task-1",
        goalId: "goal-1",
        goalLabel: "IMPROVE SKILLS",
        title: "Take a Survey",
        dueDate: "2022-08-01",
        progress: 50,
        assignee: { firstName: "Jenny", lastName: "Lee", profilePicUrl: "" },
      },
      {
        id: "task-2",
        goalId: "goal-1",
        goalLabel: "IMPROVE SKILLS",
        title: "Reward Organizational Accomplishment",
        dueDate: "2022-08-01",
        progress: 50,
        assignee: { firstName: "Jenny", lastName: "Lee", profilePicUrl: "" },
      },
    ],
    []
  );

  const taskProgressOptions = useMemo(
    () => [
      { id: "all", label: "All Progress", value: "all" },
      { id: "not-started", label: "Not Started", value: "not-started" },
      { id: "in-progress", label: "In Progress", value: "in-progress" },
      { id: "complete", label: "Complete", value: "complete" },
    ],
    []
  );

  const filteredTasks = useMemo(() => {
    return mockTasks.filter((t) => {
      const goalOk = !selectedTaskGoal || selectedTaskGoal.value === "all" || selectedTaskGoal.value === t.goalId;

      const progressFilter = selectedTaskProgress?.value;
      const progressOk =
        !progressFilter ||
        progressFilter === "all" ||
        (progressFilter === "not-started" && t.progress === 0) ||
        (progressFilter === "in-progress" && t.progress > 0 && t.progress < 100) ||
        (progressFilter === "complete" && t.progress === 100);

      return goalOk && progressOk;
    });
  }, [mockTasks, selectedTaskGoal, selectedTaskProgress]);

  const handleCloseModal = () => {
    setShowScheduledModal(false);
    navigate("/calendar");
  };
  const limit = 8;

  function getSurveyJsonFromConfigurationMeta(meta: unknown): any | null {
    if (!meta) return null;

    // Some configs store meta as an array
    if (Array.isArray(meta)) {
      return getSurveyJsonFromConfigurationMeta(meta[0]);
    }

    // Sometimes meta itself might be a JSON string.
    if (typeof meta === "string") {
      try {
        return JSON.parse(meta);
      } catch {
        return null;
      }
    }

    if (typeof meta !== "object") return null;
    const obj = meta as Record<string, unknown>;

    // Some configs may nest again under meta
    if (obj.meta) {
      const nested = getSurveyJsonFromConfigurationMeta(obj.meta);
      if (nested) return nested;
    }

    // In configuration collection, SurveyJS template is often stored under `meta.template`.
    const template = obj.template;
    if (template) {
      if (typeof template === "string") {
        try {
          return JSON.parse(template);
        } catch {
          // fallthrough
        }
      }
      if (typeof template === "object") return template;
    }

    const survey = obj.survey ?? obj.surveyJson ?? obj.survey_json ?? obj.json;
    if (!survey) return null;

    if (typeof survey === "string") {
      try {
        return JSON.parse(survey);
      } catch {
        return null;
      }
    }

    if (typeof survey === "object") return survey;
    return null;
  }

  useEffect(() => {
      if (!reviewUserId) return;
      if (!reviewPeriod.startDate || !reviewPeriod.endDate) return;
      getAllGoalsUser({
        page: currentPage,
        limit: limit,
        query: goalFilter.query || "",
        // type: "EMPLOYEE",
        startDate: reviewPeriod.startDate,
        endDate: reviewPeriod.endDate,
        userId: reviewUserId,
      } as any);
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, reviewPeriod.startDate, reviewPeriod.endDate, reviewUserId, goalFilter.query]);

  useEffect(() => {
    if (!reviewUserId) return;
    if (!reviewPeriod.startDate || !reviewPeriod.endDate) return;
    getGoalsStats({ startDate: reviewPeriod.startDate, endDate: reviewPeriod.endDate, userId: String(reviewUserId) });
    getTaskStats({ startDate: reviewPeriod.startDate, endDate: reviewPeriod.endDate, userId: String(reviewUserId) });
  }, [getGoalsStats, getTaskStats, reviewPeriod.startDate, reviewPeriod.endDate, reviewUserId]);

  useEffect(() => {
    // If we have a templateIdentifier but configuration isn't loaded yet, keep loader on.
    if (activeReview?.templateIdentifier && !activeConfig?._id) {
      setSelectedSurveyLoading(true);
      setSelectedSurveyJson(null);
      return;
    }

    setSelectedSurveyLoading(true);
    const json = getSurveyJsonFromConfigurationMeta(activeConfig?.meta);
    setSelectedSurveyJson(json);
    setSelectedSurveyLoading(false);
  }, [activeConfig?._id, activeConfig?.meta, activeReview?.templateIdentifier]);
  return (
    <div className={PlanReviewStyles.planReviewContainer}>
      <Heading label="Performance Review" variant="heading1" customClasses="mx-4 my-2" />

      <Row className="g-0">
        <Col lg={7} className={PlanReviewStyles.leftSection}>
          <div className={PlanReviewStyles.previewSection}>
            <div className={Styles.leftHeader}>
              <div className={Styles.leftHeaderTitle}>
                Performance Review for {activeReview?.userId?.firstName} {activeReview?.userId?.lastName}
              </div>
            </div>

            <div className={PlanReviewStyles.dateSection}>
              <h3 className={PlanReviewStyles.sectionTitle}>Meeting Date and Time</h3>
              <div className={Styles.meetingControls}>
                <input
                  ref={dateFieldRef}
                  className={Styles.meetingField}
                  type="date"
                  value={meetingDate}
                  disabled={hasAdminReviewed}
                  onChange={(e) => {
                    setMeetingDate(e.target.value);
                    meetingDateRef.current = e.target.value;
                    if (e.target.value) {
                      setMeetingFieldErrors(prev => ({ ...prev, date: false }));
                      validationToastShownRef.current = false;
                    }
                  }}
                  min={getTodayDate()}
                  style={{
                    borderColor: meetingFieldErrors.date ? '#ef4444' : undefined,
                    borderWidth: meetingFieldErrors.date ? '2px' : undefined,
                  }}
                />

                <input
                  className={Styles.meetingField}
                  type="time"
                  value={meetingStartTime}
                  disabled={hasAdminReviewed}
                  onChange={(e) => {
                    setMeetingStartTime(e.target.value);
                    meetingStartTimeRef.current = e.target.value;
                    if (e.target.value) {
                      setMeetingFieldErrors(prev => ({ ...prev, startTime: false }));
                      validationToastShownRef.current = false;
                    }
                  }}
                  style={{
                    borderColor: meetingFieldErrors.startTime ? '#ef4444' : undefined,
                    borderWidth: meetingFieldErrors.startTime ? '2px' : undefined,
                  }}
                />

                <span className={Styles.meetingTo}>to</span>

                <input
                  className={Styles.meetingField}
                  type="time"
                  value={meetingEndTime}
                  disabled={hasAdminReviewed}
                  onChange={(e) => {
                    setMeetingEndTime(e.target.value);
                    meetingEndTimeRef.current = e.target.value;
                    if (e.target.value) {
                      setMeetingFieldErrors(prev => ({ ...prev, endTime: false }));
                      validationToastShownRef.current = false;
                    }
                  }}
                  style={{
                    borderColor: meetingFieldErrors.endTime ? '#ef4444' : undefined,
                    borderWidth: meetingFieldErrors.endTime ? '2px' : undefined,
                  }}
                />

                <input
                  className={Styles.meetingTzField}
                  type="text"
                  value={meetingTimezone}
                  disabled={hasAdminReviewed}
                  onChange={(e) => setMeetingTimezone(e.target.value)}
                />

                <button
                  type="button"
                  className={Styles.calendarButton}
                  aria-label="Open calendar"
                  disabled={hasAdminReviewed}
                  onClick={() => dateFieldRef.current?.focus()}
                >
                  <FiCalendar />
                </button>
              </div>
            </div>

            <div className={`${PlanReviewStyles.formPreview} ${PlanReviewStyles.surveyPreview} ${Styles.surveyScroll}`}>
              {leftPaneLoading ? (
                <div style={{ padding: 16 }}>
                  <Skeleton height={18} width={260} style={{ marginBottom: 12 }} />
                  <Skeleton height={14} count={3} style={{ marginBottom: 8 }} />
                  <Skeleton height={460} style={{ marginTop: 12, borderRadius: 10 }} />
                </div>
              ) : null}

              {!leftPaneLoading && selectedSurveyJson ? (
                <SurveyReader
                  selectedSurvey={selectedSurveyJson}
                  data={initialAdminSurveyData}
                  onSurveyReady={(survey) => {
                    surveyRef.current = survey;
                    survey.readOnly = hasAdminReviewed;
                    survey.showCompletedPage = false;
                    setIsSurveyComplete(computeIsSurveyComplete(survey));
                    
                    // Add validation before survey completes to prevent completion if meeting fields are missing
                    survey.onCompleting.add((sender, options) => {
                      if (hasAdminReviewed) {
                        options.allowComplete = false;
                        return;
                      }

                      const hasDateError = !meetingDateRef.current;
                      const hasStartTimeError = !meetingStartTimeRef.current;
                      const hasEndTimeError = !meetingEndTimeRef.current;
                      
                      if (hasDateError || hasStartTimeError || hasEndTimeError) {
                        options.allowComplete = false;
                        setMeetingFieldErrors({
                          date: hasDateError,
                          startTime: hasStartTimeError,
                          endTime: hasEndTimeError,
                        });
                        
                        // Show toast only once
                        if (!validationToastShownRef.current) {
                          toast.error("Please select meeting date and time before completing the review");
                          validationToastShownRef.current = true;
                        }
                      }
                    });
                  }}
                  onValueChanged={(_, survey) => {
                    if (hasAdminReviewed) return;
                    setIsSurveyComplete(computeIsSurveyComplete(survey));
                  }}
                  onComplete={async (surveyData, survey) => {
                    if (hasAdminReviewed) {
                      toast.info("This performance review has already been scored.");
                      return;
                    }

                    if (!performanceReviewId) {
                      toast.error("Missing performance review id");
                      return;
                    }
                    if (!selectedSurveyJson) {
                      toast.error("Form template is not configured");
                      return;
                    }
                    if (!meetingDate || !meetingStartTime || !meetingEndTime) {
                      toast.error("Please select meeting date and time");
                      return;
                    }

                    const defs = extractQuestionDefs(selectedSurveyJson);
                    const questions = buildReviewQuestions(defs, surveyData);

                    const start = moment(`${meetingDate} ${meetingStartTime}`, "YYYY-MM-DD HH:mm");
                    const end = moment(`${meetingDate} ${meetingEndTime}`, "YYYY-MM-DD HH:mm");

                    if (!start.isValid() || !end.isValid()) {
                      toast.error("Invalid meeting date/time");
                      return;
                    }

                    if (meetingDate < getTodayDate()) {
                      toast.error("Meeting date cannot be before today");
                      return;
                    }

                    try {
                      await updatePerformanceReviewAdmin(performanceReviewId, {
                        status: "MEETING_SCHEDULED",
                        meetingFromTime: start.toISOString(),
                        meetingToTime: end.toISOString(),
                        adminReview: {
                          questions,
                        },
                      });

                      setShowScheduledModal(true);
                    } catch (e: any) {
                      toast.error(e?.message || "Failed to schedule performance review");
                    }
                  }}
                />
              ) : null}

              {!leftPaneLoading && activeConfig?._id && !selectedSurveyJson ? (
                <div style={{ padding: 16, color: "var(--gray2)" }}>
                  Form template is not configured.
                </div>
              ) : null}
            </div>

            {/* Save and Schedule button commented out - now using SurveyReader's onComplete */}
            {/* <div className={Styles.submitRow}>
              <Button
                label="Save and Schedule"
                variant="filled"
                size="medium"
                onClick={handleSaveAndSchedule}
                disable={
                  reviewLoading ||
                  selectedSurveyLoading ||
                  isAdminUpdating ||
                  !selectedSurveyJson ||
                  !isSurveyComplete ||
                  !isMeetingFieldsComplete
                }
              />
            </div> */}
          </div>
        </Col>

        <Col lg={5} className={PlanReviewStyles.rightSection}>
          <div className={Styles.sidePanel}>
            <div className={Styles.panelHeader}>
              <div className={Styles.panelTitle}>Employee Data</div>
              <div className={Styles.panelTabs}>
                <button type="button" className={`${Styles.tab} ${Styles.activeTab}`}>
                  Performance
                </button>
                <button type="button" className={Styles.tab}>
                  Self-Assessment
                </button>
              </div>

              <div className={Styles.timeFrame}>
                <div className={Styles.timeFrameLabel}>Display Performance data within this time frame:</div>
                {rightPaneLoading ? (
                  <div style={{ paddingTop: 10 }}>
                    <Skeleton height={34} count={2} style={{ marginBottom: 10 }} />
                  </div>
                ) : (
                  <div className={Styles.timeFrameControls}>
                    <input className={Styles.timeField} type="text" value={reviewPeriod.fromDateLabel} readOnly />
                    <input className={Styles.timeField} type="text" value={reviewPeriod.fromTimeLabel} readOnly />
                    <span className={Styles.timeSeparator}>to</span>
                    <input className={Styles.timeField} type="text" value={reviewPeriod.toDateLabel} readOnly />
                    <input className={Styles.timeField} type="text" value={reviewPeriod.toTimeLabel} readOnly />
                    <input className={Styles.tzField} type="text" value={meetingTimezone} readOnly />
                  </div>
                )}
              </div>
            </div>

            <div className={Styles.goalsBlock}>
              {rightPaneLoading ? (
                <div style={{ padding: 12 }}>
                  <Skeleton height={70} style={{ borderRadius: 10 }} />
                </div>
              ) : (
                <OverviewStats title="Goals" stats={goalOverviewStats} />
              )}
            </div>

            {/* <div className={Styles.personalGoalsBlock}>
              {personalGoals.map((g) => (
                <GoalCard
                  key={g.id}
                  readOnly
                  goalType="EMPLOYEE"
                  elem_id={g.id}
                  survey_title={g.title}
                  survey_description={g.description}
                  survey_perc={g.percentage}
                  survey_status={g.status}
                  status={g.status === "Complete" ? "COMPLETED" : "IN_PROGRESS"}
                  DueDate={g.dueDate}
                  selectedGoal={null}
                  setSelectedGoal={() => {}}
                />
              ))}
            </div> */}
            <div className={Styles.personalGoalsBlock}>
              {rightPaneLoading || goalsLoading ? (
                <>
                  <Skeleton height={96} style={{ marginBottom: 12, borderRadius: 12 }} />
                  <Skeleton height={96} style={{ marginBottom: 12, borderRadius: 12 }} />
                  <Skeleton height={96} style={{ borderRadius: 12 }} />
                </>
              ) : goalAll?.length ? (
                goalAll.map(
                  (
                    elem: {
                      _id: string;
                      title: string;
                      description: string;
                      percentage: number;
                      dueDate: string;
                      type: string;
                      status?: string;
                    },
                    index: number
                  ) => (
                    <GoalCard
                      key={elem._id}
                      readOnly
                      goalType={elem.type}
                      elem_id={elem._id}
                      survey_title={elem.title}
                      survey_description={elem.description}
                      survey_perc={elem.percentage}
                      survey_status="Complete"
                      status={normalizeStatus(elem.status || "IN_PROGRESS")}
                      DueDate={dateFormatShort(elem.dueDate)}
                      selectedGoal={null}
                      setSelectedGoal={() => {}}
                    />
                  )
                )
              ) : (
                <div className={Styles.noGoals}>No Goals Found</div>
              )}
            </div>


            <div className={Styles.tasksBlock}>
              <div className={Styles.tasksHeader}>Tasks</div>
              <div className={Styles.taskFilters}>
                <CustomSelect
                  selectedItem={selectedTaskGoal}
                  setSelectedItem={setSelectedTaskGoal}
                  select_list={taskGoalOptions}
                  placeholder="Filter by Goal"
                  customClass="matchingSelect"
                  iconColor="black"
                />
                <CustomSelect
                  selectedItem={selectedTaskProgress}
                  setSelectedItem={setSelectedTaskProgress}
                  select_list={taskProgressOptions}
                  placeholder="Filter by Progress"
                  customClass="matchingSelect"
                  iconColor="black"
                />
              </div>

              <div className={Styles.taskList}>
                {rightPaneLoading || taskLoading ? (
                  <div style={{ padding: 12 }}>
                    <Skeleton height={70} style={{ marginBottom: 10, borderRadius: 12 }} />
                    <Skeleton height={70} style={{ marginBottom: 10, borderRadius: 12 }} />
                    <Skeleton height={70} style={{ borderRadius: 12 }} />
                  </div>
                ) : tasks.length === 0 ? (
                  <div className={Styles.noTasks}>No Tasks Found!</div>
                ) : (
                  tasks.map((t) => (
                    // <TaskCardUser
                    //   key={t._id}
                    //   onEdit={() => {}}
                    //   goal={t?.performancegoal?.title}
                    //   taskHeading={t.title}
                    //   dueDate={t?.dueDate}
                    //   progress={t?.percentage || 0}
                    //   assignee={filterAssignee(t?.participants)}
                    //   showAssignee
                    //   taskId={t._id}
                    // />
                    <TaskCardUser
                      key={t._id}
                      onEdit={() => handleSelectTask(t._id)}
                      goal={t?.performancegoal?.title}
                      taskHeading={t.title}
                      dueDate={t?.dueDate}
                      progress={t?.percentage || 0}
                      assignee={filterAssignee(t?.participants)}
                      showAssignee
                      taskId={t._id}
                    />

                  ))
                )}
              </div>

              {/* <div className={Styles.taskList}>
                {filteredTasks.length === 0 ? (
                  <div className={Styles.noTasks}>No Tasks Found!</div>
                ) : (
                  filteredTasks.map((t) => (
                    <TaskCardUser
                      key={t.id}
                      onEdit={() => {}}
                      goal={t.goalLabel}
                      taskHeading={t.title}
                      dueDate={t.dueDate}
                      progress={t.progress}
                      assignee={t.assignee as any}
                      showAssignee
                      taskId={t.id}
                    />
                  ))
                )}
              </div> */}
            </div>
          </div>
        </Col>
      </Row>

      <Modal show={showScheduledModal} onHide={handleCloseModal} centered className={Styles.successModal}>
        <Modal.Body className={Styles.successModalBody}>
          <button className={Styles.closeButton} onClick={handleCloseModal} aria-label="Close">
            ×
          </button>
          <div className={Styles.iconContainer}>
            <img src={check} alt="Checkmark" className={Styles.checkmarkIcon} />
          </div>
          <h3 className={Styles.modalTitle}>Performance Review Scheduled!</h3>
          <p className={Styles.modalMessage}>
            The meeting link is now available in the Calendar. You will receive a notification when it starts.
          </p>
          <Button label="OK" variant="filled" size="medium" onClick={handleCloseModal} className={Styles.okButton} />
        </Modal.Body>
      </Modal>
      <EditCanvas
        performanceGoalId={goalDetails?.performanceGoalId}
        show={showEditCanvas}
        setShow={setShowEditCanvas}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={setSelectedAssignee}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData}
        CanvasFormData={canvasFormData}
        setGoalDetails={setGoalDetails}
        GoalDetails={goalDetails}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
        refetch={() => {}}
      />
    </div>


  );
}
