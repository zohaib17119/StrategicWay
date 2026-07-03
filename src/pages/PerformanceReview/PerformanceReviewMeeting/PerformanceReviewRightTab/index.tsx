import { useMemo, useState } from "react";
import moment from "moment";
import { toast } from "react-toastify";
import { useCustomEvent } from "@100mslive/react-sdk";

import RenderAvatar from "src/components/common/RenderAvatar";
import PerformanceReviewServices from "src/Services/performancereview.service";

import "./styles.css";

type TabKey = "profile" | "scores";

type Props = {
  meetingInfo: any;
  isHost: boolean;
  currentUserId?: string;
  onMeetingInfoChange?: (next: any) => void;
};

const PR_SHOW_SCORES_EVENT = "PR_SHOW_SCORES";

const SCORE_INTRO = "Score the performance in each job factor below on a scale of 5 - 1, as follows:";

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

function getSectionTitle(q: any) {
  return (
    q?.sectionTitle ??
    q?.sectionName ??
    q?.section ??
    q?.category ??
    q?.group ??
    q?.groupName ??
    q?.groupTitle ??
    q?.pageTitle ??
    q?.pageName ??
    "Job Performance"
  );
}

function getSectionWeight(q: any): number | undefined {
  const raw = q?.sectionWeight ?? q?.weight ?? q?.section?.weight ?? q?.groupWeight;
  const numeric = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(numeric)) return undefined;
  // Support both fraction (0..1) and percent (0..100)
  if (numeric > 0 && numeric <= 1) return Math.round(numeric * 100);
  if (numeric > 1 && numeric <= 100) return Math.round(numeric);
  return undefined;
}

function getDisplayName(u: any) {
  const first = u?.firstName ?? "";
  const last = u?.lastName ?? "";
  const full = `${first} ${last}`.trim();
  return full || u?.name || u?.email || "User";
}

function getQuestionType(q: any) {
  return String(q?.questionType ?? q?.type ?? "").toLowerCase();
}

function getQuestionLabel(q: any) {
  return q?.questionText ?? q?.questionName ?? q?.name ?? "-";
}

function getQuestionAnswer(q: any) {
  const first = Array.isArray(q?.answers) ? q.answers[0] : undefined;
  return first?.answer ?? q?.answer ?? q?.value;
}

function getQuestionScore(q: any) {
  const raw = q?.rating ?? getQuestionAnswer(q);
  const numeric = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(numeric) ? numeric : 0;
}

export default function PerformanceReviewRightTab({
  meetingInfo,
  isHost,
  currentUserId,
  onMeetingInfoChange,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>("profile");
  const [saving, setSaving] = useState(false);

  const perf = meetingInfo?.data?.performanceReview;
  const reviewee = perf?.user ?? perf?.employee ?? perf?.reviewee ?? meetingInfo?.data?.user;

  const revieweeName = useMemo(() => getDisplayName(reviewee), [reviewee]);

  const performanceReviewId =
    perf?.performanceReviewId ?? perf?._id ?? meetingInfo?.data?.performanceReviewId;

  const adminReview = perf?.adminReview ?? {};
  const questionsRaw = adminReview?.questions ?? [];
  const questions = Array.isArray(questionsRaw) ? questionsRaw : [];

  const showScoresToUser = Boolean(adminReview?.showToUser);

  const adminId = perf?.admin?._id ?? perf?.admin?.id;
  const isReviewAdmin = Boolean(
    currentUserId && adminId && String(currentUserId) === String(adminId)
  );

  const isPrivilegedViewer = Boolean(isHost || isReviewAdmin);

  const canSeeScoresTab = isPrivilegedViewer || showScoresToUser;

  const applyShowToUserToMeetingInfo = (nextValue: boolean) => {
    const nextQuestions = Array.isArray(questionsRaw)
      ? questionsRaw.map((q: any) => ({
          ...q,
          showToUser: nextValue,
        }))
      : questionsRaw;

    return {
      ...meetingInfo,
      data: {
        ...meetingInfo?.data,
        performanceReview: {
          ...perf,
          adminReview: {
            ...adminReview,
            questions: nextQuestions,
            showToUser: nextValue,
          },
        },
      },
    };
  };

  const { sendEvent: sendShowScoresEvent } = useCustomEvent({
    type: PR_SHOW_SCORES_EVENT,
    onEvent: (payload: any) => {
      const incomingId = String(payload?.performanceReviewId ?? "");
      const currentId = String(performanceReviewId ?? "");
      if (!incomingId || !currentId || incomingId !== currentId) return;

      const nextValue = Boolean(payload?.showToUser);
      onMeetingInfoChange?.(applyShowToUserToMeetingInfo(nextValue));
    },
  });

  const notesLines = useMemo(() => {
    const notesParts: string[] = [];

    if (typeof adminReview?.extraNotes === "string" && adminReview.extraNotes.trim()) {
      notesParts.push(adminReview.extraNotes.trim());
    }

    questions
      .filter((q: any) => getQuestionType(q) !== "rating")
      .forEach((q: any) => {
        const label = getQuestionLabel(q);
        const value = (q?.comment ?? getQuestionAnswer(q) ?? "").toString();
        if (value.trim()) notesParts.push(`Notes: ${value.trim()}`);
        else if (label && label !== "-") {
          // keep label context if backend uses separate comment prompts
          const alt = (getQuestionAnswer(q) ?? "").toString();
          if (alt.trim()) notesParts.push(`${label}: ${alt.trim()}`);
        }
      });

    return notesParts.filter(Boolean);
  }, [adminReview?.extraNotes, questions]);

  const groupedSections = useMemo(() => {
    const ratingQuestions = questions.filter(
      (q: any) => getQuestionType(q) === "rating"
    );

    const order: string[] = [];
    const byTitle = new Map<
      string,
      {
        title: string;
        weight?: number;
        items: Array<{
          id: string;
          label: string;
          score: number;
          showToUser: boolean;
        }>;
      }
    >();

    ratingQuestions.forEach((q: any, idx: number) => {
      const title = String(getSectionTitle(q) ?? "Section").trim() || "Section";
      if (!byTitle.has(title)) {
        order.push(title);
        byTitle.set(title, {
          title,
          weight: getSectionWeight(q),
          items: [],
        });
      }
      const entry = byTitle.get(title)!;
      entry.weight = entry.weight ?? getSectionWeight(q);

      const id = String(
        q?._id ?? q?.id ?? q?.questionId ?? q?.questionName ?? q?.name ?? idx
      );
      const label = getQuestionLabel(q);
      const score = getQuestionScore(q);
      const showToUser = Boolean(q?.showToUser ?? q?.visibleToUser ?? q?.shareToUser ?? true);

      entry.items.push({ id, label, score, showToUser });
    });

    return order
      .map((title) => byTitle.get(title)!)
      .filter(Boolean);
  }, [questions]);

  const profileFields = useMemo(() => {
    const job =
      reviewee?.position ??
      reviewee?.jobTitle ??
      reviewee?.designation ??
      reviewee?.title ??
      "-";

    const appliedRaw =
      reviewee?.dateApplied ??
      reviewee?.appliedAt ??
      reviewee?.applicationDate ??
      reviewee?.createdAt;
    const dateApplied = appliedRaw ? moment(appliedRaw).isValid() ? moment(appliedRaw).format("MM-DD-YYYY") : "-" : "-";

    const city =
      (typeof reviewee?.location === "object" && reviewee?.location ? (reviewee as any).location?.city : undefined) ??
      reviewee?.city;
    const country =
      (typeof reviewee?.location === "object" && reviewee?.location ? (reviewee as any).location?.country : undefined) ??
      reviewee?.country;

    const cityText = typeof city === "string" ? city.trim() : "";
    const countryText = typeof country === "string" ? country.trim() : "";
    const locationValue = cityText
      ? countryText
        ? `${cityText}, ${countryText}`
        : cityText
      : countryText || "-";

    const phone =
      reviewee?.phoneNumber ??
      reviewee?.phone ??
      reviewee?.mobile ??
      reviewee?.mobileNumber ??
      "-";

    const reviewPeriodFrom = perf?.reviewPeriodFrom;
    const reviewPeriodTo = perf?.reviewPeriodTo;
    const reviewPeriod =
      reviewPeriodFrom && reviewPeriodTo
        ? `${moment(reviewPeriodFrom).format("MM-DD-YYYY")} to ${moment(reviewPeriodTo).format("MM-DD-YYYY")}`
        : "-";

    return [
      { label: "Job", value: job || "-" },
      { label: "Date Applied", value: dateApplied },
      { label: "Email", value: reviewee?.email ?? "-" },
      { label: "Review Period", value: reviewPeriod },
      { label: "Meeting Date", value: meetingInfo?.fromTime ? moment(meetingInfo.fromTime).format("MM-DD-YYYY") : "-" },
      { label: "Location", value: locationValue },
      { label: "Phone Number", value: phone || "-" },
    ];
  }, [meetingInfo?.fromTime, perf?.reviewPeriodFrom, perf?.reviewPeriodTo, reviewee]);

  const handleToggleShowScores = async (nextValue: boolean) => {
    if (!isPrivilegedViewer) return;
    if (!performanceReviewId) {
      toast.error("Missing performance review id");
      return;
    }

    setSaving(true);
    try {
      // Do NOT persist this; it's a realtime visibility toggle for the meeting only.
      onMeetingInfoChange?.(applyShowToUserToMeetingInfo(nextValue));
      sendShowScoresEvent({ performanceReviewId, showToUser: nextValue });
      toast.success(nextValue ? `Scores shared with ${revieweeName}` : `Scores hidden from ${revieweeName}`);
    } catch (e: any) {
      toast.error(e?.message || "Failed to broadcast visibility");
    } finally {
      setSaving(false);
    }
  };

  const updateAdminReview = async (next: { questions?: any; extraNotes?: any; showToUser?: boolean }) => {
    if (!isPrivilegedViewer) return;
    if (!performanceReviewId) {
      toast.error("Missing performance review id");
      return;
    }

    setSaving(true);
    try {
      const nextQuestions = next.questions ?? questionsRaw;
      const nextExtraNotes = next.extraNotes ?? adminReview?.extraNotes;

      await PerformanceReviewServices.update(String(performanceReviewId), {
        adminReview: {
          questions: nextQuestions,
          extraNotes: nextExtraNotes,
        },
      });

      const nextMeetingInfo = {
        ...meetingInfo,
        data: {
          ...meetingInfo?.data,
          performanceReview: {
            ...perf,
            adminReview: {
              ...adminReview,
              questions: nextQuestions,
              extraNotes: nextExtraNotes,
            },
          },
        },
      };

      onMeetingInfoChange?.(nextMeetingInfo);
    } catch (e: any) {
      toast.error(e?.response?.data?.message || e?.message || "Failed to update scores");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleQuestionShowToUser = async (questionId: string, nextValue: boolean) => {
    const nextQuestions = Array.isArray(questionsRaw)
      ? questionsRaw.map((q: any) => {
          const id = String(q?._id ?? q?.id ?? q?.questionId ?? q?.questionName ?? q?.name ?? "");
          if (!id || id !== String(questionId)) return q;
          return {
            ...q,
            showToUser: nextValue,
          };
        })
      : questionsRaw;

    await updateAdminReview({ questions: nextQuestions });
  };

  const handleToggleShowAll = async (nextValue: boolean) => {
    await handleToggleShowScores(nextValue);
  };

  return (
    <div className="prRightTab">
      <div className="prHeader">
        <div className="profile_user_image" style={{ width: "25%", display: "flex", justifyContent: "center" }}>
          <RenderAvatar
            varaint="round"
            size="small"
            name={revieweeName}
            backgroundColor={"primary"}
          />
        </div>
        <div className="prUser">
          <h3>{revieweeName}</h3>
          <span>{reviewee?.email ?? ""}</span>
        </div>
      </div>
      <div className="prTabs">
        <div className="prTabsBar">
          <ul>
            <li
              className={`cursor-pointer ${activeTab === "profile" ? "prActive" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </li>
            {canSeeScoresTab ? (
              <li
                className={`cursor-pointer ${activeTab === "scores" ? "prActive" : ""}`}
                onClick={() => setActiveTab("scores")}
              >
                Scores
              </li>
            ) : null}
          </ul>

          {activeTab === "scores" && canSeeScoresTab && isPrivilegedViewer ? (
            <label className="prShowAllToggle">
              <input
                type="checkbox"
                checked={showScoresToUser}
                disabled={saving}
                onChange={(e) => handleToggleShowAll(e.target.checked)}
              />
              <span>{`Show all to ${revieweeName}`}</span>
            </label>
          ) : null}
        </div>
      </div>

      

      <div className="prContent">
        {activeTab === "profile" ? (
          <>
            {profileFields.map((f) => (
              <div key={f.label} className="prFieldRow">
                <div className="prFieldLabel">{f.label}</div>
                <div className="prFieldValue">{f.value}</div>
              </div>
            ))}
          </>
        ) : null}

        {activeTab === "scores" && canSeeScoresTab ? (
          <>
            <div className="prScoreDescription">
              <div className="prScoreIntro">{SCORE_INTRO}</div>
              <div className="prScoreScale">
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

            {groupedSections.map((section, index) => {
              const scores = section.items.map((i) => i.score);
              const overall = averageScore(scores);
              const weightLabel =
                typeof section.weight === "number"
                  ? ` (${section.weight}% of total score)`
                  : "";

              return (
                <div key={section.title + index} className="prScoreSection">
                  <div className="prSectionHeading">
                    {`Section ${index + 1} - ${section.title}${weightLabel}`}
                  </div>

                  <div className="prScoreTable">
                    {section.items.map((item) => (
                      <div key={item.id} className="prQuestionBlock">
                        <div className="prScoreRow">
                          <div className="prItemLabel">{item.label}</div>
                          <div className="prScoreCircle">{item.score}</div>
                        </div>
                        {/* <label className="prInlineCheckbox">
                          <input
                            type="checkbox"
                            checked={item.showToUser}
                            disabled={!isPrivilegedViewer || saving}
                            onChange={(e) =>
                              handleToggleQuestionShowToUser(item.id, e.target.checked)
                            }
                          />
                          <span>{`Show to ${revieweeName}`}</span>
                        </label> */}
                      </div>
                    ))}
                  </div>

                  <div className="prOverallRow">
                    <div className="prOverallLabel">Overall Score</div>
                    <div className="prOverallValue">{formatScore(overall)}</div>
                  </div>

                  {/* <label className="prInlineCheckbox prOverallCheckbox">
                    <input
                      type="checkbox"
                      checked={showScoresToUser}
                      disabled={!isPrivilegedViewer || saving}
                      onChange={(e) => handleToggleShowScores(e.target.checked)}
                    />
                    <span>{`Show to ${revieweeName}`}</span>
                  </label> */}

                  <div className="prNotes">
                    <div className="prNotesHeading">Notes</div>
                    <div className="prNotesBody">
                      {notesLines.length ? (
                        notesLines.map((line, i) => (
                          <div key={i} className="prNotesLine">
                            {line}
                          </div>
                        ))
                      ) : (
                        <div className="prNotesEmpty">-</div>
                      )}
                    </div>

                    {/* <label className="prInlineCheckbox prNotesCheckbox">
                      <input
                        type="checkbox"
                        checked={showScoresToUser}
                        disabled={!isPrivilegedViewer || saving}
                        onChange={(e) => handleToggleShowScores(e.target.checked)}
                      />
                      <span>{`Show to ${revieweeName}`}</span>
                    </label> */}
                  </div>
                </div>
              );
            })}
          </>
        ) : null}
      </div>
    </div>
  );
}
