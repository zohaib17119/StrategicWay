import { lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Col, ProgressBar, Row } from 'react-bootstrap'
import Styles from './styles.module.scss'
import { FiCalendar } from 'react-icons/fi';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IUser } from 'src/types/auth';
import { useGoals } from 'src/hooks/form/useGoals';
import PaginationComponent from 'src/components/Pagination';
import { dateInputFormat, getTodayDate } from 'src/utils/date';
import PageSkeletonLoader from 'src/components/SkeltonLoaders/GoalPageSkeletonLoader';
import { filterAssignee, filterParticipants } from 'src/business/Task';
import SecondaryTaskCard from 'src/components/SecondaryTaskCard';
import ScrollableComponnet from 'src/components/ScrollableComponnet';
import { HiPlus } from 'react-icons/hi';
import CreateCanvas from 'src/components/TaskOffCanvas/CreateCanvas';
import EditCanvas from 'src/components/TaskOffCanvas/EditCanvas';
import moment from 'moment';
import { getAllUsersIncludingMyProfile } from 'src/store/apps/auth'
import { useDispatch } from 'react-redux';
import { AppDispatch, useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';
import Skeleton from 'react-loading-skeleton';
import { IoMdArrowBack } from 'react-icons/io';
import Button from 'src/components/common/Button';
import ProgressBarQa from 'src/components/common/ProgressBarQa';
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const SkeletonLoading = lazy(() => import("src/components/SkeletonLoading"));
import Heading from 'src/components/common/Heading';

const GoalDetails = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [params] = useSearchParams();
    const id = params.get('id')
    const navigate = useNavigate();
    const { getOneGoal, getAllDepartments, store: { goalWithTask, department: all_departments, status }, updateGoal, emptyGoal } = useGoals(null)
    // @ts-ignore
    const { permission, user, } = useAuth();
    const DBUser = useAppSelector((state) => state.auth.userWithMyProfile);

    const [currentPage, setCurrentPage] = useState(1)
    const [dueDateError, setDueDateError] = useState(null);
    const [department, setdepartment] = useState([]);
    const [selectedDepartments, setSelectedDepartments] = useState([]);
    const departmentsUpdateTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [GoalDetails, setGoalDetails] = useState({
        businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
        dueDate: getTodayDate(),
        steps: [""],
        departments: [],
        tasks: []
    })
    const [selectedAssignee, setSelectedAssignee] = useState<IUser[] | []>([]);
    const [selectedParticipants, setSelectedParticipants] = useState<IUser[] | []>([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState([]);
    const [dateLoading, setdateLoading] = useState(false);
    const [taskLoading, setTaskLoading] = useState(false);
    const [departmentLoading, setDepartmentLoading] = useState(false);
    const [CanvasFormData, setCanvasFormData] = useState({
        title: "",
        taskdueDate: getTodayDate(),
        percentage: 0,
        history: [],
        comments: [],
        qaStatus: "",
        priority: "",
    })
    const [description, setDescription] = useState("")
    const [comments, setComments] = useState([]);
    const [ShowCreateCanvas, setShowCreateCanvas] = useState(false)
    const [ShowEditCanvas, setShowEditCanvas] = useState(false)
    let goalPercentage = goalWithTask?.percentage || 0
    const limit = 6

    useEffect(() => {
        setTaskLoading(false)
        setDepartmentLoading(false)
        setdateLoading(false)
    }, [goalWithTask])
    const fetchGoal = () => {
        getOneGoal({ id: id, pagination: { page: currentPage, limit: limit } });
    };

    const handleSelectTask = (item: any, index: any) => {
        const obj = {
            ...(item?._id ? { _id: item?._id, } : {}),
            ...(item?.performancegoal ? { performancegoal: item?.performancegoal } : {}),
            index: index,
            title: item?.title,
            taskdueDate: dateInputFormat(item?.taskdueDate),
            percentage: item?.percentage,
            comments: item?.comments,
            history: item?.history,
            robiMeta: item?.robiMeta,
            source: item?.source,
            qaStatus: item?.qaStatus,
            priority: item?.priority,
            developerSelfTestChecklist: item?.developerSelfTestChecklist
        }
        setGoalDetails({ ...GoalDetails, "businessGoal": item?.businessGoal, "dueDate": dateInputFormat(item?.dueDate) })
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
        setSelectedParticipants(item?.participants?.filter((el) => el?.type !== "Assignee") ?? []);
        setSelectedAssignee(item?.participants?.filter((el) => el?.type === "Assignee") ?? []);
    };

    const handleNewTask = (item: any,) => {
        setGoalDetails({ ...GoalDetails, "businessGoal": item?.businessGoal, "dueDate": dateInputFormat(item?.dueDate) })
        setCanvasFormData({
            title: "",
            taskdueDate: getTodayDate(),
            percentage: 0,
            comments: [],
            history: [],
            qaStatus: "",
            priority: "",

        })
        setSelectedAssignee([])
        setSelectedWorkspace([])
        setSelectedParticipants([])
        setDescription("")
        setComments([])
        setShowCreateCanvas(true);
    };

    useEffect(() => {
        if (!id) {
            navigate('/goal')
            return () => {
                navigate('/goal')
            }
        } else {
            getAllDepartments()
            fetchGoal()
        }
    }, [id, currentPage]);

    useEffect(() => {
        if (all_departments?.length) {
            setdepartment(all_departments)
        }
    }, [all_departments])

    useEffect(() => {
        const normalizeId = (item: any) => item?._id ?? item?.value;
        const sameIdSet = (a: any[], b: any[]) => {
            const aIds = (a || []).map(normalizeId).filter(Boolean).sort();
            const bIds = (b || []).map(normalizeId).filter(Boolean).sort();
            if (aIds.length !== bIds.length) return false;
            for (let i = 0; i < aIds.length; i++) {
                if (String(aIds[i]) !== String(bIds[i])) return false;
            }
            return true;
        };

        if (!goalWithTask?.departments) return;
        const options = goalWithTask?.departments?.map((depts) => {
            return {
                _id: depts._id,
                value: depts._id,
                label: depts.title,
            };
        });
        // Avoid overriding user's in-flight selection while update is pending
        if (departmentLoading) return;
        if (sameIdSet(options, selectedDepartments)) return;
        setSelectedDepartments(options)
    }, [goalWithTask, departmentLoading])


    useEffect(() => {
        if (!goalWithTask?._id || !id) return;

        const normalizeId = (item: any) => item?._id ?? item?.value;
        const sameIdSet = (a: any[], b: any[]) => {
            const aIds = (a || []).map(normalizeId).filter(Boolean).sort();
            const bIds = (b || []).map(normalizeId).filter(Boolean).sort();
            if (aIds.length !== bIds.length) return false;
            for (let i = 0; i < aIds.length; i++) {
                if (String(aIds[i]) !== String(bIds[i])) return false;
            }
            return true;
        };

        // Only update if selection actually differs from server
        if (sameIdSet(selectedDepartments, goalWithTask?.departments || [])) return;

        if (departmentsUpdateTimerRef.current) {
            clearTimeout(departmentsUpdateTimerRef.current);
        }

        const selectedIds = (selectedDepartments || []).map(normalizeId).filter(Boolean);

        departmentsUpdateTimerRef.current = setTimeout(async () => {
            setDepartmentLoading(true);
            try {
                await updateGoal(id, { departmentIds: selectedIds });
                fetchGoal();
            } finally {
                setDepartmentLoading(false);
            }
        }, 700);

        return () => {
            if (departmentsUpdateTimerRef.current) {
                clearTimeout(departmentsUpdateTimerRef.current);
            }
        };
    }, [selectedDepartments, goalWithTask?._id, goalWithTask?.departments, id])

    useEffect(() => {
        return () => {
            emptyGoal()
        }
    }, [])

    useMemo(() => {
        if (DBUser?.length) return
        const pagination = { page: 1, limit: 50 };
        dispatch(getAllUsersIncludingMyProfile({ pagination, includeMyProfile: true }));
    }, [DBUser])

    const handleChange = async (e) => {
        const today = new Date(); // Today's date
        const newDate = new Date(e?.target.value); // New Date
        if (newDate.getTime() < today.getTime()) {
            setDueDateError("Please choose a date that comes after today.");
            return;
        }
        setDueDateError(null);
        setdateLoading(true)
        await updateGoal(id, { dueDate: newDate })
        fetchGoal()
    };

    return (
        <ScrollableComponnet>
            <div className='h-100 px-1'>
                <Button
                    label="Back to goals"
                    size="medium"
                    variant="outlined"
                    icon={<IoMdArrowBack />}
                    iconLocation="before"
                    onClick={() => navigate("/goal")}
                />
                {permission['BCSAdmin'] && (
                    <Heading label="Objective:" variant='heading2' className='mt-2' />
                )
                }
                <Heading label={goalWithTask?.title} variant='heading3' className='f26 my-3' />

                <SkeletonLoading loaded={status == "pending" && !departmentLoading && !taskLoading ? false : true} loader={<PageSkeletonLoader />} >
                    <Row>
                        <Col md={12}>
                            <Heading label='Goal Progress' className='my-2 mb-2' variant='heading3' />
                            {/* <ProgressBar
                                now={goalPercentage}
                                className={`${Styles.progressbar} my-1`}
                                variant={Number(goalPercentage) <= 25 ? 'danger' : Number(goalPercentage) === 100 ? 'primary' : 'warning'
                                }
                            /> */}
                            <ProgressBarQa
                                progress={Number(goalPercentage)}
                                variant='responsiveHeight'
                            />
                            <div>
                                <span className='f36'>{goalPercentage.toFixed(2)}%</span>
                                <span className="px-2 f12 graphik-medium text-capitalize">complete</span>
                            </div>
                            <div className={`d-flex align-items-center mt-2 gap-2`}>
                                <span className='f24'>Due Date</span>
                                <div className={Styles.dateInpMain}>
                                    <input
                                        type="date"
                                        className={Styles.FieldInput}
                                        name="dueDate"
                                        value={dateInputFormat(goalWithTask?.dueDate)}
                                        disabled
                                    />
                                </div>
                                {!permission['tasksAdmin'] && goalWithTask?.type !== "EMPLOYEE" ? null :
                                    <label htmlFor="goalDetailDueDate" className="calenderIconOnly_label_GoalDetail" >
                                        <input
                                            type="date"
                                            name="goalDetailDueDate"
                                            id="goalDetailDueDate"
                                            value={dateInputFormat(goalWithTask?.dueDate)}
                                            onChange={handleChange}
                                        />
                                        <span> <FiCalendar /></span>
                                    </label>
                                }
                            </div>
                            {dueDateError && (
                                <span className={Styles.ErrorMessage}>{dueDateError}</span>
                            )}
                            <Heading label='Key Results' variant='heading3' className='f24 mt-2' />

                            {goalWithTask?.keyResults?.length ? goalWithTask?.keyResults?.map((step, index) => {
                                return (
                                    <div key={index} className='d-flex align-items-center my-2 gap-3'>
                                        <span className={Styles.KeyResultValue}>{step}</span>
                                    </div>
                                )
                            }) : ''}

                            <Heading label='Departments' variant='heading1' className='f24 mt-5' />
                            <div className='my-2'>

                                {status == "pending"
                                    && departmentLoading == true ?
                                    <div className='mt-3 mb-3 w-100 '>
                                        <Skeleton height={40} width={'100%'} count={1} />
                                    </div> :

                                    (department?.length ?
                                        <SelectOne
                                            value={selectedDepartments}
                                            options={department}
                                            onChange={(e: any) => setSelectedDepartments(e)}
                                            multiple={true}
                                            renderSelectedBelow={true}
                                            disabled={!permission['tasksAdmin'] && goalWithTask?.type !== "EMPLOYEE"}
                                            customClasses='goalSelect'
                                        />
                                        : '')}
                            </div>

                            <div className='dflexCenter gap-2 mt-3'>
                                <Heading label='Initiatives' variant='heading3' className='f24' />
                                {!permission['tasksAdmin'] && goalWithTask?.type !== "EMPLOYEE" ? null :
                                    <HiPlus onClick={() => handleNewTask({
                                        businessGoal: {
                                            _id: goalWithTask?.businessGoalId, title: goalWithTask?.title,
                                            value: goalWithTask?.title, description: goalWithTask?.description
                                        },
                                        dueDate: goalWithTask?.dueDate
                                    })}
                                        className={Styles.PlusIcon}
                                    />}
                            </div>

                            <div>
                                {goalWithTask?.tasks?.length ? goalWithTask?.tasks?.map((task, index) => {
                                    return (
                                        status == "pending"
                                            && taskLoading == true ?
                                            <div className='mt-3 mb-3 w-100 '>
                                                <Skeleton height={140} width={'100%'} count={1} />
                                            </div> :
                                            <SecondaryTaskCard
                                                key={task?._id}
                                                onEdit={() => handleSelectTask({ ...task, taskdueDate: task?.dueDate, businessGoal: { _id: goalWithTask?.businessGoalId, title: goalWithTask?.title, value: goalWithTask?.title, description: goalWithTask?.description, type: goalWithTask?.type }, dueDate: goalWithTask?.dueDate }, index)}
                                                taskBussinessGoal={goalWithTask?.title}
                                                dueDate={task?.dueDate}
                                                progress={task?.percentage ? task?.percentage : 0}
                                                taskAssignee={filterAssignee(task.participants)}
                                                taskParticipants={filterParticipants(task.participants)}
                                                taskName={task?.title}
                                                taskDescription={task?.description}
                                                showAssignee={goalWithTask?.type === "EMPLOYEE" ? false : true}
                                                currentUser={user}
                                                isUserAdmin={permission['tasksAdmin']}
                                                goalType={goalWithTask?.type}
                                                setProgressBarUi={false}
                                                qaStatus={task?.qaStatus}
                                                priority={task?.priority}
                                                taskId={task?._id}
                                            />

                                    )
                                })
                                    : null
                                }
                                <div className='d-flex justify-content-center'>
                                    <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={goalWithTask?.taskCount} limit={limit} />
                                </div>
                            </div>

                        </Col>
                    </Row>
                    <CreateCanvas
                        performanceGoalId={id}
                        refetch={() => {
                            setTaskLoading(true);
                            fetchGoal();
                        }}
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
                        setGoalDetails={setGoalDetails}
                        GoalDetails={GoalDetails}
                        setDescription={setDescription}
                        description={description}
                        comments={comments}
                        setComments={setComments}
                        goalType={permission['tasksAdmin'] ? "ORGANIZATION" : "EMPLOYEE"}

                    />
                    <EditCanvas
                        performanceGoalId={id}
                        refetch={() => {
                            setTaskLoading(true)
                            fetchGoal()
                        }}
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
                        goalType={goalWithTask?.type}
                    />
                </SkeletonLoading>
            </div>
        </ScrollableComponnet >

    )
}

export default GoalDetails