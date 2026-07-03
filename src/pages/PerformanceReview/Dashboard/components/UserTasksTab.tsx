import { lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import InfiniteScroll from 'react-infinite-scroll-component';
import moment from 'moment';

import TaskSkeletonLoader from 'src/components/SkeltonLoaders/TaskCardLoader';
import TaskCardAdmin from 'src/components/TaskCardAdmin';
import EditCanvas from 'src/components/TaskOffCanvas/EditCanvas';
import { filterAssignee } from 'src/business/Task';
import { useGoals } from 'src/hooks/form/useGoals';
import { useTask } from 'src/hooks/form/useTask';
import { useAuth } from 'src/hooks/useAuth';
import { IUserAPI } from 'src/types/auth';
import { ITask } from 'src/types/task';
import { dateInputFormat, getTodayDate } from 'src/utils/date';

import Styles from 'src/pages/Admin/TaskAdmin/styles.module.scss';

const SelectOne = lazy(() => import('src/components/common/Form/SelectOne'));

type Props = {
  user: Pick<IUserAPI, '_id' | 'firstName' | 'lastName'> | null;
};

const progressOptions = [
  { _id: '0_1212', value: 'NOT_STARTED', title: 'Not Started' },
  { _id: '0_12134', value: 'STARTED', title: 'Started' },
  { _id: '1_12123', value: 'IN_PROGRESS', title: 'In Progress' },
  { _id: '1_12155', value: 'ALMOST_DONE', title: 'Almost Done' },
  { _id: '4_1212', value: 'COMPLETED', title: 'Completed' },
];

const tasksOptions = [
  { _id: '0_1212', value: 'ALL_TASKS', title: 'All' },
  { _id: '1_1212', value: 'MY_CREATED_TASKS', title: 'My Created Tasks' },
  { _id: '2_1212', value: 'MY_ASSIGNED_TASKS', title: 'My Assigned Tasks' },
];

const taskStatusOptions = [
  { _id: '0_1212', value: 'READY_TO_TEST', title: 'Ready to Test' },
  { _id: '1_1212', value: 'ACCEPTED', title: 'Accepted' },
  { _id: '2_1212', value: 'REJECTED', title: 'Rejected' },
  { _id: '3_1212', value: 'BLOCKED', title: 'Blocked' },
  { _id: '4_1212', value: 'REOPENED', title: 'Reopened' },
];

export default function UserTasksTab({ user }: Props) {
  const { permission }: any = useAuth();
  const { getAllTasks, getTaskById } = useTask();
  const {
    getAllGoalsForDropdown,
    store: { goalAllDropdown },
  } = useGoals(null);

  const [tasks, setTasks] = useState<ITask[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [noTaskError, setNoTaskError] = useState(false);

  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [selectedProgress, setSelectedProgress] = useState<any>(null);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [selectedTaskStatus, setSelectedTaskStatus] = useState<any>(null);

  const [showEditCanvas, setShowEditCanvas] = useState(false);
  const [canvasFormData, setCanvasFormData] = useState({
    title: '',
    taskdueDate: getTodayDate(),
    percentage: 0,
    comments: [],
    history: [],
  });

  const [goalDetails, setGoalDetails] = useState({
    performanceGoalId: '',
    businessGoal: { _id: '', value: '', label: '', title: '', description: '' },
    dueDate: getTodayDate(),
    steps: [''],
    departments: [],
    tasks: [],
  });

  const [selectedParticipants, setSelectedParticipants] = useState<IUserAPI[]>([] as any);
  const [selectedAssignee, setSelectedAssignee] = useState<IUserAPI[]>([] as any);
  const [selectedWorkspace, setSelectedWorkspace] = useState<any[]>([]);
  const [description, setDescription] = useState('');
  const [comments, setComments] = useState<any[]>([]);

  const lockedAssigneeOption = useMemo(() => {
    if (!user?._id) return null;
    return {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      title: `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || 'Assigned to',
    };
  }, [user]);

  const buildQueryString = useCallback(() => {
    const userId = user?._id || '';
    return `progress=${selectedProgress?.value || ''}&goal=${selectedGoal?.value || ''}&type=${selectedTask?.value || ''}&qaStatus=${selectedTaskStatus?.value || ''}&userId=${userId}`;
  }, [selectedProgress, selectedGoal, selectedTask, selectedTaskStatus, user]);

  const fetchTasks = useCallback(
    async (resetToFirstPage = false) => {
      const pageToFetch = resetToFirstPage ? 1 : currentPage;
      const queryString = buildQueryString();

      try {
        setIsLoading(true);
        // @ts-ignore
        const {
          payload: {
            data: { result },
          },
        } = await getAllTasks({
          page: pageToFetch,
          limit: 20,
          query: queryString,
        });

        if (resetToFirstPage) {
          setTasks(result);
          setCurrentPage(2);
          setNoTaskError(result.length === 0);
          setHasMore(result.length >= 20);
        } else {
          setTasks((prev) => [...prev, ...result]);
          setCurrentPage((prev) => prev + 1);
          setHasMore(result.length >= 20);
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
        if (resetToFirstPage) setNoTaskError(true);
      } finally {
        setIsLoading(false);
      }
    },
    [currentPage, getAllTasks, buildQueryString]
  );

  const refreshSingleTask = useCallback(
    async (taskId: string) => {
      try {
        const {
          payload: { data },
        } = await getTaskById(taskId);

        if (data) {
          setTasks((prevTasks) => prevTasks.map((task) => (task._id === taskId ? { ...data } : task)));
        }
      } catch (error) {
        console.error('Error refreshing task:', error);
      }
    },
    [getTaskById]
  );

  const handleSetShowEditCanvas = useCallback(
    (value: boolean) => {
      if (!value && (canvasFormData as any)?._id) {
        refreshSingleTask((canvasFormData as any)._id);
      }
      setShowEditCanvas(value);
    },
    [canvasFormData, refreshSingleTask]
  );

  const handleSelectTask = useCallback((item: any, index: any) => {
    const obj = {
      ...(item?._id ? { _id: item?._id } : {}),
      ...(item?.performancegoal ? { performancegoal: item?.performancegoal } : {}),
      index: index,
      title: item?.title,
      taskdueDate: dateInputFormat(item?.taskdueDate),
      percentage: item?.percentage,
      comments: item?.comments,
      history: item?.history,
      robiMeta: item?.robiMeta,
      qaStatus: item?.qaStatus || null,
      priority: item?.priority || null,
      developerSelfTestChecklist: item?.developerSelfTestChecklist,
    };

    setGoalDetails({
      ...goalDetails,
      businessGoal: item?.businessGoal,
      dueDate: dateInputFormat(item?.dueDate),
      performanceGoalId: item?.performanceGoalId,
    });

    setDescription(item?.description ?? '');
    setComments(
      item?.comments?.map((el) => ({
        ...el,
        isOld: true,
        createdAt: moment(el?.createdAt).format('MM-DD-YYYY hh:mm a'),
      })) ?? []
    );

    setShowEditCanvas(true);
    setCanvasFormData(obj);
    setSelectedWorkspace(item?.workspace ?? []);
    setSelectedParticipants(item.participants?.filter((el) => el?.type !== 'Assignee') ?? []);
    setSelectedAssignee(item.participants?.filter((el) => el?.type === 'Assignee') ?? []);
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedGoal(null);
    setSelectedProgress(null);
    setSelectedTask(null);
    setSelectedTaskStatus(null);
  }, []);

  useEffect(() => {
    getAllGoalsForDropdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setTasks([]);
    setHasMore(true);
    setNoTaskError(false);
  }, [selectedGoal, selectedProgress, selectedTask, selectedTaskStatus, user?._id]);

  useEffect(() => {
    if (!user?._id) return;
    if (currentPage === 1 && tasks.length === 0 && !isLoading && !noTaskError) {
      fetchTasks(true);
    }
  }, [currentPage, tasks.length, isLoading, noTaskError, fetchTasks, user?._id]);

  const showReset = Boolean(
    selectedGoal?.value || selectedProgress?.value || selectedTask?.value || selectedTaskStatus?.value
  );

  return (
    <div>
      <Row className='mt-3 m-0 d-flex align-items-center'>
        <Col sm={12} md={6} lg={3}>
          <div className={`${Styles.taskSelect} flex-25`}>
            <SelectOne
              value={lockedAssigneeOption}
              options={lockedAssigneeOption ? [lockedAssigneeOption] : []}
              customClasses='rimFilterByProgress'
              placeholder={'Assigned to'}
              onChange={() => null}
              disabled={true}
              showFullName={true}
              noOptionMessage={'No Users Found'}
            />
          </div>
        </Col>

        <Col sm={12} md={6} lg={3}>
          <div className={`${Styles.taskSelect} flex-25`}>
            <SelectOne
              value={selectedGoal}
              options={goalAllDropdown}
              placeholder={'Filter by Goal'}
              customClasses='rimFilterByProgress'
              onChange={setSelectedGoal}
              noOptionMessage={'No Goals Found'}
            />
          </div>
        </Col>

        <Col sm={12} md={6} lg={2}>
          <div className={`${Styles.taskSelect} flex-25`}>
            <SelectOne
              value={selectedProgress}
              options={progressOptions}
              customClasses='rimFilterByProgress'
              placeholder={'Filter by Progress'}
              onChange={setSelectedProgress}
              noOptionMessage={'No Progress Found'}
            />
          </div>
        </Col>

        <Col sm={12} md={6} lg={2}>
          <div className={`${Styles.taskSelect} flex-25`}>
            <SelectOne
              value={selectedTask}
              options={tasksOptions}
              customClasses='rimFilterByProgress'
              placeholder={'All Tasks'}
              onChange={setSelectedTask}
              noOptionMessage={'No Tasks Found'}
            />
          </div>
        </Col>

        {permission?.qaMode && (
          <Col sm={12} md={6} lg={2}>
            <div className={`${Styles.taskSelect} flex-25`}>
              <SelectOne
                value={selectedTaskStatus}
                options={taskStatusOptions}
                customClasses='rimFilterByProgress'
                placeholder={'QA Status'}
                onChange={setSelectedTaskStatus}
                noOptionMessage={'No Status Found'}
              />
            </div>
          </Col>
        )}
      </Row>

      <Row className='mt-2 m-0'>
        <Col sm={12} md={3} lg={2}>
          {showReset ? (
            <button
              type='button'
              className='btn btn-outline-dark w-100'
              onClick={resetFilters}
            >
              Reset
            </button>
          ) : null}
        </Col>
      </Row>

      <div className='mt-4'>
        {noTaskError ? (
          <div className='text-center mt-5'>
            <h5>No Tasks Found!</h5>
          </div>
        ) : (
          <InfiniteScroll
            dataLength={tasks.length}
            next={() => fetchTasks(false)}
            hasMore={hasMore}
            height={'auto'}
            className={`${Styles.TaskScrollBar}`}
            loader={<TaskSkeletonLoader />}
          >
            {tasks.map((task: ITask, index) => (
              <TaskCardAdmin
                key={task._id}
                onEdit={() =>
                  handleSelectTask(
                    {
                      ...task,
                      taskdueDate: task?.dueDate,
                      businessGoal: {
                        _id: task?.performancegoal?.businessGoalId,
                        title: task?.performancegoal?.title,
                        value: task?.performancegoal?.title,
                        description: task?.performancegoal?.description,
                      },
                      dueDate: task?.performancegoal?.dueDate,
                      performanceGoalId: task?.performancegoal?._id,
                    },
                    index
                  )
                }
                goal={task?.performancegoal?.title}
                taskHeading={task.title}
                dueDate={task?.dueDate}
                progress={task?.percentage || 0}
                assignee={filterAssignee(task?.participants)}
                disabled={task.performancegoal?.status === 'BLOCKED'}
                qaStatus={task?.qaStatus}
                priority={task?.priority}
                taskId={task._id}
              />
            ))}
          </InfiniteScroll>
        )}
      </div>

      <EditCanvas
        performanceGoalId={(goalDetails as any)?.performanceGoalId}
        refetch={() => {
          const taskId = (canvasFormData as any)?._id;
          if (taskId) refreshSingleTask(taskId);
        }}
        show={showEditCanvas}
        setShow={handleSetShowEditCanvas}
        selectedParticipants={selectedParticipants as any}
        setSelectedParticipants={setSelectedParticipants as any}
        selectedAssignee={selectedAssignee as any}
        setSelectedAssignee={setSelectedAssignee as any}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        setCanvasFormData={setCanvasFormData as any}
        CanvasFormData={canvasFormData as any}
        setGoalDetails={setGoalDetails as any}
        GoalDetails={goalDetails as any}
        setDescription={setDescription}
        description={description}
        comments={comments}
        setComments={setComments}
      />
    </div>
  );
}
