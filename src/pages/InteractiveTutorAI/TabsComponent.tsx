import { useEffect, useMemo, useRef, useState, memo } from "react";
import styles from "./styles.module.scss";
import { toast } from "react-toastify";
import { Row, Col } from "react-bootstrap";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FiRefreshCw, FiMaximize2, FiMinimize2 } from "react-icons/fi";
import { Session, Message, Notes } from "src/Services/interactiveTutorAI.service";
import SolvePanel from "./SolvePanel";
import QuillEditorComponent from "src/components/QuillEditorComponent";

import Button from 'src/components/common/Button'

const tabs = [
  { id: "problem", label: "Problem" },
  { id: "session", label: "Session" },
  { id: "progress", label: "Progress" },
  { id: "notes", label: "Notes" },
  { id: "transcript", label: "Transcript" },
] as const;

type TabId = (typeof tabs)[number]["id"];

type TranscriptMessage = {
  id: string;
  speaker: string;
  message: string;
  timestamp: string;
};

type ProgressData = {
  progress: {
    totalSteps: number;
    completedSteps: number;
    percentage: number;
    allStepsCompleted: boolean;
    problems: Array<{
      problemIndex: number;
      problemText: string;
      totalSteps: number;
      completedSteps: number;
    }>;
    currentProblemIndex: number;
    currentStepNumber: number;
  };
  steps: Array<{
    _id: string;
    problemIndex: number;
    problemText: string;
    stepNumber: number;
    stepTitle: string;
    stepDescription: string;
    stepType: string;
    status: 'pending' | 'in-progress' | 'completed';
    questions: Array<{
      questionId: string;
      question: string;
      attempts: number;
      isCorrect?: boolean;
    }>;
    completedAt?: string;
  }>;
  currentStep: {
    _id: string;
    problemIndex: number;
    stepNumber: number;
    stepTitle: string;
  } | null;
};

type TabsComponentProps = {
  sessions?: Session[];
  selectedSession?: Session | null;
  sessionsLoading?: boolean;
  onSelectSession?: (session: Session | null) => Promise<void>;
  messages?: Message[];
  notes?: Notes | null;
  notesLoading?: boolean;
  onSaveNotes?: (notes: string) => void;
  progress?: ProgressData | null;
  progressLoading?: boolean;
  onRefreshProgress?: () => void;
  // Problem tab props
  problemInput?: string;
  onProblemInputChange?: (value: string) => void;
  onProblemSubmit?: (question: string) => void;
  isListening?: boolean;
  transcriptText?: string;
  sessionActive?: boolean;
  sessionLoading?: boolean;
  onStartSession?: () => void;
  onStopSession?: () => void;
  onUnselectSession?: () => void;
  onRefreshTranscript?: () => Promise<void>; // Add refresh callback
  onContinueSession?: (session: Session) => void; // Add continue session callback
};

const TabsComponent = ({
  sessions = [],
  selectedSession,
  sessionsLoading = false,
  onSelectSession,
  messages = [],
  notes,
  notesLoading = false,
  onSaveNotes,
  progress,
  progressLoading = false,
  onRefreshProgress,
  problemInput = "",
  onProblemInputChange,
  onProblemSubmit,
  isListening = false,
  transcriptText = "",
  sessionActive = false,
  sessionLoading = false,
  onStartSession,
  onStopSession,
  onUnselectSession,
  onRefreshTranscript,
  onContinueSession,
}: TabsComponentProps) => {
  const [activeTab, setActiveTab] = useState<TabId>("problem");
  const [notesText, setNotesText] = useState(notes?.notes || "");
  const [transcriptExpanded, setTranscriptExpanded] = useState(false);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  // Update notes text when notes prop changes
  useEffect(() => {
    if (notes) {
      setNotesText(notes.notes || "");
    }
  }, [notes]);

  const transcript = useMemo<TranscriptMessage[]>(() => {
    if (!messages || !Array.isArray(messages)) {
      return [];
    }
    const sortedMessages = [...messages].sort((a, b) => {
      const timeA = new Date(a.timestamp || (a as any).createdAt || 0).getTime();
      const timeB = new Date(b.timestamp || (b as any).createdAt || 0).getTime();
      return timeB - timeA; // Descending order (newest first)
    });
    
    return sortedMessages.map((msg) => ({
      id: msg.messageId,
      speaker: msg.role === "assistant" ? "Booker" : "You",
      message: msg.content,
      timestamp: new Date(msg.timestamp || (msg as any).createdAt).toLocaleTimeString(),
    }));
  }, [messages]);

  useEffect(() => {
    if (!transcriptRef.current) return;
    transcriptRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, [transcript]);

  const handleSaveNotes = () => {
    if (!onSaveNotes) {
      console.warn('onSaveNotes callback is not provided');
      return;
    }
    
    if (!notesText || notesText.trim() === '' || notesText === '<p><br></p>') {
      toast.info('Please add some notes before saving');
      return;
    }
    
    try {
      onSaveNotes(notesText);
    } catch (error) {
      console.error('Error saving notes:', error);
      toast.error('Failed to save notes');
    }
  };

  const handleTranscriptRefresh = async () => {
    if (!selectedSession) {
      toast.warning("Please select a session first");
      return;
    }
    
    try {
      // Call parent's refresh function if available
      if (onRefreshTranscript) {
        await onRefreshTranscript();
        toast.success("Transcript refreshed");
      } else if (onSelectSession) {
        await onSelectSession(selectedSession);
        toast.success("Transcript refreshed");
      } else {
        toast.info("Transcript refreshed");
      }
    } catch (error) {
      console.error("Failed to refresh transcript", error);
      toast.error("Failed to refresh transcript");
    }
  };

  const handleTranscriptToggle = () => {
    setTranscriptExpanded((prev) => !prev);
  };

  return (
    <section className={styles.TabsWrapper}>
      <div className={styles.TabList}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`${styles.TabButton} ${activeTab === tab.id ? styles.TabButtonActive : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.TabContent}>
        {activeTab === "problem" ? (
          <div className={styles.ProblemSection}>
            <SolvePanel
              onSubmit={onProblemSubmit}
              isListening={isListening}
              transcriptText={transcriptText}
              disabled={sessionActive}
              value={problemInput}
              onChange={onProblemInputChange}
              sessionActive={sessionActive}
              sessionLoading={sessionLoading}
              selectedSession={selectedSession}
              onStartSession={onStartSession}
              onStopSession={onStopSession}
              onUnselectSession={onUnselectSession}
            />
          </div>
        ) : null}

        {activeTab === "session" ? (
          <div className={styles.OverviewSection}>
            <Row className={styles.SessionRow}>
              <Col lg={12} md={12}>
                <article className={styles.OverviewCard}>
                  <header className={styles.OverviewHeader}>
                    <div>
                      <p className={styles.OverviewTitle}>Sessions</p>
                      <span className={styles.OverviewTag}>Interactive Tutor AI</span>
                    </div>
                  </header>
                  <div className={styles.OverviewBody}>
                    {sessionsLoading ? (
                      <p>Loading sessions...</p>
                    ) : sessions.length === 0 ? (
                      <p>No sessions yet. Create a new session to get started.</p>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        {sessions.map((session) => {
                          const sessionDate = new Date(session.startedAt);
                          const timeString = sessionDate.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          });
                          const title = session.title || 'Untitled Session';
                          const description = session.description || 'No description';
                          const truncatedDescription = description.length > 100 
                            ? description.substring(0, 100) + '...' 
                            : description;
                          const isSelected = selectedSession?.sessionId === session.sessionId;

                          return (
                            <div
                              key={session.sessionId}
                              style={{
                                position: "relative",
                                padding: "16px",
                                border: isSelected ? "2px solid #007bff" : "1px solid #ddd",
                                borderRadius: "8px",
                                backgroundColor: isSelected ? "#f0f8ff" : "white",
                                cursor: "pointer",
                                textAlign: "left",
                                transition: "all 0.2s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (!isSelected) {
                                  e.currentTarget.style.backgroundColor = "#f9f9f9";
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!isSelected) {
                                  e.currentTarget.style.backgroundColor = "white";
                                }
                              }}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isSelected) {
                                    // Unselect if already selected
                                    onSelectSession?.(null);
                                  } else {
                                    // Select if not selected
                                    onSelectSession?.(session);
                                  }
                                }}
                                style={{
                                  width: "100%",
                                  background: "none",
                                  border: "none",
                                  padding: 0,
                                  textAlign: "left",
                                  cursor: "pointer",
                                }}
                              >
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                                  <div style={{ fontWeight: "bold", fontSize: "16px", color: "#333", flex: 1 }}>
                                    {title}
                                  </div>
                                </div>
                                <div style={{ fontSize: "14px", color: "#666", marginBottom: "6px", lineHeight: "1.4" }}>
                                  {truncatedDescription}
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                  <div style={{ fontSize: "12px", color: "#999" }}>
                                    {timeString}
                                  </div>
                                  {(session as any).progress && (
                                    <div style={{ fontSize: "11px", color: "#666" }}>
                                      {(session as any).progress.completedSteps}/{(session as any).progress.totalSteps} steps
                                      {(session as any).progress.allStepsCompleted && (
                                        <span style={{ color: "#28a745", marginLeft: "4px" }}>✓</span>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </button>
                              <div style={{ 
                                display: "flex", 
                                gap: "8px", 
                                marginTop: "12px",
                                justifyContent: "flex-end"
                              }}>
                                {!sessionActive && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (onContinueSession) {
                                        onContinueSession(session);
                                      } else if (onSelectSession && onStartSession) {
                                        onSelectSession(session);
                                        setTimeout(() => {
                                          onStartSession();
                                        }, 100);
                                      }
                                    }}
                                    disabled={sessionLoading}
                                    style={{
                                      background: sessionLoading ? "#ccc" : "linear-gradient(135deg, #f2bd2c 0%, #ce9c06 100%)",
                                      border: "none",
                                      borderRadius: "6px",
                                      padding: "6px 12px",
                                      fontSize: "13px",
                                      color: "#fff",
                                      cursor: sessionLoading ? "not-allowed" : "pointer",
                                      fontWeight: "500",
                                      transition: "all 0.2s ease",
                                      boxShadow: sessionLoading ? "none" : "0 2px 4px rgba(242, 189, 44, 0.3)",
                                    }}
                                    onMouseEnter={(e) => {
                                      if (!sessionLoading) {
                                        e.currentTarget.style.background = "linear-gradient(135deg, #ce9c06 0%, #b88a05 100%)";
                                        e.currentTarget.style.transform = "translateY(-1px)";
                                        e.currentTarget.style.boxShadow = "0 4px 6px rgba(242, 189, 44, 0.4)";
                                      }
                                    }}
                                    onMouseLeave={(e) => {
                                      if (!sessionLoading) {
                                        e.currentTarget.style.background = "linear-gradient(135deg, #f2bd2c 0%, #ce9c06 100%)";
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow = "0 2px 4px rgba(242, 189, 44, 0.3)";
                                      }
                                    }}
                                  >
                                    {sessionLoading ? "Starting..." : "Continue session"}
                                  </button>
                                )}
                                {isSelected && !sessionActive && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectSession?.(null);
                                    }}
                                    style={{
                                      background: "rgba(220, 38, 38, 0.1)",
                                      border: "1px solid #dc2626",
                                      borderRadius: "6px",
                                      padding: "6px 12px",
                                      fontSize: "13px",
                                      color: "#dc2626",
                                      cursor: "pointer",
                                      fontWeight: "500",
                                      transition: "all 0.2s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.background = "rgba(220, 38, 38, 0.2)";
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.background = "rgba(220, 38, 38, 0.1)";
                                    }}
                                  >
                                    Unselect
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              </Col>
            </Row>
          </div>
        ) : null}

        {activeTab === "progress" ? (
          <div className={styles.ProgressSection}>
            <article className={styles.ProgressCard}>
              <header className={styles.ProgressHeader}>
                <div>
                  <p className={styles.ProgressTitle}>Session Progress</p>
                  <span>Track your learning journey step by step.</span>
                </div>
                {onRefreshProgress && selectedSession && (
                  <button
                    type="button"
                    onClick={onRefreshProgress}
                    disabled={progressLoading}
                    style={{
                      background: "none",
                      border: "1px solid #ddd",
                      borderRadius: "6px",
                      padding: "8px 16px",
                      fontSize: "14px",
                      color: "#666",
                      cursor: progressLoading ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <FiRefreshCw style={{ animation: progressLoading ? "spin 1s linear infinite" : "none" }} />
                    Refresh
                  </button>
                )}
              </header>
              {!selectedSession ? (
                <div style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  minHeight: "400px",
                  flexDirection: "column",
                  gap: "16px",
                  padding: "40px",
                  textAlign: "center"
                }}>
                  <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "8px"
                  }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 style={{ 
                    fontSize: "18px", 
                    fontWeight: "600", 
                    color: "#1e293b", 
                    margin: "0 0 8px 0" 
                  }}>
                    No Session Selected
                  </h3>
                  <p style={{ 
                    color: "#64748b", 
                    fontSize: "14px", 
                    lineHeight: "1.6",
                    maxWidth: "400px",
                    margin: 0
                  }}>
                    This tab will be available once you create a new session or select an existing session from the Session tab.
                  </p>
                </div>
              ) : progressLoading ? (
                <div style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  minHeight: "300px",
                  flexDirection: "column",
                  gap: "16px"
                }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    border: "4px solid #f3f4f6",
                    borderTop: "4px solid var(--primary, #3b82f6)",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }} />
                  <p style={{ color: "#6b7280", fontSize: "14px" }}>Loading progress...</p>
                </div>
              ) : progress ? (
                <div style={{ padding: "20px" }}>
                  {/* Progress Overview */}
                  <div style={{ marginBottom: "30px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                      <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#333", margin: 0 }}>
                        Overall Progress
                      </h3>
                      <div style={{ fontSize: "24px", fontWeight: "700", color: "#007bff" }}>
                        {progress.progress.percentage}%
                      </div>
                    </div>
                    <div style={{ 
                      width: "100%", 
                      height: "12px", 
                      backgroundColor: "#e9ecef", 
                      borderRadius: "6px",
                      overflow: "hidden",
                      marginBottom: "8px"
                    }}>
                      <div style={{
                        width: `${progress.progress.percentage}%`,
                        height: "100%",
                        background: progress.progress.allStepsCompleted 
                          ? "linear-gradient(90deg, #28a745 0%, #20c997 100%)"
                          : "linear-gradient(90deg, #007bff 0%, #0056b3 100%)",
                        transition: "width 0.3s ease",
                        borderRadius: "6px",
                      }} />
                    </div>
                    <div style={{ fontSize: "14px", color: "#666", display: "flex", justifyContent: "space-between" }}>
                      <span>{progress.progress.completedSteps} of {progress.progress.totalSteps} steps completed</span>
                      {progress.progress.allStepsCompleted && (
                        <span style={{ color: "#28a745", fontWeight: "600" }}>✓ All steps completed!</span>
                      )}
                    </div>
                  </div>

                  {/* Problems Breakdown */}
                  {progress.progress.problems && progress.progress.problems.length > 0 && (
                    <div style={{ marginBottom: "30px" }}>
                      <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#333", marginBottom: "16px" }}>
                        Problems
                      </h3>
                      {progress.progress.problems.map((problem, idx) => (
                        <div 
                          key={idx}
                          style={{
                            padding: "16px",
                            border: "1px solid #e9ecef",
                            borderRadius: "8px",
                            marginBottom: "12px",
                            backgroundColor: "#f8f9fa",
                          }}
                        >
                          <div style={{ fontSize: "14px", fontWeight: "600", color: "#333", marginBottom: "8px" }}>
                            Problem {problem.problemIndex + 1}: {problem.problemText}
                          </div>
                          <div style={{ fontSize: "13px", color: "#666", marginBottom: "8px" }}>
                            {problem.completedSteps} of {problem.totalSteps} steps completed
                          </div>
                          <div style={{ 
                            width: "100%", 
                            height: "6px", 
                            backgroundColor: "#e9ecef", 
                            borderRadius: "3px",
                            overflow: "hidden"
                          }}>
                            <div style={{
                              width: `${problem.totalSteps > 0 ? (problem.completedSteps / problem.totalSteps) * 100 : 0}%`,
                              height: "100%",
                              background: problem.completedSteps === problem.totalSteps
                                ? "linear-gradient(90deg, #28a745 0%, #20c997 100%)"
                                : "linear-gradient(90deg, #ffc107 0%, #ff9800 100%)",
                              transition: "width 0.3s ease",
                            }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Steps List */}
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#333", marginBottom: "16px" }}>
                      Steps
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      {progress.steps.map((step) => {
                        const isCurrent = progress.currentStep?._id === step._id;
                        const isCompleted = step.status === 'completed';
                        
                        return (
                          <div
                            key={step._id}
                            style={{
                              padding: "16px",
                              border: isCurrent ? "2px solid #007bff" : "1px solid #e9ecef",
                              borderRadius: "8px",
                              backgroundColor: isCurrent ? "#f0f8ff" : isCompleted ? "#f8fff9" : "#fff",
                              position: "relative",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                              <div style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "600",
                                fontSize: "14px",
                                flexShrink: 0,
                                backgroundColor: isCompleted ? "#28a745" : isCurrent ? "#007bff" : "#e9ecef",
                                color: isCompleted || isCurrent ? "#fff" : "#666",
                              }}>
                                {isCompleted ? "✓" : step.stepNumber}
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                                  <h4 style={{ fontSize: "16px", fontWeight: "600", color: "#333", margin: 0 }}>
                                    {step.stepTitle}
                                  </h4>
                                  {isCurrent && (
                                    <span style={{
                                      fontSize: "11px",
                                      padding: "2px 8px",
                                      borderRadius: "12px",
                                      backgroundColor: "#007bff",
                                      color: "#fff",
                                      fontWeight: "600",
                                    }}>
                                      Current
                                    </span>
                                  )}
                                  {isCompleted && (
                                    <span style={{
                                      fontSize: "11px",
                                      padding: "2px 8px",
                                      borderRadius: "12px",
                                      backgroundColor: "#28a745",
                                      color: "#fff",
                                      fontWeight: "600",
                                    }}>
                                      Completed
                                    </span>
                                  )}
                                </div>
                                <div style={{ fontSize: "13px", color: "#666", marginBottom: "8px" }}>
                                  {step.stepDescription}
                                </div>
                                {step.questions && step.questions.length > 0 && (
                                  <div style={{ fontSize: "12px", color: "#999", marginTop: "8px" }}>
                                    Questions asked: {step.questions.length} | 
                                    Attempts: {step.questions.reduce((sum, q) => sum + q.attempts, 0)}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
                  No progress data available. Start solving problems to see your progress!
                </div>
              )}
            </article>
          </div>
        ) : null}

        {activeTab === "notes" ? (
          <div className={styles.NotesEditor}>
            <article className={styles.NotesCard}>
              <header className={styles.NotesHeader}>
                <div>
                  <p className={styles.NotesTitle}>Session notes</p>
                  <span>Save reminders for your follow-up assignment.</span>
                </div>
                <Button 
                  label="Save notes" 
                  className="c-white"
                  onClick={handleSaveNotes}
                  disabled={notesLoading || !selectedSession}
                />
              </header>
              {!selectedSession ? (
                <div style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  minHeight: "300px",
                  flexDirection: "column",
                  gap: "16px",
                  padding: "40px",
                  textAlign: "center"
                }}>
                  <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "8px"
                  }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="12" y1="18" x2="12" y2="12"></line>
                      <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                  </div>
                  <h3 style={{ 
                    fontSize: "18px", 
                    fontWeight: "600", 
                    color: "#1e293b", 
                    margin: "0 0 8px 0" 
                  }}>
                    No Session Selected
                  </h3>
                  <p style={{ 
                    color: "#64748b", 
                    fontSize: "14px", 
                    lineHeight: "1.6",
                    maxWidth: "400px",
                    margin: 0
                  }}>
                    This tab will be available once you create a new session or select an existing session from the Session tab.
                  </p>
                </div>
              ) : notesLoading ? (
                <div style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  alignItems: "center", 
                  minHeight: "300px",
                  flexDirection: "column",
                  gap: "16px"
                }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    border: "4px solid #f3f4f6",
                    borderTop: "4px solid var(--primary, #3b82f6)",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }} />
                  <p style={{ color: "#6b7280", fontSize: "14px" }}>Loading notes...</p>
                </div>
              ) : (
                <div className={styles.NotesTextarea}>
                  <QuillEditorComponent
                    value={notesText}
                    setValue={setNotesText}
                    placeholder="Capture steps, reminders, or links for this tutoring session."
                  />
                </div>
              )}
            </article>
          </div>
        ) : null}

        {activeTab === "transcript" ? (
          <div className={`${styles.TranscriptPanel} ${transcriptExpanded ? styles.TranscriptPanelExpanded : ""}`}>
            <header className={styles.TranscriptPanelHeader}>
              <div>
                <p className={styles.TranscriptHeading}>Session transcript</p>
                <span>Auto-saved from the Interactive Tutor session.</span>
              </div>
              <div className={styles.TranscriptActions}>
                <button type="button" className={styles.TranscriptActionButton} onClick={handleTranscriptRefresh}>
                  <FiRefreshCw />
                  Refresh
                </button>
                <button type="button" className={styles.TranscriptActionButton} onClick={handleTranscriptToggle}>
                  {transcriptExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
                  {transcriptExpanded ? "Collapse" : "Expand"}
                </button>
              </div>
            </header>
            <div ref={transcriptRef} className={styles.TranscriptScroller}>
              <div className={styles.TranscriptList}>
                {transcript.map((entry) => {
                  const isUser = entry.speaker === "You";
                  return (
                    <article 
                      key={entry.id} 
                      className={styles.TranscriptMessage}
                      style={{
                        display: 'flex',
                        justifyContent: isUser ? 'flex-end' : 'flex-start',
                        marginBottom: '16px',
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        flexDirection: isUser ? 'row-reverse' : 'row',
                        alignItems: 'flex-start',
                        gap: '12px',
                        maxWidth: '70%',
                      }}>
                        <div className={styles.TranscriptAvatar} style={{
                          backgroundColor: isUser ? '#f2bd2c' : '#6c757d',
                          color: isUser ? '#1a1508' : 'white',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          flexShrink: 0,
                        }}>
                          {entry.speaker[0]}
                        </div>
                        <div className={styles.TranscriptBody} style={{
                          backgroundColor: isUser ? '#f2bd2c' : '#f1f3f5',
                          color: isUser ? '#1a1508' : '#1e293b',
                          padding: '12px 16px',
                          borderRadius: '18px',
                          borderTopLeftRadius: isUser ? '18px' : '4px',
                          borderTopRightRadius: isUser ? '4px' : '18px',
                        }}>
                          <div className={styles.TranscriptHeader} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '4px',
                            fontSize: '12px',
                            opacity: 0.8,
                          }}>
                            <strong style={{ fontWeight: '600' }}>{entry.speaker}</strong>
                            <span style={{ marginLeft: '8px' }}>{entry.timestamp}</span>
                          </div>
                          <p className={styles.TranscriptText} style={{
                            margin: 0,
                            fontSize: '14px',
                            lineHeight: '1.5',
                            wordWrap: 'break-word',
                          }}>
                            {entry.message}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

// Memoize component to prevent unnecessary re-renders
export default memo(TabsComponent);
