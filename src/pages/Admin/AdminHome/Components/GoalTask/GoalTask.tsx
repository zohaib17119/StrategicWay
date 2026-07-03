import { useNavigate } from 'react-router-dom';
import Button from 'src/components/common/Button';
import Heading from 'src/components/common/Heading';
import PerformanceCard from 'src/pages/User/Home/PerformanceCard';
import Styles from "./styles.module.scss"
const GoalTask = ({ graphStats, handleGoalClick, activeSlideIndex }) => {
    const navigate = useNavigate()
    console.log(graphStats,"graphStats")
    return (
        <>
           { graphStats?.length?
            <Heading label="Company Goals" variant="heading4" className="mb-4 m-0 p-0 " style={{ color: "var(--secondary)" }} />
           :null}

            {graphStats?.length > 0 ? graphStats?.slice(0, 3).map((element, index) => {
                return (
                    <div key={`graphStats-${index}`} className={`ms-2 ${Styles.goalCounterForSlider}`} onClick={() => handleGoalClick(index)} >
                        <div className={Styles.goalCounter}>
                            <Heading label={`${index + 1}`} style={index == activeSlideIndex ? { background: "var(--primary)", color: "white" } : { background: "var(--secondary)", color: "white" }} />
                        </div>
                        <PerformanceCard
                            key={`performance-card-${index}`}
                            title={element?.title}
                            tasksCount={element?.taskCount}
                            percentage={element?.percentage}
                            customClasses="mb-2"
                        />
                    </div>
                );
            })
                :
                (<div className="d-flex flex-column justify-content-center align-items-center h200"><p>No Goals or Task Created</p><p><span className="f-20 c-primary cursor-pointer" onClick={() => navigate('/create-goal')}>Click Here </span>To Create a New Goal</p></div>)}
            {graphStats?.length > 0 && (<Button
                onClick={() => navigate("/goal")}
                label="View Goals"
                variant="transparent"
                customClasses="d-flex justify-content-end w-100 p-0 m-0"
            />)}
        </>
    )
}

export default GoalTask