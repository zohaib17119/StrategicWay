import { useCallback, useEffect, useMemo, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useAuth } from "../../../hooks/useAuth";
import { dateInputFormat, getOneMonthPrevDateForInput, getTodayDate, getTodayDateForInput } from "src/utils/date";
import { useGoals } from "src/hooks/form/useGoals";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTask } from "src/hooks/form/useTask";
import { IUser } from "src/types/auth";
import TodaysEvents from "./TodaysEvents";
import PerformanceGoalGraph from "./PerformanceGoalGraph";
import CompanyGoals from "./CompanyGoals";
import PersonalGoals from "./PersonalGoals";
import TaskListSlider from "./TaskListSlider";
import EditCanvas from "src/components/TaskOffCanvas/EditCanvas";
import moment from "moment";
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { useDispatch } from "react-redux";
import { AppDispatch, useAppSelector } from "src/store";
import SocketService from 'src/Services/socket.service';

import Button from 'src/components/common/Button'
import { PerformanceReviewNotifier } from "src/components/PerformanceReview/Notifier";
import { usePerformanceReviewDashboard } from "src/hooks/form/usePerformanceReview";

function UserHome() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [param] = useSearchParams()
  const isPreview = param.get("preview")
  const { store: { stats: { graphStats, } }, getUserGoalStats } = useGoals(null)
  const { store: { task } } = useTask()
  const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);
  // @ts-ignore
  const { permission, user, } = useAuth();

  const {
    fetchUserDashboardPending,
    userDashboardPending,
    isLoading: isReviewNotifierLoading,
  } = usePerformanceReviewDashboard();

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [adminGoalTask, setAdminGoalTask] = useState([]);
  const [userGoalTask, setUserGoalTask] = useState([]);
  const [companyGoals, setCompanyGoals] = useState([]);
  const [personalGoals, setPersonalGoals] = useState([]);
  const [myAdminCount, setMyAdminCount] = useState(-1);
  const [myUserCount, setMyUserCount] = useState(-1);
  const [dateFilter, setDateFilter] = useState({
    startDate: getOneMonthPrevDateForInput(),
    endDate: getTodayDateForInput(),
  })

  const [ShowEditCanvas, setShowEditCanvas] = useState(false)
  const [CanvasFormData, setCanvasFormData] = useState({
    title: "",
    taskdueDate: getTodayDate(),
    percentage: 0,
    history: [],
    comments: []
  })

  const [GoalDetails, setGoalDetails] = useState({
    performanceGoalId: "",
    businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
    dueDate: getTodayDate(),
    steps: [""],
    departments: [],
    tasks: []
  })
  const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([])
  const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState([]);
  const [description, setDescription] = useState("")
  const [comments, setComments] = useState([]);

  const fetchGoalStats = useCallback(() => {
    getUserGoalStats({ 
      startDate: dateFilter.startDate, 
      endDate: dateFilter.endDate 
    });
  }, [dateFilter.startDate, dateFilter.endDate, getUserGoalStats]);

  useEffect(() => {
    fetchGoalStats()
  }, [dateFilter.startDate, dateFilter.endDate]);


  const handleSelectTask = (item: any, index: any) => {
    const obj = {
      ...(item?._id ? { _id: item?._id, } : {}),
      ...(item?.performancegoal ? { performancegoal: item?.performancegoal } : {}),
      index: index,
      title: item?.title,
      taskdueDate: dateInputFormat(item?.dueDate),
      percentage: item?.percentage,
      history: item?.history,
      comments: item?.comments,
      robiMeta: item?.robiMeta,
    }
    setGoalDetails({ ...GoalDetails, "businessGoal": item?.businessGoal, "dueDate": dateInputFormat(item?.dueDate), "performanceGoalId": item?.performanceGoalId })
    setDescription(item?.description ?? "")
    setComments(item?.comments?.map((el) => {
      return {
        ...el,
        isOld: true,
        createdAt: moment(el?.createdAt).format("MM-DD-YYYY hh:mm a")
      }
    }) ?? [])
    setShowEditCanvas(true);
    setCanvasFormData(obj)
    setSelectedWorkspace(item?.workspace ?? [])
    setSelectedParticipants(item.participants?.filter((el) => el?.type !== "Assignee") ?? []);
    setSelectedAssignee(item.assigneeDetails ?? []);
  };

  const showAdminTask = (task, count) => {
    setUserGoalTask([]);
    setAdminGoalTask([task]);
    setMyAdminCount(count);
    setMyUserCount(-1);
  }

  const showUserTask = (task, count) => {
    setAdminGoalTask([]);
    setUserGoalTask([task]);
    setMyUserCount(count);
    setMyAdminCount(-1);
  }

  const saveCompanyAndPersonalGoals = async () => {
    if (graphStats?.length > 0) {
      let allCompanyGoals = [], allPersonalGoals = [];
      graphStats.forEach((goal) => {
        if (goal?.type === 'ORGANIZATION') {
          allCompanyGoals.push(goal);
        } else if (goal?.type === 'EMPLOYEE') {
          allPersonalGoals.push(goal);
        }
      });
      setCompanyGoals(allCompanyGoals);
      setPersonalGoals(allPersonalGoals);
      if (allCompanyGoals?.length) {
        setAdminGoalTask([allCompanyGoals[0]])
        setMyAdminCount(0);
      } else if (allPersonalGoals?.length) {
        setUserGoalTask([allPersonalGoals[0]]);
        setMyUserCount(0);
      }
    }
  }

  useEffect(() => {
    saveCompanyAndPersonalGoals();
    return () => {
      setUserGoalTask([]);
      setMyUserCount(-1);
      setAdminGoalTask([])
      setMyAdminCount(-1);
      setCompanyGoals([]);
      setPersonalGoals([]);
    }
  }, [graphStats])

  useMemo(() => {
    if (DBUser?.length) return
    const pagination = { page: 1, limit: 50 };
    dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
  }, [DBUser])

  useEffect(() => {
    const socket = SocketService.connect();
    console.log("USER_HOME: connected?", SocketService.isConnected());
    return () => {
      socket?.offAny();
    };
  }, []);

  useEffect(() => {
    const handleGoalUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleUserGoalStatsUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskCreated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskUpdated = (payload: any) => {
      fetchGoalStats();
    };

    const handleTaskDeleted = (payload: any) => {
      fetchGoalStats();
    };

    SocketService.on("goal-updated", handleGoalUpdated);
    SocketService.on("user-goal-stats-updated", handleUserGoalStatsUpdated);
    SocketService.on("task-created", handleTaskCreated);
    SocketService.on("task-updated", handleTaskUpdated);
    SocketService.on("task-deleted", handleTaskDeleted);

    return () => {
      SocketService.off("goal-updated", handleGoalUpdated);
      SocketService.off("user-goal-stats-updated", handleUserGoalStatsUpdated);
      SocketService.off("task-created", handleTaskCreated);
      SocketService.off("task-updated", handleTaskUpdated);
      SocketService.off("task-deleted", handleTaskDeleted);
    };
  }, [fetchGoalStats]);

  useEffect(() => {
    fetchUserDashboardPending();
  }, [fetchUserDashboardPending]);

  const pendingSelfAssessments = userDashboardPending ?? [];
  const activePendingSelfAssessment = useMemo(() => {
    if (!pendingSelfAssessments.length) return null;

    return [...pendingSelfAssessments].sort((a: any, b: any) => {
      const aTime = a?.selfAssessmentDueDate ? new Date(a.selfAssessmentDueDate).getTime() : 0;
      const bTime = b?.selfAssessmentDueDate ? new Date(b.selfAssessmentDueDate).getTime() : 0;
      return aTime - bTime;
    })[0];
  }, [pendingSelfAssessments]);

  const notifierText = useMemo(() => {
    if (!activePendingSelfAssessment) return "";

    const supervisor = activePendingSelfAssessment?.createdBy;
    const supervisorName =
      supervisor?.fullName ||
      `${supervisor?.firstName ?? ""} ${supervisor?.lastName ?? ""}`.trim();

    return supervisorName
      ? `Your supervisor ${supervisorName} is planning your next Performance Review!`
      : "Your supervisor is planning your next Performance Review!";
  }, [activePendingSelfAssessment]);

  return (
    <>
      <div>
        {/* <div className="mt-2">
          <Heading label={`Welcome, ${user?.firstName} ${user?.lastName}!`} variant="heading1" className="f28 graphik-medium" />
          <div style={{ color: "var(--gray2)" }} className="f14 graphik-reg"> Have a great day at work </div>
        </div> */}

        {isReviewNotifierLoading || activePendingSelfAssessment ? (
          <div className="mt-4">
            <PerformanceReviewNotifier
              reviewText={notifierText}
              btnText="Take Self-Assessment"
              onClick={() =>
                navigate(
                  activePendingSelfAssessment?._id
                    ? `/performance-review/self-assessment/${activePendingSelfAssessment._id}`
                    : "/performance-review/self-assessment"
                )
              }
              isLoading={isReviewNotifierLoading}
            />
          </div>
        ) : null}

      </div>

      {permission['events'] ? <TodaysEvents /> : null}

      <Row className="p-0 m-0 mt-2">
        {
          permission['performanceGoals'] ? (
            <Col md={12} lg={permission['performanceGoals'] && !permission['tasks'] ? 12 : 6}>
              <PerformanceGoalGraph setDateFilter={setDateFilter} dateFilter={dateFilter} graphStats={graphStats} />
            </Col>
          ) : null
        }
        {
          permission['tasks'] ? (
            <Col md={12} lg={!permission['performanceGoals'] && permission['tasks'] ? 6 : 3} className={companyGoals?.length > 0 ? 'MarginTopwhenIsResponsiveUsersGoalsCard' : 'd-flex justify-content-center align-items-center MarginTopwhenIsResponsiveUsersGoalsCard'} >
              <CompanyGoals companyGoals={companyGoals} myAdminCount={myAdminCount} showAdminTask={showAdminTask} />
            </Col>
          ) : null
        }
        {
          permission['tasks'] ? (
            <Col md={12} lg={!permission['performanceGoals'] && permission['tasks'] ? 6 : 3} className={personalGoals?.length > 0 ? 'MarginTopwhenIsResponsiveUsersGoalsCard' : 'd-flex justify-content-center align-items-center MarginTopwhenIsResponsiveUsersGoalsCard'}>
              <PersonalGoals personalGoals={personalGoals} myUserCount={myUserCount} showUserTask={showUserTask} />
            </Col>
          ) : null
        }
      </Row>

      {permission['performanceGoals'] ? (<div className={'d-flex justify-content-end'}>
        {graphStats?.length > 0 && <Button label="View Goals" variant="transparent" color="primary" customClasses="d-block mt-3" onClick={() => navigate('/goal')} />}
      </div>) : null}

      {permission['tasks'] ? (
        <TaskListSlider
          adminGoalTask={adminGoalTask}
          myAdminCount={myAdminCount}
          userGoalTask={userGoalTask}
          myUserCount={myUserCount}
          activeSlideIndex={activeSlideIndex}
          companyGoals={companyGoals}
          handleSelectTask={handleSelectTask}
        />
      ) : null}


      <EditCanvas
        performanceGoalId={GoalDetails?.performanceGoalId}
        refetch={fetchGoalStats}
        show={ShowEditCanvas}
        setShow={setShowEditCanvas}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={setSelectedParticipants}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={setSelectedAssignee}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData}
        CanvasFormData={CanvasFormData}
        setGoalDetails={setGoalDetails}
        GoalDetails={GoalDetails}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
        goalType={userGoalTask ? userGoalTask[activeSlideIndex]?.type : adminGoalTask[activeSlideIndex]?.type}
      />
    </>
  );

}

export default UserHome
