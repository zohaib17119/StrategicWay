import { useEffect, useRef, useState } from 'react'
import Heading from 'src/components/common/Heading';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, } from 'swiper/modules';
import Styles from "./styles.module.scss"
import TaskCardAdmin from 'src/components/TaskCardAdmin';
import { IUser } from 'src/types/auth';
import { useTask } from 'src/hooks/form/useTask';
import { useSearchParams } from 'react-router-dom';
import EditCanvas from 'src/components/TaskOffCanvas/EditCanvas';
import { dateInputFormat, getTodayDate } from 'src/utils/date';
import moment from 'moment';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Loader from 'src/components/Loader';

const GoalSlides = ({ activeSlideIndex, graphStats, setActiveSlideIndex, fetchGoalStats }) => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);
    const [param] = useSearchParams()
    const isPreview = param.get("preview")

    const [ShowEditCanvas, setShowEditCanvas] = useState(false)
    const [CanvasFormData, setCanvasFormData] = useState({
        title: "",
        taskdueDate: getTodayDate(),
        percentage: 0,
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
    const [isLoadingTask, setIsLoadingTask] = useState(false);

    const { store: { task }, getTaskById } = useTask()

    const handleSelectTask = (item: any, index: any) => {
        const obj = {
            ...(item?._id ? { _id: item?._id, } : {}),
            ...(item?.performancegoal ? { performancegoal: item?.performancegoal } : {}),
            index: index,
            title: item?.title,
            taskdueDate: dateInputFormat(item?.taskdueDate || item?.dueDate),
            percentage: item?.percentage,
            comments: item?.comments,
            history: item?.history,
            robiMeta: item?.robiMeta,
            qaStatus: item?.qaStatus,
            priority: item?.priority,
            developerSelfTestChecklist: item?.developerSelfTestChecklist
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
        setSelectedParticipants(item.participants ?? []);
        setSelectedAssignee(item.assigneeDetails ?? []);
    };

    useEffect(() => {
        if (swiperRef.current) {
            swiperRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [activeSlideIndex]);


    return (
        <>
            {isLoadingTask && (
                <div className={Styles.taskLoaderOverlay}>
                    <Loader />
                </div>
            )}
            {activeSlideIndex !== null && graphStats && graphStats.length > activeSlideIndex && (
                <div ref={swiperRef} className={Styles.marginLeftInTasksHeading}>
                    <Heading label="Tasks" variant="heading3" className="mt-4 mb-1" />
                    <div className={Styles.taskCounterForSlider}>
                        <div className={Styles.taskCounter}>
                            <Heading label={`${activeSlideIndex + 1}`} className="c-white bg-black" />
                        </div>
                        <Heading label={graphStats[activeSlideIndex].title.toUpperCase()} variant="heading4" className="f16" />
                    </div>
                </div>
            )}

            <div className="dflexCenter justify-content-center mt-1 mb-3">
                <span
                    ref={prevRef}
                    className="changeColorOnDisabled c-primary f32 cursor-pointer"
                >
                    <FaChevronLeft />
                </span>
                <div className={Styles.goals_slider_main}>
                    <Swiper
                        spaceBetween={0}
                        autoHeight={false}
                        centeredSlides={false}
                        autoplay={false}
                        modules={[Pagination, Navigation]}
                        breakpoints={{
                            1024: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 1,
                                spaceBetween: 0,
                            },
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        className={"goals-slider-admin-qa"}
                        onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
                    >
                        <div className="px-4">
                            {activeSlideIndex !== null && graphStats?.slice(0, 3).map((element, index) => {
                                return (
                                    <SwiperSlide
                                        key={`swiper_${index}`}
                                        style={{ padding: "5px 5px" }}
                                    >
                                        <div>
                                            {graphStats[activeSlideIndex]?.tasks?.length ? graphStats[activeSlideIndex]?.tasks?.slice(0, 3).map((task, index) => {
                                                return (
                                                    <>
                                                        <TaskCardAdmin
                                                            key={task._id}
                                                            onEdit={() => handleSelectTask({ ...task, taskdueDate: task?.dueDate, businessGoal: { _id: graphStats[activeSlideIndex]?.goalId, title: graphStats[activeSlideIndex]?.title, value: graphStats[activeSlideIndex]?.title, description: graphStats[activeSlideIndex]?.description }, dueDate: graphStats[activeSlideIndex]?.dueDate, performanceGoalId: graphStats[activeSlideIndex]?._id }, index)}
                                                            goal={graphStats[activeSlideIndex]?.title}
                                                            taskHeading={task.title}
                                                            dueDate={!task?.dueDate ? ": Not Assigned" : task?.dueDate}
                                                            progress={task?.percentage ? task?.percentage : 0}
                                                            assignee={task?.assigneeId !== null ? task?.assigneeDetails?.length && task?.assigneeDetails[0] : null}
                                                            disabled={graphStats[activeSlideIndex]?.status == 'BLOCKED' ? true : false}
                                                            customClass="AdminDashBoardTaskList"
                                                            taskId={task._id}
                                                            qaStatus={task?.qaStatus}
                                                            priority={task?.priority}
                                                        />
                                                    </>
                                                );
                                            })
                                                : "No Tasks Present"}
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </div>
                    </Swiper>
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
                        goalType={activeSlideIndex !== null && graphStats[activeSlideIndex]?.tasks?.type}
                    />
                </div>
                <span
                    ref={nextRef}
                    className="changeColorOnDisabled c-primary f32 cursor-pointer"
                >
                    <FaChevronRight />
                </span>
            </div>
        </>
    )
}

export default GoalSlides