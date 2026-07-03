import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading'
import { SwiperSlide } from "swiper/react";
import TaskCardAdmin from 'src/components/TaskCardAdmin';
import TaskCardUser from 'src/components/TaskCardUser';

const TaskListSlider = ({ adminGoalTask, userGoalTask, myAdminCount, myUserCount, activeSlideIndex, companyGoals, handleSelectTask }) => {
    return (
        <>
            {adminGoalTask && adminGoalTask?.length > activeSlideIndex && (
                <div className={Styles.marginLeftInTasksHeading}>
                    <Heading label="Tasks" variant="heading3" className="mt-4 mb-1" />
                    <div className={Styles.taskCounterForSlider}>
                        <div className={Styles.taskCounter}>
                            <Heading label={`${myAdminCount + 1}`} className="c-white bg-black" />
                        </div>
                        <Heading label={adminGoalTask[activeSlideIndex]?.title?.toUpperCase()} variant="heading4" className="f16" />
                    </div>
                </div>
            )}

            {userGoalTask && userGoalTask?.length > activeSlideIndex && (
                <div className={Styles.marginLeftInTasksHeading}>
                    <Heading label="Tasks" variant="heading3" className="mt-4 mb-1" />
                    <div className={Styles.taskCounterForSlider}>
                        <div className={Styles.taskCounter}>
                            <Heading label={`${myUserCount + 1}`} className="c-white bg-primary" />
                        </div>
                        <Heading label={userGoalTask[activeSlideIndex]?.title?.toUpperCase()} variant="heading4" className="f16" />
                    </div>
                </div>
            )}

            <div className="">
                <div className={Styles.goals_slider_main}>
                    <div>
                        {adminGoalTask?.slice(0, 3).map((element, index) => (
                            <SwiperSlide key={`swiper_${index}`} style={{ padding: "5px 5px" }}>
                                <div>
                                    {element?.tasks?.length ? (element?.tasks?.slice(0, 3).map((task) => (
                                        <TaskCardAdmin
                                            key={task._id}
                                            onEdit={() => handleSelectTask({ ...task, taskdueDate: task?.dueDate, businessGoal: { _id: companyGoals[myAdminCount]?.goalId, title: companyGoals[myAdminCount]?.title, value: companyGoals[myAdminCount]?.title, description: companyGoals[myAdminCount]?.description }, dueDate: companyGoals[myAdminCount]?.dueDate, performanceGoalId: companyGoals[myAdminCount]?._id })}
                                            goal={companyGoals[myAdminCount]?.title}
                                            taskHeading={task.title}
                                            dueDate={!task?.dueDate ? ": Not Assigned" : task?.dueDate}
                                            progress={task?.percentage ? task?.percentage : 0}
                                            assignee={task?.assigneeId !== null ? task?.assigneeDetails?.length && task?.assigneeDetails[0] : null}
                                            disabled={companyGoals[myAdminCount]?.status == 'BLOCKED' ? true : false}
                                            qaStatus={task?.qaStatus}
                                            priority={task?.priority}
                                            taskId={task?._id}
                                        />
                                    ))
                                    ) : (
                                        "No Tasks Present"
                                    )}
                                </div>
                            </SwiperSlide>
                        ))}

                        {userGoalTask?.slice(0, 3).map((element, index) => (
                            <SwiperSlide key={`swiper_${index}`} style={{ padding: "5px 5px" }}>
                                <div>
                                    {element?.tasks?.length ? (
                                        element?.tasks?.slice(0, 3).map((task) => (
                                            <TaskCardUser
                                                key={task._id}
                                                onEdit={() =>
                                                    handleSelectTask({ ...task, taskdueDate: task?.dueDate, businessGoal: { _id: userGoalTask[myUserCount]?.goalId, title: userGoalTask[myUserCount]?.title, value: userGoalTask[myUserCount]?.title, description: userGoalTask[myUserCount]?.description }, dueDate: userGoalTask[myUserCount]?.dueDate, performanceGoalId: userGoalTask[myUserCount]?._id })}
                                                goal={userGoalTask[myUserCount]?.title}
                                                taskHeading={task?.title}
                                                dueDate={!task?.dueDate ? ": Not Assigned" : task?.dueDate}
                                                progress={task?.percentage ? task?.percentage : 0}
                                                assignee={task?.assigneeId !== null ? task?.assigneeDetails?.length && task?.assigneeDetails[0] : null}
                                                showAssignee={userGoalTask[myUserCount]?.type === "ORGANIZATION"}
                                                disabled={userGoalTask[myAdminCount]?.status == 'BLOCKED' ? true : false}
                                                qaStatus={task?.qaStatus}
                                                priority={task?.priority}
                                                taskId={task?._id}
                                            />
                                        ))
                                    ) : (
                                        "No Tasks Present"
                                    )}
                                </div>
                            </SwiperSlide>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default TaskListSlider