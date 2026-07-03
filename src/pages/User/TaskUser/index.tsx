import { lazy, useEffect, useMemo, useState, useCallback } from 'react'
import { Col, Row } from 'react-bootstrap'
import PageHeader from 'src/components/PageHeader'
import { headersUser } from 'src/config/navigation'
import { IUser } from 'src/types/auth'
import TaskSkeletonLoader from 'src/components/SkeltonLoaders/TaskCardLoader';
import { useTask } from 'src/hooks/form/useTask';
import InfiniteScroll from 'react-infinite-scroll-component';
import { ITask } from 'src/types/task';
import { filterAssignee } from 'src/business/Task'
import { useDispatch } from 'react-redux'
import { AppDispatch, useAppSelector } from 'src/store'
import { handleEmptyTask } from 'src/store/apps/Taskapi'
import { useSearchParams } from 'react-router-dom'
import Styles from './styles.module.scss'
import { useGoals } from 'src/hooks/form/useGoals'
import TaskCardUser from 'src/components/TaskCardUser'
import EditCanvas from 'src/components/TaskOffCanvas/EditCanvas'
import { dateInputFormat, getTodayDate } from 'src/utils/date'
import moment from 'moment'
import Button from 'src/components/common/Button'
import Search from 'src/components/common/Search'
import { useDebounce } from 'src/hooks/useDebounce'
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { useSelector } from 'react-redux'
import { useAuth } from 'src/hooks/useAuth'
import { TaskService, useGetUserTasksInfiniteQuery } from 'src/Services/RTK/TaskService'
import SocketService from 'src/Services/socket.service'

const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"))

const TaskUser = () => {
    const [param] = useSearchParams()
    const isPreview = param.get("preview")
    const TaskId = param.get("id")
    const dispatch = useDispatch<AppDispatch>()
    const MyUsers = useAppSelector((state) => state.auth.userWithMyProfile);
    const { permission }: any = useAuth()
    const { getAllUsersTasks, getTaskById } = useTask()
    const { getAllGoalsForDropdown, store: { goalAllDropdown } } = useGoals(null)
    
    // State management
    const [tasks, setTasks] = useState<ITask[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [noTaskError, setNoTaskError] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [previewTaskId, setPreviewTaskId] = useState<string | null>(null);
    
    const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);
    
    // Debounced search - 800ms delay for API efficiency
    const debouncedSearchText = useDebounce(searchText, 800);
    
    // Filter states
    const [selectedGoal, setSelectedGoal] = useState<any>(null);
    const [selectedProgress, setSelectedProgress] = useState<any>(null);
    const [selectedTaskType, setSelectedTaskType] = useState<any>(null);
    const [selectedTaskStatus, setSelectedTaskStatus] = useState<any>(null);

    // Static options - Memoized for performance
    const progressOptions = useMemo(() => [
        { _id: '0_1212', value: 'NOT_STARTED', title: 'Not Started' },
        { _id: '0_12134', value: 'STARTED', title: 'Started' },
        { _id: '1_12123', value: 'IN_PROGRESS', title: 'In Progress' },
        { _id: '1_12155', value: 'ALMOST_DONE', title: 'Almost Done' },
        { _id: '4_1212', value: 'COMPLETED', title: 'Completed' }
    ], []);

    const tasksOptions = useMemo(() => [
        { _id: '0_1212', value: 'ALL_TASKS', title: 'All' },
        { _id: '1_1212', value: 'MY_CREATED_TASKS', title: 'My Created Tasks' },
        { _id: '1_1213', value: 'MY_PARTICIPATING_TASKS', title: 'My Participating Tasks' },
        { _id: '2_1212', value: 'MY_ASSIGNED_TASKS', title: 'My Assigned Tasks' }
    ], []);

    const taskStatusOptions = useMemo(() => [
        { _id: '0_1212', value: 'READY_TO_TEST', title: 'Ready to Test' },
        { _id: '1_1212', value: 'ACCEPTED', title: 'Accepted' },
        { _id: '2_1212', value: 'REJECTED', title: 'Rejected' },
        { _id: '3_1212', value: 'BLOCKED', title: 'Blocked' },
        { _id: '4_1212', value: 'REOPENED', title: 'Reopened' }
    ], []);

    // Canvas states
    const [showEditCanvas, setShowEditCanvas] = useState(false);
    const [canvasFormData, setCanvasFormData] = useState({
        title: "",
        taskdueDate: getTodayDate(),
        percentage: 0,
        comments: [],
        history: [],
        type: ""
    });
    const [goalDetails, setGoalDetails] = useState({
        performanceGoalId: "",
        businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
        dueDate: getTodayDate(),
        steps: [""],
        departments: [],
        tasks: []
    });
    const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([]);
    const [selectedAssignee, setSelectedAssignee] = useState<IUser[]>([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState([]);
    const [description, setDescription] = useState("");
    const [comments, setComments] = useState([]);

    // Build query string - Memoized to prevent unnecessary recalculations
    const buildQueryString = useCallback(() => {
        return `progress=${selectedProgress?.value || ""}&goal=${selectedGoal?.value || ""}&type=${selectedTaskType?.value || ""}&qaStatus=${selectedTaskStatus?.value || ""}&searchText=${debouncedSearchText || ""}`;
    }, [selectedProgress, selectedGoal, selectedTaskType, selectedTaskStatus, debouncedSearchText]);

    // Handle task selection for editing - Memoized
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
            type: item?.type,
            qaStatus: item?.qaStatus || null,
            priority: item?.priority || null,
            developerSelfTestChecklist: item?.developerSelfTestChecklist
        }
        setGoalDetails({ ...goalDetails, "businessGoal": item?.businessGoal, "dueDate": dateInputFormat(item?.dueDate), "performanceGoalId": item?.performanceGoalId })
        setDescription(item?.description ?? "")
        setComments(item?.comments?.map((el) => {
            return {
                ...el,
                isOld: true,
                createdAt: moment(el?.createdAt).format("MM-DD-YYYY hh:mm a")
            }
        }) ?? [])
        setShowEditCanvas(true);
        setCanvasFormData(obj);
        setSelectedWorkspace(item?.workspace ?? []);
        setSelectedParticipants(item.participants?.filter((el) => el?.type !== "Assignee") ?? []);
        setSelectedAssignee(item.participants?.filter((el) => el?.type === "Assignee") ?? []);
    }, []);

    // Fetch tasks with proper pagination and state management
    const fetchTasks = useCallback(async (resetToFirstPage = false) => {
        const pageToFetch = resetToFirstPage ? 1 : currentPage;
        const queryString = buildQueryString();
        
        try {
            setIsLoading(true);
            // @ts-ignore
            const { payload: { data: { result } } } = await getAllUsersTasks({ 
                page: pageToFetch, 
                limit: 20, 
                query: queryString
            });
            
            if (resetToFirstPage) {
                setTasks(result);
                setCurrentPage(2); // Next page will be 2
                setNoTaskError(result.length === 0);
                setHasMore(result.length >= 20);
            } else {
                setTasks(prev => [...prev, ...result]);
                setCurrentPage(prev => prev + 1);
                setHasMore(result.length >= 20);
            }
        } catch (error) {
            console.error("Error fetching tasks:", error);
            if (resetToFirstPage) {
                setNoTaskError(true);
            }
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, getAllUsersTasks, buildQueryString]);

    // Refresh single task by ID - clean implementation
    const refreshSingleTask = useCallback(async (taskId: string) => {
        try {
            const { payload: { data } } = await getTaskById(taskId);
            
            if (data) {
                setTasks(prevTasks => 
                    prevTasks.map(task => 
                        task._id === taskId ? { ...data } : task
                    )
                );
            }
        } catch (error) {
            console.error("Error refreshing task:", error);
        }
    }, [getTaskById]);

    const handleTaskRefetch = useCallback(async (taskId?: string) => {
        if (taskId) {
            // Edit case: Just refresh that specific task
            await refreshSingleTask(taskId);
        } else {
            // Unlikely for user, but handle if needed
            fetchTasks(true);
        }
    }, [fetchTasks, refreshSingleTask]);

    // Handle canvas close with refresh
    const handleSetShowEditCanvas = useCallback((value: boolean) => {
        // If closing and we have a task ID, refresh it
        if (!value && (canvasFormData as any)?._id) {
            refreshSingleTask((canvasFormData as any)._id);
        }
        setShowEditCanvas(value);
    }, [canvasFormData, refreshSingleTask]);

    // Preview task from URL params
    const previewTask = useCallback(async () => {
        if (!TaskId || previewTaskId === TaskId) return;
        
        try {
            const { payload: { data } } = await getTaskById(TaskId);
            
            if (!data) {
                console.error("No task data found for preview");
                return;
            }
            
            // Mark this task as loaded
            setPreviewTaskId(TaskId);
            
            // Prepare task data for editing
            handleSelectTask({ 
                ...data, 
                taskdueDate: data?.dueDate, 
                businessGoal: { 
                    _id: data?.performancegoal?.businessGoalId, 
                    title: data?.performancegoal?.title, 
                    value: data?.performancegoal?.title, 
                    description: data?.performancegoal?.description 
                }, 
                dueDate: data?.performancegoal?.dueDate, 
                performanceGoalId: data?.performancegoal?._id, 
                qaStatus: data?.qaStatus || null, 
                priority: data?.priority || null 
            }, 0);
        } catch (error) {
            console.error("Error previewing task:", error);
        }
    }, [TaskId, previewTaskId, getTaskById, handleSelectTask]);

    // Reset all filters
    const resetFilters = useCallback(() => {
        setSelectedGoal(null);
        setSelectedProgress(null);
        setSelectedTaskType(null);
        setSelectedTaskStatus(null);
        setSearchText("");
    }, []);

    // Effects - Minimized and optimized
    
    // Initial load: Fetch goals and users
    useEffect(() => {
        getAllGoalsForDropdown();
        
        if (!MyUsers?.length) {
            dispatch(getAllUsersIncludingMyProfile({ 
                pagination: { page: 1, limit: 50 }, 
                includeMyProfile: true 
            }));
        }
        
        return () => {
            dispatch(handleEmptyTask(dispatch));
        };
    }, []);

    // Handle preview from URL - Only load once per task
    useEffect(() => {
        // Only load if we have preview params AND haven't loaded this task yet
        if (isPreview && TaskId && previewTaskId !== TaskId) {
            previewTask();
        }
        
        // Clear preview tracking when URL params are completely removed
        // This ensures clean state for next preview
        if (!isPreview && !TaskId && previewTaskId !== null) {
            setPreviewTaskId(null);
        }
    }, [isPreview, TaskId, previewTaskId, previewTask]);

    // Reset pagination and tasks when filters change
    useEffect(() => {
        setCurrentPage(1);
        setTasks([]);
        setHasMore(true);
        setNoTaskError(false);
    }, [selectedGoal, selectedProgress, selectedTaskType, selectedTaskStatus, debouncedSearchText]);

    // Fetch tasks when ready
    useEffect(() => {
        if (currentPage === 1 && tasks.length === 0 && !isLoading && !noTaskError) {
            fetchTasks(true);
        }
    }, [currentPage, tasks.length, isLoading, noTaskError, fetchTasks]);

    // SOCKET IMPLEMENTATION - Initialize socket connection
    useEffect(() => {
        const socket = SocketService.connect();
        return () => {
            socket?.offAny();
        };
    }, []);

    // SOCKET IMPLEMENTATION - Listen for task-related socket events
    useEffect(() => {
        const handleTaskCreated = (payload: any) => {
            fetchTasks(true);
        };

        const handleTaskUpdated = (payload: any) => {
            if (payload?._id) {
                refreshSingleTask(payload._id);
            }
        };

        const handleTaskDeleted = (payload: any) => {
            if (payload?._id) {
                setTasks(prevTasks => prevTasks.filter(task => task._id !== payload._id));
            }
        };

        const handleTasksBulkCreated = (payload: any) => {
            fetchTasks(true);
        };

        const handleTasksBulkDeleted = (payload: any) => {
            fetchTasks(true);
        };

        SocketService.on("task-created", handleTaskCreated);
        SocketService.on("task-updated", handleTaskUpdated);
        SocketService.on("task-deleted", handleTaskDeleted);
        SocketService.on("tasks-bulk-created", handleTasksBulkCreated);
        SocketService.on("tasks-bulk-deleted", handleTasksBulkDeleted);

        return () => {
            SocketService.off("task-created", handleTaskCreated);
            SocketService.off("task-updated", handleTaskUpdated);
            SocketService.off("task-deleted", handleTaskDeleted);
            SocketService.off("tasks-bulk-created", handleTasksBulkCreated);
            SocketService.off("tasks-bulk-deleted", handleTasksBulkDeleted);
        };
    }, [fetchTasks, refreshSingleTask]);

    return (
        <div>
            <div>
                <Row className="pb-3">
                    <Col md={12}>
                        <PageHeader headers={headersUser} label="Tasks" />
                    </Col>
                </Row>
                <Row className='d-flex align-items-end justify-content-end'>
                <Col sm={12} md={6} lg={6} className="d-flex align-items-end">
                        <Search
                            placeholder="Search tasks, keywords"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </Col>
                </Row>
                <Row className='mt-3 m-0 d-flex align-items-center'>
                    <Col sm={12} md={6} lg={3}>
                        <div className={`${Styles.taskSelect} flex-32`}>
                            <SelectOne
                                value={selectedGoal}
                                options={goalAllDropdown}
                                customClasses='rimFilterByProgress'
                                onChange={setSelectedGoal}
                                placeholder={
                                    IsSidebarOpen
                                        ? (window.innerWidth >= 1660 ? 'Filter by Goal' : 'Goals')
                                        : (window.innerWidth >= 1440 ? 'Filter by Goal' : 'Goals')
                                }
                                noOptionMessage={"No Goals Found"}
                            />
                        </div>
                    </Col>
                    <Col sm={12} md={6} lg={3}>
                        <div className={`${Styles.taskSelect}  flex-32`}>
                            <SelectOne
                                value={selectedProgress}
                                options={progressOptions}
                                customClasses='rimFilterByProgress'
                                onChange={setSelectedProgress}
                                placeholder={
                                    IsSidebarOpen
                                        ? (window.innerWidth >= 1660 ? 'Filter by Progress' : 'Progress')
                                        : (window.innerWidth >= 1440 ? 'Filter by Progress' : 'Progress')
                                }
                                noOptionMessage={"No Progress Found"}
                            />
                        </div>
                    </Col>
                    <Col sm={12} md={6} lg={3}>
                        <div className={`${Styles.taskSelect} flex-32`}>
                            <SelectOne
                                value={selectedTaskType}
                                options={tasksOptions}
                                customClasses='rimFilterByProgress'
                                onChange={setSelectedTaskType}
                                placeholder={
                                    IsSidebarOpen
                                        ? (window.innerWidth >= 1660 ? 'Filter by Task' : 'Task')
                                        : (window.innerWidth >= 1440 ? 'Filter by Task' : 'Task')
                                }
                                noOptionMessage={"No Tasks Found"}
                            />
                        </div>
                    </Col>
                    {permission['qaMode'] && (
                        <Col sm={12} md={6} lg={3}>
                            <div className={`${Styles.taskSelect} flex-25`}>
                                <SelectOne
                                    value={selectedTaskStatus}
                                    options={taskStatusOptions}
                                    customClasses='rimFilterByProgress'
                                    placeholder={
                                        IsSidebarOpen
                                            ? (window.innerWidth >= 1660 ? 'QA Status' : 'Status')
                                            : (window.innerWidth >= 1440 ? 'QA Status' : 'Status')
                                    }
                                    onChange={setSelectedTaskStatus}
                                    noOptionMessage={"No Status Found"}
                                />
                            </div>
                        </Col>
                    )}
                    <Col sm={12} md={6} lg={2}>
                        {(selectedGoal?.value || selectedProgress?.value || selectedTaskType?.value || selectedTaskStatus?.value || searchText) ? (
                            <Button
                                variant="outlined"
                                color="black"
                                label="Reset"
                                size='small'
                                style={{ width: '100%' }}
                                className='py-1 px-5 f16'
                                onClick={resetFilters} />
                        ) : null}
                    </Col>
                </Row>
            </div>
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
                        height={"auto"}
                        className={`${Styles.TaskScrollBar}`}
                        loader={<TaskSkeletonLoader />}>
                        {tasks.map((task: ITask, index: number) => (
                            <TaskCardUser
                                key={task._id}
                                onEdit={() => handleSelectTask({ 
                                    ...task, 
                                    taskdueDate: task?.dueDate, 
                                    businessGoal: { 
                                        _id: task?.performancegoal?.businessGoalId, 
                                        title: task?.performancegoal?.title, 
                                        value: task?.performancegoal?.title, 
                                        description: task?.performancegoal?.description 
                                    }, 
                                    dueDate: task?.performancegoal?.dueDate, 
                                    performanceGoalId: task?.performancegoal?._id 
                                }, index)}
                                goal={task?.performancegoal?.title}
                                taskHeading={task?.title}
                                dueDate={!task?.dueDate ? ": Not Assigned" : task?.dueDate}
                                progress={task?.percentage || 0}
                                assignee={filterAssignee(task?.participants)}
                                showAssignee={task?.performancegoal?.type === "ORGANIZATION"}
                                qaStatus={task?.qaStatus}
                                priority={task?.priority}
                                taskId={task?._id}
                            />
                        ))}
                    </InfiniteScroll>
                )}
            </div>

            <EditCanvas
                performanceGoalId={goalDetails?.performanceGoalId}
                refetch={() => handleTaskRefetch((canvasFormData as any)?._id)}
                show={showEditCanvas}
                setShow={handleSetShowEditCanvas}
                selectedParticipants={selectedParticipants}
                setSelectedParticipants={setSelectedParticipants}
                selectedAssignee={selectedAssignee}
                setSelectedAssignee={setSelectedAssignee}
                selectedWorkspace={selectedWorkspace}
                setSelectedWorkspace={setSelectedWorkspace}
                setCanvasFormData={setCanvasFormData}
                CanvasFormData={canvasFormData}
                setGoalDetails={setGoalDetails}
                GoalDetails={goalDetails}
                setDescription={setDescription}
                description={description}
                comments={comments}
                setComments={setComments}
                goalType={canvasFormData?.type}
            />
        </div>
    )
}

export default TaskUser
