import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading';
import PerformanceCard from '../PerformanceCard';
import { useNavigate } from 'react-router-dom';
const CompanyGoals = ({ companyGoals, myAdminCount, showAdminTask }) => {

    const navigate = useNavigate()

    return (
        <>
            {companyGoals?.length > 0 ? <Heading label="Company Goals" variant="heading5" className="mb-1 c-secondary f16 graphik-reg " style={{ marginLeft: "10px" }} /> : null}
            {companyGoals?.length > 0 ? companyGoals?.slice(0, 3)?.map((element, index) => {
                return (
                    <div className={Styles.goalCounterForSlider} onClick={() => { showAdminTask(element, index) }}>
                        <div className={Styles.goalCounter}>
                            <Heading label={`${index + 1}`} className={'c-white bg-black'} />
                        </div>
                        <PerformanceCard
                            key={`performance-card-${index}`}
                            title={element?.title}
                            tasksCount={element?.taskCount}
                            percentage={element?.percentage}
                            customClasses={index == myAdminCount ? "UserCompanyGoalsCard" : "UserCompanyGoalsCardNoborder"}
                        />
                    </div>
                )
            }) : <div className="d-flex flex-column justify-content-center align-items-center h200"><p>No company goals or task created</p><p><span className="f-20 c-primary cursor-pointer" onClick={() => navigate('/create-goal')}>Click here </span>to create a new goal</p></div>}
        </>
    )
}

export default CompanyGoals