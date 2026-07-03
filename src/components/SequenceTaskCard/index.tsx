import Styles from './styles.module.scss'
import { Row, Col } from 'react-bootstrap'
import RenderAvatar from 'src/components/common/RenderAvatar'
import { FiEdit } from 'react-icons/fi'
import { Trimmer } from 'src/utils/trimmer'
import { MdCheck } from 'react-icons/md'
import moment from 'moment'
import { ImCross } from "react-icons/im";
import { useAuth } from 'src/hooks/useAuth'

interface ITaskCard {
    onEdit: () => void
    GoalName: string
    SequenceName: string
    dueDate: string
    progress: number
    assignee: { [key: string]: any }
    customClass?: string
    isError?: boolean
    GoalTitle?: string
    status?: string
}

const SequenceTaskCard = ({ GoalTitle, onEdit, GoalName, SequenceName, status, isError, ...props }: ITaskCard) => {
    const { permission, } = useAuth();

    return (
        <div className={Styles.TaskCardMainWrapper}>
            <Row className='align-items-center d-flex py-0 my-0 '>
                <Col md={6}>
                    <p className={`${Styles.taskGoalHeadingActive} ${status === "ERROR" ? "c-red" : "c-primary"}`}>{GoalName}</p>
                    {/* <h3 className={` ${Styles.taskHeadingActive} c-primary graphik-reg f20`}>{Trimmer(GoalTitle, 69)}</h3> */}
                </Col>
                <Col md={6}>
                    <div className={Styles.taskProgressMain}>
                        <div className={`${Styles.taskProgressbar}`}>
                            <div className={Styles.ProgressBar}>
                                <div className={Styles.ProgressBarDone} style={
                                    Number(props.progress) === 25 ? { backgroundColor: status === "ERROR" ? "#E03B3F" : "var(--red)", width: "25%" } :
                                        Number(props.progress) === 50 ? { backgroundColor: status === "ERROR" ? "#E03B3F" : "var(--secondary)", width: "50%" } :
                                            Number(props.progress) === 75 ? { backgroundColor: status === "ERROR" ? "#E03B3F" : "var(--dark-primary)", width: "75%" } :
                                                Number(props.progress) === 100 ? { backgroundColor: status === "ERROR" ? "#E03B3F" : "var(--primary)", width: "100%" } :
                                                    { backgroundColor: status === "ERROR" ? "#E03B3F" : "#DBDBDB", width: "0%" }
                                }></div>
                            </div>
                        </div>
                        <div className={`${Styles.taskprogressText}`}>
                            <span>{props.progress % 1 !== 0 ? props.progress.toFixed(2) : props.progress}%</span>
                            {permission["sequencesAdmin"] ?
                                <span className={`${status === "ERROR" ? "c-red" : "c-primary"} f20`} onClick={() => onEdit()}> <FiEdit /> </span>
                                : null}
                        </div>
                    </div>
                </Col>
            </Row>
            <Row>
                <Col>
                    <div className='d-flex justify-content-between align-items-center'>
                        <div>
                            <div className='d-flex align-items-center gap-1'>
                                <h3 className={` ${Styles.taskHeadingActive} graphik-reg f20 ${status === "ERROR" ? "c-red" : null}`}><span className='graphik-semibold'>Task: </span>{Trimmer(SequenceName, 69)}</h3>
                                {status !== "ERROR" && Number(props.progress) === 100 ? <MdCheck size={24} color='#929292' /> : null}
                                {status === "ERROR" ? <ImCross size={16} color='#E03B3F' /> : null}
                            </div>
                            <div className='c-gray f14 graphik-reg'>{moment(props?.dueDate).format("MM/DD/YY")} </div>
                            {isError ? <div className={Styles.TaskGoalError}>Performance Goal Required</div> : null}
                        </div>
                        <div className={Styles.assigneeOfTask}>
                            <span className='c-gray f14'>Assigned to: </span>
                            {props?.assignee && props?.assignee?.length ? props?.assignee?.map((el) => {
                                return (
                                    <>
                                        <RenderAvatar
                                            image={el?.profilePicUrl}
                                            name={el?.firstName}
                                            size='x-small'
                                            varaint='round'
                                        />
                                    </>
                                )
                            }) : "Not Assigned"}
                        </div>
                    </div>
                </Col>
            </Row>
        </div >
    )
}

export default SequenceTaskCard