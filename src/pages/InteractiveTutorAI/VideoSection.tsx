import { useMemo, useState, RefObject, memo } from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import styles from "./styles.module.scss";
import type { EquationItem } from "./EquationPanel";

import Button from 'src/components/common/Button'

export type SummaryPoint = {
  id: string;
  title: string;
  detail: string;
  equations?: Array<{ latex: string; context: string }>;
};

export type SessionStatusIndicator = 'idle' | 'student-speaking' | 'tutor-speaking' | 'awaiting-response';

type QuerySummary = {
  id: string;
  question: string;
  response: string;
  timestamp: string;
};

type EquationSummary = {
  id: string;
  title: string;
  steps: { id: string; label: string; latex: string }[];
};

type VideoSectionProps = {
  posterUrl?: string | null;
  avatarName?: string | null;
  poseId?: string | null;
  summaryPoints: SummaryPoint[];
  querySummaries: QuerySummary[];
  equationSummaries: EquationSummary[];
  sessionActive?: boolean;
  sessionLoading?: boolean;
  summaryLoading?: boolean;
  onShowEquations: (equations?: EquationItem[]) => void;
  videoRef?: RefObject<HTMLVideoElement>;
  sessionStatus?: SessionStatusIndicator;
  selectedSession?: any | null; // To check if session is selected
};

const STATUS_BADGES: Record<SessionStatusIndicator, { label: string; badgeClass: string; dotClass: string }> = {
  idle: { label: "Standby", badgeClass: styles.StatusBadgeIdle, dotClass: styles.StatusDotIdle },
  "student-speaking": { label: "Student speaking", badgeClass: styles.StatusBadgeStudent, dotClass: styles.StatusDotStudent },
  "tutor-speaking": { label: "Tutor responding", badgeClass: styles.StatusBadgeTutor, dotClass: styles.StatusDotTutor },
  "awaiting-response": { label: "Connecting…", badgeClass: styles.StatusBadgeWaiting, dotClass: styles.StatusDotWaiting },
};

const VideoSection = ({
  posterUrl,
  avatarName,
  poseId,
  summaryPoints,
  querySummaries,
  equationSummaries,
  sessionActive = false,
  sessionLoading = false,
  summaryLoading = false,
  onShowEquations,
  videoRef,
  sessionStatus = "idle",
  selectedSession = null,
}: VideoSectionProps) => {
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [summaryHidden, setSummaryHidden] = useState(false);

  const fallbackPoster = useMemo(
    () =>
      posterUrl ??
      "https://files2.heygen.ai/avatar/v3/322e620d805b4706a6ff99d8ceabd37f/full/2.2/preview_target.webp",
    [posterUrl]
  );

  const handleSummaryToggle = () => {
    setSummaryExpanded((prev) => !prev);
  };

  const LabelText = summaryExpanded ? "Collapse" : "Expand";

  return (
    <section className={styles.VideoSection}>
      <div className={styles.VideoFrame}>
        <video
          ref={videoRef}
          className={styles.VideoElement}
          poster={fallbackPoster}
          playsInline
          autoPlay
          loop
        >
          <track kind="captions" />
        </video>

        {/* Status indicator - only show when session is active */}
        {sessionActive && (
          <div className={styles.StatusIndicator}>
            <div className={`${styles.StatusBadge} ${STATUS_BADGES[sessionStatus].badgeClass}`}>
              <span className={`${styles.StatusDot} ${STATUS_BADGES[sessionStatus].dotClass}`} />
              <span className={styles.StatusText}>{STATUS_BADGES[sessionStatus].label}</span>
            </div>
          </div>
        )}

        {/* Avatar info intentionally removed */}

        {!summaryHidden ? (
          <div className={`${styles.SummaryPanel} ${summaryExpanded ? styles.SummaryPanelExpanded : ""}`}>
            <article className={`${styles.SummaryCard} ${summaryExpanded ? styles.SummaryCardExpanded : ""}`}>
              <header className={styles.SummaryHeader}>
              <div>
                <p className={styles.SummaryTitle}>Session summary</p>
                <small style={{ color: "rgba(255,255,255,0.65)" }}>
                  {selectedSession 
                    ? "Track your learning progress with summaries of questions, answers, and equations from this session"
                    : "Start a session to see your learning progress, questions, answers, and equations here"}
                </small>
              </div>
              <div className={styles.SummaryHeaderButtons}>
                <button type="button" className={styles.SummaryToggle} onClick={handleSummaryToggle}>
                  {LabelText}
                </button>
                <button type="button" className={styles.SummaryClose} onClick={() => setSummaryHidden(true)}>
                  ×
                </button>
              </div>
            </header>
            <div className={styles.SummaryBody}>
              {summaryLoading ? (
                <div className={styles.SummaryLoading}>
                  <div className={styles.LoadingSpinner}></div>
                  <p>Loading session summary...</p>
                </div>
              ) : (
              <div className={styles.SessionSummaryList}>
                {summaryPoints.length > 0 ? (
                  summaryPoints.map((point) => (
                    <div key={point.id} className={styles.SummaryItem}>
                    <p className={styles.SummaryItemTitle}>{point.title}</p>
                    <p className={styles.SummaryItemDetail}>{point.detail}</p>
                      {point.equations && point.equations.length > 0 && (
                        <div className={styles.SummaryEquations}>
                          {point.equations.slice(0, 2).map((eq, idx) => {
                            const latex = typeof eq?.latex === 'string' ? eq.latex.trim() : '';
                            if (!latex) return null;

                            try {
                              return (
                                <div key={`${point.id}-eq-${idx}`} className={styles.SummaryEquationItem}>
                                  {eq.context && <p className={styles.SummaryEquationContext}>{eq.context}</p>}
                                  <div className={styles.SummaryEquationMath}>
                                    <BlockMath math={latex} errorColor="#ff6b6b" />
                                  </div>
                                </div>
                              );
                            } catch (error) {
                              return (
                                <div key={`${point.id}-eq-${idx}`} className={styles.SummaryEquationItem}>
                                  {eq.context && <p className={styles.SummaryEquationContext}>{eq.context}</p>}
                                  <code className={styles.SummaryEquationFallback}>
                                    {latex.length > 60 ? `${latex.slice(0, 57)}...` : latex}
                                  </code>
                                </div>
                              );
                            }
                          })}
                          {point.equations.length > 2 && (
                            <p className={styles.SummaryMoreEquations}>+{point.equations.length - 2} more equation{point.equations.length - 2 === 1 ? '' : 's'}</p>
                          )}
                          <button
                            type="button"
                            className={styles.SummaryEquationButton}
                            onClick={() => {
                              const equationItems: EquationItem[] = point.equations!.map((eq, idx) => ({
                                id: `${point.id}-eq-${idx}`,
                                latex: eq.latex,
                                context: eq.context || '',
                              }));
                              onShowEquations(equationItems);
                            }}
                          >
                            View full
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className={styles.SummaryItem}>
                    <p className={styles.SummaryItemDetail} style={{ color: "rgba(255,255,255,0.5)", fontStyle: "italic" }}>
                      {selectedSession ? "No interactions yet. Start the session to begin learning!" : "Select or create a session to see your learning progress here."}
                    </p>
                  </div>
                )}
              </div>
              )}
            </div>
          </article>
        </div>
        ) : (
          <button
            type="button"
            className={styles.SummaryReopen}
            onClick={() => setSummaryHidden(false)}
          >
            Session summary
          </button>
        )}
      </div>

      {/* VideoControls removed - button moved to SolvePanel */}
    </section>
  );
};

// Memoize component to prevent unnecessary re-renders
export default memo(VideoSection);
