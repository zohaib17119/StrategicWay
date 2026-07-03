import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading';
import PerformanceCard from '../PerformanceCard';
import { useNavigate } from 'react-router-dom';
const PersonalGoals = ({ personalGoals, myUserCount, showUserTask }) => {

    const navigate = useNavigate()

    return (
        <>
            {personalGoals?.length > 0 ? <Heading label="Personal Goals" variant="heading5" className="mb-1 c-primary f16 graphik-reg " style={{ marginLeft: "10px" }} /> : null}
            {personalGoals?.length > 0 ? personalGoals?.slice(0, 3)?.map((element, index) => {
                return (
                    <div className={Styles.goalCounterForSlider} onClick={() => { showUserTask(element, index) }}>
                        <div className={Styles.goalCounter}>
                            <Heading label={`${index + 1}`} className={'c-white bg-primary'} />
                        </div>
                        <PerformanceCard
                            key={`performance-card-${index}`}
                            title={element?.title}
                            tasksCount={element?.taskCount}
                            percentage={element?.percentage}
                            customClasses={index == myUserCount ? "UserPersonalGoalsCard" : "UserPersonalGoalsCardNoborder"}
                        />
                    </div>
                )
            }) : <div className="d-flex flex-column justify-content-center align-items-center h200"><p>No Personal goals or task created</p><p><span className="f-20 c-primary cursor-pointer" onClick={() => navigate('/create-goal')}>Click here </span>to create a new goal</p></div>
            }
        </>
    )
}

export default PersonalGoals