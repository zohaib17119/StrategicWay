import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import Styles from "src/pages/PerformanceReview/PastPerformanceReviewDetails/styles.module.scss";
import moment from "moment";
import PerformanceReviewScoreSummary from "src/pages/PerformanceReview/components/PerformanceReviewScoreSummary";
import PlanReviewStyles from "src/pages/PerformanceReview/PlanReview/styles.module.scss";
import { usePerformanceReviewById } from "src/hooks/form/usePerformanceReview";
import Skeleton from "react-loading-skeleton";

type TabKey = "supervisor" | "self" | "video";

const PastPerformanceReviewDetails = () => {
  const navigate = useNavigate();
  const { id, reviewId } = useParams();
  const [activeTab, setActiveTab] = useState<TabKey>("supervisor");

  const { isLoading, performanceReviewById, fetchById } = usePerformanceReviewById();
  const review = performanceReviewById;

  useEffect(() => {
    if (!reviewId) return;
    fetchById(reviewId);
  }, [fetchById, reviewId]);

  const formatTemplateLabel = (templateIdentifier?: string) => {
    if (!templateIdentifier) return "Past Performance Review";
    const last = templateIdentifier.split(".").pop() || templateIdentifier;
    return last
      .replace(/[_-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  const toScoreSummarySection = (reviewSide: any, title: string) => {
    const questionsRaw = reviewSide?.questions ?? [];
    const questions = Array.isArray(questionsRaw) ? questionsRaw : [];

    const items: { label: string; score: number }[] = [];
    const notesParts: string[] = [];

    if (typeof reviewSide?.extraNotes === "string" && reviewSide.extraNotes.trim()) {
      notesParts.push(reviewSide.extraNotes.trim());
    }

    for (const q of questions) {
      const label = q?.name ?? q?.title ?? q?.label ?? "-";
      const firstAnswer = Array.isArray(q?.answers) ? q.answers[0] : undefined;
      const rawAnswer = firstAnswer?.answer;

      const numeric =
        typeof rawAnswer === "number"
          ? rawAnswer
          : rawAnswer === null || rawAnswer === undefined || rawAnswer === ""
            ? NaN
            : Number(rawAnswer);

      if (Number.isFinite(numeric)) {
        items.push({ label, score: numeric });
        continue;
      }

      const fallbackText =
        (typeof rawAnswer === "string" ? rawAnswer : "") ||
        (typeof q?.comment === "string" ? q.comment : "");

      if (fallbackText && fallbackText.trim()) {
        notesParts.push(`${label}: ${fallbackText.trim()}`);
      }
    }

    return {
      title,
      items,
      notes: notesParts.join("\n"),
    };
  };

  const supervisorSections = useMemo(() => {
    return [toScoreSummarySection(review?.adminReview, "Supervisor Evaluation")];
  }, [review]);

  const selfSections = useMemo(() => {
    return [toScoreSummarySection(review?.userReview, "Employee Self-Assessment")];
  }, [review]);

  const videoUrl =
    review?.meetingRecordingUrl ?? review?.adminReview?.meetingRecordingUrl ?? review?.userReview?.meetingRecordingUrl;

  const reviewPeriodLabel = useMemo(() => {
    const from = review?.reviewPeriodFrom;
    const to = review?.reviewPeriodTo;
    if (!from || !to) return "-";
    return `${moment(from).format("MM/DD/YYYY")} to ${moment(to).format("MM/DD/YYYY")}`;
  }, [review]);

  if (isLoading && !review) {
    return (
      <>
        <div className={Styles.headerRow}>
          <Skeleton height={24} width={220} />
          <Skeleton height={36} width={90} style={{ borderRadius: 999 }} />
        </div>
        <div className={Styles.detailsContainer}>
          <div style={{ marginTop: 12 }}>
            <Skeleton height={16} width={260} style={{ marginBottom: 8 }} />
            <Skeleton height={14} width={320} style={{ marginBottom: 12 }} />
          </div>
          <div className={Styles.tabBar}>
            <Skeleton height={30} width={180} style={{ marginRight: 8 }} />
            <Skeleton height={30} width={200} style={{ marginRight: 8 }} />
            <Skeleton height={30} width={200} />
          </div>
          <div className={PlanReviewStyles.planReviewContainer} style={{ marginTop: 16 }}>
            <div className={PlanReviewStyles.previewSection}>
              <Skeleton height={420} />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!review) {
    return (
      <>
        <div className={Styles.headerRow}>
          <Heading label="Past Performance Review" variant="heading1" customClasses="f20 my-2" />
          <Button
            label="Back"
            variant="outlined"
            size="medium"
            onClick={() => navigate(`/performance-review/past-reviews/${id}`)}
          />
        </div>
        <div style={{ marginTop: 16 }}>
          <Heading label="Review not found." variant="heading4" customClasses="graphik-reg" />
        </div>
      </>
    );
  }

  return (
    <>
      <div className={Styles.detailsContainer}>
        <div className={Styles.headerRow}>
          <div className={Styles.metaBlock}>
            <Heading
              label={review?.createdAt ? moment(review.createdAt).format("MMM DD, YYYY") : "Past Performance Review"}
              variant="heading1"
              customClasses="f20 my-2"
            />
            <Heading
              label={`${formatTemplateLabel(review?.templateIdentifier)} • ${reviewPeriodLabel}`}
              variant="heading4"
              customClasses="graphik-reg-i c-gray"
            />
          <div className={Styles.tabBar}>
            <button
              type="button"
              className={`${Styles.tabBtn} ${activeTab === "supervisor" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("supervisor")}
            >
              Supervisor Evaluation
            </button>
            <button
              type="button"
              className={`${Styles.tabBtn} ${activeTab === "self" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("self")}
            >
              Employee Self-Assessment
            </button>
            <button
              type="button"
              className={`${Styles.tabBtn} ${activeTab === "video" ? Styles.activeTab : ""}`}
              onClick={() => setActiveTab("video")}
            >
              Performance Review Video
            </button>
          </div>
          </div>

          <Button
            label="Back"
            variant="outlined"
            size="medium"
            onClick={() => navigate(`/performance-review/past-reviews/${id}`)}
          />
        </div>

        <div className={Styles.contentWrap}>
          {activeTab === "supervisor" ? (
            <div className={PlanReviewStyles.planReviewContainer}>
              <div className={PlanReviewStyles.previewSection}>
                <PerformanceReviewScoreSummary sections={supervisorSections} />
              </div>
            </div>
          ) : null}

          {activeTab === "self" ? (
            <div className={PlanReviewStyles.planReviewContainer}>
              <div className={PlanReviewStyles.previewSection}>
                <PerformanceReviewScoreSummary sections={selfSections} />
              </div>
            </div>
          ) : null}

          {activeTab === "video" ? (
            <div className={PlanReviewStyles.planReviewContainer}>
              <div className={PlanReviewStyles.previewSection}>
                {/* Video Section */}
                <div className={Styles.videoSectionWrapper}>
                  <div className={Styles.videoContent}>
                    <h3 className={Styles.videoSectionTitle}>Performance Review Meeting</h3>
                    {videoUrl ? (
                      <div className={Styles.videoPlayer}>
                        <video controls src={videoUrl} />
                      </div>
                    ) : (
                      <div className={Styles.noVideoPlaceholder}>
                        <div className={Styles.videoIcon}>📹</div>
                        <p className={Styles.noVideoText}>No recording available</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Extra Notes Section */}
                <div className={Styles.notesWrapper}>
                  <div className={Styles.notesContent}>
                    <h3 className={Styles.notesSectionTitle}>Extra Notes</h3>
                    <div className={Styles.notesInputWrapper}>
                      <textarea
                        readOnly
                        rows={5}
                        value={review?.adminReview?.extraNotes ?? review?.userReview?.extraNotes ?? ""}
                        placeholder="No notes available"
                        className={Styles.notesTextArea}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default PastPerformanceReviewDetails;
