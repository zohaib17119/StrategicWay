import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import styles from "./styles.module.scss";
import { convertTextToMath } from "./utils/textToMath";

type QuestionPopupProps = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  onAnswer: (selectedIndex: number) => void;
  onClose: () => void;
};

const QuestionPopup = ({
  question,
  options,
  correctAnswerIndex,
  explanation,
  onAnswer,
  onClose,
}: QuestionPopupProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    // Reset state when question changes
    setSelectedIndex(null);
    setIsSubmitted(false);
    setShowExplanation(false);
  }, [question]);

  const handleOptionClick = (index: number) => {
    if (isSubmitted) return;
    setSelectedIndex(index);
  };

  const handleSubmit = () => {
    if (selectedIndex === null) {
      toast.info("Please select an answer");
      return;
    }
    setIsSubmitted(true);
    setShowExplanation(true);
    
    if (selectedIndex === correctAnswerIndex) {
      toast.success("Correct! Great job!");
    } else {
      toast.error("Incorrect. Let's review the explanation.");
    }
    
    // Call onAnswer callback after a short delay
    setTimeout(() => {
      onAnswer(selectedIndex);
    }, 2000);
  };

  const getOptionClass = (index: number) => {
    if (!isSubmitted) {
      return selectedIndex === index ? styles.OptionSelected : styles.Option;
    }
    
    if (index === correctAnswerIndex) {
      return styles.OptionCorrect;
    }
    if (index === selectedIndex && index !== correctAnswerIndex) {
      return styles.OptionIncorrect;
    }
    return styles.Option;
  };

  return (
    <div className={styles.QuestionPopupOverlay}>
      <div className={styles.QuestionPopup}>
        <div className={styles.QuestionPopupHeader}>
          <h3>Question</h3>
          <button
            type="button"
            className={styles.CloseButton}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        
        <div className={styles.QuestionContent}>
          <p className={styles.QuestionText}>{convertTextToMath(question)}</p>
          
          <div className={styles.OptionsList}>
            {options.map((option, index) => (
              <button
                key={index}
                type="button"
                className={getOptionClass(index)}
                onClick={() => handleOptionClick(index)}
                disabled={isSubmitted}
              >
                <span className={styles.OptionLabel}>
                  {String.fromCharCode(65 + index)}.
                </span>
                <span className={styles.OptionText}>{convertTextToMath(option)}</span>
                {isSubmitted && index === correctAnswerIndex && (
                  <span className={styles.CorrectMark}>✓</span>
                )}
                {isSubmitted && index === selectedIndex && index !== correctAnswerIndex && (
                  <span className={styles.IncorrectMark}>✗</span>
                )}
              </button>
            ))}
          </div>

          {showExplanation && (
            <div className={styles.ExplanationBox}>
              <h4>Explanation:</h4>
              <p>{explanation}</p>
            </div>
          )}

          <div className={styles.QuestionActions}>
            {!isSubmitted ? (
              <button
                type="button"
                className={styles.SubmitButton}
                onClick={handleSubmit}
                disabled={selectedIndex === null}
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                className={styles.ContinueButton}
                onClick={onClose}
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionPopup;



