import { ReactNode } from "react";
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import PlanReviewStyles from "src/pages/PerformanceReview/PlanReview/styles.module.scss";

export type PerformanceReviewScoreSummaryItem = {
  label: string;
  score: number;
};

export type PerformanceReviewScoreSummarySection = {
  title: string;
  items: PerformanceReviewScoreSummaryItem[];
  notes?: string;
};

export type PerformanceReviewScoreSummaryProps = {
  scoreIntro?: string;
  sections: PerformanceReviewScoreSummarySection[];
  footer?: ReactNode;
};

const DEFAULT_SCORE_INTRO = "Score the performance in each job factor below on a scale of 5 - 1, as follows:";

function averageScore(scores: number[]) {
  if (!scores.length) return 0;
  const total = scores.reduce((acc, v) => acc + v, 0);
  return total / scores.length;
}

function formatScore(value: number) {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export default function PerformanceReviewScoreSummary({
  scoreIntro = DEFAULT_SCORE_INTRO,
  sections,
  footer,
}: PerformanceReviewScoreSummaryProps) {
  const allScores = sections.flatMap((s) => s.items.map((i) => i.score));
  const totalScore = averageScore(allScores);

  return (
    <div className={PlanReviewStyles.formPreview}>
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

      {sections.map((section) => {
        const sectionScores = section.items.map((i) => i.score);
        const sectionOverall = averageScore(sectionScores);

        return (
          <div key={section.title} className={PlanReviewStyles.sectionPreview}>
            <h3 className={PlanReviewStyles.sectionHeading}>{section.title}</h3>

            <Row>
              <Col md={6}>
                <div className={PlanReviewStyles.scoreTable}>
                  {section.items.map((item) => (
                    <div key={item.label} className={PlanReviewStyles.scoreRow}>
                      <div className={PlanReviewStyles.itemLabel}>{item.label}</div>
                      <div className={PlanReviewStyles.scoreOptions}>
                        <span className={`${PlanReviewStyles.scoreOption} ${PlanReviewStyles.selected}`}>{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={PlanReviewStyles.overallScoreSection}>
                  <div className={PlanReviewStyles.overallLabel}>Overall Score</div>
                  <div className={PlanReviewStyles.overallValue}>{formatScore(sectionOverall)}</div>
                </div>
              </Col>

              <Col md={6}>
                <Heading label="Notes" variant="heading4" className="graphik-reg-i c-gray" />
                <div className="mt-2">
                  <Heading
                    label={section.notes ?? ""}
                    variant="heading4"
                    customClasses="graphik-reg"
                  />
                </div>
              </Col>
            </Row>
          </div>
        );
      })}
     <div className={PlanReviewStyles.divider}></div>
      <Row>
        <Col md={6}>
          <div className={PlanReviewStyles.totalScoreSection}>
            <div className={PlanReviewStyles.totalLabel}>Total Score</div>
            <div className={PlanReviewStyles.totalValue}>{formatScore(totalScore)}</div>
          </div>
        </Col>
      </Row>

      {footer}
    </div>
  );
}
