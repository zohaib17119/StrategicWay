import { useEffect, useMemo, useRef, useState } from "react";
import { Col, Modal, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";

import Skeleton from "react-loading-skeleton";
import { useAuth } from "src/hooks/useAuth";
import SurveyReader from "src/components/Survey/SurveyReader";
import { useConfiguration } from "src/hooks/useConfiguration";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { fetchAllConfigurationMeta } from "src/store/apps/global";
import {
  usePerformanceReviewDashboard as usePerformanceReviewPendingDashboard,
  useUpdatePerformanceReview,
} from "src/hooks/form/usePerformanceReview";
import { usePerformanceReviewDashboard as usePerformanceReviewDashboardStats } from "src/hooks/form/usePerformanceReviewDashboard";
import PerformanceReviewServices from "src/Services/performancereview.service";

import { EMPLOYEE_REVIEW_FORM_HTML, replaceTemplateVars } from "src/pages/PerformanceReview/formTemplates";
import { INTERIM_306090_REVIEW_FORM_HTML } from "src/pages/PerformanceReview/formTemplates";

import OverviewStats from "src/pages/PerformanceReview/Dashboard/components/OverviewStats";
import GoalCard from "src/components/GoalCard";
import TaskCardUser from "src/components/TaskCardUser";

import CustomSelect from "src/pages/Admin/AdminHome/Components/CustomSelect";

import PlanReviewStyles from "src/pages/PerformanceReview/PlanReview/styles.module.scss";
import Styles from "./styles.module.scss";
import { useTask } from "src/hooks/form/useTask";
import { dateFormatShort, dateInputFormat, getTodayDate } from "src/utils/date";
import moment from "moment";
import { filterAssignee } from "src/business/Task";
import EditCanvas from "src/components/TaskOffCanvas/EditCanvas";
import { useGoals } from "src/hooks/form/useGoals";

const EMPLOYEE_REVIEW_FORM_IDENTIFIER = "performance.review.employee.review.form";
const INTERIM_EVALUATION_FORM_IDENTIFIER =
  "performance.review.interim.evaluation.form";

function getSurveyJsonFromConfigurationMeta(meta: unknown): any | null {
  if (!meta) return null;

  // Some configs store meta as an array
  if (Array.isArray(meta)) {
    return getSurveyJsonFromConfigurationMeta(meta[0]);
  }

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

  const template = obj.template;
  if (template) {
    if (typeof template === "string") {
      try {
        return JSON.parse(template);
      } catch {
        // ignore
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

function debugLog(label: string, payload?: any) {
  // Keep logs dev-only to avoid noisy prod console.
  try {
    // Vite env
    // @ts-ignore
    if (typeof import.meta !== "undefined" && import.meta.env && !import.meta.env.DEV) return;
  } catch {
    // ignore
  }
  // eslint-disable-next-line no-console
  console.log(`[SelfAssessment][PR Debug] ${label}`, payload ?? "");
}

type QuestionDef = {
  name: string;
  type: string;
  weight: number;
  rateMax?: number;
};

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

function extractQuestionDefs(surveyJson: any): QuestionDef[] {
  const out: QuestionDef[] = [];
  const pages = Array.isArray(surveyJson?.pages) ? surveyJson.pages : [];

  const walk = (elements: any[]) => {
    if (!Array.isArray(elements)) return;
    for (const el of elements) {
      if (!el || typeof el !== "object") continue;
      if (Array.isArray(el.elements)) {
        walk(el.elements);
      }
      if (Array.isArray(el.questions)) {
        walk(el.questions);
      }

      const name = typeof el.name === "string" ? el.name : "";
      const type = typeof el.type === "string" ? el.type : "";
      if (!name || !type) continue;

      const weightRaw = (el as any).weight;
      const weight = typeof weightRaw === "number" ? weightRaw : 0;

      const rateMaxRaw = (el as any).rateMax;
      const rateMax = typeof rateMaxRaw === "number" ? rateMaxRaw : undefined;

      out.push({ name, type, weight, rateMax });
    }
  };

  for (const p of pages) {
    if (Array.isArray(p?.elements)) walk(p.elements);
  }

  return out;
}

function isoToYyyyMmDd(value: any): string {
  if (!value) return "";
  if (typeof value === "string") return value.slice(0, 10);
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

export default function SelfAssessment() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const params = useParams();
  const reviewIdFromRoute = (params as any)?.id as string | undefined;

  const [selectedTaskGoal, setSelectedTaskGoal] = useState<any>(null);
  const [selectedTaskProgress, setSelectedTaskProgress] = useState<any>(null);
  const [selectedSurveyJson, setSelectedSurveyJson] = useState<any | null>(null);
  const [surveyLoading, setSurveyLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const surveyModelRef = useRef<any>(null);
  const [isSurveyComplete, setIsSurveyComplete] = useState(false);

  const [activeReview, setActiveReview] = useState<any | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  const { user } = useAuth() as any;
  const userId = (user as any)?._id;

  const { userDashboardPending, fetchUserDashboardPending } = usePerformanceReviewPendingDashboard();
  const { store: statsStore, getGoalsStats, getTaskStats } = usePerformanceReviewDashboardStats();
  const { updatePerformanceReview, isUpdating, resetStatus } = useUpdatePerformanceReview();
  const [goalFilter, setGoalFilter] = useState({ query: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const { getAllGoalsUser, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus, }, deleteGoal, getUserGoalStats, } = useGoals(userId);

  const reviewPeriod = useMemo(() => {
    const from = activeReview?.reviewPeriodFrom ? moment.utc(activeReview.reviewPeriodFrom) : null;
    const to = activeReview?.reviewPeriodTo ? moment.utc(activeReview.reviewPeriodTo) : null;

    const fromValid = Boolean(from && from.isValid());
    const toValid = Boolean(to && to.isValid());

    return {
      startDate: fromValid ? (from as moment.Moment).format("YYYY-MM-DD") : "",
      endDate: toValid ? (to as moment.Moment).format("YYYY-MM-DD") : "",
      startDateLabel: fromValid ? (from as moment.Moment).format("MMM D, YYYY") : "—",
      startTimeLabel: fromValid ? (from as moment.Moment).format("h:mm A") : "—",
      endDateLabel: toValid ? (to as moment.Moment).format("MMM D, YYYY") : "—",
      endTimeLabel: toValid ? (to as moment.Moment).format("h:mm A") : "—",
    };
  }, [activeReview?.reviewPeriodFrom, activeReview?.reviewPeriodTo]);

  const leftPaneLoading = reviewLoading || surveyLoading;
  const rightPaneLoading = reviewLoading;
  const goalsLoading = String(goalStatus || "").toLowerCase().includes("load");

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    resetStatus();
    navigate("/");
  };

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
  
  // For Task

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
  
    const { getAllUsersTasks } = useTask();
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
      try {
        setTaskLoading(true);
        const {
          payload: {
            data: { result },
          },
        } = await getAllUsersTasks({
          page: 1,
          limit: 10,
          query: buildTaskQuery(),
        });
        setTasks(result || []);
      } catch (err) {
        console.error("Failed to load tasks", err);
        setTasks([]);
      } finally {
        setTaskLoading(false);
      }
    };
  
    useEffect(() => {
      if (reviewPeriod.startDate && reviewPeriod.endDate) {
        fetchTasks();
      }
    }, [selectedTaskGoal, selectedTaskProgress, reviewPeriod.startDate, reviewPeriod.endDate]);
  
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
  
  // Goal Stats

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
          const apiStats = statsStore?.goals?.stats || [];
          return apiStats.map((s) => ({
              label: formatTabLabel('goals', s.status),
              value: `${Number(s.percentage ?? 0).toFixed(2)}%`,
              count: `${s.count ?? 0} Goals`,
              color: getStatusColor(s.status),
          }));
    }, [statsStore?.goals?.stats]);

  // For Goals
  const limit = 8;

  useEffect(() => {
    if (!userId) return;
    if (!reviewPeriod.startDate || !reviewPeriod.endDate) return;
    getAllGoalsUser({
      page: currentPage,
      limit: limit,
      query: goalFilter.query || "",
      // type: "EMPLOYEE",
      startDate: reviewPeriod.startDate,
      endDate: reviewPeriod.endDate,
      userId: userId,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, reviewPeriod.startDate, reviewPeriod.endDate, userId, goalFilter.query]);

  useEffect(() => {
    if (!userId) return;
    if (!reviewPeriod.startDate || !reviewPeriod.endDate) return;
    getGoalsStats({ startDate: reviewPeriod.startDate, endDate: reviewPeriod.endDate, userId: String(userId) });
    getTaskStats({ startDate: reviewPeriod.startDate, endDate: reviewPeriod.endDate, userId: String(userId) });
  }, [getGoalsStats, getTaskStats, reviewPeriod.startDate, reviewPeriod.endDate, userId]);

  useEffect(() => {
    // If route does not carry an id, resolve from user's pending list.
    if (reviewIdFromRoute) return;
    if (!userId) return;
    fetchUserDashboardPending();
  }, [fetchUserDashboardPending, reviewIdFromRoute, userId]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const reviewId =
        reviewIdFromRoute ||
        (Array.isArray(userDashboardPending) && userDashboardPending.length
          ? (userDashboardPending[0] as any)?._id
          : undefined);

      if (!reviewId) return;

      // Normalize URL to the id form (helps refresh/deep-linking)
      if (!reviewIdFromRoute) {
        navigate(`/performance-review/self-assessment/${reviewId}`, { replace: true });
      }

      try {
        setReviewLoading(true);
        const res = await PerformanceReviewServices.getById(reviewId);
        const payload: any = res?.data;
        const review = payload?.data ?? payload?.data?.data ?? payload;
        if (!cancelled) setActiveReview(review);
      } catch (e) {
        if (!cancelled) setActiveReview(null);
      } finally {
        if (!cancelled) setReviewLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate, reviewIdFromRoute, userDashboardPending]);

  const templateIdentifier: string =
    activeReview?.templateIdentifier || activeReview?.template || "";

  useEffect(() => {
    debugLog("activeReview", {
      id: activeReview?._id,
      status: activeReview?.status,
      templateIdentifier: activeReview?.templateIdentifier,
    });
  }, [activeReview?._id, activeReview?.status, activeReview?.templateIdentifier]);

  const configIdentifier = templateIdentifier;

  // Template identifier is now reliable from API.
  const activeConfig = useConfiguration(configIdentifier);

  useEffect(() => {
    debugLog("activeConfig", {
      identifier: configIdentifier,
      _id: activeConfig?._id,
      hasMeta: Boolean(activeConfig?.meta),
      metaType: typeof activeConfig?.meta,
    });
  }, [activeConfig?._id, activeConfig?.meta, configIdentifier]);

  useEffect(() => {
    // Configurations are not guaranteed to be preloaded on app start.
    if (!activeConfig?._id) {
      dispatch(fetchAllConfigurationMeta("getConfig"));
    }
  }, [dispatch, activeConfig?._id]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setSurveyLoading(true);
      setSelectedSurveyJson(null);

      try {
        debugLog("metaToUse selected", {
          configIdentifier,
          hasMeta: Boolean(activeConfig?.meta),
          metaType: typeof activeConfig?.meta,
        });

        // Pass the full configuration object so we can support both:
        // - config.meta.template
        // - config.template
        const json = getSurveyJsonFromConfigurationMeta(activeConfig);
        debugLog("extracted survey json", {
          isNull: json === null,
          hasPages: Array.isArray(json?.pages),
          pageCount: Array.isArray(json?.pages) ? json.pages.length : 0,
        });
        if (!cancelled) setSelectedSurveyJson(json);
      } finally {
        if (!cancelled) setSurveyLoading(false);
      }
    };

    if (!configIdentifier) return;
    load();
    return () => {
      cancelled = true;
    };
  }, [activeConfig?.meta, configIdentifier]);

  useEffect(() => {
    debugLog("selectedSurveyJson state", {
      isNull: selectedSurveyJson === null,
      hasPages: Array.isArray(selectedSurveyJson?.pages),
      pageCount: Array.isArray(selectedSurveyJson?.pages)
        ? selectedSurveyJson.pages.length
        : 0,
    });
  }, [selectedSurveyJson]);

  const baseHtml =
    configIdentifier === INTERIM_EVALUATION_FORM_IDENTIFIER
      ? INTERIM_306090_REVIEW_FORM_HTML
      : EMPLOYEE_REVIEW_FORM_HTML;

  const formHtml = useMemo(() => {
    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

    const reviewPeriodStart = isoToYyyyMmDd(activeReview?.reviewPeriodFrom);
    const reviewPeriodEnd = isoToYyyyMmDd(activeReview?.reviewPeriodTo);
    const dueDate = isoToYyyyMmDd(activeReview?.selfAssessmentDueDate);

    return replaceTemplateVars(baseHtml, {
      recipientName: fullName || "—",
      reviewPeriodStart: reviewPeriodStart || "—",
      reviewPeriodEnd: reviewPeriodEnd || "—",
      dueDate: dueDate || "—",
    });
  }, [activeReview?.reviewPeriodFrom, activeReview?.reviewPeriodTo, activeReview?.selfAssessmentDueDate, baseHtml, user?.firstName, user?.lastName]);

  const initialUserSurveyData = useMemo(
    () => buildSurveyDataFromSavedQuestions(activeReview?.userReview?.questions),
    [activeReview?.userReview?.questions]
  );

  const hasSubmittedSelfAssessment = useMemo(
    () => Array.isArray(activeReview?.userReview?.questions) && activeReview.userReview.questions.length > 0,
    [activeReview?.userReview?.questions]
  );


  const personalGoals = useMemo(
    () => [
      {
        id: "goal-1",
        title: "Improve Skills",
        description: "Short description here, perspic unde omnis iste natus.",
        percentage: 70.98,
        status: "Complete",
        dueDate: new Date("2023-06-01"),
      },
      {
        id: "goal-2",
        title: "Connect with Coworkers",
        description: "Short description here, perspic unde omnis iste natus.",
        percentage: 70.98,
        status: "Complete",
        dueDate: new Date("2023-06-01"),
      },
    ],
    []
  );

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

  return (
    <div className={PlanReviewStyles.planReviewContainer}>
      {/* {reviewLoading || isUpdating ? (
        <div className={PlanReviewStyles.loaderOverlay}>
          <Loader />
        </div>
      ) : null} */}
      <Heading label="Performance Review" variant="heading1" customClasses="mx-4 my-2" />

      <Row className="g-0">
        <Col lg={7} className={PlanReviewStyles.leftSection}>
          <div className={PlanReviewStyles.previewSection}>
            <h2 className={Styles.mainTitle}>User Self-Assessment</h2>

            <div className={`${PlanReviewStyles.formPreview} ${PlanReviewStyles.surveyPreview}`}>
              {leftPaneLoading ? (
                <div style={{ padding: 16 }}>
                  <Skeleton height={20} width={220} style={{ marginBottom: 12 }} />
                  <Skeleton height={14} count={3} style={{ marginBottom: 8 }} />
                  <Skeleton height={420} style={{ marginTop: 12, borderRadius: 10 }} />
                </div>
              ) : null}

              {!leftPaneLoading && selectedSurveyJson ? (
                <SurveyReader
                  selectedSurvey={selectedSurveyJson}
                  data={initialUserSurveyData}
                  onSurveyReady={(survey) => {
                    surveyModelRef.current = survey;
                    survey.readOnly = hasSubmittedSelfAssessment;
                    survey.showCompletedPage = false;
                    setIsSurveyComplete(computeIsSurveyComplete(survey));
                    debugLog("SurveyReader ready", {
                      pageCount: survey.pages?.length,
                      questionCount:
                        typeof survey.getAllQuestions === "function"
                          ? survey.getAllQuestions().length
                          : undefined,
                      readOnly: hasSubmittedSelfAssessment,
                    });
                  }}
                  onValueChanged={(_, survey) => {
                    if (hasSubmittedSelfAssessment) return;
                    setIsSurveyComplete(computeIsSurveyComplete(survey));
                  }}
                  onComplete={async (data, survey) => {
                    const reviewId = activeReview?._id;
                    if (!reviewId) {
                      toast.error("Missing performance review id.");
                      return;
                    }

                    if (!survey) {
                      toast.error("Form is not ready yet.");
                      return;
                    }

                    if (hasSubmittedSelfAssessment) {
                      toast.info("This self-assessment has already been submitted.");
                      return;
                    }

                    const isValid = typeof survey.validate === "function" ? survey.validate() : true;
                    if (!isValid) return;

                    const defs = extractQuestionDefs(selectedSurveyJson);

                    const questions = defs
                      .map((def) => {
                        const value = data[def.name];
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
                        };
                      })
                      .filter(Boolean);

                    try {
                      await updatePerformanceReview(reviewId, {
                        status: "PENDING_ADMIN",
                        userReview: { questions },
                      });
                      resetStatus();
                      toast.success("Self-assessment submitted.");
                      navigate("/", { replace: true });
                    } catch {
                      // toast handled in slice
                    }
                  }}
                />
              ) : null}

              {!leftPaneLoading && !selectedSurveyJson ? (
                <div style={{ padding: 16, color: "var(--gray2)" }}>
                  Form template is not configured.
                </div>
              ) : null}
            </div>

            {/* Submit button commented out - now using SurveyReader's onComplete */}
            {/* <div className={Styles.submitRow}>
              <Button
                label="Submit"
                variant="filled"
                size="medium"
                isLoading={isUpdating}
                disable={isUpdating || surveyLoading || !selectedSurveyJson || !isSurveyComplete}
                onClick={async () => {
                  const reviewId = activeReview?._id;
                  if (!reviewId) {
                    toast.error("Missing performance review id.");
                    return;
                  }

                  const survey = surveyModelRef.current;
                  if (!survey) {
                    toast.error("Form is not ready yet.");
                    return;
                  }

                  const isValid = typeof survey.validate === "function" ? survey.validate() : true;
                  if (!isValid) return;

                  const defs = extractQuestionDefs(selectedSurveyJson);
                  const data = (survey.data || {}) as Record<string, any>;

                  const questions = defs
                    .map((def) => {
                      const value = data[def.name];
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
                      };
                    })
                    .filter(Boolean);

                  try {
                    await updatePerformanceReview(reviewId, {
                      status: "PENDING_ADMIN",
                      userReview: { questions },
                    });
                    setShowSuccessModal(true);
                    resetStatus();
                  } catch {
                    // toast handled in slice
                  }
                }}
              />
            </div> */}
          </div>
        </Col>

        <Col lg={5} className={PlanReviewStyles.rightSection}>
          <div className={Styles.sidePanel}>
            <div className={Styles.panelHeader}>
              <div className={Styles.panelTitle}>Personal Performance</div>
              <div className={Styles.panelSubTitle}>You can reference your progress and achievements here.</div>

              <div className={Styles.timeFrame}>
                <div className={Styles.timeFrameLabel}>Display Performance data within this time frame:</div>
                {rightPaneLoading ? (
                  <div style={{ paddingTop: 10 }}>
                    <Skeleton height={34} count={2} style={{ marginBottom: 10 }} />
                  </div>
                ) : (
                  <div className={Styles.timeFrameControls}>
                    <input className={Styles.timeField} type="text" value={reviewPeriod.startDateLabel} readOnly />
                    <input className={Styles.timeField} type="text" value={reviewPeriod.startTimeLabel} readOnly />
                    <span className={Styles.timeSeparator}>to</span>
                    <input className={Styles.timeField} type="text" value={reviewPeriod.endDateLabel} readOnly />
                    <input className={Styles.timeField} type="text" value={reviewPeriod.endTimeLabel} readOnly />
                    <input className={Styles.tzField} type="text" value="EST" readOnly />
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

            <div className={Styles.personalGoalsBlock}>
                {rightPaneLoading || goalsLoading ? (
                  <>
                    <Skeleton height={96} style={{ marginBottom: 12, borderRadius: 12 }} />
                    <Skeleton height={96} style={{ marginBottom: 12, borderRadius: 12 }} />
                    <Skeleton height={96} style={{ borderRadius: 12 }} />
                  </>
                ) : goalAll?.length ? (
                  goalAll.map( ( elem: { _id: string; title: string; description: string; percentage: number; dueDate: string; type: string; status?: string; }, index: number ) => (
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
            </div>
          </div>
        </Col>
      </Row>

      <Modal
        show={showSuccessModal}
        onHide={handleCloseSuccessModal}
        centered
      >
        <Modal.Body>
          <div style={{ padding: 8 }}>
            <h3 className="text-center" style={{ marginBottom: 8 }}>
              Self-Assessment Submitted!
            </h3>
            <div className="text-center" style={{ color: "var(--gray2)" }}>
              Your responses have been sent to your supervisor.
            </div>
            <div className="d-flex justify-content-center mt-3">
              <Button
                label="Close"
                variant="filled"
                size="medium"
                onClick={handleCloseSuccessModal}
              />
            </div>
          </div>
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
