import { Col, Row } from "react-bootstrap";
import Styles from "src/pages/User/Survey/styles.module.scss";
import SkeletonLoading from "src/components/SkeletonLoading";
import { useSurveyResponse } from "src/hooks/form/useSurveyResponse";
import { useEffect, useState } from "react";
import StartSurveyPage from "src/pages/User/Survey/StartSurveyPage";
import { useNavigate } from "react-router-dom";
import SurveyContent from "./SurveyContent";
import PaginationComponent from "src/components/Pagination";
import Heading from "src/components/common/Heading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/SurveyContentLoader";
import SocketService from "src/Services/socket.service";

function UserSurvey() {
    const limit = 8
    const navigate = useNavigate()
    const { getSurveyResponse, store: { surveyresponses, total, status }, updateSurveyResponse } = useSurveyResponse()
    const [selectedSurvey, setSelectedSurvey] = useState(null)
    const [goalFilter, setGoalFilter] = useState("")
    const [mode, setMode] = useState<"select" | "start">("select")
    const [currentPage, setCurrentPage] = useState(1)

    const handleSelect = (survey) => {
        setSelectedSurvey(survey)
        setMode("start")
    }

    const handleStart = () => {
        updateSurveyResponse(selectedSurvey._id, { status: "IN_PROGRESS", questions: [] }).then(() => {
            navigate(`/survey-form/${selectedSurvey._id}`)
        })
    }

    useEffect(() => {
        getSurveyResponse({ page: currentPage, limit: limit, query: goalFilter })
    }, [currentPage, goalFilter])

    // Initialize socket connection
    useEffect(() => {
        const socket = SocketService.connect();
        console.log("USER: connected?", SocketService.isConnected());
        return () => {
            socket?.offAny();
        };
    }, []);

    // Listen for all survey-related socket events
    useEffect(() => {
        const handleSurveyCreated = (payload: any) => {
            getSurveyResponse({ page: currentPage, limit, query: goalFilter });
        };

        const handleSurveyDeleted = (payload: any) => {
            getSurveyResponse({ page: currentPage, limit, query: goalFilter });
        };

        const handleSurveyUpdate = (payload: any) => {
            getSurveyResponse({ page: currentPage, limit, query: goalFilter });
        };

        SocketService.on("survey-created", handleSurveyCreated);
        SocketService.on("survey-deleted", handleSurveyDeleted);
        SocketService.on("survey-update", handleSurveyUpdate);

        return () => {
            SocketService.off("survey-created", handleSurveyCreated);
            SocketService.off("survey-deleted", handleSurveyDeleted);
            SocketService.off("survey-update", handleSurveyUpdate);
        };
    }, [currentPage, goalFilter, limit, getSurveyResponse]);

    return (
        <>
            {mode === "select" ?
                <>
                    <Heading label="My Surveys" variant="heading1" className="f40" />
                    <div className={`${Styles.tabsNav} surveyTabs`}>
                        <Row>
                            <Col sm={12} md={12} lg={12}>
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
                                            id="pills-pending-tab"
                                            data-bs-toggle="pill"
                                            data-bs-target="#pills-pending"
                                            type="button"
                                            role="tab"
                                            aria-controls="pills-pending"
                                            aria-selected="false"
                                            onClick={() => setGoalFilter("PENDING")}
                                        >
                                            Pending
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className={`${Styles.tab_button}`}
                                            id="pills-inProgress-tab"
                                            data-bs-toggle="pill"
                                            data-bs-target="#pills-inProgress"
                                            type="button"
                                            role="tab"
                                            aria-controls="pills-inProgress"
                                            aria-selected="false"
                                            onClick={() => setGoalFilter("IN_PROGRESS")}
                                        >
                                            In Progress
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button
                                            className={`${Styles.tab_button}`}
                                            id="pills-completed-tab"
                                            data-bs-toggle="pill"
                                            data-bs-target="#pills-completed"
                                            type="button"
                                            role="tab"
                                            aria-controls="pills-completed"
                                            aria-selected="false"
                                            onClick={() => setGoalFilter("COMPLETED")}
                                        >
                                            Completed
                                        </button>
                                    </li>
                                </ul>
                            </Col>
                        </Row>
                    </div>
                    <Row>
                        <Col md={12}>
                            <SkeletonLoading loaded={status !== "pending" ? true : false} loader={<PageSkeletonLoader />}>
                                <div className="tab-content" id="pills-tabContent">
                                    <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
                                        <SurveyContent surveyresponses={surveyresponses} handleSelect={handleSelect} status={status} notFoundText={<h4 className="text-center">No Surveys Found!</h4>} />
                                    </div>
                                </div>
                                <div className="tab-content" id="pills-tabContent">
                                    <div className="tab-pane px-3 fade show " id="pills-pending" role="tabpanel" aria-labelledby="pills-pending-tab" >
                                        <SurveyContent surveyresponses={surveyresponses} handleSelect={handleSelect} status={status} notFoundText={<h4 className="text-center">No Pending Surveys Found!</h4>} />
                                    </div>
                                </div>
                                <div className="tab-content" id="pills-tabContent">
                                    <div className="tab-pane px-3 fade show " id="pills-inProgress" role="tabpanel" aria-labelledby="pills-inProgress-tab" >
                                        <SurveyContent surveyresponses={surveyresponses} handleSelect={handleSelect} status={status} notFoundText={<h4 className="text-center">No Pending Surveys Found!</h4>} />
                                    </div>
                                </div>
                                <div className="tab-content" id="pills-tabContent">
                                    <div className="tab-pane px-3 fade show " id="pills-completed" role="tabpanel" aria-labelledby="pills-completed-tab" >
                                        <SurveyContent surveyresponses={surveyresponses} handleSelect={handleSelect} status={status} notFoundText={<h4 className="text-center">No Completed Surveys Found!</h4>} />
                                    </div>
                                </div>
                            </SkeletonLoading >
                        </Col>
                        {surveyresponses?.length ?
                            <Row col={12} >
                                <PaginationComponent currentPage={currentPage} limit={limit} setCurrentPage={setCurrentPage} total={total} />
                            </Row>
                            : null}
                    </Row>
                </>
                : <StartSurveyPage handleStart={handleStart} status={status} selectedSurvey={selectedSurvey} setParentMode={setMode} />}
        </>

    );
}

export default UserSurvey;
