import { lazy } from 'react'
import moment from 'moment'
import Styles from './styles.module.scss'
import { Row, Col } from 'react-bootstrap'
import { FiEdit } from 'react-icons/fi'
import { Trimmer } from 'src/utils/trimmer'
import { MdCheck } from 'react-icons/md'
import { useAuth } from 'src/hooks/useAuth'
import ProgressBarQa from '../common/ProgressBarQa'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"))

interface ITaskCard {
    onEdit: () => void
    taskBussinessGoal: string
    taskName: string
    taskDescription?: string
    dueDate: string
    progress: number
    showAssignee?: boolean
    taskAssignee: any
    taskParticipants?: any
    goalType?: string
    isUserAdmin?: boolean
    currentUser?: any
    disabled?: any
    isError?: boolean
    setProgressBarUi?: boolean
    qaStatus?: string
    priority?: string
    taskId?: string
}
const taskStatusClasses = {
    READY_TO_TEST: Styles.taskReadyToTest,
    ACCEPTED: Styles.taskAccepted,
    REJECTED: Styles.taskRejected,
    BLOCKED: Styles.taskBlocked,
    REOPENED: Styles.taskReopened,
}
const taskPriorityClasses = {
    LOW: 'c-green',
    HIGH: 'c-red',
    MEDIUM: 'c-yellow',
}
const taskStatusColor = {
    READY_TO_TEST: 'c-yellow',
    ACCEPTED: 'c-primary',
    REJECTED: 'c-red',
    BLOCKED: 'c-gray',
    REOPENED: 'c-radish-orange',
}

const SecondaryTaskCard = ({ setProgressBarUi = false, onEdit, taskBussinessGoal, taskName, taskDescription, dueDate, progress, taskAssignee, taskParticipants, showAssignee, goalType, isUserAdmin, currentUser, disabled, isError, qaStatus, priority, taskId }: ITaskCard) => {
    const { permission } = useAuth();
    return (
        <div className={`${Styles.TaskCardMainWrapper} ${permission['qaMode'] && (taskStatusClasses[qaStatus] || '')}`}>
            <Row className='align-items-center'>
                <div className='col-10'>
                    <p className={Styles.taskGoalHeadingActive}>{taskBussinessGoal}</p>
                </div>
                {/* <div className={`col-lg-7  ${Styles.progressBarRowTop}`}>
                    <div className={`row align-items-center`}>
                        <div className="col-sm-11 col-10">
                            <div className={`${!setProgressBarUi ? Styles.taskProgressMain : Styles.taskProgressMain2}`}>
                                <div className={`${!setProgressBarUi ? Styles.taskProgressbar : Styles.taskProgressbar2}`}
                                >
                                    <div className={Styles.ProgressBar}>
                                        <ProgressBarQa
                                            progress={Number(progress)}
                                            variant='medium'
                                        />
                                    </div>
                                </div>
                                <div className={`${!setProgressBarUi ? Styles.taskprogressText : Styles.taskprogressText2}`}>
                                    <span>{progress % 1 !== 0 ? progress.toFixed(2) : progress}%</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-1 col-2">
                            {!goalType && <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>}

                            {!taskAssignee && goalType === "EMPLOYEE" ?
                                <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                                : null}

                            {isUserAdmin && goalType === "ORGANIZATION" && <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>}

                            {taskAssignee && goalType === "ORGANIZATION" && !isUserAdmin && currentUser?._id == taskAssignee?._id ?
                                <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                                : null}
                            {taskParticipants && goalType === "ORGANIZATION" && !isUserAdmin && taskParticipants?.find((el) => el?._id === currentUser?._id) ?
                                <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                                : null}
                        </div>
                    </div>
                </div> */}
                <div className={`col-2 ${Styles.smallEdit}`}>
                    {/* createmode */}
                    {!goalType && <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>}

                    {/* editmode */}
                    {!taskAssignee && goalType === "EMPLOYEE" ?
                        <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                        : null}

                    {isUserAdmin && goalType === "ORGANIZATION" && <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>}

                    {taskAssignee && goalType === "ORGANIZATION" && !isUserAdmin && currentUser?._id == taskAssignee?._id ?
                        <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                        : null}
                    {taskParticipants && goalType === "ORGANIZATION" && !isUserAdmin && taskParticipants?.find((el) => el?._id === currentUser?._id) ?
                        <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                        : null}
                </div>
            </Row>
            <Row>
                <Col>
                    <div>
                        <div className='row justify-content-between'>
                            <div className='col-md-7'>
                                <div className='gap-2 mb-1'>
                                    <h3 className={` ${Styles.taskHeadingActive}`} title={taskName}>
                                        <span className='graphik-semibold'>Task: </span>
                                        <span className={Styles.taskTitle}>{taskName}</span>
                                    </h3>

                                </div>
                                {permission['qaMode'] && (
                                    <div className='d-flex align-items-center gap-2'>
                                        <h4 className='graphik-semibold f16'>Task Status:</h4>
                                        <h4 className={`graphik-medium f16 capitalize-first-letter ${taskStatusColor[qaStatus]}`}>{(qaStatus ? qaStatus.replace(/[-_]/g, " ") : "No Status")} </h4>
                                    </div>
                                )}

                            </div>
                            {showAssignee ?
                                <div className={`${Styles.assigneeOfTask} d-flex col-md-5`}>
                                    <div>
                                       
                                        {permission['qaMode'] && (
                                            <div className={`d-flex align-items-center gap-2 mt-1`}>
                                                <span className='graphik-semibold f14'>Priority: </span>
                                                <span className={`graphik-medium ${taskPriorityClasses[priority] || ''}`}>{priority || 'No Priority'}</span>
                                            </div>
                                        )}
                                         <div className='d-flex align-items-center gap-2'>
                                            <span className='graphik-semibold f18'>Assigned to: </span>
                                            {taskAssignee ?
                                                <RenderAvatar image={taskAssignee?.profilePicUrl} name={taskAssignee?.firstName} size='x-small' varaint='round' />
                                                : "Not Assigned"}
                                        </div>
                                    </div>

                                </div>
                                : null}

                        </div>

                        {taskDescription &&
                            <div className={`${Styles.taskDescription} ${Styles.taskDescriptionClamp} f14 graphik-reg`} title={taskDescription?.replace(/<[^>]+>/g, '')} dangerouslySetInnerHTML={{
                                __html: taskDescription,
                            }} />
                        }
                        <div className={`row align-items-center ${Styles.progressBarRowBottom}`}>
                            <div className="col-12">
                                <div className={`${!setProgressBarUi ? Styles.taskProgressMain : Styles.taskProgressMain2}`}>
                                    <div className={`${!setProgressBarUi ? Styles.taskProgressbar : Styles.taskProgressbar2}`}
                                    >
                                        <div className={Styles.ProgressBar}>
                                            <ProgressBarQa
                                                progress={Number(progress)}
                                                variant='medium'
                                            />
                                        </div>
                                    </div>
                                    <div className={`${!setProgressBarUi ? Styles.taskprogressText : Styles.taskprogressText2}`}>
                                        <span>{progress % 1 !== 0 ? progress.toFixed(2) : progress}%</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                        {isError &&
                            <div className='f14 graphik-reg text-danger'>Due date must not exceed goal's due date.</div>
                        }
                        {Number(progress) === 100 ? <MdCheck size={24} color='#929292' /> : null}
                        <div className="d-flex align-items-center mt-3 text-end">
                            {permission['qaMode'] && (taskId && <p className='c-gray f14 mb-0'>(ID: {taskId?.slice(-6)})</p>)}
                            <div className='c-gray f14 graphik-reg ms-auto'>Due {moment(dueDate).format("MM/DD/YY")} </div>
                        </div>

                    </div>


                </Col>
            </Row>
        </div>
    )
}

export default SecondaryTaskCard