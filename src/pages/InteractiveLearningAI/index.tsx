import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskType, VoiceEmotion } from "@heygen/streaming-avatar";
import { createClient, DeepgramClient, LiveClient, LiveTranscriptionEvent, LiveTranscriptionEvents } from "@deepgram/sdk";
import TitleAndShare from "./TitleAndShare";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import QuestionOverlay from "./components/QuestionOverlay";
import instance from "src/Services/http.service";
import Loading from "src/components/Loading";
import { toast } from "react-toastify";
import { useSearchParams } from "react-router-dom";
import { useCourse } from "src/hooks/form/useCourse";
import SocketService from "src/Services/socket.service";
import { LessonOverlayEntry } from "./components/LessonOverlay";
import EquationViewer from "./components/EquationViewer";
import { useAuth } from "src/hooks/useAuth";
import { ServerlessSharedLearningAi } from "src/Services/httpServerless.service";
import 'katex/dist/katex.min.css';

const SPEAK_COOLDOWN_MS = 700;
const FINAL_TRANSCRIPT_DEBOUNCE_MS = 700;
const TARGET_SAMPLE_RATE = 16000;

const downsampleBuffer = (input: Float32Array, inputSampleRate: number, targetSampleRate: number): Float32Array => {
  if (!inputSampleRate || !targetSampleRate || inputSampleRate <= targetSampleRate) {
    return input;
  }

  const sampleRateRatio = inputSampleRate / targetSampleRate;
  const newLength = Math.round(input.length / sampleRateRatio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetInput = 0;

  while (offsetResult < newLength) {
    const nextOffsetInput = Math.round((offsetResult + 1) * sampleRateRatio);
    let accum = 0;
    let count = 0;
    for (let i = offsetInput; i < nextOffsetInput && i < input.length; i += 1) {
      accum += input[i];
      count += 1;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult += 1;
    offsetInput = nextOffsetInput;
  }
  return result;
};

const floatTo16BitPCM = (input: Float32Array): ArrayBuffer => {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  input.forEach((sample, index) => {
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(index * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  });
  return buffer;
};

type LessonProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'PASSED' | 'SKIPPED';

type QuizQuestion = {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
};

type OverlaySocketEvent = {
  messageId: string;
  type: 'summary' | 'equation';
  summaryText?: string;
  equations?: { latex: string; context?: string | null }[];
  createdAt: string;
  businessId?: string;
  userId?: string;
  courseId?: string;
  lessonId?: string;
  conversationId?: string;
};

type OverlayStateEntry = LessonOverlayEntry & {
  messageId: string;
};

type ConversationMessage = {
  messageId: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  createdAt: string | null;
};

type ReactionState = {
  likes: number;
  dislikes: number;
  viewers: number;
  userExpression: 'LIKE' | 'DISLIKE' | null;
  loading: boolean;
};

const InteractiveLearningAI = () => {

  const [param] = useSearchParams();
  const courseId = param.get("id");

  const {CreateNotes, store: { course, status } } = useCourse(courseId);
  const { user } = useAuth();
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const previousLessonIdRef = useRef<string | null>(null);

  const userId = useMemo(() => (user?._id ? String(user._id) : null), [user]);

  const learnerName = useMemo(() => {
    if (!user) return null;
    const first = (user as any)?.firstName || (user as any)?.first_name;
    const last = (user as any)?.lastName || (user as any)?.last_name;
    if (first && last) return `${first} ${last}`.trim();
    return first || (user as any)?.name || (user as any)?.fullName || null;
  }, [user]);

  const lessons = useMemo(() => (
    Array.isArray((course as any)?.lessons) ? (course as any).lessons : []
  ), [course]);

  const currentLesson = useMemo(() => (
    lessons[selectedLessonIndex] as any
  ), [lessons, selectedLessonIndex]);

  const extractLessonId = useCallback((lesson: any): string | null => {
    if (!lesson) return null;
    if (lesson._id) return String(lesson._id);
    if (lesson.id) return String(lesson.id);
    if (lesson.lessonId) return String(lesson.lessonId);
    return null;
  }, []);

  const getLessonIdAtIndex = useCallback((index: number): string | null => {
    if (index < 0 || index >= lessons.length) return null;
    return extractLessonId(lessons[index]);
  }, [lessons, extractLessonId]);

  const getLessonTitleAtIndex = useCallback((index: number): string => {
    const defaultTitle = `Lesson ${index + 1}`;
    if (index < 0 || index >= lessons.length) return defaultTitle;
    const rawTitle = lessons[index]?.title;
    return typeof rawTitle === 'string' && rawTitle.trim().length ? rawTitle.trim() : defaultTitle;
  }, [lessons]);


  const [lessonProgress, setLessonProgress] = useState<Record<string, LessonProgressStatus>>({});
  const [progressLoadedCourseId, setProgressLoadedCourseId] = useState<string | null>(null);
  
    const getLessonStatus = useCallback((lessonId: string | null | undefined): LessonProgressStatus => {
    if (!lessonId) return 'NOT_STARTED';
    return lessonProgress[lessonId] ?? 'NOT_STARTED';
  }, [lessonProgress]);

  const findBlockingLessonIndex = useCallback((targetIndex: number): number | null => {
    if (!lessons.length) return null;
    const cappedTarget = Math.max(0, Math.min(targetIndex, lessons.length - 1));
    for (let index = 0; index < cappedTarget; index += 1) {
      const lessonId = getLessonIdAtIndex(index);
      if (!lessonId) {
        return index;
      }
      const status = getLessonStatus(lessonId);
      if (status !== 'PASSED' && status !== 'SKIPPED') {
        return index;
      }
    }
    return null;
  }, [lessons, getLessonIdAtIndex, getLessonStatus]);

  useEffect(() => {
    if (!lessons.length && selectedLessonIndex !== 0) {
      setSelectedLessonIndex(0);
    } else if (lessons.length && selectedLessonIndex >= lessons.length) {
      setSelectedLessonIndex(lessons.length - 1);
    }
  }, [lessons, selectedLessonIndex]);
  const [pendingLessonIndex, setPendingLessonIndex] = useState<number | null>(null);
  const [quizVisible, setQuizVisible] = useState(false);
  const [quizExpanded, setQuizExpanded] = useState(false);
  const [quizLessonId, setQuizLessonId] = useState<string | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizActiveIndex, setQuizActiveIndex] = useState(0);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [quizMessage, setQuizMessage] = useState<string | null>(null);
  const [quizAttempts, setQuizAttempts] = useState<number | undefined>(undefined);
  const [progressRefreshKey, setProgressRefreshKey] = useState(0);
  const [quizSummary, setQuizSummary] = useState<{ total: number; correct: number; incorrect: number } | null>(null);
  const [quizPendingQuestions, setQuizPendingQuestions] = useState(0);
  const [quizDecision, setQuizDecision] = useState<{
    visible: boolean;
    lessonId: string | null;
    targetIndex: number | null;
    blockingIndex: number | null;
  }>({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
  const [quizSkipLoading, setQuizSkipLoading] = useState(false);

  const [transcriptMessages, setTranscriptMessages] = useState<ConversationMessage[]>([]);
  const [transcriptLoading, setTranscriptLoading] = useState(false);





  const defaultReactionState: ReactionState = useMemo(() => ({
    likes: 0,
    dislikes: 0,
    viewers: 0,
    userExpression: null,
    loading: false,
  }), []);

  const [lessonReactions, setLessonReactions] = useState<Record<string, ReactionState>>({});
  const [reactionState, setReactionState] = useState<ReactionState>(defaultReactionState);
  const [reactionUpdating, setReactionUpdating] = useState(false);
  const previousReactionRef = useRef<{ lessonId: string; state: ReactionState } | null>(null);

  const [overlayEntries, setOverlayEntries] = useState<OverlayStateEntry[]>([]);
  const [overlayLatestKey, setOverlayLatestKey] = useState<string | null>(null);
  const equationImageCacheRef = useRef<Map<string, string | null>>(new Map());
  const lessonViewRecordedRef = useRef<Set<string>>(new Set());
  const hydratedLessonReactionsRef = useRef<Set<string>>(new Set());
  const [equationViewer, setEquationViewer] = useState<{
    entryKey: string;
    title: string;
    equations: { latex: string; context?: string; imageUrl?: string | null }[];
  } | null>(null);
  const [equationViewerLoading, setEquationViewerLoading] = useState(false);
  const [equationViewerExpanded, setEquationViewerExpanded] = useState(false);

  const effectiveCourseId = useMemo(() => {
    if ((course as any)?._id) return String((course as any)._id);
    return courseId;
  }, [course, courseId]);

  const currentLessonId = useMemo(() => {
    if (currentLesson?._id) return String(currentLesson._id);
    if (currentLesson?.id) return String(currentLesson.id);
    if (currentLesson?.lessonId) return String(currentLesson.lessonId);
    return null;
  }, [currentLesson]);

  const normalizeQuizQuestions = useCallback((items: any[]): QuizQuestion[] =>
    items
      .map((item) => {
        const prompt = typeof item?.prompt === "string" ? item.prompt.trim() : "";
        const id = item?.id ? String(item.id) : item?._id ? String(item._id) : "";
        const optionsArray = Array.isArray(item?.options) ? item.options : [];
        const options = optionsArray
          .map((opt: any) => {
            const optionId = opt?.id ? String(opt.id) : opt?.optionId ? String(opt.optionId) : "";
            const label = typeof opt?.label === "string" ? opt.label : typeof opt === "string" ? opt : "";
            if (!optionId || !label) return null;
            return { id: optionId, label };
          })
          .filter(Boolean) as { id: string; label: string }[];

        if (!id || !prompt || options.length === 0) return null;
        return { id, prompt, options };
      })
      .filter(Boolean) as QuizQuestion[]
    , []);

  const getEquationImage = useCallback(async (latex: string): Promise<string | null> => {
    const trimmed = typeof latex === 'string' ? latex.trim() : '';
    if (!trimmed) return null;

    if (equationImageCacheRef.current.has(trimmed)) {
      return equationImageCacheRef.current.get(trimmed) ?? null;
    }

    try {
      const response = await instance.post('/tutor-ai/image-clone', { query: trimmed }, {
        responseType: 'blob',
      });

      const blob: Blob | undefined = response?.data;
      if (!blob) {
        equationImageCacheRef.current.set(trimmed, null);
        return null;
      }

      const url = URL.createObjectURL(blob);
      equationImageCacheRef.current.set(trimmed, url);
      return url;
    } catch (error) {
      console.error('Failed to fetch equation image', error);
      equationImageCacheRef.current.set(trimmed, null);
      return null;
    }
  }, []);

  const loadLessonProgress = useCallback(async () => {
    if (!effectiveCourseId) {
      setProgressLoadedCourseId(null);
      return;
    }
    try {
      const response = await ServerlessSharedLearningAi.get("/learning-ai/progress/status", {
        params: { courseId: effectiveCourseId },
      });
      const payload = response?.data?.data ?? [];
      const map: Record<string, LessonProgressStatus> = {};
      payload.forEach((item: any) => {
        if (item?.lessonId && item?.status) {
          map[String(item.lessonId)] = item.status as LessonProgressStatus;
        }
      });
      setLessonProgress(map);
    } catch (error) {
      console.error('Failed to load lesson progress', error);
    } finally {
      setProgressLoadedCourseId(effectiveCourseId);
    }
  }, [effectiveCourseId]);

  useEffect(() => {
    void loadLessonProgress();
  }, [loadLessonProgress]);

  const hasResumedForCourseRef = useRef<string | null>(null);

  useEffect(() => {
    if (progressLoadedCourseId !== effectiveCourseId) {
      setProgressLoadedCourseId(null);
    }
  }, [effectiveCourseId, progressLoadedCourseId]);

  useEffect(() => {
    if (progressLoadedCourseId !== effectiveCourseId || !lessons.length || hasResumedForCourseRef.current === effectiveCourseId) return;

    let resumeIndex = 0;
    const lessonIdFromUrl = param.get("lesson");
    
    if (lessonIdFromUrl) {
      const foundIndex = lessons.findIndex((l: any) => extractLessonId(l) === lessonIdFromUrl);
      if (foundIndex !== -1) {
        resumeIndex = foundIndex;
      }
    } else {
      for (let i = 0; i < lessons.length; i++) {
         const lessonId = extractLessonId(lessons[i]);
         if (!lessonId) break;
         const status = lessonProgress[lessonId] ?? 'NOT_STARTED';
         if (status !== 'PASSED' && status !== 'SKIPPED') {
             resumeIndex = i;
             break;
         }
         if (i === lessons.length - 1) {
             resumeIndex = i;
         }
      }
    }

    if (resumeIndex !== selectedLessonIndex) {
        setSelectedLessonIndex(resumeIndex);
    }
    hasResumedForCourseRef.current = effectiveCourseId;
  }, [progressLoadedCourseId, lessons, lessonProgress, extractLessonId, selectedLessonIndex, effectiveCourseId, param]);

  useEffect(() => {
    SocketService.connect();
  }, []);

  useEffect(() => {
    setOverlayEntries([]);
    setOverlayLatestKey(null);
    setEquationViewer(null);
    setEquationViewerLoading(false);
    equationImageCacheRef.current.forEach((url) => {
      if (url) {
        try {
          URL.revokeObjectURL(url);
        } catch { }
      }
    });
    equationImageCacheRef.current.clear();
  }, [effectiveCourseId, currentLessonId]);

  const conversationContext = useMemo(() => {
    const resolvedCourseId = effectiveCourseId ?? (course as any)?._id ?? null;

    if (!resolvedCourseId || !currentLesson?._id) {
      return null;
    }

    const systemPrompt = (currentLesson?.system_prompt ?? currentLesson?.systemPrompt ?? (course as any)?.prompt ?? '').trim();

    if (!systemPrompt) {
      return null;
    }

    return {
      courseId: resolvedCourseId,
      lessonId: currentLesson._id as string,
      lessonTitle: currentLesson?.title ?? '',
      systemPrompt,
    };
  }, [effectiveCourseId, course, currentLesson]);

  const conversationSystemPrompt = useMemo(() => {
    if (!conversationContext?.systemPrompt?.trim()) {
      return conversationContext?.systemPrompt ?? '';
    }

    const supplements: string[] = [];
    const basePrompt = conversationContext.systemPrompt.trim();

    if (learnerName) {
      supplements.push(
        `The learner's name is ${learnerName}. Offer a warm greeting with their name when starting the session, but avoid repeating their name in every reply unless it adds clarity or you are closing the conversation.`
      );
    } else {
      supplements.push(
        'After the initial greeting, respond directly without repeating salutations in every message unless it serves the learner.'
      );
    }

    supplements.push(
      'Focus on building upon the most recent learner question or comment. Skip redundant greetings and keep continuity across turns.'
    );

    return [basePrompt, ...supplements].join('\n\n');
  }, [conversationContext, learnerName]);

  const normalizeTranscriptMessages = useCallback((items: unknown): ConversationMessage[] => {
    if (!Array.isArray(items)) return [];

    const mapped = items
      .map((rawItem, index) => {
        if (!rawItem || typeof rawItem !== 'object') {
          return null;
        }

        const item = rawItem as {
          role?: unknown;
          content?: unknown;
          createdAt?: unknown;
          messageId?: unknown;
        };

        const role = item.role;
        if (role !== 'system' && role !== 'user' && role !== 'assistant') {
          return null;
        }

        const content = typeof item.content === 'string' ? item.content : '';
        if (!content) {
          return null;
        }

        const rawCreated = item.createdAt;
        let createdAt: string | null = null;
        if (rawCreated instanceof Date) {
          createdAt = rawCreated.toISOString();
        } else if (typeof rawCreated === 'string') {
          const parsed = new Date(rawCreated);
          if (!Number.isNaN(parsed.getTime())) {
            createdAt = parsed.toISOString();
          }
        }

        const messageId = typeof item.messageId === 'string'
          ? item.messageId
          : `${role}-${index}`;

        return {
          messageId,
          role,
          content,
          createdAt,
        } satisfies ConversationMessage;
      })
      .filter((message): message is ConversationMessage => Boolean(message));

    return mapped.sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (aTime === bTime) {
        return a.messageId.localeCompare(b.messageId);
      }
      return aTime - bTime;
    });
  }, []);

  const applyTranscriptMessages = useCallback((items: unknown) => {
    setTranscriptMessages(normalizeTranscriptMessages(items));
  }, [normalizeTranscriptMessages]);

  const resolveAssistantMessage = useCallback((payload: unknown): string => {
    if (!payload || typeof payload !== 'object') {
      return '';
    }

    const container = payload as { response?: unknown };
    const rawResponse = container.response;

    if (typeof rawResponse === 'string') {
      return rawResponse;
    }

    if (rawResponse && typeof rawResponse === 'object') {
      const responseObject = rawResponse as { content?: unknown };
      if (typeof responseObject.content === 'string') {
        return responseObject.content;
      }
    }

    return '';
  }, []);

  const loadConversationTranscript = useCallback(async () => {
    if (!conversationContext) {
      setTranscriptMessages([]);
      return;
    }

    setTranscriptLoading(true);
    try {
      const response = await ServerlessSharedLearningAi.get('/learning-ai/conversation/history', {
        params: {
          courseId: conversationContext.courseId,
          lessonId: conversationContext.lessonId,
        },
      });

      const payload = response?.data?.data as unknown;
      let messages: unknown = [];

      if (payload && typeof payload === 'object' && 'messages' in payload) {
        messages = (payload as { messages?: unknown }).messages ?? [];
      }

      applyTranscriptMessages(messages);
    } catch (error) {
      console.error('Failed to load conversation transcript', error);
      setTranscriptMessages([]);
    } finally {
      setTranscriptLoading(false);
    }
  }, [conversationContext, applyTranscriptMessages]);

  const handleTranscriptRefresh = useCallback(() => {
    void loadConversationTranscript();
  }, [loadConversationTranscript]);

  const coerceCount = (input: unknown): number | null => {
    if (typeof input === 'number' && Number.isFinite(input)) {
      return input;
    }
    if (typeof input === 'string') {
      const parsed = Number.parseFloat(input);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
    return null;
  };

  const resolveCount = (...sources: unknown[]): number => {
    for (const source of sources) {
      const parsed = coerceCount(source);
      if (parsed !== null) {
        return parsed;
      }
    }
    return 0;
  };

  const getLessonReactionSnapshot = useCallback((lesson: any): ReactionState => {
    const likes = resolveCount(
      lesson?.likeCount,
      lesson?.likesCount,
      Array.isArray(lesson?.mostLike) ? lesson.mostLike.length : null,
    );

    const dislikes = resolveCount(
      lesson?.dislikeCount,
      lesson?.dislikesCount,
      Array.isArray(lesson?.disLike) ? lesson.disLike.length : null,
    );

    const viewers = resolveCount(
      lesson?.viewCount,
      Array.isArray(lesson?.viewers) ? lesson.viewers.length : null,
    );

    let userExpression: ReactionState['userExpression'] = null;
    const lessonExpression = typeof lesson?.userExpression === 'string'
      ? lesson.userExpression.toUpperCase()
      : null;

    if (lessonExpression === 'LIKE' || lessonExpression === 'DISLIKE') {
      userExpression = lessonExpression;
    } else if (userId) {
      if (Array.isArray(lesson?.mostLike) && lesson.mostLike.some((id: any) => String(id) === userId)) {
        userExpression = 'LIKE';
      } else if (Array.isArray(lesson?.disLike) && lesson.disLike.some((id: any) => String(id) === userId)) {
        userExpression = 'DISLIKE';
      }
    }

    return {
      likes,
      dislikes,
      viewers,
      userExpression,
      loading: false,
    };
  }, [userId]);

  const fetchLessonMetrics = useCallback(async (lessonId: string) => {
    try {
      const response = await instance.get(`/lesson/${lessonId}`);
      const lessonDoc = response?.data?.data;
      if (!lessonDoc || typeof lessonDoc !== 'object') {
        return null;
      }

      return {
        likes: resolveCount((lessonDoc as any).likeCount, (lessonDoc as any).likesCount),
        dislikes: resolveCount((lessonDoc as any).dislikeCount, (lessonDoc as any).dislikesCount),
        viewers: resolveCount((lessonDoc as any).viewCount),
      };
    } catch (error) {
      console.error('Failed to fetch lesson metrics', error);
      return null;
    }
  }, []);

  const fetchUserExpressionForLesson = useCallback(async (lessonId: string): Promise<ReactionState['userExpression']> => {
    if (!userId) return null;
    try {
      const response = await instance.get('/lesson-expression', {
        params: { lessonId, page: 1, limit: 200 },
      });

      const items = Array.isArray(response?.data?.data?.items)
        ? response.data.data.items
        : [];

      const currentExpression = items.find((item: any) => {
        const createdBy = item?.createdBy?._id ?? item?.createdBy;
        return createdBy && String(createdBy) === userId;
      });

      const expr = typeof currentExpression?.expression === 'string'
        ? currentExpression.expression.toUpperCase()
        : null;

      if (expr === 'LIKE' || expr === 'DISLIKE') {
        return expr;
      }
      return null;
    } catch (error) {
      console.error('Failed to fetch lesson expression', error);
      return null;
    }
  }, [userId]);

  const hasUserViewedLesson = useCallback(async (lessonId: string): Promise<boolean> => {
    if (!userId) return false;
    try {
      const response = await instance.get('/lesson-view', {
        params: { lessonId, page: 1, limit: 200 },
      });

      const items = Array.isArray(response?.data?.data?.items)
        ? response.data.data.items
        : [];

      return items.some((item: any) => {
        const createdBy = item?.createdBy?._id ?? item?.createdBy;
        return createdBy && String(createdBy) === userId;
      });
    } catch (error) {
      console.error('Failed to verify lesson view record', error);
      return false;
    }
  }, [userId]);

  const syncLessonReactionsFromServer = useCallback(async (
    lessonId: string,
    options?: { userExpression?: ReactionState['userExpression']; skipExpressionFetch?: boolean },
  ) => {
    if (!lessonId) return;

    const metrics = await fetchLessonMetrics(lessonId);
    let expression: ReactionState['userExpression'] | undefined = options?.userExpression;

    if (typeof expression === 'undefined' && !options?.skipExpressionFetch) {
      expression = await fetchUserExpressionForLesson(lessonId);
    }

    setLessonReactions((prev) => {
      const previous = prev[lessonId] ?? defaultReactionState;

      return {
        ...prev,
        [lessonId]: {
          likes: metrics?.likes ?? previous.likes,
          dislikes: metrics?.dislikes ?? previous.dislikes,
          viewers: metrics?.viewers ?? previous.viewers,
          userExpression: typeof expression === 'undefined' ? previous.userExpression : expression,
          loading: false,
        },
      };
    });

    hydratedLessonReactionsRef.current.add(lessonId);
  }, [defaultReactionState, fetchLessonMetrics, fetchUserExpressionForLesson]);

  const persistLessonExpression = useCallback(async (expression: 'LIKE' | 'DISLIKE'): Promise<ReactionState['userExpression'] | null> => {
    if (!effectiveCourseId || !currentLessonId) {
      return null;
    }

    const payload = {
      courseId: effectiveCourseId,
      lessonId: currentLessonId,
      expression,
    };

    const response = await instance.post('/lesson-expression', payload);
    const status = typeof response?.data?.data?.status === 'string'
      ? response.data.data.status.toUpperCase()
      : null;

    if (status === 'LIKE' || status === 'DISLIKE') {
      return status;
    }

    return null;
  }, [effectiveCourseId, currentLessonId]);

  const recordLessonView = useCallback(async (lessonId: string | null) => {
    if (!lessonId || !effectiveCourseId) return;
    if (lessonViewRecordedRef.current.has(lessonId)) return;

    if (await hasUserViewedLesson(lessonId)) {
      lessonViewRecordedRef.current.add(lessonId);
      return;
    }

    lessonViewRecordedRef.current.add(lessonId);
    try {
      await instance.post('/lesson-view', {
        courseId: effectiveCourseId,
        lessonId,
      });
      await syncLessonReactionsFromServer(lessonId, { skipExpressionFetch: true });
    } catch (error) {
      lessonViewRecordedRef.current.delete(lessonId);
      console.error('Failed to record lesson view', error);
    }
  }, [effectiveCourseId, hasUserViewedLesson, syncLessonReactionsFromServer]);

  useEffect(() => {
    if (!Array.isArray(lessons)) return;
    setLessonReactions((prev) => {
      const next: Record<string, ReactionState> = { ...prev };
      lessons.forEach((lesson, index) => {
        const lessonIdentifier = lesson?._id ?? lesson?.id ?? lesson?.lessonId ?? index;
        if (!lessonIdentifier) return;
        const lessonId = String(lessonIdentifier);
        next[lessonId] = getLessonReactionSnapshot(lesson);
      });
      return next;
    });
  }, [lessons, getLessonReactionSnapshot]);

  useEffect(() => {
    if (!currentLessonId) {
      setReactionState(defaultReactionState);
      return;
    }

    const snapshot = lessonReactions[currentLessonId];
    if (snapshot) {
      setReactionState(snapshot);
    } else if (currentLesson) {
      setReactionState(getLessonReactionSnapshot(currentLesson));
    } else {
      setReactionState(defaultReactionState);
    }
  }, [currentLessonId, lessonReactions, currentLesson, getLessonReactionSnapshot, defaultReactionState]);

  useEffect(() => {
    if (!currentLessonId) return;
    if (reactionUpdating) return;
    if (!hydratedLessonReactionsRef.current.has(currentLessonId)) {
      hydratedLessonReactionsRef.current.add(currentLessonId);
      void syncLessonReactionsFromServer(currentLessonId);
    }
  }, [currentLessonId, reactionUpdating, syncLessonReactionsFromServer]);

  const applyOptimisticReaction = useCallback((target: 'LIKE' | 'DISLIKE') => {
    if (!currentLessonId) return;

    setLessonReactions((prev) => {
      const current = prev[currentLessonId] ?? reactionState;
      previousReactionRef.current = { lessonId: currentLessonId, state: current };

      let likes = current.likes;
      let dislikes = current.dislikes;
      let userExpression = current.userExpression;

      if (target === 'LIKE') {
        if (userExpression === 'LIKE') {
          likes = Math.max(0, likes - 1);
          userExpression = null;
        } else {
          likes = likes + 1;
          if (userExpression === 'DISLIKE') {
            dislikes = Math.max(0, dislikes - 1);
          }
          userExpression = 'LIKE';
        }
      } else {
        if (userExpression === 'DISLIKE') {
          dislikes = Math.max(0, dislikes - 1);
          userExpression = null;
        } else {
          dislikes = dislikes + 1;
          if (userExpression === 'LIKE') {
            likes = Math.max(0, likes - 1);
          }
          userExpression = 'DISLIKE';
        }
      }

      return {
        ...prev,
        [currentLessonId]: {
          likes,
          dislikes,
          viewers: current.viewers,
          userExpression,
          loading: false,
        },
      };
    });
  }, [currentLessonId, reactionState]);

  const revertReactionState = useCallback(() => {
    if (!previousReactionRef.current) return;
    const snapshot = previousReactionRef.current;
    setLessonReactions((prev) => ({
      ...prev,
      [snapshot.lessonId]: snapshot.state,
    }));
    previousReactionRef.current = null;
  }, []);

  useEffect(() => {
    if (!conversationContext) {
      setTranscriptMessages([]);
      return;
    }

    setTranscriptMessages([]);
    void loadConversationTranscript();
  }, [conversationContext, loadConversationTranscript]);

  const openQuizForLesson = useCallback(async (lessonId: string, targetIndex: number, blockingIndex: number | null = null) => {
    if (!effectiveCourseId) {
      toast.error('Course information unavailable.');
      return;
    }

    setQuizDecision({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
    setPendingLessonIndex(targetIndex);
    setQuizLessonId(lessonId);
    setQuizVisible(true);
    setQuizExpanded(false);
    setQuizActiveIndex(0);
    setQuizAnswers({});
    setQuizQuestions([]);
    setQuizSummary(null);
    setQuizPendingQuestions(0);
    const initialMessage = blockingIndex != null
      ? (blockingIndex === targetIndex
        ? `Complete the quiz for ${getLessonTitleAtIndex(blockingIndex)} to keep progressing.`
        : `Complete the quiz for ${getLessonTitleAtIndex(blockingIndex)} to unlock ${getLessonTitleAtIndex(targetIndex)}.`)
      : null;
    setQuizMessage(initialMessage);
    setQuizAttempts(undefined);
    setQuizLoading(true);

    void recordLessonView(lessonId);

    try {
      const response = await ServerlessSharedLearningAi.post("/learning-ai/progress/questions", {
        courseId: effectiveCourseId,
        lessonId,
      });
      const payload = response?.data?.data;
      if (!payload) {
        throw new Error('Invalid response');
      }

      setLessonProgress((prev) => ({ ...prev, [lessonId]: payload.status as LessonProgressStatus }));
      setProgressRefreshKey((prev) => prev + 1);
      setQuizAttempts(payload.attempts);
      setQuizSummary(payload.summary ?? null);
      setQuizPendingQuestions(typeof payload.pendingQuestions === 'number' ? payload.pendingQuestions : 0);

      if (payload.passed) {
        setQuizVisible(false);
        setQuizLessonId(null);
        setPendingLessonIndex(null);
        setQuizLoading(false);
        setSelectedLessonIndex(targetIndex);
        toast.success('Lesson unlocked!');
        void loadLessonProgress();
        return;
      }

      const normalized = normalizeQuizQuestions(payload.questions ?? []);
      setQuizQuestions(normalized);
      if (!normalized.length) {
        setQuizMessage('Questions are not available at the moment. Please try again.');
      } else if (payload.status === 'SKIPPED') {
        setQuizMessage('You skipped this quiz earlier. Complete the remaining questions whenever you are ready.');
      }
    } catch (error: any) {
      console.error('Failed to fetch quiz questions', error);
      setQuizMessage(error?.response?.data?.message ?? 'Failed to load questions. Please try again.');
    } finally {
      setQuizLoading(false);
    }
  }, [effectiveCourseId, normalizeQuizQuestions, loadLessonProgress, getLessonTitleAtIndex, recordLessonView]);

  const handleLessonLike = useCallback(async () => {
    if (!effectiveCourseId || !currentLessonId || reactionUpdating) return;

    setReactionUpdating(true);
    applyOptimisticReaction('LIKE');
    try {
      const status = await persistLessonExpression('LIKE');
      previousReactionRef.current = null;
      const finalExpression = status ?? null;
      await syncLessonReactionsFromServer(currentLessonId, { userExpression: finalExpression });
    } catch (error: any) {
      console.error('Failed to update like preference', error);
      revertReactionState();
      toast.error(error?.response?.data?.message ?? 'Failed to update like preference');
    } finally {
      setReactionUpdating(false);
    }
  }, [effectiveCourseId, currentLessonId, reactionUpdating, applyOptimisticReaction, revertReactionState, persistLessonExpression, syncLessonReactionsFromServer]);

  const handleLessonDislike = useCallback(async () => {
    if (!effectiveCourseId || !currentLessonId || reactionUpdating) return;

    setReactionUpdating(true);
    applyOptimisticReaction('DISLIKE');
    try {
      const status = await persistLessonExpression('DISLIKE');
      previousReactionRef.current = null;
      const finalExpression = status ?? null;
      await syncLessonReactionsFromServer(currentLessonId, { userExpression: finalExpression });
    } catch (error: any) {
      console.error('Failed to update dislike preference', error);
      revertReactionState();
      toast.error(error?.response?.data?.message ?? 'Failed to update dislike preference');
    } finally {
      setReactionUpdating(false);
    }
  }, [effectiveCourseId, currentLessonId, reactionUpdating, applyOptimisticReaction, revertReactionState, persistLessonExpression, syncLessonReactionsFromServer]);

  const buildOverlayEntry = useCallback(async (input: any): Promise<OverlayStateEntry | null> => {
    const rawMessageId = input?.messageId ?? input?.id ?? input?.uuid;
    const messageId = rawMessageId ? String(rawMessageId) : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    const normalizedType = String(input?.type ?? '').toLowerCase();
    if (normalizedType !== 'summary' && normalizedType !== 'equation') {
      return null;
    }

    const createdAt = input?.createdAt ? new Date(input.createdAt).toISOString() : new Date().toISOString();
    const key = `${messageId}:${normalizedType}`;

    if (normalizedType === 'summary') {
      const summaryText = typeof input?.summaryText === 'string' ? input.summaryText.trim() : '';
      if (!summaryText) return null;
      return {
        key,
        type: 'summary',
        createdAt,
        summaryText,
        messageId,
      };
    }

    const equationItems = Array.isArray(input?.equations) ? input.equations : [];
    if (!equationItems.length) return null;

    const filtered = equationItems
      .map((eq: any) => {
        const latex = typeof eq?.latex === 'string' ? eq.latex.trim() : '';
        if (!latex) return null;
        const context = typeof eq?.context === 'string' ? eq.context.trim() : undefined;
        return {
          latex,
          context,
          imageUrl: undefined,
        };
      })
      .filter(Boolean) as {
        latex: string;
        context?: string;
        imageUrl?: string | null;
      }[];

    if (!filtered.length) return null;

    return {
      key,
      type: 'equation',
      createdAt,
      equations: filtered,
      messageId,
    };
  }, []);

  const applyOverlayEntry = useCallback((entry: OverlayStateEntry) => {
    setOverlayEntries((prev) => {
      const next = prev.filter((item) => item.key !== entry.key);
      next.push(entry);
      next.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      return next;
    });
    setOverlayLatestKey(entry.key);
    setEquationViewer((prev) => {
      if (!prev || prev.entryKey !== entry.key) return prev;
      if (!entry.equations) return prev;
      return {
        ...prev,
        equations: entry.equations.map((eq) => ({
          latex: eq.latex,
          context: eq.context,
          imageUrl: eq.imageUrl ?? null,
        })),
      };
    });
    setEquationViewerExpanded((prevExpanded) => (prevExpanded ? prevExpanded : false));
  }, []);

  const loadOverlayHistory = useCallback(async () => {
    if (!effectiveCourseId || !currentLessonId) {
      setOverlayEntries([]);
      setOverlayLatestKey(null);
      return;
    }

    try {
      const response = await ServerlessSharedLearningAi.get('/learning-ai/overlay/history', {
        params: { courseId: effectiveCourseId, lessonId: currentLessonId },
      });

      const payload = response?.data?.data ?? {};
      const historyItems: any[] = Array.isArray(payload?.history) ? payload.history : [];

      const mapped: OverlayStateEntry[] = [];
      for (const item of historyItems) {
        const entry = await buildOverlayEntry({
          ...item,
          type: String(item?.type ?? '').toLowerCase(),
        });
        if (entry) mapped.push(entry);
      }

      mapped.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

      setOverlayEntries(mapped);
      setOverlayLatestKey(mapped.length ? mapped[mapped.length - 1].key : null);
    } catch (error) {
      console.error('Failed to load overlay history', error);
    }
  }, [effectiveCourseId, currentLessonId, buildOverlayEntry]);

  const handleOverlaySocketEvent = useCallback((payload: OverlaySocketEvent | undefined) => {
    if (!payload || !currentLessonId) return;
    if (effectiveCourseId && payload.courseId && payload.courseId !== effectiveCourseId) return;
    if (payload.lessonId && payload.lessonId !== currentLessonId) return;

    const normalized = {
      ...payload,
      type: String(payload.type ?? '').toLowerCase(),
    };

    (async () => {
      const entry = await buildOverlayEntry(normalized);
      if (entry) {
        applyOverlayEntry(entry);
      }
    })().catch((error) => {
      console.error('Failed to process overlay socket event', error);
    });
  }, [effectiveCourseId, currentLessonId, buildOverlayEntry, applyOverlayEntry]);

  const handleEquationViewerOpen = useCallback(async (entry: OverlayStateEntry) => {
    if (!entry.equations?.length) return;

    const viewerTitle = conversationContext?.lessonTitle
      ? `${conversationContext.lessonTitle} – Equation`
      : 'Equation Details';

    setEquationViewer({
      entryKey: entry.key,
      title: viewerTitle,
      equations: entry.equations.map((eq) => ({
        latex: eq.latex,
        context: eq.context,
        imageUrl: eq.imageUrl ?? null,
      })),
    });
    setEquationViewerLoading(true);
    setEquationViewerExpanded(false);

    try {
      const resolved = await Promise.all(
        entry.equations.map(async (eq) => ({
          latex: eq.latex,
          context: eq.context,
          imageUrl: eq.imageUrl ?? (await getEquationImage(eq.latex)),
        }))
      );

      setEquationViewer({
        entryKey: entry.key,
        title: viewerTitle,
        equations: resolved,
      });
    } catch (error) {
      console.error('Failed to load equation images', error);
      setEquationViewer((prev) =>
        prev
          ? {
            ...prev,
            equations: entry.equations.map((eq) => ({
              latex: eq.latex,
              context: eq.context,
              imageUrl: null,
            })),
          }
          : prev
      );
    } finally {
      setEquationViewerLoading(false);
    }
  }, [conversationContext?.lessonTitle, getEquationImage]);

  const handleEquationViewerClose = useCallback(() => {
    setEquationViewer(null);
    setEquationViewerLoading(false);
    setEquationViewerExpanded(false);
  }, []);

  const handleEquationViewerToggle = useCallback(() => {
    setEquationViewerExpanded((prev) => !prev);
  }, []);

  useEffect(() => {
    const listener = (payload: any) => {
      handleOverlaySocketEvent(payload as OverlaySocketEvent);
    };

    SocketService.on('learning-ai-overlay:update', listener);
    return () => {
      SocketService.off('learning-ai-overlay:update', listener);
    };
  }, [handleOverlaySocketEvent]);

  useEffect(() => {
    void loadOverlayHistory();
  }, [loadOverlayHistory]);

  const handleSelectLesson = useCallback((nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= lessons.length) return;
    if (nextIndex === selectedLessonIndex) return;

    if (nextIndex < selectedLessonIndex) {
      setSelectedLessonIndex(nextIndex);
      setPendingLessonIndex(null);
      return;
    }

    const blockingIndex = findBlockingLessonIndex(nextIndex);
    if (blockingIndex !== null) {
      const blockingLessonId = getLessonIdAtIndex(blockingIndex);
      if (!blockingLessonId) {
        toast.error('We could not resolve the prerequisite lesson.');
        return;
      }
      setQuizDecision({
        visible: true,
        lessonId: blockingLessonId,
        targetIndex: nextIndex,
        blockingIndex,
      });
      return;
    }

    setSelectedLessonIndex(nextIndex);
    setPendingLessonIndex(null);
  }, [lessons, selectedLessonIndex, findBlockingLessonIndex, getLessonIdAtIndex, openQuizForLesson]);

  const handleQuizToggleExpand = useCallback(() => {
    setQuizExpanded((prev) => !prev);
  }, []);

  const handleQuizClose = useCallback(() => {
    setQuizVisible(false);
    setQuizLessonId(null);
    setQuizQuestions([]);
    setQuizAnswers({});
    setQuizActiveIndex(0);
    setQuizMessage(null);
    setQuizAttempts(undefined);
    setQuizLoading(false);
    setQuizSubmitting(false);
    setPendingLessonIndex(null);
    setQuizSummary(null);
    setQuizPendingQuestions(0);
  }, []);

  const handleQuizAnswerSelect = useCallback((questionId: string, optionId: string) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setQuizMessage(null);
  }, []);

  const handleQuizNext = useCallback(() => {
    setQuizActiveIndex((prev) => Math.min(prev + 1, Math.max(quizQuestions.length - 1, 0)));
  }, [quizQuestions.length]);

  const handleQuizPrev = useCallback(() => {
    setQuizActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleQuizSubmit = useCallback(async (submitted: Record<string, string>) => {
    if (!quizLessonId || !effectiveCourseId) {
      toast.error('Quiz session is not ready.');
      return;
    }

    setQuizSubmitting(true);
    setQuizMessage(null);

    try {
      const response = await ServerlessSharedLearningAi.post("/learning-ai/progress/submit", {
        courseId: effectiveCourseId,
        lessonId: quizLessonId,
        answers: submitted,
      });

      const payload = response?.data?.data;
      if (!payload) {
        throw new Error('Invalid response');
      }

      setLessonProgress((prev) => ({ ...prev, [quizLessonId]: payload.status as LessonProgressStatus }));
      setQuizAttempts(payload.attempts);
      setProgressRefreshKey((prev) => prev + 1);
      setQuizSummary(payload.summary ?? null);
      setQuizPendingQuestions(typeof payload.pendingQuestions === 'number' ? payload.pendingQuestions : 0);

      if (payload.passed) {
        toast.success('Great! You are ready for the next lesson.');
        setQuizVisible(false);
        setQuizLessonId(null);
        setQuizQuestions([]);
        setQuizAnswers({});
        setQuizActiveIndex(0);
        setQuizExpanded(false);
        setQuizMessage(null);
        const targetIndex = pendingLessonIndex ?? selectedLessonIndex;
        if (pendingLessonIndex !== null) {
          setSelectedLessonIndex(pendingLessonIndex);
        } else if (targetIndex !== selectedLessonIndex) {
          setSelectedLessonIndex(targetIndex);
        }
        setPendingLessonIndex(null);
        void loadLessonProgress();
        return;
      }

      const normalized = normalizeQuizQuestions(payload.questions ?? []);
      setQuizQuestions(normalized);
      setQuizAnswers({});
      setQuizActiveIndex(0);
      if (payload.summary) {
        const { correct = 0, incorrect = 0 } = payload.summary;
        setQuizMessage(`You answered ${correct} correctly. ${incorrect} question${incorrect === 1 ? '' : 's'} still need attention.`);
      } else {
        setQuizMessage('Let’s try those again. Review the lesson and answer the new questions.');
      }
    } catch (error: any) {
      console.error('Failed to submit quiz answers', error);
      setQuizMessage(error?.response?.data?.message ?? 'Failed to submit answers. Please try again.');
    } finally {
      setQuizSubmitting(false);
    }
  }, [quizLessonId, effectiveCourseId, normalizeQuizQuestions, pendingLessonIndex, selectedLessonIndex, loadLessonProgress]);

  const skipLessonQuiz = useCallback(async (lessonId: string | null, targetIndex: number | null): Promise<boolean> => {
    if (!lessonId || !effectiveCourseId) return false;

    setQuizSkipLoading(true);
    try {
      const response = await ServerlessSharedLearningAi.post('/learning-ai/progress/skip', {
        courseId: effectiveCourseId,
        lessonId,
      });

      const payload = response?.data?.data;
      const status = (payload?.status ?? 'SKIPPED') as LessonProgressStatus;

      setLessonProgress((prev) => ({ ...prev, [lessonId]: status }));
      setProgressRefreshKey((prev) => prev + 1);
      setQuizSummary(payload?.summary ?? null);
      setQuizPendingQuestions(typeof payload?.pendingQuestions === 'number' ? payload.pendingQuestions : 0);
      setQuizAttempts(payload?.attempts);

      toast.info('Quiz skipped. Resume anytime from the Progress tab.');

      setQuizVisible(false);
      setQuizLessonId(null);
      setQuizQuestions([]);
      setQuizAnswers({});
      setQuizActiveIndex(0);
      setQuizMessage(null);
      setQuizExpanded(false);
      setPendingLessonIndex(null);

      if (typeof targetIndex === 'number') {
        setSelectedLessonIndex(targetIndex);
      }

      void loadLessonProgress();
      return true;
    } catch (error: any) {
      console.error('Failed to skip quiz', error);
      toast.error(error?.response?.data?.message ?? 'Unable to skip this quiz right now.');
      return false;
    } finally {
      setQuizSkipLoading(false);
    }
  }, [effectiveCourseId, loadLessonProgress]);

  const handleQuizDecisionContinue = useCallback(() => {
    if (!quizDecision.lessonId || quizDecision.targetIndex === null) {
      setQuizDecision({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
      return;
    }
    void openQuizForLesson(quizDecision.lessonId, quizDecision.targetIndex, quizDecision.blockingIndex);
  }, [openQuizForLesson, quizDecision]);

  const handleQuizDecisionSkip = useCallback(async () => {
    if (!quizDecision.lessonId) {
      setQuizDecision({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
      return;
    }
    const success = await skipLessonQuiz(quizDecision.lessonId, quizDecision.targetIndex);
    if (success) {
      setQuizDecision({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
    }
  }, [quizDecision, skipLessonQuiz]);

  const handleQuizDecisionCancel = useCallback(() => {
    setQuizDecision({ visible: false, lessonId: null, targetIndex: null, blockingIndex: null });
  }, []);

  const handleOverlaySkip = useCallback(async () => {
    if (!quizLessonId) return;
    const nextIndex = pendingLessonIndex ?? selectedLessonIndex;
    await skipLessonQuiz(quizLessonId, nextIndex);
  }, [pendingLessonIndex, selectedLessonIndex, skipLessonQuiz, quizLessonId]);

  const handleProgressResumeQuiz = useCallback((lessonId: string | null, lessonIndex: number) => {
    if (!lessonId) return;
    setSelectedLessonIndex(lessonIndex);
    setPendingLessonIndex(null);
    void openQuizForLesson(lessonId, lessonIndex, null);
  }, [openQuizForLesson]);

  const quizDecisionLessonTitle = useMemo(() => {
    if (!quizDecision.visible) return '';
    if (quizDecision.blockingIndex !== null) {
      return getLessonTitleAtIndex(quizDecision.blockingIndex);
    }
    if (quizDecision.targetIndex !== null) {
      return getLessonTitleAtIndex(quizDecision.targetIndex);
    }
    return getLessonTitleAtIndex(selectedLessonIndex);
  }, [quizDecision, getLessonTitleAtIndex, selectedLessonIndex]);



  const postedSource = currentLesson?.publishedAt ?? currentLesson?.createdAt ?? currentLesson?.updatedAt ?? (course as any)?.createdAt ?? null;
  const postedOn = postedSource
    ? new Date(postedSource).toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    : undefined;
  const viewerCount = reactionState.viewers;
  const likesCount = reactionState.likes;
  const dislikesCount = reactionState.dislikes;
  const userExpression = reactionState.userExpression;
  const liked = reactionState.userExpression === 'LIKE';
  const disliked = reactionState.userExpression === 'DISLIKE';
  const reactionButtonsDisabled = reactionUpdating;

  const isCourseLoading = status === "loading" || status === "pending";

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [avatar, setAvatar] = useState<StreamingAvatar | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);
  const avatarRef = useRef<StreamingAvatar | null>(null);
  const debounceRef = useRef<number | null>(null);
  const isComponentMountedRef = useRef(true);

  const avatarTalkingRef = useRef(false);
  const lastTranscriptSnapshotRef = useRef<string>("");
  const lastAvatarStopTsRef = useRef(0);
  const deepgramClientRef = useRef<DeepgramClient | null>(null);
  const deepgramLiveRef = useRef<LiveClient | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const audioSilenceGainRef = useRef<GainNode | null>(null);

  const [transcript, setTranscript] = useState("");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const pendingFinalTranscriptRef = useRef<string | null>(null);
  const pendingFinalTimerRef = useRef<number | null>(null);
  const pendingSpeechChunksRef = useRef<string[]>([]);
  const deepgramApiKey = import.meta.env.VITE_DEEPGRAM_API_KEY as string | undefined;
  const browserSupportsSpeechRecognition = useMemo(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    return Boolean(AudioContextCtor)
      && typeof navigator.mediaDevices !== 'undefined'
      && typeof navigator.mediaDevices.getUserMedia === 'function';
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
    setFinalTranscript("");
    lastTranscriptSnapshotRef.current = "";
    pendingSpeechChunksRef.current = [];
  }, []);

  const setListeningSafe = useCallback((value: boolean) => {
    if (!isComponentMountedRef.current) return;
    setListening(value);
  }, []);

  const getDeepgramClient = useCallback((): DeepgramClient => {
    if (deepgramClientRef.current) return deepgramClientRef.current;
    if (!deepgramApiKey) {
      throw new Error('Missing VITE_DEEPGRAM_API_KEY value for Deepgram');
    }
    deepgramClientRef.current = createClient(deepgramApiKey);
    return deepgramClientRef.current;
  }, [deepgramApiKey]);

  const getHeygenToken = useCallback(async (): Promise<string> => {
    const tokenResp = await instance.get("/heygen/fetchAccesToken");
    return tokenResp?.data?.data || "";
  }, []);

  const initiateFirstLLMTurn = useCallback(async (): Promise<string> => {
    if (!conversationContext) {
      toast.error("Lesson content is loading. Please try again in a moment.");
      return "";
    }

    try {
      console.log('[LearningAI] Initiating first LLM turn', {
        courseId: conversationContext.courseId,
        lessonId: conversationContext.lessonId,
      });
      const startInstructionParts: string[] = [];
      if (conversationContext.lessonTitle) {
        startInstructionParts.push(
          `The learner is beginning the lesson titled "${conversationContext.lessonTitle}". Provide a concise orientation to what you will cover.`
        );
      }

      if (learnerName) {
        startInstructionParts.push(
          `The learner's name is ${learnerName}. Offer a warm greeting using their name once at the start, then continue without repeating it unless it adds clarity.`
        );
      } else {
        startInstructionParts.push(
          'Offer a warm greeting once at the start of the session. After that, skip redundant salutations.'
        );
      }

      const response = await ServerlessSharedLearningAi.post("/learning-ai/conversation/initiate", {
        courseId: conversationContext.courseId,
        lessonId: conversationContext.lessonId,
        systemPrompt: conversationSystemPrompt,
        startInstruction: startInstructionParts.length ? startInstructionParts.join(' ') : undefined,
      });
      console.log('[LearningAI] /conversation/initiate response received', response?.data);

      const payload = response?.data?.data as unknown;
      if (payload && typeof payload === 'object' && 'messages' in payload) {
        const messages = (payload as { messages?: unknown }).messages;
        applyTranscriptMessages(messages);
      }

      const assistantMessage = resolveAssistantMessage(payload);

      return assistantMessage;
    } catch (error: any) {
      console.error("initiateFirstLLMTurn error", error);
      toast.error(error?.response?.data?.message ?? "Failed to start AI conversation");
      return "";
    }
  }, [conversationContext, conversationSystemPrompt, learnerName, applyTranscriptMessages]);

  const fetchLLMResponse = useCallback(async (userText: string): Promise<string> => {
    if (!conversationContext) {
      toast.error("Lesson content is loading. Please try again in a moment.");
      return "";
    }

    try {
      console.log('[LearningAI] Sending message to LLM', {
        courseId: conversationContext.courseId,
        lessonId: conversationContext.lessonId,
        preview: userText.slice(0, 120),
      });
      const response = await ServerlessSharedLearningAi.post("/learning-ai/conversation/message", {
        courseId: conversationContext.courseId,
        lessonId: conversationContext.lessonId,
        systemPrompt: conversationSystemPrompt,
        message: userText,
      });
      console.log('[LearningAI] /conversation/message response received', response?.data);

      const payload = response?.data?.data as unknown;
      if (payload && typeof payload === 'object' && 'messages' in payload) {
        const messages = (payload as { messages?: unknown }).messages;
        applyTranscriptMessages(messages);
      }

      const assistantMessage = resolveAssistantMessage(payload);

      return assistantMessage;
    } catch (error: any) {
      console.error("fetchLLMResponse error", error);
      toast.error(error?.response?.data?.message ?? "Failed to process response");
      return "";
    }
  }, [conversationContext, conversationSystemPrompt, applyTranscriptMessages, resolveAssistantMessage]);

  const speakText = useCallback(async (a: StreamingAvatar, text: string) => {
    if (!text?.trim()) return;
    setIsSpeaking(true);
    try {
      await a.speak({ text, task_type: TaskType.REPEAT });
    } finally {
      setIsSpeaking(false);
    }
  }, []);

  const stopMic = useCallback(() => {
    console.log('[LearningAI] Stopping microphone capture');
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (error) {
          console.error('Failed to stop media track', error);
        }
      });
      mediaStreamRef.current = null;
    }

    if (audioProcessorRef.current) {
      try {
        audioProcessorRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio processor', error);
      }
      audioProcessorRef.current.onaudioprocess = null;
      audioProcessorRef.current = null;
    }

    if (audioSourceRef.current) {
      try {
        audioSourceRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio source', error);
      }
      audioSourceRef.current = null;
    }

    if (audioSilenceGainRef.current) {
      try {
        audioSilenceGainRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio gain node', error);
      }
      audioSilenceGainRef.current = null;
    }

    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (error) {
        console.error('Failed to close audio context', error);
      }
      audioContextRef.current = null;
    }

    if (deepgramLiveRef.current) {
      try {
        deepgramLiveRef.current.requestClose();
      } catch (error) {
        try {
          deepgramLiveRef.current.finish();
        } catch { }
        console.error('Failed to request Deepgram close', error);
      }
      try {
        deepgramLiveRef.current.removeAllListeners();
      } catch { }
      deepgramLiveRef.current = null;
    }

    setListeningSafe(false);
    resetTranscript();
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
      pendingFinalTimerRef.current = null;
      pendingFinalTranscriptRef.current = null;
    }
  }, [resetTranscript, setListeningSafe]);

  const scheduleFinalTranscript = useCallback(() => {
    pendingFinalTranscriptRef.current = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
    }
    pendingFinalTimerRef.current = window.setTimeout(() => {
      setFinalTranscript(pendingFinalTranscriptRef.current ?? '');
      pendingFinalTranscriptRef.current = null;
      pendingFinalTimerRef.current = null;
      pendingSpeechChunksRef.current = [];
    }, FINAL_TRANSCRIPT_DEBOUNCE_MS);
  }, []);

  const startMic = useCallback(async () => {
    console.log('[LearningAI] startMic requested');
    if (!browserSupportsSpeechRecognition) {
      throw new Error('Speech recognition is not supported in this browser');
    }

    if (audioProcessorRef.current || deepgramLiveRef.current) {
      console.log('[LearningAI] Microphone already active, ignoring duplicate start');
      return;
    }

    try {
      const AudioContextCtor = (window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) as typeof AudioContext | undefined;
      if (!AudioContextCtor) {
        throw new Error('Web Audio API is not available in this browser');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      });

      mediaStreamRef.current = stream;
      const audioContext = new AudioContextCtor();
      audioContextRef.current = audioContext;
      if (audioContext.state === 'suspended') {
        await audioContext.resume().catch(() => undefined);
      }

      const actualSampleRate = Math.max(1, Math.floor(audioContext.sampleRate || TARGET_SAMPLE_RATE));
      const effectiveSampleRate = actualSampleRate >= TARGET_SAMPLE_RATE ? TARGET_SAMPLE_RATE : actualSampleRate;

      const client = getDeepgramClient();
      const live = client.listen.live({
        model: 'nova-2',
        language: 'en-US',
        smart_format: true,
        punctuate: true,
        interim_results: true,
        filler_words: false,
        vad_events: true,
        endpointing: 300,
        encoding: 'linear16',
        sample_rate: effectiveSampleRate,
        channels: 1,
      });

      live.removeAllListeners();
      live.on(LiveTranscriptionEvents.Open, () => {
        console.log('[LearningAI] Deepgram socket open');
        setListeningSafe(true);
      });
      live.on(LiveTranscriptionEvents.Close, (event) => {
        console.log('[LearningAI] Deepgram socket closed', {
          code: (event as CloseEvent | undefined)?.code,
          reason: (event as CloseEvent | undefined)?.reason,
        });
        setListeningSafe(false);
        deepgramLiveRef.current = null;
      });
      live.on(LiveTranscriptionEvents.Error, (event) => {
        console.error('Deepgram live connection error', event);
        toast.error('Speech recognition connection lost. Please try again.');
        stopMic();
      });
      live.on(LiveTranscriptionEvents.Transcript, (event: LiveTranscriptionEvent) => {
        const alternative = event?.channel?.alternatives?.[0];
        const text = alternative?.transcript?.trim();
        if (!text) return;
        if (event.is_final || event.speech_final || event.from_finalize) {
          console.log('[LearningAI] Final transcript', text);
          pendingSpeechChunksRef.current.push(text);
          const combined = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
          setTranscript(combined);
          scheduleFinalTranscript();
        } else {
          console.log('[LearningAI] Interim transcript', text);
          const combined = [...pendingSpeechChunksRef.current, text].join(' ').replace(/\s+/g, ' ').trim();
          setTranscript(combined);
          if (pendingFinalTimerRef.current) {
            clearTimeout(pendingFinalTimerRef.current);
            pendingFinalTimerRef.current = null;
          }
        }
      });
      deepgramLiveRef.current = live;

      const source = audioContext.createMediaStreamSource(stream);
      audioSourceRef.current = source;
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      audioProcessorRef.current = processor;
      const gainNode = audioContext.createGain();
      gainNode.gain.value = 0;
      audioSilenceGainRef.current = gainNode;

      processor.onaudioprocess = (event) => {
        const connection = deepgramLiveRef.current;
        if (!connection) return;
        const inputBuffer = event.inputBuffer.getChannelData(0);
        const normalized = downsampleBuffer(inputBuffer, actualSampleRate, effectiveSampleRate);
        const pcmBuffer = floatTo16BitPCM(normalized);
        try {
          if (typeof connection.getReadyState === 'function' && connection.getReadyState() !== 1) {
            return;
          }
          connection.send(pcmBuffer);
        } catch (error) {
          console.error('Unable to send audio chunk to Deepgram', error);
        }
      };

      source.connect(processor);
      processor.connect(gainNode);
      gainNode.connect(audioContext.destination);

      resetTranscript();
      setListeningSafe(true);
    } catch (error) {
      console.error('Failed to initialize microphone capture', error);
      stopMic();
      throw error;
    }
  }, [
    browserSupportsSpeechRecognition,
    getDeepgramClient,
    resetTranscript,
    setListeningSafe,
    stopMic,
  ]);

  useEffect(() => {
    if (!sessionActive) {
      lastTranscriptSnapshotRef.current = "";
      return;
    }

    const liveText = transcript.trim();
    if (!liveText) {
      lastTranscriptSnapshotRef.current = "";
      return;
    }

    if (liveText === lastTranscriptSnapshotRef.current) return;
    lastTranscriptSnapshotRef.current = liveText;

    if (avatarTalkingRef.current && avatarRef.current) {
      avatarTalkingRef.current = false;
      setIsSpeaking(false);
      lastAvatarStopTsRef.current = Date.now() - SPEAK_COOLDOWN_MS;
      avatarRef.current
        .interrupt()
        .catch((error) => {
          console.warn('Failed to interrupt avatar on user speech', error);
        });
    }
  }, [transcript, sessionActive]);

  useEffect(() => {
    if (!sessionActive || !avatarRef.current) return;
    const t = finalTranscript?.trim();
    if (!t) return;

    const now = Date.now();
    if (avatarTalkingRef.current) return;
    if (now - lastAvatarStopTsRef.current < SPEAK_COOLDOWN_MS) return;

    (async () => {
      const ans = await fetchLLMResponse(t);
      if (!ans) return;
      if (avatarRef.current) {
        await speakText(avatarRef.current, ans);
      }
      resetTranscript();
    })();
  }, [finalTranscript, sessionActive, fetchLLMResponse, speakText, resetTranscript]);

  useEffect(() => {
    if (!sessionActive || !avatarRef.current || !conversationContext) return;
    
    if (previousLessonIdRef.current === null) {
      previousLessonIdRef.current = currentLessonId;
      return;
    }
    
    if (previousLessonIdRef.current === currentLessonId) return;
    previousLessonIdRef.current = currentLessonId;
    
    // Interrupt current avatar speech and start the new lesson
    (async () => {
      try {
        await avatarRef.current?.interrupt();
        resetTranscript();
        
        // Get fresh introduction for the new lesson
        const response = await ServerlessSharedLearningAi.post("/learning-ai/conversation/initiate", {
          courseId: conversationContext.courseId,
          lessonId: conversationContext.lessonId,
          systemPrompt: conversationSystemPrompt,
          startInstruction: `The learner just moved to this lesson titled "${conversationContext.lessonTitle}". Give an engaging transition like "Let's dive into..." or "Exciting! Now we're moving to the next..." then briefly introduce what this lesson covers.`,
        });
        
        const payload = response?.data?.data as unknown;
        if (payload && typeof payload === 'object' && 'messages' in payload) {
          applyTranscriptMessages((payload as { messages?: unknown }).messages);
        }
        
        const message = resolveAssistantMessage(payload);
        if (message && avatarRef.current) {
          await speakText(avatarRef.current, message);
        }
      } catch (error) {
        console.error('Failed to transition to new lesson', error);
      }
    })();
  }, [currentLessonId, sessionActive, conversationContext, conversationSystemPrompt]);


  const startSession = useCallback(async () => {
    if (sessionActive) return;
    if (!browserSupportsSpeechRecognition) {
      toast.error("Speech recognition not supported in this browser");
      return;
    }
    if (!conversationContext) {
      toast.error("Lesson data is not ready yet.");
      return;
    }

    console.log('[LearningAI] Starting interactive session');
    try {
      setSessionLoading(true);
      await startMic();
      const token = await getHeygenToken();
      if (!token) throw new Error("Token not found!");

      const a = new StreamingAvatar({ token });
      avatarRef.current = a;
      setAvatar(a);

      a.on(StreamingEvents.AVATAR_START_TALKING, () => {
        avatarTalkingRef.current = true;
        setIsSpeaking(true);
        resetTranscript();
      });

      a.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
        avatarTalkingRef.current = false;
        lastAvatarStopTsRef.current = Date.now();
        setIsSpeaking(false);
      });

      a.on(StreamingEvents.STREAM_READY, (ev: any) => {
        if (videoRef.current && ev.detail) {
          videoRef.current.srcObject = ev.detail;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(() => { });
          };
        }
      });

      a.on(StreamingEvents.STREAM_DISCONNECTED, () => {
        if (videoRef.current) videoRef.current.srcObject = null;
        setSessionActive(false);
        avatarRef.current = null;
        stopMic();
      });

      
      await a.createStartAvatar({
        avatarName: "322e620d805b4706a6ff99d8ceabd37f",
        quality: AvatarQuality.High,
        voice: {
          emotion: VoiceEmotion.FRIENDLY
        },
        activityIdleTimeout: 600
      });
      setSessionActive(true);
      
      
      toast.success("Session initiated");
      const firstMsg = await initiateFirstLLMTurn();
      if (firstMsg) await speakText(a, firstMsg);
    } catch (e: any) {
      console.error("startSession error:", e);
      stopMic();
      toast.error(String(e?.message ?? "Failed to start"));
    } finally {
      setSessionLoading(false);
    }
  }, [
    sessionActive,
    browserSupportsSpeechRecognition,
    conversationContext,
    startMic,
    getHeygenToken,
    initiateFirstLLMTurn,
    speakText,
    stopMic,
  ]);

  const stopSession = useCallback(async () => {
    console.log('[LearningAI] Stopping interactive session');
    stopMic();
    if (!avatarRef.current) {
      setSessionActive(false);
      return;
    }
    try { await avatarRef.current.stopAvatar(); } catch { }
    setSessionActive(false);
    setAvatar(null);
    avatarRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, [stopMic]);

  useEffect(() => {
    isComponentMountedRef.current = true;
    return () => {
      isComponentMountedRef.current = false;
      try { avatarRef.current?.stopAvatar(); } catch { }
      stopMic();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      equationImageCacheRef.current.forEach((url) => {
        if (url) {
          try {
            URL.revokeObjectURL(url);
          } catch { }
        }
      });
      equationImageCacheRef.current.clear();
    };
  }, [stopMic]);

  return (
    <>
      {quizDecision.visible ? (
        <div className={Styles.QuizDecisionOverlay}>
          <div className={Styles.QuizDecisionCard}>
            <div className={Styles.QuizDecisionHeader}>Prepare for the quiz</div>
            <p className={Styles.QuizDecisionMessage}>
              {quizDecisionLessonTitle
                ? `Answer a few questions to continue past “${quizDecisionLessonTitle}”. You can also skip and revisit the quiz later.`
                : 'Answer a few questions to continue. You can also skip and revisit the quiz later.'}
            </p>
            <div className={Styles.QuizDecisionActions}>
              <button
                type="button"
                className={Styles.QuizDecisionPrimary}
                onClick={handleQuizDecisionContinue}
              >
                Attempt quiz
              </button>
              <button
                type="button"
                className={Styles.QuizDecisionSecondary}
                onClick={handleQuizDecisionSkip}
                disabled={quizSkipLoading}
              >
                {quizSkipLoading ? 'Skipping…' : 'Skip for now'}
              </button>
              <button
                type="button"
                className={Styles.QuizDecisionDismiss}
                onClick={handleQuizDecisionCancel}
                disabled={quizSkipLoading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <Loading loaderContainerClass="" loaderWrapperClass="" loaded={!isCourseLoading}>
        <div className={Styles.InteractiveAvatarMainWrapper}>
          <h5>COURSE</h5>
          <Heading label={course?.title ?? 'Course Title Loading...'} variant="heading1" customClasses="mb-1 mb-xl-3" />
        </div>
        <div className="learningModule_beforeBorder">
          <div className={Styles.learningCreate}>
            <Row className="w-100">
              <Col md={12} className="pe-0">
                <VideoStreamingComponent
                  sessionActive={sessionActive}
                  videoRef={videoRef}
                  startSession={startSession}
                  stop={stopSession}
                  sessionLoading={sessionLoading}
                  lessonTitle={conversationContext?.lessonTitle ?? ''}
                  overlayEntries={overlayEntries}
                  overlayLatestKey={overlayLatestKey}
                  onEquationOpen={handleEquationViewerOpen}
                  isResuming={selectedLessonIndex > 0 || (currentLessonId && lessonProgress[currentLessonId] === 'IN_PROGRESS' ? true : false)}
                />
                <TitleAndShare
                  lessonTitle={conversationContext?.lessonTitle ?? course?.title}
                  postedOn={postedOn}
                  viewerCount={viewerCount}
                  liked={liked}
                  disliked={disliked}
                  likesCount={likesCount}
                  dislikesCount={dislikesCount}
                  userExpression={userExpression}
                  onLike={handleLessonLike}
                  onDislike={handleLessonDislike}
                  disableReactions={reactionButtonsDisabled}
                />
                <TabsComponent
                  lessons={lessons}
                  currentLessonIndex={selectedLessonIndex}
                  onSelectLesson={handleSelectLesson}
                  courseDescription={course?.description}
                  courseSummary={(course as any)?.summary ?? (course as any)?.course_description ?? ''}
                  transcriptMessages={transcriptMessages}
                  transcriptLoading={transcriptLoading}
                  onTranscriptRefresh={handleTranscriptRefresh}
                  courseId={effectiveCourseId}
                  progressRefreshKey={progressRefreshKey}
                  onResumeQuiz={handleProgressResumeQuiz}
                  CreateNotes={CreateNotes}
                />
              </Col>
            </Row>
          </div>
        </div>
        {/* <div style={{ padding: 8, fontFamily: "monospace", fontSize: 12 }}>
          <div>listening: {String(listening)}</div>
          <div>transcript: {transcript || "-"}</div>
        </div>
        <button onClick={() => (sessionActive ? stopSession() : startSession())}>
          {sessionActive ? "stop" : "start"}
        </button> */}
      </Loading>
      <QuestionOverlay
        visible={quizVisible}
        expanded={quizExpanded}
        onToggleExpand={handleQuizToggleExpand}
        questions={quizQuestions}
        activeIndex={quizActiveIndex}
        answers={quizAnswers}
        onSelectAnswer={handleQuizAnswerSelect}
        onNext={handleQuizNext}
        onPrev={handleQuizPrev}
        onSubmit={handleQuizSubmit}
        onClose={handleQuizClose}
        isLoading={quizLoading}
        isSubmitting={quizSubmitting}
        attempts={quizAttempts}
        message={quizMessage}
        summary={quizSummary}
        pendingCount={quizPendingQuestions}
        onSkip={handleOverlaySkip}
        skipDisabled={quizSkipLoading || quizLoading || quizSubmitting}
      />
      <EquationViewer
        visible={!!equationViewer}
        onClose={handleEquationViewerClose}
        equations={equationViewer?.equations ?? []}
        loading={equationViewerLoading}
        title={equationViewer?.title}
        expanded={equationViewerExpanded}
        onToggleExpand={handleEquationViewerToggle}
      />
    </>
  );
};

export default InteractiveLearningAI;