import { lazy } from 'react'
import globalStyles from 'src/global.module.scss'
import Styles from './styles.module.scss'
import { Row, Col } from 'react-bootstrap'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"))
import { FiEdit } from 'react-icons/fi'
import { dateFormatShortForWorkspace } from 'src/utils/date'
import ProgressBarQa from 'src/components/common/ProgressBarQa'
import { Trimmer } from 'src/utils/trimmer'
import { MdCheck } from 'react-icons/md'
import moment from 'moment'
import { useAuth } from 'src/hooks/useAuth'
interface ITaskCard {
    onEdit: () => void
    goal: string
    taskHeading: string
    dueDate: string
    progress: number
    assignee: { [key: string]: any }
    disabled?: boolean
    showAssignee?: boolean
    customClass?: string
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

const TaskCardUser = ({ onEdit, qaStatus, priority, taskId, disabled = false, showAssignee = true, ...props }: ITaskCard) => {

    const { permission } = useAuth();

    return (
        <div className={`${Styles.taskCard} ${permission['qaMode'] && (taskStatusClasses[qaStatus] || '')} ${globalStyles.cardboxshadowqarim} ${Styles[props.customClass]} ${disabled || qaStatus == 'BLOCKED' ? Styles.disabledTaskCard : ''}`}>
            <Row className='align-items-center d-flex py-0 my-0 '>
                <Col md={6}>
                    <p className={`graphik-semibold f16 ${showAssignee ? Styles.taskGoalCompany : Styles.taskGoalUser}`}> {props.goal} </p>
                </Col>
                <Col md={6}>
                    <div className={`d-flex align-items-center ${Styles.taskProgressMain}`}>
                        <div className={`${Styles.taskProgressbar}`}>
                            <ProgressBarQa
                                progress={Number(props.progress)}
                                variant='medium'
                            />
                        </div>
                        <div className={`${Styles.taskprogressText}`}>
                            <span>{props.progress % 1 !== 0 ? props.progress.toFixed(2) : props.progress}%</span>
                            <span className='c-primary f20' onClick={disabled ? null : () => onEdit()}> <FiEdit /> </span>
                        </div>
                    </div>
                </Col>
            </Row>
            <Row>
                <Col>
                    <div className='d-flex justify-content-between align-items-center'>
                        <div>
                            <div className='d-flex align-items-center gap-1'>
                                <h3 className={` ${Number(props.progress) === 100 ? Styles.taskHeading : Styles.taskHeadingActive} graphik-reg f20`}><span className='graphik-semibold'>Task:</span> {Trimmer(props.taskHeading, 69)} </h3>
                            </div>
                            {permission['qaMode'] && (
                                <div className='d-flex align-items-center gap-2'>
                                    <h4 className='graphik-semibold f16'>Task Status:</h4> 
                                    <h4 className={`graphik-medium f16 capitalize-first-letter ${taskStatusColor[qaStatus]}`}>{(qaStatus ? qaStatus.replace(/[-_]/g, " ") : "No Status")} </h4>
                                </div>
                            )}   
                            {permission['qaMode'] && (<p className='c-gray f14 mb-0'>(ID: {taskId?.slice(-6)})</p>)}
                            <p className='c-gray f14'>Due {dateFormatShortForWorkspace(props.dueDate)} </p>
                        </div>
                        <div>
                        {showAssignee ?
                            <div className='d-flex  align-items-center gap-2 mt-1'>
                                <span className='c-gray'>Assigned to: </span>
                                {props.assignee ?
                                    (
                                        <RenderAvatar
                                            image={props?.assignee?.profilePicUrl}
                                            name={props?.assignee?.firstName}
                                            size='x-small'
                                            varaint='round'
                                        />
                                    )
                                    : "Not Assigned"
                                }
                            </div> : null}
                            {permission['qaMode'] && (
                                <div className={`d-flex align-items-center gap-2 mt-1 ${Styles.assigneeOfTask}`}>
                                    <span className='c-gray f14'>Priority: </span>
                                    <span className={`graphik-semibold ${taskPriorityClasses[priority] || ''}`}>{priority || 'No Priority'}</span>  
                                </div>
                            )}
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default TaskCardUser