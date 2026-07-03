import { useRef, useState, useEffect } from "react";
import styles from "./styles.module.scss";
import { FiLock } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { toast } from "react-toastify";
import ProblemComposer from "./ProblemComposer";

import Button from 'src/components/common/Button'
const RobiMark = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg";

type SolvePanelProps = {
  onSubmit?: (question: string) => void;
  isListening?: boolean;
  transcriptText?: string;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  // Session control props
  sessionActive?: boolean;
  sessionLoading?: boolean;
  selectedSession?: any | null;
  onStartSession?: () => void;
  onStopSession?: () => void;
  onUnselectSession?: () => void;
};

const SolvePanel = ({ 
  onSubmit, 
  isListening = false, 
  transcriptText = "", 
  disabled = false, 
  value, 
  onChange,
  sessionActive = false,
  sessionLoading = false,
  selectedSession = null,
  onStartSession,
  onStopSession,
  onUnselectSession,
}: SolvePanelProps) => {
  const [question, setQuestion] = useState(value || "");
  const [composerKey, setComposerKey] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Update question when value prop changes (avoid unnecessary rerenders)
  const prevValueRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    // Only update if value actually changed from parent
    if (value !== undefined && value !== prevValueRef.current) {
      prevValueRef.current = value;
      if (value !== question) {
        setQuestion(value);
        // Reset composerKey when value changes externally (e.g., session selection)
        // This ensures ProblemComposer properly updates with the new value
        setComposerKey((prev) => prev + 1);
      }
    }
  }, [value, question]);

  // Update question when transcript text changes (from Deepgram)
  useEffect(() => {
    if (transcriptText && !disabled) {
      const newQuestion = question + (question ? " " : "") + transcriptText;
      setQuestion(newQuestion);
      onChange?.(newQuestion);
    }
  }, [transcriptText, disabled]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setFileName(null);
      return;
    }
    setFileName(file.name);
    toast.success("File attached — parsing will be wired soon.");
  };

  const handleRemoveFile = () => {
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSolve = () => {
    if (disabled) return;
    const trimmed = (question || "").trim();
    if (!trimmed) {
      toast.info("Enter a problem before asking the tutor.");
      return;
    }

    onSubmit?.(trimmed);
    // Clear question after submission
    setQuestion("");
    onChange?.("");
    setComposerKey((prev) => prev + 1);
  };

  const handleClear = () => {
    if (disabled) return;
    setQuestion("");
    onChange?.("");
    setComposerKey((prev) => prev + 1);
    toast.success("Input cleared.");
  };

  const handleQuestionChange = (serialized: string) => {
    if (disabled) return;
    setQuestion(serialized);
    onChange?.(serialized);
  };

  return (
    <section className={styles.SolvePanel}>
      {selectedSession && !sessionActive && (
        <div className={styles.SelectedSessionInfo}>
          <div className={styles.SelectedSessionContent}>
            <span className={styles.SelectedSessionLabel}>Selected session:</span>
            <span className={styles.SelectedSessionTitle}>{selectedSession.title || 'Untitled Session'}</span>
          </div>
          {onUnselectSession && (
            <button
              type="button"
              className={styles.UnselectSessionButton}
              onClick={onUnselectSession}
              title="Unselect session"
            >
              <RxCross2 />
            </button>
          )}
        </div>
      )}
      
      <div className={styles.SolveActions}>
        <div>
          {/* <Button
            variant="filled"
            label="Upload a file"
            size="medium"
            prefixicon={<FiLock />}
            color="outlined"
            customClasses="bg-white"
            onClick={() => {}} // Disabled - no action
            disabled={true}
          />
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="d-none"
            onChange={handleFileChange}
          /> */}
        </div>
        <div className={styles.SolveActionButtons}>
          <Button
            label={
              sessionActive 
                ? "Stop session" 
                : selectedSession 
                  ? "Continue session" 
                  : "Begin new session"
            }
            color="primary"
            size="medium"
            isLoading={sessionLoading}
            onClick={() => {
              if (sessionActive) {
                onStopSession?.();
              } else {
                onStartSession?.();
              }
            }}
            disabled={sessionLoading}
          />
        </div>
      </div>

      <div className={styles.SolveInputBox}>
        <img fetchPriority="high" decoding="async" src={RobiMark} alt="Robi" />
        <ProblemComposer
          key={composerKey}
          disabled={disabled || !!selectedSession}
          value={question}
          onChange={({ serialized }) => {
            handleQuestionChange(serialized);
          }}
        />
      </div>

      {fileName ? (
        <div className={styles.FileChip}>
          <span>{fileName}</span>
          <button type="button" className={styles.RemoveFileButton} onClick={handleRemoveFile}>
            <RxCross2 />
          </button>
        </div>
      ) : null}
    </section>
  );
};

export default SolvePanel;
