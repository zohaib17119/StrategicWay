import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { FiRefreshCw, FiClock, FiLock, FiUnlock, FiArrowRight, FiMessageCircle, FiBookOpen } from 'react-icons/fi';
import { ServerlessSharedLearningAi } from 'src/Services/httpServerless.service';
import Styles from './styles.module.scss';
import { LEARNING_AI_THEME, mixWithWhite, withOpacity } from '../../theme';

const progressTheme = {
  surface: mixWithWhite(LEARNING_AI_THEME.palette.darkSecondary, 0.08),
  border: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.62),
  text: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.92),
  muted: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.7),
  refreshButtonBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.2),
  refreshButtonBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.48),
  refreshButtonText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.82),
  summaryCardBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.38),
  summaryCardBorder: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.58),
  summaryValue: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.95),
  summaryLabel: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.72),
  summaryIcon: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.18),
  errorBannerBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.6),
  errorBannerBorder: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.75),
  errorBannerText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.92),
  placeholderBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.24),
  placeholderBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.34),
  lessonCardBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.42),
  lessonCardBorder: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.68),
  lessonShadow: `0 12px 32px ${withOpacity(LEARNING_AI_THEME.palette.secondary, 0.32)}`,
  currentLessonBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.7),
  statusPassedInset: withOpacity(LEARNING_AI_THEME.palette.primary, 0.5),
  statusInProgressInset: withOpacity(LEARNING_AI_THEME.palette.darkPrimary, 0.5),
  statusNotStartedInset: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.5),
  statusSkippedInset: withOpacity(LEARNING_AI_THEME.palette.primary, 0.35),
  lessonMetaMuted: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.68),
  statusBadgeBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.3),
  statusBadgeText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.85),
  unlockBadgeText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.88),
  lessonStatRowBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.32),
  metaLabel: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.68),
  metaValue: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.95),
  navigateButtonBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.22),
  navigateButtonBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.45),
  navigateButtonText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.85),
  navigateButtonDisabledBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.34),
  navigateButtonDisabledText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.58),
};

type LessonStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'PASSED' | 'SKIPPED';

type ProgressStatusResponse = {
  lessonId: string;
  status: LessonStatus;
  attempts: number;
  lastPassedAt?: string | null;
  pendingQuestions: number;
  lastQuestionBatchSize?: number | null;
  lastCorrectCount?: number | null;
  lastIncorrectCount?: number | null;
  lastSkippedAt?: string | null;
  skipCount?: number | null;
};

type ConversationStat = {
  timeSpentSeconds: number;
  totalMessages: number;
  lastInteractionAt: string | null;
};

type LessonEntry = {
  lessonId: string;
  title: string;
  index: number;
  status: LessonStatus;
  attempts: number;
  pendingQuestions: number;
  lastQuestionBatchSize: number | null;
  lastCorrectCount: number | null;
  lastIncorrectCount: number | null;
  lastPassedAt: string | null;
  unlocked: boolean;
  isCurrent: boolean;
  stats: ConversationStat;
  skipCount: number;
  lastSkippedAt: string | null;
};

type ProgressPanelProps = {
  courseId?: string | null;
  lessons: any[];
  currentLessonIndex: number;
  onSelectLesson?: (index: number) => void;
  onResumeQuiz?: (lessonId: string | null, index: number) => void;
  refreshKey?: number;
};

const STATUS_LABELS: Record<LessonStatus, string> = {
  NOT_STARTED: 'Not started',
  IN_PROGRESS: 'In progress',
  PASSED: 'Completed',
  SKIPPED: 'Skipped',
};

const toLessonId = (lesson: any): string | null => {
  if (!lesson) return null;
  if (lesson._id) return String(lesson._id);
  if (lesson.id) return String(lesson.id);
  if (lesson.lessonId) return String(lesson.lessonId);
  return null;
};

const MAX_CONVERSATION_IDLE_SECONDS = 5 * 60; // 5 minutes

const calculateActiveConversationSeconds = (sortedTimestamps: number[]): number => {
  if (!sortedTimestamps.length) return 0;

  let total = 0;
  let sessionStart = sortedTimestamps[0];
  let previous = sortedTimestamps[0];

  for (let index = 1; index < sortedTimestamps.length; index += 1) {
    const current = sortedTimestamps[index];
    const gapSeconds = Math.max(0, (current - previous) / 1000);

    if (gapSeconds > MAX_CONVERSATION_IDLE_SECONDS) {
      total += Math.max(0, (previous - sessionStart) / 1000);
      sessionStart = current;
    }

    previous = current;
  }

  total += Math.max(0, (previous - sessionStart) / 1000);

  return total;
};

const formatDuration = (seconds: number): string => {
  if (!seconds || seconds < 1) return '—';
  const rounded = Math.round(seconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (hours === 0 && minutes === 0 && secs > 0) parts.push(`${secs}s`);
  return parts.join(' ') || '—';
};

const formatDate = (value: string | null): string => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

const ProgressPanel = ({ courseId, lessons, currentLessonIndex, onSelectLesson, onResumeQuiz, refreshKey }: ProgressPanelProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<LessonEntry[]>([]);
  const [refreshToken, setRefreshToken] = useState(0);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);

  const handleRefresh = useCallback(() => {
    setRefreshToken((prev) => prev + 1);
  }, []);

  const fetchConversationStats = useCallback(
    async (course: string, lessonId: string): Promise<ConversationStat> => {
      try {
        const response = await ServerlessSharedLearningAi.get('/learning-ai/conversation/history', {
          params: { courseId: course, lessonId },
        });
        const messages: any[] = Array.isArray(response?.data?.data?.messages)
          ? response.data.data.messages
          : [];

        const timestamps = messages
          .map((msg) => (msg?.createdAt ? new Date(msg.createdAt).getTime() : NaN))
          .filter((value) => !Number.isNaN(value));

        if (!timestamps.length) {
          return {
            timeSpentSeconds: 0,
            totalMessages: messages.length,
            lastInteractionAt: null,
          };
        }

        const sortedTimestamps = [...timestamps].sort((a, b) => a - b);
        const activeSeconds = calculateActiveConversationSeconds(sortedTimestamps);
        const lastTimestamp = sortedTimestamps[sortedTimestamps.length - 1];

        return {
          timeSpentSeconds: activeSeconds,
          totalMessages: messages.length,
          lastInteractionAt: new Date(lastTimestamp).toISOString(),
        };
      } catch (err) {
        console.error('Failed to fetch conversation stats for lesson', lessonId, err);
        return {
          timeSpentSeconds: 0,
          totalMessages: 0,
          lastInteractionAt: null,
        };
      }
    },
    []
  );

  const loadProgress = useCallback(async () => {
    if (!courseId) {
      setEntries([]);
      setError('Course information is unavailable.');
      return;
    }

    if (!Array.isArray(lessons) || !lessons.length) {
      setEntries([]);
      setError('No lessons available for this course.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const statusResponse = await ServerlessSharedLearningAi.get('/learning-ai/progress/status', {
        params: { courseId },
      });
      const statusList: ProgressStatusResponse[] = Array.isArray(statusResponse?.data?.data)
        ? statusResponse.data.data.map((item: any) => ({
            lessonId: item?.lessonId ? String(item.lessonId) : '',
            status: (item?.status ?? 'NOT_STARTED') as LessonStatus,
            attempts: Number(item?.attempts ?? 0),
            lastPassedAt: item?.lastPassedAt ?? null,
            pendingQuestions: Number(item?.pendingQuestions ?? 0),
            lastQuestionBatchSize: item?.lastQuestionBatchSize ?? null,
            lastCorrectCount: item?.lastCorrectCount ?? null,
            lastIncorrectCount: item?.lastIncorrectCount ?? null,
            lastSkippedAt: item?.lastSkippedAt ?? null,
            skipCount: item?.skipCount != null ? Number(item.skipCount) : null,
          }))
        : [];

      const statusMap = new Map<string, ProgressStatusResponse>();
      statusList.forEach((item) => {
        if (item.lessonId) {
          statusMap.set(item.lessonId, item);
        }
      });

      let highestPassedIndex = -1;
      lessons.forEach((lesson, index) => {
        const lessonId = toLessonId(lesson);
        if (!lessonId) return;
        const record = statusMap.get(lessonId);
        if (record?.status === 'PASSED' || record?.status === 'SKIPPED') {
          highestPassedIndex = Math.max(highestPassedIndex, index);
        }
      });

      const descriptors = lessons.map((lesson, index) => {
        const lessonId = toLessonId(lesson);
        const statusRecord = lessonId ? statusMap.get(lessonId) : undefined;
        const status: LessonStatus = statusRecord?.status ?? 'NOT_STARTED';
        const attempts = statusRecord?.attempts ?? 0;
        const pendingQuestions = statusRecord?.pendingQuestions ?? 0;
        const lastQuestionBatchSize = statusRecord?.lastQuestionBatchSize ?? null;
        const lastCorrectCount = statusRecord?.lastCorrectCount ?? null;
        const lastIncorrectCount = statusRecord?.lastIncorrectCount ?? null;
        const lastPassedAt = statusRecord?.lastPassedAt ?? null;
        const lastSkippedAt = statusRecord?.lastSkippedAt ?? null;
        const skipCount = statusRecord?.skipCount ?? null;
        const unlocked = status !== 'NOT_STARTED' || index <= highestPassedIndex + 1;
        const needsStats = status !== 'NOT_STARTED' || attempts > 0 || index === currentLessonIndex;

        return {
          lessonId,
          title: lesson?.title ?? `Lesson ${index + 1}`,
          index,
          status,
          attempts,
          pendingQuestions,
          lastQuestionBatchSize,
          lastCorrectCount,
          lastIncorrectCount,
          lastPassedAt,
          lastSkippedAt,
          skipCount,
          unlocked,
          isCurrent: index === currentLessonIndex,
          needsStats,
        };
      });

      const lessonsNeedingStats = descriptors.filter((item) => item.lessonId && item.needsStats);
      const statsResults = await Promise.all(
        lessonsNeedingStats.map(async (descriptor) => ({
          lessonId: descriptor.lessonId as string,
          stats: await fetchConversationStats(courseId, descriptor.lessonId as string),
        }))
      );

      const statsMap = new Map<string, ConversationStat>();
      statsResults.forEach((item) => {
        statsMap.set(item.lessonId, item.stats);
      });

      const rows: LessonEntry[] = descriptors.map((descriptor) => {
        const fallbackStats: ConversationStat = descriptor.lessonId && statsMap.has(descriptor.lessonId)
          ? (statsMap.get(descriptor.lessonId) as ConversationStat)
          : {
              timeSpentSeconds: 0,
              totalMessages: 0,
              lastInteractionAt: null,
            };

        return {
          lessonId: descriptor.lessonId ?? `lesson-${descriptor.index}`,
          title: descriptor.title,
          index: descriptor.index,
          status: descriptor.status,
          attempts: descriptor.attempts,
          pendingQuestions: descriptor.pendingQuestions,
          lastQuestionBatchSize: descriptor.lastQuestionBatchSize,
          lastCorrectCount: descriptor.lastCorrectCount,
          lastIncorrectCount: descriptor.lastIncorrectCount,
          lastPassedAt: descriptor.lastPassedAt,
          unlocked: descriptor.unlocked,
          isCurrent: descriptor.isCurrent,
          stats: fallbackStats,
          skipCount: descriptor.skipCount ?? 0,
          lastSkippedAt: descriptor.lastSkippedAt ?? null,
        };
      });

      setEntries(rows);
      setLastUpdatedAt(new Date());
      setError(null);
    } catch (err) {
      console.error('Failed to load learning progress', err);
      setEntries([]);
      setError('Unable to load progress data right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [courseId, lessons, currentLessonIndex, fetchConversationStats]);

  useEffect(() => {
    void loadProgress();
  }, [loadProgress, refreshToken, refreshKey]);

  const summary = useMemo(() => {
    if (!entries.length) {
      return {
        totalLessons: lessons.length,
        completed: 0,
        inProgress: 0,
        locked: lessons.length,
        totalAttempts: 0,
        totalTimeSpentSeconds: 0,
      };
    }

    const completed = entries.filter((entry) => entry.status === 'PASSED').length;
    const inProgress = entries.filter((entry) => entry.status === 'IN_PROGRESS').length;
    const locked = entries.filter((entry) => !entry.unlocked).length;
    const totalAttempts = entries.reduce((sum, entry) => sum + entry.attempts, 0);
    const totalTimeSpentSeconds = entries.reduce((sum, entry) => sum + entry.stats.timeSpentSeconds, 0);

    return {
      totalLessons: lessons.length,
      completed,
      inProgress,
      locked,
      totalAttempts,
      totalTimeSpentSeconds,
    };
  }, [entries, lessons.length]);

  const panelStyle: CSSProperties = {
    background: progressTheme.surface, // previously var(--learning-ai-progress-surface, rgba(10, 16, 34, 0.92))
    border: `1px solid ${progressTheme.border}`,
    color: progressTheme.text,
  };

  const panelSubtitleStyle: CSSProperties = {
    color: progressTheme.muted, // previously var(--learning-ai-progress-muted, rgba(255, 255, 255, 0.6))
  };

  const refreshButtonStyle: CSSProperties = {
    background: progressTheme.refreshButtonBackground, // previously transparent
    border: `1px solid ${progressTheme.refreshButtonBorder}`,
    color: progressTheme.refreshButtonText,
  };

  const summaryCardStyle: CSSProperties = {
    background: progressTheme.summaryCardBackground, // previously rgba(255, 255, 255, 0.06)
    border: `1px solid ${progressTheme.summaryCardBorder}`,
    color: progressTheme.text,
  };

  const summaryValueStyle: CSSProperties = {
    color: progressTheme.summaryValue, // previously var(--learning-ai-progress-text, #f5f7ff)
  };

  const summaryLabelStyle: CSSProperties = {
    color: progressTheme.summaryLabel, // previously var(--learning-ai-progress-muted, rgba(255, 255, 255, 0.6))
  };

  const summaryIconStyle: CSSProperties = {
    color: progressTheme.summaryIcon, // previously inherited rgba(255, 255, 255, 0.6)
  };

  const placeholderStyle: CSSProperties = {
    background: progressTheme.placeholderBackground, // previously rgba(255, 255, 255, 0.04)
    border: `1px dashed ${progressTheme.placeholderBorder}`,
    color: progressTheme.muted,
  };

  const errorBannerStyle: CSSProperties = {
    background: progressTheme.errorBannerBackground, // previously rgba(255, 87, 87, 0.16)
    border: `1px solid ${progressTheme.errorBannerBorder}`,
    color: progressTheme.errorBannerText,
  };

  const lessonCardBaseStyle: CSSProperties = {
    background: progressTheme.lessonCardBackground, // previously rgba(255, 255, 255, 0.05)
    border: `1px solid ${progressTheme.lessonCardBorder}`,
    color: progressTheme.text,
    boxShadow: progressTheme.lessonShadow,
  };

  const statusStyles: Record<LessonStatus, CSSProperties> = {
    PASSED: {
      boxShadow: `${progressTheme.lessonShadow}, inset 0 0 0 1px ${progressTheme.statusPassedInset}`, // previously inset highlight rgba(39, 174, 96, 0.35)
    },
    IN_PROGRESS: {
      boxShadow: `${progressTheme.lessonShadow}, inset 0 0 0 1px ${progressTheme.statusInProgressInset}`, // previously inset highlight rgba(241, 196, 15, 0.32)
    },
    NOT_STARTED: {
      boxShadow: `${progressTheme.lessonShadow}, inset 0 0 0 1px ${progressTheme.statusNotStartedInset}`, // previously inset highlight rgba(255, 255, 255, 0.08)
    },
    SKIPPED: {
      boxShadow: `${progressTheme.lessonShadow}, inset 0 0 0 1px ${progressTheme.statusSkippedInset}`,
    },
  };

  const currentLessonStyle: CSSProperties = {
    borderColor: progressTheme.currentLessonBorder, // previously rgba(0, 200, 255, 0.4)
  };

  const lessonMetaMutedStyle: CSSProperties = {
    color: progressTheme.lessonMetaMuted, // previously var(--learning-ai-progress-muted, rgba(255, 255, 255, 0.6))
  };

  const statusBadgeStyle: CSSProperties = {
    background: progressTheme.statusBadgeBackground, // previously rgba(255, 255, 255, 0.08)
    color: progressTheme.statusBadgeText,
  };

  const unlockBadgeStyle: CSSProperties = {
    color: progressTheme.unlockBadgeText, // previously inherit muted tone
  };

  const lessonStatRowStyle: CSSProperties = {
    background: progressTheme.lessonStatRowBackground, // previously rgba(255, 255, 255, 0.04)
  };

  const metaLabelStyle: CSSProperties = {
    color: progressTheme.metaLabel, // previously var(--learning-ai-progress-muted, rgba(255, 255, 255, 0.6))
  };

  const metaValueStyle: CSSProperties = {
    color: progressTheme.metaValue, // previously var(--learning-ai-progress-text, #f5f7ff)
  };

  const navigateButtonStyle: CSSProperties = {
    background: progressTheme.navigateButtonBackground, // previously transparent
    border: `1px solid ${progressTheme.navigateButtonBorder}`,
    color: progressTheme.navigateButtonText,
  };

  const navigateButtonDisabledStyle: CSSProperties = {
    background: progressTheme.navigateButtonDisabledBackground, // previously rgba(255, 255, 255, 0.06)
    border: `1px solid ${withOpacity(LEARNING_AI_THEME.palette.secondary, 0.42)}`,
    color: progressTheme.navigateButtonDisabledText,
  };

  return (
    <div className={Styles.ProgressPanel} style={panelStyle}>
      <header className={Styles.PanelHeader}>
        <div>
          <h3 className={Styles.PanelTitle}>Learning Progress</h3>
          <p className={Styles.PanelSubtitle} style={panelSubtitleStyle}>
            {lastUpdatedAt ? `Updated ${formatDate(lastUpdatedAt.toISOString())}` : 'Track your lessons and quizzes in one place.'}
          </p>
        </div>
        <button
          type="button"
          className={Styles.RefreshButton}
          style={refreshButtonStyle}
          onClick={handleRefresh}
          disabled={loading}
          aria-label="Refresh progress overview"
        >
          <FiRefreshCw className={loading ? Styles.Spin : ''} style={summaryIconStyle} />
          <span>Refresh</span>
        </button>
      </header>

      <section className={Styles.SummaryGrid}>
        <article className={Styles.SummaryCard} style={summaryCardStyle}>
          <FiBookOpen style={summaryIconStyle} />
          <div>
            <span className={Styles.SummaryValue} style={summaryValueStyle}>{summary.completed} / {summary.totalLessons}</span>
            <span className={Styles.SummaryLabel} style={summaryLabelStyle}>Lessons completed</span>
          </div>
        </article>
        <article className={Styles.SummaryCard} style={summaryCardStyle}>
          <FiClock style={summaryIconStyle} />
          <div>
            <span className={Styles.SummaryValue} style={summaryValueStyle}>{formatDuration(summary.totalTimeSpentSeconds)}</span>
            <span className={Styles.SummaryLabel} style={summaryLabelStyle}>Time with Booker</span>
          </div>
        </article>
        <article className={Styles.SummaryCard} style={summaryCardStyle}>
          <FiMessageCircle style={summaryIconStyle} />
          <div>
            <span className={Styles.SummaryValue} style={summaryValueStyle}>{summary.inProgress}</span>
            <span className={Styles.SummaryLabel} style={summaryLabelStyle}>Active lessons</span>
          </div>
        </article>
        <article className={Styles.SummaryCard} style={summaryCardStyle}>
          {summary.locked > 0 ? <FiLock style={summaryIconStyle} /> : <FiUnlock style={summaryIconStyle} />}
          <div>
            <span className={Styles.SummaryValue} style={summaryValueStyle}>{summary.locked}</span>
            <span className={Styles.SummaryLabel} style={summaryLabelStyle}>Locked lessons</span>
          </div>
        </article>
      </section>

      {error ? <div className={Styles.ErrorBanner} style={errorBannerStyle}>{error}</div> : null}
      {loading && !entries.length ? <div className={Styles.LoadingState} style={placeholderStyle}>Loading progress…</div> : null}

      {!loading && !entries.length && !error ? (
        <div className={Styles.EmptyState} style={placeholderStyle}>Start your first lesson to see progress details here.</div>
      ) : null}

      <div className={Styles.LessonList}>
        {entries.map((entry) => {
          const statusClass =
            entry.status === 'PASSED'
              ? Styles.StatusPassed
              : entry.status === 'IN_PROGRESS'
                ? Styles.StatusInProgress
                : entry.status === 'SKIPPED'
                  ? Styles.StatusSkipped
                  : Styles.StatusNotStarted;

          const incorrectCount = entry.lastIncorrectCount ?? (entry.lastQuestionBatchSize != null && entry.lastCorrectCount != null
            ? Math.max(0, entry.lastQuestionBatchSize - entry.lastCorrectCount)
            : null);

          const cardStyle: CSSProperties = {
            ...lessonCardBaseStyle,
            ...(statusStyles[entry.status] ?? {}),
            ...(entry.isCurrent ? currentLessonStyle : {}),
          };

          return (
            <article
              key={entry.lessonId}
              className={`${Styles.LessonCard} ${statusClass} ${entry.unlocked ? '' : Styles.LessonCardLocked} ${entry.isCurrent ? Styles.LessonCardCurrent : ''}`.trim()}
              style={cardStyle}
            >
              <header className={Styles.LessonHeader}>
                <div>
                  <span className={Styles.LessonTitle}>{entry.title}</span>
                  <div className={Styles.LessonMetaLine} style={lessonMetaMutedStyle}>
                    <span className={Styles.LessonIndex}>Lesson {entry.index + 1}</span>
                    <span className={Styles.StatusBadge} style={statusBadgeStyle}>{STATUS_LABELS[entry.status]}</span>
                    <span className={Styles.UnlockBadge} style={unlockBadgeStyle}>
                      {entry.unlocked ? <FiUnlock /> : <FiLock />}
                      {entry.unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                    {entry.status === 'SKIPPED' ? (
                      <span className={Styles.SkipNote}>Skipped for now</span>
                    ) : null}
                  </div>
                </div>
                <div className={Styles.LessonHeaderMeta} style={lessonMetaMutedStyle}>
                  <span>Attempts: {entry.attempts}</span>
                  <span>Pending questions: {entry.pendingQuestions}</span>
                  {entry.skipCount > 0 ? (
                    <span>Skipped {entry.skipCount} {entry.skipCount === 1 ? 'time' : 'times'}</span>
                  ) : null}
                </div>
              </header>

              <div className={Styles.LessonBody}>
                <div className={Styles.LessonStatRow} style={lessonStatRowStyle}>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Last quiz batch</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>
                      {entry.lastQuestionBatchSize != null
                        ? `${entry.lastQuestionBatchSize} asked`
                        : '—'}
                    </span>
                  </div>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Answered correctly</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>
                      {entry.lastCorrectCount != null ? entry.lastCorrectCount : '—'}
                    </span>
                  </div>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Still to review</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>
                      {incorrectCount != null ? incorrectCount : '—'}
                    </span>
                  </div>
                </div>

                <div className={Styles.LessonStatRow} style={lessonStatRowStyle}>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Time with Booker</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>{formatDuration(entry.stats.timeSpentSeconds)}</span>
                  </div>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Total messages</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>{entry.stats.totalMessages}</span>
                  </div>
                  <div>
                    <span className={Styles.MetaLabel} style={metaLabelStyle}>Last interaction</span>
                    <span className={Styles.MetaValue} style={metaValueStyle}>{formatDate(entry.stats.lastInteractionAt)}</span>
                  </div>
                </div>
              </div>

              <footer className={Styles.LessonFooter}>
                <div className={Styles.LessonFooterMeta}>
                  <span className={Styles.MetaLabel} style={metaLabelStyle}>
                    {entry.status === 'SKIPPED' ? 'Last skipped' : 'Last passed'}
                  </span>
                  <span className={Styles.MetaValue} style={metaValueStyle}>
                    {entry.status === 'SKIPPED'
                      ? formatDate(entry.lastSkippedAt)
                      : formatDate(entry.lastPassedAt)}
                  </span>
                </div>
                <div className={Styles.LessonActions}>
                  {(entry.status === 'IN_PROGRESS' || entry.status === 'SKIPPED' || entry.pendingQuestions > 0) && onResumeQuiz ? (
                    <button
                      type="button"
                      className={Styles.ResumeButton}
                      onClick={() => onResumeQuiz(entry.lessonId, entry.index)}
                    >
                      Resume quiz
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className={Styles.NavigateButton}
                    style={entry.unlocked ? navigateButtonStyle : { ...navigateButtonStyle, ...navigateButtonDisabledStyle }}
                    onClick={() => onSelectLesson?.(entry.index)}
                    disabled={!entry.unlocked}
                  >
                    <span>{entry.isCurrent ? 'Viewing now' : entry.unlocked ? 'Open lesson' : 'Locked'}</span>
                    {entry.unlocked ? <FiArrowRight /> : null}
                  </button>
                </div>
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressPanel;
