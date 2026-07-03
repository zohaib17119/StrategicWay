import { useEffect, useRef, useState, memo } from "react";
import Button from "../Button";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import { getTodayDate } from "src/utils/date";
import { IUser } from "src/types/auth";
import RecommendationCanvas from "src/components/TaskOffCanvas/RecommendationCanvas";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import { useSpring, animated } from "@react-spring/web";
import { useSearchParams } from "react-router-dom";
import cookies from "src/utils/cookies";
import { toast } from "react-toastify";
import SocketService from "src/Services/socket.service";

interface RecommendationProps {
  buttonLabel?: string,
  varient?: string,
  heading?: string,
  departmentalfunction?: string,
  module?: string,
  text?: string,
  headingSecondary?: string | null,
  textSecondary?: string | null,
  index?: number,
  refetch?: any
  businessgoal?: any
  source?: string
}

const Recommendation = ({ buttonLabel = 'Create Task', heading, headingSecondary, textSecondary, text, varient, departmentalfunction, module, index, refetch, source, ...props }: RecommendationProps) => {
  const { permission, user } = useAuth();
  const [searchParams] = useSearchParams();
  const [ShowCreateCanvas, setShowCreateCanvas] = useState(false);
  const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState([]);
  const [selectedParticipants, setSelectedParticipants] = useState<IUser[] | []>([]);
  const [Loading, setLoading] = useState(false);
  const [CanvasFormData, setCanvasFormData] = useState({
    businessgoal: { _id: "", value: "", label: "", title: "", description: "" },
    title: "",
    dueDate: getTodayDate(),
    percentage: 0,
    comments: []
  })
  const [description, setDescription] = useState("")
  const [comments, setComments] = useState([]);
  const activeTakeActionSessionRef = useRef<string | null>(null);
  const emittedStatusesRef = useRef<Set<string>>(new Set());
  const requiresQueueCompletionRef = useRef<boolean>(false);
  const isPresentationRecommendation = source === "PRESENTATION_DISRUPTION";

  useEffect(() => {
    if (!isPresentationRecommendation) return;

    SocketService.connect();

    const statusMessageByCode: Record<string, string> = {
      matching_recommendation: "Matching recommendation title...",
      removing_recommendation: "Removing recommendation...",
      generating_tasks: "Generating task details...",
      creating_business_goal: "Creating business goal...",
      creating_performance_goal: "Creating performance goal...",
      creating_tasks: "Creating tasks...",
      queue_processing: "Robi is processing social strategy campaign...",
      queue_completed: "Robi completed social strategy campaign creation.",
      queue_failed: "Robi queue processing failed.",
      queue_skipped: "Robi queue skipped for this task.",
    };

    const handleStatusUpdate = (data: any) => {
      if (!activeTakeActionSessionRef.current) return;
      if (data?.sessionId !== activeTakeActionSessionRef.current) return;

      const status = data?.status;
      const message = data?.message;
      if (!status) return;

      if (status === "queue_completed") {
        toast.success(message || statusMessageByCode[status]);
        setLoading(false);
        activeTakeActionSessionRef.current = null;
        requiresQueueCompletionRef.current = false;
        emittedStatusesRef.current.clear();
        return;
      }

      if (status === "queue_failed") {
        toast.error(message || statusMessageByCode[status]);
        setLoading(false);
        activeTakeActionSessionRef.current = null;
        requiresQueueCompletionRef.current = false;
        emittedStatusesRef.current.clear();
        return;
      }

      if (status === "queue_skipped" && requiresQueueCompletionRef.current) {
        toast.info(message || statusMessageByCode[status]);
        setLoading(false);
        activeTakeActionSessionRef.current = null;
        requiresQueueCompletionRef.current = false;
        emittedStatusesRef.current.clear();
        return;
      }

      if (status === "complete") {
        if (requiresQueueCompletionRef.current) {
          if (!emittedStatusesRef.current.has("waiting_queue")) {
            emittedStatusesRef.current.add("waiting_queue");
            toast.info("Tasks created. Robi is now processing campaign creation...");
          }
        } else {
          toast.success(message || "Take Action completed successfully.");
          setLoading(false);
          activeTakeActionSessionRef.current = null;
          emittedStatusesRef.current.clear();
        }
        return;
      }

      if (status === "error") {
        toast.error(message || "Take Action failed.");
        setLoading(false);
        activeTakeActionSessionRef.current = null;
        emittedStatusesRef.current.clear();
        return;
      }

      if (!emittedStatusesRef.current.has(status)) {
        emittedStatusesRef.current.add(status);
        toast.info(statusMessageByCode[status] || message || "Processing...");
      }
    };

    const handleTasksCreated = (data: any) => {
      if (!activeTakeActionSessionRef.current) return;
      if (data?.sessionId !== activeTakeActionSessionRef.current) return;
      const taskCount = Number(data?.totalTasks || 0);
      if (taskCount > 0) {
        toast.success(`${taskCount} task(s) created from recommendation.`);
      }
    };

    SocketService.on("presentation-status-update", handleStatusUpdate);
    SocketService.on("presentation-tasks-created", handleTasksCreated);

    return () => {
      SocketService.off("presentation-status-update", handleStatusUpdate);
      SocketService.off("presentation-tasks-created", handleTasksCreated);
    };
  }, [isPresentationRecommendation]);

  const springs = useSpring({
    from: { x: -100, opacity: 0 },
    to: { x: 0, opacity: 1 },
    delay: 200 * index,
  });

  const handleSelectTask = (item: any, index: any) => {
    const obj = {
      ...(item?._id ? { _id: item?._id, } : {}),
      businessgoal: item?.businessgoal,
      index: index,
      title: item?.action,
      dueDate: getTodayDate(),
      percentage: item?.percentage || 0,
      comments: item?.comments,
    }
    setShowCreateCanvas(true);
    setCanvasFormData(obj)
    setDescription(item?.actionDescription ?? "")
  };

  const HandlePresentationTaskAction = async (item: any) => {
    setLoading(true);
    try {
      const recommendationId = item?._id;
      const recommendationTitle = item?.action || item?.heading || "";
      const recommendationDescription = item?.actionDescription || item?.text || "";
      const recommendationActionType = item?.actionType || item?.meta?.actionType || "";
      const presentationId =
        item?.presentationId?._id ||
        item?.presentationId ||
        searchParams.get("presentation-id");

      if (!presentationId || !recommendationId) {
        toast.error("Missing presentation context for Take Action.");
        return;
      }

      const sessionId = `presentation-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const accessToken = cookies.get("accessToken");
      activeTakeActionSessionRef.current = sessionId;
      requiresQueueCompletionRef.current = recommendationActionType === "SOCIAL_STRATEGY_CAMPAIGN_CREATE";
      emittedStatusesRef.current.clear();

      const response = await fetch(
        `${import.meta.env.VITE_NEW_ROBI_API_URL}/presentation/streaming-chat/stream`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_input: `Take action on this recommendation title: ${recommendationTitle}.`,
            user_id: user._id,
            business_id: user.businessId,
            presentation_id: presentationId,
            collection_name: [],
            additional_keys: {
              authToken: accessToken,
              source: item?.source || "PRESENTATION_DISRUPTION",
              function: item?.function || "Presentation",
              presentationId: presentationId,
              recommendationTitle: recommendationTitle,
              recommendationDescription: recommendationDescription,
              goalResolutionType: item?.goalResolutionType || "NEW_SUGGESTED",
              businessGoalId: item?.businessGoalId || null,
              performanceGoalId: item?.performanceGoalId || null,
              suggestedBusinessGoalPayload: item?.meta?.suggestedBusinessGoalPayload || null,
              suggestedPerformanceGoalPayload: item?.meta?.suggestedPerformanceGoalPayload || null,
              actionType: recommendationActionType || "",
              app_id: import.meta.env.VITE_APP_ID,
              origin_access: window.location.origin,
            },
            session_id: sessionId,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Take action request failed with ${response.status}`);
      }

      toast.info("Take Action started. Robi is processing goal and task creation.");
    } catch (error) {
      console.error("❌ [Recommendation] Take Action failed:", error);
      toast.error("Failed to start Take Action. Please try again.");
      activeTakeActionSessionRef.current = null;
      requiresQueueCompletionRef.current = false;
      emittedStatusesRef.current.clear();
      setLoading(false);
    }
  }

  return (
    <>
      <animated.div
        style={source === "PRESENTATION_DISRUPTION" ? { ...springs } : {}} className={`${Styles.recommendationsMain} ${Styles[varient]}`} key={index} >
        <div className={Styles.ModuleHeading}>{module} / <span className={Styles.FunctionHeading}>{departmentalfunction}</span></div>
        <Heading label={headingSecondary || heading} className={Styles.RecommendationHeading} variant="heading4" />
        <p className={Styles.RecommendationDescription}> {textSecondary || text} </p>
        {departmentalfunction === "Robi" ? (
          permission['tasks'] ? (<Button label={buttonLabel} variant="filled" className="f14" />) : (
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
            >
              <span> <Button iconLocation="after" icon={<FiLock className="f18" />} label={buttonLabel} variant="filled" className="f14" disable /> </span>
            </OverlayTrigger>
          )
        ) : (
          // @ts-ignore
          permission['tasks'] ? (
            <Button
              label={buttonLabel}
              isLoading={Loading}
              disable={Loading}
              variant="filled"
              className="f14 "
              onClick={() => {
                if (source === "PRESENTATION_DISRUPTION") {
                  HandlePresentationTaskAction(props)
                } else {
                  handleSelectTask({ ...props, businessgoal: { _id: props?.businessgoal?._id, title: props?.businessgoal?.title, value: props?.businessgoal?.title, description: props?.businessgoal?.description, type: props?.businessgoal?.type } }, index)

                }
              }}

            />
          ) : (
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip className={`lockTooltipGlobalBtn`}> Upgrade to get Access</Tooltip>}
            >
              <span> <Button iconLocation="after" icon={<FiLock className="f18" />} label={buttonLabel} disable variant="filled" className="f14" /> </span>
            </OverlayTrigger>
          )
        )}
      </animated.div>

      {/* <div className={Styles.RecommendationPerformTaskMainWrapper}>
        <div className={Styles.RecommendationPerformTaskMainWrapperWithLine}>
          
          {PresentationGoalsTask?.map((el) => {
            const { label, className, Icon, iconClass } = getTaskStatusMeta(el?.status);
            return (
              <div className={Styles.RecommendationPerformTaskCardMain}>
                <div className={`${Styles.RecommendationPerformTaskIconMain} ${className}`}>
                  <Icon className={Styles[iconClass]} />
                </div>
                <RecommendationTaskPerformCard Status={label} TaskName={el?.title} />
              </div>
            )
          })}
        </div>
      </div> */}

      <RecommendationCanvas
        refetch={refetch}
        show={ShowCreateCanvas}
        setShow={setShowCreateCanvas}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={setSelectedAssignee}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData}
        CanvasFormData={CanvasFormData}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
      />
    </>
  );
}

export default memo(Recommendation);
