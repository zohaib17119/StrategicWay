import { useEffect, lazy, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import cloneDeep from "lodash/cloneDeep";
import { BsCameraVideo, BsCameraVideoOff, BsMic, BsMicMute } from "react-icons/bs";
import { CgScreen } from "react-icons/cg";
import { MdOutlineStopScreenShare } from "react-icons/md";

import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import Loading from "src/components/Loading";
import VideoRoom from "src/pages/VideoCall";
import PerformanceReviewMeetingService, {
  PerformanceReviewJoinRole,
} from "src/Services/performanceReviewMeeting.service";
import { useUpdatePerformanceReview } from "src/hooks/form/usePerformanceReview";
import WorkspacePeerVideo from "src/components/WorkspacePeerVideo";
import WorkspaceShareScreenVideo from "src/components/WorkspaceShareScreenVideo";


import "./InterviewSpace.css";
import PerformanceReviewRightTab from "./PerformanceReviewRightTab";

const ConfirmationModal = lazy(
  () => import("src/components/Modals/ConfirmationModal")
);

const normalizeMeetingStatus = (status: unknown) =>
  String(status ?? "").toLowerCase();

const getQuestionType = (q: any) => String(q?.questionType ?? q?.type ?? "").toLowerCase();

const getQuestionLabel = (q: any) => q?.questionText ?? q?.questionName ?? q?.name ?? "-";

const getQuestionAnswer = (q: any) => {
  const first = Array.isArray(q?.answers) ? q.answers[0] : undefined;
  return first?.answer ?? q?.answer ?? q?.value;
};

const getQuestionScore = (q: any) => {
  const raw = q?.rating ?? getQuestionAnswer(q);
  const numeric = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(numeric) ? numeric : 0;
};

function getDisplayName(u: any) {
  const first = u?.firstName ?? "";
  const last = u?.lastName ?? "";
  const full = `${first} ${last}`.trim();
  return full || u?.name || u?.email || "User";
}

function buildPerformanceReviewNotesText(meetingInfo: any) {
  const perf = meetingInfo?.data?.performanceReview;
  const reviewee = perf?.user ?? perf?.employee ?? perf?.reviewee ?? meetingInfo?.data?.user;
  const revieweeName = getDisplayName(reviewee);
  const revieweeEmail = reviewee?.email ?? "";

  const reviewPeriodFrom = perf?.reviewPeriodFrom;
  const reviewPeriodTo = perf?.reviewPeriodTo;
  const reviewPeriod =
    reviewPeriodFrom && reviewPeriodTo
      ? `${new Date(reviewPeriodFrom).toLocaleDateString()} to ${new Date(reviewPeriodTo).toLocaleDateString()}`
      : "-";

  const meetingDate = meetingInfo?.fromTime
    ? new Date(meetingInfo.fromTime).toLocaleDateString()
    : "-";

  const adminReview = perf?.adminReview ?? {};
  const questions = Array.isArray(adminReview?.questions) ? adminReview.questions : [];
  const ratingQuestions = questions.filter(
    (q: any) => getQuestionType(q) === "rating"
  );

  const lines: string[] = [];
  lines.push("Performance Review Notes");
  lines.push("");
  lines.push(`Employee: ${revieweeName}${revieweeEmail ? ` (${revieweeEmail})` : ""}`);
  lines.push(`Review Period: ${reviewPeriod}`);
  lines.push(`Meeting Date: ${meetingDate}`);
  lines.push("");

  if (ratingQuestions.length) {
    lines.push("Scores:");
    ratingQuestions.forEach((q: any) => {
      const label = getQuestionLabel(q);
      const score = getQuestionScore(q);
      lines.push(`- ${label}: ${score}`);
    });
    lines.push("");
  }

  const notes: string[] = [];
  if (typeof adminReview?.extraNotes === "string" && adminReview.extraNotes.trim()) {
    notes.push(adminReview.extraNotes.trim());
  }

  questions
    .filter((q: any) => getQuestionType(q) !== "rating")
    .forEach((q: any) => {
      const label = getQuestionLabel(q);
      const value = (q?.comment ?? getQuestionAnswer(q) ?? "").toString();
      if (value.trim()) notes.push(label && label !== "-" ? `${label}: ${value.trim()}` : value.trim());
    });

  lines.push("Notes:");
  if (notes.length) {
    notes.forEach((n) => lines.push(`- ${n}`));
  } else {
    lines.push("- -");
  }

  return lines.join("\n");
}

const PerformanceReviewMeeting = () => {
  const { user } = useAuth() as any;
  const params = useParams();
  const navigate = useNavigate();
  const { updatePerformanceReview } = useUpdatePerformanceReview();

  const { LocalPeer } = use100Ms();
  const {
    peers,
    presenters,
    amIScreenSharing,
    isLocalAudioEnabled,
    isLocalVideoEnabled,
    toggleLocalAudio,
    toggleLocalVideo,
    setScreenShareEnabled,
    joinCall,
    isConnected,
    isRecordingOn,
    toggleRecording,
    leaveRoom,
  } = use100Ms(LocalPeer);

  const [status, setStatus] = useState<"pending" | "error" | "success" | "idle">("idle");
  const [meetingInfo, setMeetingInfo] = useState<any>(null);
  const [roomToken, setRoomToken] = useState<string>("");
  const [joining, setJoining] = useState(false);
  const [toggleConfirmationPopupOpen, setToggleConfirmationPopupOpen] =
    useState(false);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [startMeetingIfScheduledForFuture, setStartMeetingIfScheduledForFuture] =
    useState(false);
  const completionSentRef = useRef(false);
  const wasConnectedRef = useRef(false);

  const notesText = useMemo(
    () => buildPerformanceReviewNotesText(meetingInfo),
    [meetingInfo]
  );

  const meetingStatus = useMemo(
    () => normalizeMeetingStatus(meetingInfo?.data?.meetingStatus),
    [meetingInfo?.data?.meetingStatus]
  );

  const isCurrentUserHostOfMeeting = useMemo(() => {
    const adminId =
      meetingInfo?.data?.performanceReview?.adminReview?.admin?._id ??
      meetingInfo?.data?.performanceReview?.adminReview?.admin?.id ??
      meetingInfo?.data?.performanceReview?.admin?._id ??
      meetingInfo?.data?.performanceReview?.admin?.id ??
      meetingInfo?.data?.admin?._id ??
      meetingInfo?.data?.admin?.id ??
      meetingInfo?.data?.createdBy;
    if (adminId) return adminId === user?._id;
    const hosts = meetingInfo?.data?.hosts ?? [];
    return hosts.some((host: any) => host?._id === user?._id);
  }, [meetingInfo?.data?.performanceReview, meetingInfo?.data?.admin, meetingInfo?.data?.createdBy, meetingInfo?.data?.hosts, user?._id]);

  const joinRole: PerformanceReviewJoinRole = useMemo(
    () => (isCurrentUserHostOfMeeting ? "host" : "speaker"),
    [isCurrentUserHostOfMeeting]
  );

  const toggleConfirmationPopup = () => {
    setToggleConfirmationPopupOpen((prev) => !prev);
  };

  const handleJoinCall = async () => {
    const roomId = meetingInfo?.data?.hmsroomId;
    if (!roomId) return;

    setStatus("pending");
    try {
      const response = await PerformanceReviewMeetingService.joinRoom({
        roomId,
        role: joinRole,
      });

      const token =
        (typeof response?.data?.data === "string" ? response.data.data : undefined) ??
        response?.data?.data?.token ??
        response?.data?.data?.roomToken ??
        response?.data?.token ??
        response?.data?.roomToken;

      if (typeof token === "string" && token.length) {
        setRoomToken(token);
      }
      setStatus("success");
    } catch (error: any) {
      setStatus("error");
      console.error("Failed to join performance review room", error);
    }

    setStartMeetingIfScheduledForFuture(false);
  };

  const checkMeetingStatus = () => {
    const currentDate = new Date();
    const meetingStartDate = new Date(meetingInfo?.fromTime);
    const currentDateInMilliseconds = currentDate.getTime();
    const meetingStartDateInMilliseconds = new Date(
      meetingStartDate.getTime() - 5 * 60 * 60 * 1000
    ).getTime();

    if (Number.isFinite(meetingStartDateInMilliseconds) && currentDateInMilliseconds < meetingStartDateInMilliseconds) {
      setStartMeetingIfScheduledForFuture(true);
      toggleConfirmationPopup();
      return;
    }
    handleJoinCall();
  };

  const handleRequestLeave = () => {
    setLeaveConfirmOpen(true);
  };
  console.log('meeting info', meetingInfo);
  const handleConfirmLeave = async () => {
    try {
      setLeaving(true);
      await markReviewCompleted();
      await leaveRoom();
    } finally {
      setLeaving(false);
      setRoomToken("");
      setLeaveConfirmOpen(false);
      navigate("/", { replace: true, state: { prCompleteNotes: notesText } });
    }
  };

  const markReviewCompleted = async () => {
    if (!isCurrentUserHostOfMeeting) return;
    if (completionSentRef.current) return;
    const performanceReviewId =
      meetingInfo?.data?.performanceReview?.performanceReviewId ??
      meetingInfo?.data?.performanceReview?._id ??
      meetingInfo?.data?.performanceReview?.id ??
      meetingInfo?.data?.performanceReviewId?._id ??
      meetingInfo?.data?.performanceReviewId?.id ??
      meetingInfo?.data?.performanceReviewId ??
      meetingInfo?.performanceReview?._id ??
      meetingInfo?.performanceReview?.id ??
      meetingInfo?.performanceReviewId?._id ??
      meetingInfo?.performanceReviewId?.id ??
      meetingInfo?.performanceReviewId;

    const scheduleId = meetingInfo?._id ?? meetingInfo?.data?._id;

    if (!performanceReviewId) return;
    completionSentRef.current = true;
    try {
      await updatePerformanceReview(performanceReviewId, {
        status: "COMPLETED",
        scheduleId,
        extraNotes: null,
      });
    } catch (error) {
      completionSentRef.current = false;
      console.error("Failed to mark performance review completed", error);
    }
  };

  useEffect(() => {
    if (isConnected) {
      leaveRoom();
    }
    return () => {
      leaveRoom();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!roomToken) return;
    if (isConnected) return;

    let cancelled = false;
    (async () => {
      try {
        setJoining(true);
        await joinCall(
          getDisplayName(user),
          roomToken,
          {
            profilePicUrl: user?.profilePicUrl,
            email: user?.email,
            userId: user?._id,
            meetingId: meetingInfo?.data?._id,
          },
          true
        );
      } catch (e) {
        console.error("Failed to join room via 100ms SDK", e);
      } finally {
        if (!cancelled) setJoining(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [roomToken, isConnected, joinCall, user, meetingInfo?.data?._id]);

  useEffect(() => {
    if (isConnected && !isRecordingOn) {
      toggleRecording();
    }
  }, [isConnected, isRecordingOn, toggleRecording]);

  useEffect(() => {
    if (isConnected) {
      wasConnectedRef.current = true;
      return;
    }
    if (wasConnectedRef.current) {
      markReviewCompleted();
    }
  }, [isConnected]);

  const showCustomRoom = Boolean(isConnected);
  const showJoinScreen = !showCustomRoom;

  const activePresenter = Array.isArray(presenters) && presenters.length ? presenters[0] : null;
  const remotePeers = Array.isArray(peers) ? peers.filter((p) => !p?.isLocal) : [];
  const visiblePeers = Array.isArray(peers) ? peers : [];

  useEffect(() => {
    const scheduleId = String(params?.id ?? "");
    if (!scheduleId) return;

    let isMounted = true;
    (async () => {
      setStatus("pending");
      try {
        const response = await PerformanceReviewMeetingService.getScheduleDetail(scheduleId);
        if (!isMounted) return;
        setMeetingInfo(response?.data?.data);
        setStatus("success");
      } catch (error) {
        if (!isMounted) return;
        setStatus("error");
        console.error("Failed to load performance review meeting schedule", error);
      }
    })();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.id]);

  return (
    <Loading
      loaded={status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="interviewspace_main_wrapper w-100">
        <Row className="w-100">
          <Col md={9}>
            <div className="interviewer_question_section">
              <div className="interview_header">
                <div className="interview_name">
                  <h2>{meetingInfo?.data?.name || "Performance Review"}</h2>
                </div>
              </div>
              {showCustomRoom && (
                <div className="prControlsBar">
                  <button
                    type="button"
                    className="prCtrlBtn"
                    onClick={() => toggleLocalAudio()}
                    disabled={joining || leaving}
                  >
                    <span className="prCtrlIcon">
                      {isLocalAudioEnabled ? <BsMicMute /> : <BsMic />}
                    </span>
                    {isLocalAudioEnabled ? "Mute Microphone" : "Unmute Microphone"}
                  </button>

                  <button
                    type="button"
                    className="prCtrlBtn"
                    onClick={() => toggleLocalVideo()}
                    disabled={joining || leaving}
                  >
                    <span className="prCtrlIcon">
                      {isLocalVideoEnabled ? <BsCameraVideoOff /> : <BsCameraVideo />}
                    </span>
                    {isLocalVideoEnabled ? "Turn off Camera" : "Turn on Camera"}
                  </button>

                  <button
                    type="button"
                    className="prCtrlBtn"
                    onClick={() => setScreenShareEnabled(!amIScreenSharing)}
                    disabled={joining || leaving}
                  >
                    <span className="prCtrlIcon">
                      {amIScreenSharing ? <MdOutlineStopScreenShare /> : <CgScreen />}
                    </span>
                    {amIScreenSharing ? "Stop Sharing Screen" : "Share Screen"}
                  </button>

                  <button
                    type="button"
                    className="prCtrlBtn prCtrlBtnLeave"
                    onClick={handleRequestLeave}
                    disabled={joining || leaving}
                  >
                    {leaving ? "Leaving…" : "Leave"}
                  </button>
                </div>
              )}
              <div className="interview_screen my-3">
                {showJoinScreen ? (
                  <VideoRoom
                    customClass="adminmeeting"
                    buttonTitle={
                      meetingStatus === "pending" || meetingStatus === "started"
                        ? "Join Call"
                        : meetingInfo?.data?.meetingStatus
                    }
                    meetingStatus={meetingInfo?.data?.meetingStatus}
                    onJoinCall={checkMeetingStatus}
                    buttonLoading={status === "pending" || joining}
                  />
                ) : (
                  <div className="p-1 mb-3 h-100 meeting-room">
                    {activePresenter ? (
                      <div style={{ marginBottom: 12 }}>
                        <WorkspaceShareScreenVideo
                          peer={activePresenter}
                          width="100%"
                          height="520px"
                          displayText={false}
                          bottomPeer
                        />
                      </div>
                    ) : null}

                    {!activePresenter ? (
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
                        {visiblePeers.slice(0, 4).map((p) => (
                          <div
                            key={p.id}
                            style={{
                              width: "100%",
                              height: 260,
                              borderRadius: 12,
                              background: "#0b0b0b",
                              overflow: "hidden",
                            }}
                          >
                            <WorkspacePeerVideo peer={p} />
                          </div>
                        ))}
                      </div>
                    ) : null}


                  </div>
                )}
              </div>
            </div>
          </Col>

          <Col md={3} className="p-0">
            <div className="candidate_details_tab">
              <PerformanceReviewRightTab
                meetingInfo={meetingInfo}
                isHost={isCurrentUserHostOfMeeting}
                currentUserId={user?._id}
                onMeetingInfoChange={setMeetingInfo}
              />
            </div>
          </Col>
        </Row>

        <ConfirmationModal
          show={toggleConfirmationPopupOpen}
          onHide={toggleConfirmationPopup}
          okLabel={startMeetingIfScheduledForFuture ? "Continue" : "OK"}
          cancelLabel={"Cancel"}
          title={"Confirmation !"}
          confirmation={
            startMeetingIfScheduledForFuture
              ? "Are you willing to start the meeting"
              : "Are you sure you want to leave?"
          }
          cancel={() => {
            toggleConfirmationPopup();
          }}
          proceed={() => {
            if (startMeetingIfScheduledForFuture) {
              setToggleConfirmationPopupOpen(false);
              handleJoinCall();
            } else {
              setToggleConfirmationPopupOpen(false);
            }
          }}
        />

        <ConfirmationModal
          show={leaveConfirmOpen}
          onHide={() => setLeaveConfirmOpen(false)}
          okLabel={"Confirm"}
          cancelLabel={"Cancel"}
          title={"Leave meeting"}
          confirmation={"Are you sure you want to leave?"}
          cancel={() => setLeaveConfirmOpen(false)}
          proceed={handleConfirmLeave}
          isLoadingStatus={leaving}
        />
      </div>
    </Loading>
  );
};

export default PerformanceReviewMeeting;
