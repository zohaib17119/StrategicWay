import globalStyles from 'src/global.module.scss'
import Styles from './styles.module.scss'
import { Row, Col } from 'react-bootstrap'
import RenderAvatar from 'src/components/common/RenderAvatar'
import { FiEdit } from 'react-icons/fi'
import { Trimmer } from 'src/utils/trimmer'
import { MdCheck } from 'react-icons/md'
import moment from 'moment'
import { useAuth } from 'src/hooks/useAuth'
import ProgressBarQa from '../common/ProgressBarQa'
interface ITaskCard {
    onEdit: () => void
    goal: string
    taskHeading: string
    dueDate: string
    progress: number
    assignee: { [key: string]: any }
    disabled?: boolean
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

const TaskCardAdmin = ({ onEdit, qaStatus, priority, taskId, disabled = false, ...props }: ITaskCard) => {

    const { permission } = useAuth();

    return (
        <div className={`${Styles.taskCard} ${permission['qaMode'] && (taskStatusClasses[qaStatus] || '')} ${globalStyles.cardboxshadowqarim} ${Styles[props.customClass]} ${disabled || qaStatus == 'BLOCKED' ? Styles.disabledTaskCard : ''}`}>
            <Row className='align-items-center d-flex py-0 my-0 '>
                <Col md={6} className='d-flex'>
                    <p className={` graphik-semibold c-primary f16 ${Styles.taskGoalHeadingActive}`}>{props.goal} </p>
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
                <h3 className={`${Styles.taskHeadingActive} graphik-reg f20`} title={props.taskHeading}>
                    <span className='graphik-semibold'>Task:</span>
                    <span className={Styles.taskTitle}> {props.taskHeading}</span>
                </h3>
                <Col sm={6}>
                    <div>
                        <div>

                            {permission['qaMode'] && (
                                <div className='d-flex align-items-center gap-2'>
                                    <h4 className='graphik-semibold f16'>Task Status:</h4>
                                    <h4 className={`graphik-medium f16 capitalize-first-letter ${taskStatusColor[qaStatus]}`}>{(qaStatus ? qaStatus.replace(/[-_]/g, " ") : "No Status")} </h4>
                                </div>
                            )}
                        </div>
                        <div className={`${Styles.dueDateWrapper}`}>
                            {permission['qaMode'] && (<p className='c-gray f14 mb-0'>(ID: {taskId?.slice(-6)})</p>)}
                            <p className='c-gray f14'>Due {moment(props.dueDate).format("MM/DD/YYYY")} </p>
                        </div>
                    </div>
                </Col>
                <Col sm={6} className={`${Styles.endCol}`}>
                    <div>
                        <div className={`d-flex align-items-center gap-2 ${Styles.assigneeOfTask}`}>
                            <span className='c-gray f14'>Assigned to: </span>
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
                        </div>
                        {permission['qaMode'] && (
                            <div className={`d-flex align-items-center gap-2 mt-1 ${Styles.assigneeOfTask}`}>
                                <span className='c-gray f14'>Priority: </span>
                                <span className={`graphik-semibold ${taskPriorityClasses[priority] || ''}`}>{priority || 'No Priority'}</span>
                            </div>
                        )}
                    </div>
                </Col>
                <div className={`${Styles.dueDateWrapperOutside}`}>
                    {permission['qaMode'] && (<p className='c-gray f14 mb-0'>(ID: {taskId?.slice(-6)})</p>)}
                    <p className='c-gray f14'>Due {moment(props.dueDate).format("MM/DD/YYYY")} </p>
                </div>

            </Row>
        </div>
    )
}

export default TaskCardAdmin