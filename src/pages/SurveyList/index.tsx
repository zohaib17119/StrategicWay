import { useEffect, useState } from 'react'
import { Col, Row, } from 'react-bootstrap'
import Styles from "./styles.module.scss";
import ScrollableComponnet from 'src/components/ScrollableComponnet';
import { useSurveyTransmission } from 'src/hooks/form/useSurveyTransmission';
import SurveyContent from '../Admin/Survey/SurveyContent';
import Heading from 'src/components/common/Heading';

const SurveyList = () => {
    const { getSurveyTransmission, store: { surveytransmissions, surveygraphstats, surveyreports, status } } = useSurveyTransmission();
    const [goalFilter, setGoalFilter] = useState("")
    const [filteredSurveys, setFilteredSurvey] = useState([])
    useEffect(() => {
        getSurveyTransmission();
    }, []);

    useEffect(() => {
        if (!goalFilter) return
        if (goalFilter === "COMPLETE") {
            let surveys = surveytransmissions?.filter((elem: any) => elem?.completedPercentage === 100)
            setFilteredSurvey(surveys)
        }
        if (goalFilter === "ARCHIVES") {
            let surveys = surveytransmissions?.filter((elem: any) => elem?.surveyTransmissionIsArchived !== false)
            setFilteredSurvey(surveys)
        }
    }, [goalFilter, surveytransmissions])

    return (
        <>
            <Heading label="Surveys" variant="heading1" className="f40 mt-2" />
            <ScrollableComponnet className={Styles.surveyParentScroll}>
                <div className={`${Styles.tabsNav} ${Styles.AllGoalstabsNav} mt-3 surveyTabs`}>
                    <Row>
                        <Col sm={12} lg={12}>
                            <ul className="nav nav-pills" id="pills-tab" role="tablist">
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`active ${Styles.tab_button}`}
                                        id="pills-all-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-all"
                                        type="button"
                                        role="tab"
                                        aria-controls="pills-all"
                                        aria-selected="true"
                                        onClick={() => setGoalFilter("")}
                                    >
                                        All
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`${Styles.tab_button}`}
                                        id="pills-complete-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-complete"
                                        type="button"
                                        role="tab"
                                        aria-controls="pills-complete"
                                        aria-selected="false"
                                        onClick={() => setGoalFilter("COMPLETE")}
                                    >
                                        Completed
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`${Styles.tab_button}`}
                                        id="pills-archive-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-archive"
                                        type="button"
                                        role="tab"
                                        aria-controls="pills-archive"
                                        aria-selected="false"
                                        onClick={() => setGoalFilter("ARCHIVES")}
                                    >
                                        Archives
                                    </button>
                                </li>
                            </ul>
                        </Col>
                    </Row>
                </div>
                <ScrollableComponnet className={Styles.surveyChildScroll}>
                    <Row>
                        <Col md={12}>
                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
                                    <SurveyContent surveytransmissions={surveytransmissions} status={status} notFoundText={<h4 className="text-center">No Surveys Found !</h4>} />
                                </div>
                            </div>
                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane px-3 fade show " id="pills-complete" role="tabpanel" aria-labelledby="pills-complete-tab" >
                                    <SurveyContent surveytransmissions={filteredSurveys} status={status} notFoundText={<h4 className="text-center">No Completed Surveys Found !</h4>} />
                                </div>
                            </div>
                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane px-3 fade show " id="pills-archive" role="tabpanel" aria-labelledby="pills-archive-tab" >
                                    <SurveyContent surveytransmissions={filteredSurveys} status={status} notFoundText={<h4 className="text-center">No Archive Surveys Found !</h4>} />
                                </div>
                            </div>
                        </Col>
                    </Row>
                </ScrollableComponnet>
            </ScrollableComponnet>
        </>
    )
}

export default SurveyList