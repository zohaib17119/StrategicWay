import OverViewCard from "./OverViewCard";
import KPISCard from "./KPIsCard";
import IQCardNBA from "./IQCardNBA";
import IQCardNFL from "./IQCardNFL";
import { useAppSelector } from "src/store";
import DiscrepencyCard from "./DiscrepencyCard";
import { Col } from "react-bootstrap";
import { useAuth } from "src/hooks/useAuth";
import KPIKeyPerformanceIndicator from "./KPIKeyPerformanceIndicator";


const ScoreCards = ({ setShow, selectedDashboard, show, financialKpiTrends }) => {
    const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
    const selectedSports = useAppSelector((state) => state.auth.selectedSports);
const { permission } = useAuth();    
    return (
        <>

            {selectedDashboard === "Employer NPS" && permission["employeeCultureScorecard"] ?
                <Col lg={12} xl={7} >
                    <OverViewCard show={show} setShow={setShow} />
                </Col>
                : selectedDashboard === "Customer NPS"  && permission["customerCultureScorecard"] ?
                    <Col lg={12} xl={7} >
                        <KPISCard show={show} setShow={setShow} />
                    </Col>
                    : selectedDashboard === "Sports IQ" ? selectedSportsModule === "washington-wizards" || selectedSports == 'nba' || selectedSportsModule === "minnesota-timberwolves" || selectedSportsModule ==="la-clippers"?
                        <Col lg={12} xl={7} >
                            <IQCardNBA show={show} setShow={setShow} />
                        </Col>
                        : selectedSportsModule === 'atlanta-falcons' || selectedSports == 'nfl' ?
                            <Col lg={12} xl={7} >
                                <IQCardNFL show={show} setShow={setShow} />
                            </Col>
                            :
                            selectedSportsModule === 'atlanta-braves' || selectedSports == 'mlb' ?
                                <Col lg={12} xl={7} >
                                    <IQCardNBA show={show} setShow={setShow} />
                                </Col>
                                : null
                        : selectedDashboard === "RCM Dashboard" ?
                            <Col lg={12} xl={7} >
                                <DiscrepencyCard show={show} setShow={setShow} />
                            </Col>  
                            : selectedDashboard === "Financial Dashboard" ?
                            <Col lg={12} xl={7} >
                                <KPIKeyPerformanceIndicator show={show} setShow={setShow} kpiTrends={financialKpiTrends} />
                            </Col>
                            : null}

        </>
    )
}

export default ScoreCards
