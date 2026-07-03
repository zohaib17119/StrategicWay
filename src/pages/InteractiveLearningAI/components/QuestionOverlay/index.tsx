import { memo, PropsWithChildren } from "react";
import type { CSSProperties } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiMinimize2 } from "react-icons/fi";
import styles from "./styles.module.scss";
import { LEARNING_AI_THEME, mixWithWhite, withOpacity } from "../../theme";

const questionOverlayTheme = {
  surface: LEARNING_AI_THEME.palette.darkSecondary,
  border: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.6),
  text: "#ffffff",
  actionButton: withOpacity(LEARNING_AI_THEME.palette.primary, 0.22),
  actionButtonText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.82),
  closeButton: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.58),
  closeButtonText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.8),
  statusMessage: withOpacity(LEARNING_AI_THEME.palette.primary, 0.18),
  statusText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.72),
  attemptBadgeBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.26),
  attemptBadgeText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.9),
  questionText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.85),
  optionBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.42),
  optionBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.35),
  optionText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.9),
  optionActiveBackground: withOpacity(LEARNING_AI_THEME.palette.primary, 0.4),
  optionActiveBorder: LEARNING_AI_THEME.palette.primary,
  optionActiveText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.88),
  navButton: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.55),
  navButtonText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.82),
  navButtonDisabled: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.35),
  submitButton: LEARNING_AI_THEME.palette.primary,
  submitButtonText: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.88),
  submitButtonDisabled: withOpacity(LEARNING_AI_THEME.palette.primary, 0.35),
  skipButton: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.42),
  skipButtonText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.88),
  summaryBackground: withOpacity(LEARNING_AI_THEME.palette.secondary, 0.28),
  summaryBorder: withOpacity(LEARNING_AI_THEME.palette.primary, 0.4),
  summaryText: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.92),
};

type QuestionOption = {
  id: string;
  label: string;
};

type Question = {
  id: string;
  prompt: string;
  options: QuestionOption[];
};

type QuestionOverlayProps = PropsWithChildren<{
  visible: boolean;
  questions: Question[];
  activeIndex: number;
  answers: Record<string, string>;
  onSelectAnswer: (questionId: string, option: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: (answers: Record<string, string>) => void;
  onClose: () => void;
  expanded?: boolean;
  onToggleExpand?: () => void;
  isLoading?: boolean;
  isSubmitting?: boolean;
  attempts?: number;
  message?: string | null;
  summary?: { total: number; correct: number; incorrect: number } | null;
  pendingCount?: number;
  onSkip?: () => void;
  skipDisabled?: boolean;
}>; 

const QuestionOverlay = ({
  visible,
  questions,
  activeIndex,
  answers,
  onSelectAnswer,
  onNext,
  onPrev,
  onSubmit,
  onClose,
  expanded = false,
  onToggleExpand,
  isLoading = false,
  isSubmitting = false,
  attempts,
  message,
  summary,
  pendingCount,
  onSkip,
  skipDisabled = false,
  children,
}: QuestionOverlayProps) => {
  if (!visible) return null;

  const questionCount = questions.length;
  const hasQuestions = questionCount > 0;
  const currentQuestion = hasQuestions ? questions[Math.min(activeIndex, questionCount - 1)] : undefined;
  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= questionCount - 1;
  const allAnswered = hasQuestions && questions.every((q) => answers[q.id]);
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleAnswerClick = (option: string) => {
    if (!currentQuestion) return;
    onSelectAnswer(currentQuestion.id, option);
  };

  const handleSubmit = () => {
    onSubmit(answers);
  };

  const panelStyle: CSSProperties = {
    background: questionOverlayTheme.surface, // previously var(--learning-ai-overlay-surface, rgba(10, 16, 34, 0.92))
    border: `1px solid ${questionOverlayTheme.border}`,
    color: questionOverlayTheme.text,
  };

  const actionButtonStyle: CSSProperties = {
    background: questionOverlayTheme.actionButton, // previously rgba(255, 255, 255, 0.1)
    color: questionOverlayTheme.actionButtonText,
  };

  const closeButtonStyle: CSSProperties = {
    background: questionOverlayTheme.closeButton, // previously rgba(255, 88, 88, 0.22)
    color: questionOverlayTheme.closeButtonText,
  };

  const statusMessageStyle: CSSProperties = {
    background: questionOverlayTheme.statusMessage, // previously rgba(255, 255, 255, 0.12)
    color: questionOverlayTheme.statusText,
  };

  const attemptBadgeStyle: CSSProperties = {
    background: questionOverlayTheme.attemptBadgeBackground, // previously rgba(0, 114, 248, 0.18)
    color: questionOverlayTheme.attemptBadgeText,
  };

  const promptStyle: CSSProperties = {
    color: questionOverlayTheme.questionText, // previously rgba(255, 255, 255, 0.95)
  };

  const questionIndexStyle: CSSProperties = {
    color: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.75), // previously rgba(255, 255, 255, 0.86)
  };

  const completeBadgeStyle: CSSProperties = {
    background: withOpacity(LEARNING_AI_THEME.palette.darkPrimary, 0.32), // previously rgba(39, 174, 96, 0.22)
    color: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.88),
  };

  const optionBaseStyle: CSSProperties = {
    background: questionOverlayTheme.optionBackground, // previously rgba(255, 255, 255, 0.06)
    border: `1px solid ${questionOverlayTheme.optionBorder}`,
    color: questionOverlayTheme.optionText,
  };

  const optionSelectedStyle: CSSProperties = {
    background: questionOverlayTheme.optionActiveBackground, // previously rgba(0, 114, 248, 0.18)
    border: `1px solid ${questionOverlayTheme.optionActiveBorder}`,
    color: questionOverlayTheme.optionActiveText,
    boxShadow: `0 12px 30px ${withOpacity(LEARNING_AI_THEME.palette.primary, 0.28)}`,
  };

  const navButtonBaseStyle: CSSProperties = {
    background: questionOverlayTheme.navButton, // previously rgba(255, 255, 255, 0.08)
    border: `1px solid ${withOpacity(LEARNING_AI_THEME.palette.primary, 0.28)}`,
    color: questionOverlayTheme.navButtonText,
  };

  const navButtonDisabledStyle: CSSProperties = {
    background: questionOverlayTheme.navButtonDisabled, // previously rgba(255, 255, 255, 0.06)
    border: `1px solid ${withOpacity(LEARNING_AI_THEME.palette.secondary, 0.3)}`,
    color: mixWithWhite(LEARNING_AI_THEME.palette.primary, 0.6),
  };

  const submitButtonStyle: CSSProperties = {
    background: questionOverlayTheme.submitButton, // previously var(--primary, #0072F8)
    border: `1px solid ${questionOverlayTheme.submitButton}`,
    color: questionOverlayTheme.submitButtonText,
  };

  const submitButtonDisabledStyle: CSSProperties = {
    background: questionOverlayTheme.submitButtonDisabled, // previously rgba(255, 255, 255, 0.06)
    border: `1px solid ${withOpacity(LEARNING_AI_THEME.palette.primary, 0.4)}`,
    color: mixWithWhite(LEARNING_AI_THEME.palette.secondary, 0.4),
  };

  const progressDotBaseStyle: CSSProperties = {
    background: withOpacity(LEARNING_AI_THEME.palette.primary, 0.25), // previously rgba(255, 255, 255, 0.18)
  };

  const skipButtonStyle: CSSProperties = {
    background: questionOverlayTheme.skipButton,
    color: questionOverlayTheme.skipButtonText,
  };

  const summaryBannerStyle: CSSProperties = {
    background: questionOverlayTheme.summaryBackground,
    border: `1px solid ${questionOverlayTheme.summaryBorder}`,
    color: questionOverlayTheme.summaryText,
  };

  return (
    <div className={`${styles.panel} ${expanded ? styles.panelExpanded : ""}`} style={panelStyle}>
      <div className={styles.actions}>
        {onToggleExpand ? (
          <button
            type="button"
            className={styles.actionButton}
            style={actionButtonStyle}
            onClick={onToggleExpand}
            aria-label={expanded ? "Collapse questions" : "Expand questions"}
          >
            {expanded ? <FiMinimize2 /> : <FiMaximize2 />}
          </button>
        ) : null}
        {onSkip ? (
          <button
            type="button"
            className={`${styles.actionButton} ${styles.skip}`}
            style={{ ...actionButtonStyle, ...skipButtonStyle }}
            onClick={onSkip}
            disabled={skipDisabled}
          >
            Skip
          </button>
        ) : null}
        <button
          type="button"
          className={`${styles.actionButton} ${styles.close}`}
          style={{ ...actionButtonStyle, ...closeButtonStyle }}
          onClick={onClose}
          aria-label="Close questions"
        >
          <AiOutlineClose />
        </button>
      </div>

      <div className={styles.body}>
        {message ? (
          <div className={styles.statusMessage} style={statusMessageStyle}>
            {message}
          </div>
        ) : null}
        {summary ? (
          <div className={styles.summaryBanner} style={summaryBannerStyle}>
            <span>
              <strong>{summary.correct}</strong> correct
            </span>
            <span>
              <strong>{summary.incorrect}</strong> need review
            </span>
            {typeof pendingCount === 'number' && pendingCount > 0 ? (
              <span>
                {pendingCount} question{pendingCount === 1 ? '' : 's'} remaining
              </span>
            ) : null}
          </div>
        ) : null}
        {typeof attempts === "number" && attempts > 0 ? (
          <div className={styles.attemptBadge} style={attemptBadgeStyle}>
            Attempt {attempts}
          </div>
        ) : null}
        {isLoading ? (
          <div className={styles.emptyState}>Generating questions…</div>
        ) : hasQuestions ? (
          <>
            <div className={styles.metaRow}>
              <span className={styles.questionIndex} style={questionIndexStyle}>
                Question {activeIndex + 1} of {questionCount}
              </span>
              {allAnswered ? (
                <span className={styles.badgeComplete} style={completeBadgeStyle}>
                  All answered
                </span>
              ) : null}
            </div>

            <div className={styles.prompt} style={promptStyle}>
              {currentQuestion?.prompt}
            </div>

            <div className={styles.options}>
              {currentQuestion?.options.map((option) => {
                const isSelected = currentAnswer === option.id;
                const style = isSelected
                  ? { ...optionBaseStyle, ...optionSelectedStyle }
                  : optionBaseStyle;
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`${styles.optionButton} ${isSelected ? styles.optionSelected : ""}`}
                    style={style}
                    onClick={() => handleAnswerClick(option.id)}
                    aria-pressed={isSelected}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className={styles.navigation}>
              <button
                type="button"
                className={`${styles.navButton} ${isFirst ? styles.navButtonDisabled : ""}`}
                style={isFirst ? { ...navButtonBaseStyle, ...navButtonDisabledStyle } : navButtonBaseStyle}
                onClick={onPrev}
                disabled={isFirst}
              >
                <FiChevronLeft /> Previous
              </button>

              <div className={styles.progressDots}>
                {questions.map((q, idx) => {
                  const answered = Boolean(answers[q.id]);
                  const active = idx === activeIndex;
                  const dotStyle: CSSProperties = { ...progressDotBaseStyle };
                  if (answered && !active) {
                    dotStyle.background = withOpacity(LEARNING_AI_THEME.palette.darkPrimary, 0.85); // previously rgba(39, 174, 96, 0.8)
                  }
                  if (active) {
                    dotStyle.background = questionOverlayTheme.submitButton; // previously rgba(0, 114, 248, 0.8)
                  }
                  return (
                    <span
                      key={q.id}
                      className={`${styles.progressDot} ${active ? styles.progressDotActive : ""} ${answered ? styles.progressDotAnswered : ""}`}
                      style={dotStyle}
                    />
                  );
                })}
              </div>

              {isLast ? (
                <button
                  type="button"
                  className={`${styles.navButton} ${!(allAnswered && currentAnswer) ? styles.navButtonDisabled : styles.submitButton}`}
                  onClick={handleSubmit}
                  disabled={!(allAnswered && currentAnswer) || isSubmitting}
                  style={!(allAnswered && currentAnswer) || isSubmitting ? submitButtonDisabledStyle : submitButtonStyle}
                >
                  {isSubmitting ? 'Submitting…' : 'Submit'}
                </button>
              ) : (
                <button
                  type="button"
                  className={`${styles.navButton} ${!currentAnswer ? styles.navButtonDisabled : ""}`}
                  style={!currentAnswer ? { ...navButtonBaseStyle, ...navButtonDisabledStyle } : navButtonBaseStyle}
                  onClick={onNext}
                  disabled={!currentAnswer}
                >
                  Next <FiChevronRight />
                </button>
              )}
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>No questions available.</div>
        )}
      </div>

      {children}
    </div>
  );
};

export default memo(QuestionOverlay);
