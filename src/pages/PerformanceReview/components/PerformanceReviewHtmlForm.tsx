import { useMemo, useState } from "react";
import Button from "src/components/common/Button";

import PlanReviewStyles from "src/pages/PerformanceReview/PlanReview/styles.module.scss";

type ScoreMap = Record<string, number>;

export type PerformanceReviewFormSection = {
  title: string;
  items: { label: string }[];
};

export type PerformanceReviewHtmlFormProps = {
  title?: string;
  subtitle?: string;
  scoreIntro?: string;
  sections?: PerformanceReviewFormSection[];
  submitLabel?: string;
  onSubmit?: () => void;
  submitRowClassName?: string;
};

const DEFAULT_SECTIONS: PerformanceReviewFormSection[] = [
  {
    title: "Section 1 - Job Performance (60% of total score)",
    items: [{ label: "Quality of Work" }, { label: "Quantity of Work" }],
  },
  {
    title: "Section 2 - Personal Performance (20% of total score)",
    items: [
      { label: "Dependability" },
      { label: "Attendance and Punctuality" },
      { label: "Interpersonal Skills" },
      { label: "Flexibility" },
      { label: "Communication Skills" },
      { label: "Teamwork" },
      { label: "Customer Service" },
    ],
  },
  {
    title: "Section 3 - Personal Improvement (20% of total score)",
    items: [
      { label: "Change environmental support" },
      { label: "Quality improvement support" },
      { label: "Professional Growth" },
      { label: "Developmental goal accomplishment" },
    ],
  },
];

export default function PerformanceReviewHtmlForm({
  title,
  subtitle,
  scoreIntro = "Score the performance in each job factor below on a scale of 5 - 1, as follows:",
  sections = DEFAULT_SECTIONS,
  submitLabel,
  onSubmit,
  submitRowClassName,
}: PerformanceReviewHtmlFormProps) {
  const [formScores, setFormScores] = useState<ScoreMap>({});

  const handleScoreSelect = (sectionIndex: number, itemIndex: number, score: number) => {
    setFormScores((prev) => ({
      ...prev,
      [`${sectionIndex}-${itemIndex}`]: score,
    }));
  };

  const calculateSectionScore = (sectionIndex: number, itemCount: number) => {
    let total = 0;
    for (let i = 0; i < itemCount; i += 1) {
      total += formScores[`${sectionIndex}-${i}`] || 0;
    }
    return total;
  };

  const totalScore = useMemo(() => {
    return sections.reduce((acc, section, sectionIndex) => {
      return acc + calculateSectionScore(sectionIndex, section.items.length);
    }, 0);
  }, [formScores, sections]);

  return (
    <div className={PlanReviewStyles.formPreview}>
      {(title || subtitle) && (
        <div style={{ marginBottom: 16 }}>
          {title && <h1 style={{ margin: 0 }}>{title}</h1>}
          {subtitle && <p style={{ margin: "6px 0 0", color: "var(--gray2)" }}>{subtitle}</p>}
        </div>
      )}

      <div className={PlanReviewStyles.scoreDescription}>
        <p className={PlanReviewStyles.scoreTitle}>{scoreIntro}</p>
        <div className={PlanReviewStyles.scoreList}>
          <p>
            5 = Outstanding, consistently exceeds this job factor expectation and is recognized by peers and/or
            customers as a leader and positive example for others.
          </p>
          <p>4 = Above Expectations, consistently meets and occasionally exceeds this job factor expectation.</p>
          <p>3 = Meets Expectations, consistently meets this job factor expectation.</p>
          <p>2 = Below Expectations, occasionally fails to meet this job factor expectation.</p>
          <p>
            1 = Needs Improvement, consistently fails to meet this job factor expectation and a job performance
            improvement plan is recommended.
          </p>
        </div>
      </div>

      {sections.map((section, sectionIndex) => (
        <div key={section.title} className={PlanReviewStyles.sectionPreview}>
          <h3 className={PlanReviewStyles.sectionHeading}>{section.title}</h3>

          <div className={PlanReviewStyles.scoreTable}>
            {section.items.map((item, itemIndex) => (
              <div key={item.label} className={PlanReviewStyles.scoreRow}>
                <div className={PlanReviewStyles.itemLabel}>{item.label}</div>
                <div className={PlanReviewStyles.scoreOptions}>
                  {[5, 4, 3, 2, 1].map((score) => (
                    <span
                      key={score}
                      role="button"
                      tabIndex={0}
                      className={`${PlanReviewStyles.scoreOption} ${
                        formScores[`${sectionIndex}-${itemIndex}`] === score ? PlanReviewStyles.selected : ""
                      }`}
                      onClick={() => handleScoreSelect(sectionIndex, itemIndex, score)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") handleScoreSelect(sectionIndex, itemIndex, score);
                      }}
                    >
                      {score}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={PlanReviewStyles.overallScoreSection}>
            <div className={PlanReviewStyles.overallLabel}>Overall Score</div>
            <div className={PlanReviewStyles.overallValue}>{calculateSectionScore(sectionIndex, section.items.length)}</div>
          </div>

          <div className={PlanReviewStyles.notesSection}>
            <textarea rows={2} placeholder="Enter notes here" className={PlanReviewStyles.notesInput} />
          </div>
        </div>
      ))}

      <div className={PlanReviewStyles.totalScoreSection}>
        <div className={PlanReviewStyles.totalLabel}>Total Score</div>
        <div className={PlanReviewStyles.totalValue}>{totalScore}</div>
      </div>

      {submitLabel && onSubmit && (
        <div className={submitRowClassName ?? ""}>
          <Button label={submitLabel} variant="filled" size="medium" onClick={onSubmit} />
        </div>
      )}
    </div>
  );
}
