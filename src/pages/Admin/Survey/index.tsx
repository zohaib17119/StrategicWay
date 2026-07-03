import { lazy, useEffect, useMemo, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import SurveyReportCard from "src/components/SurveyReportCard";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid } from "swiper/modules";
import CreateNewSurveyModal from "src/components/CreateNewSurveyModal";
import { useSurveyTransmission } from "src/hooks/form/useSurveyTransmission";
import { getCurrentMonthYearForInput, } from 'src/utils/date';
import { formatSurveyGraphData } from "src/utils/graph";
import ScrollableComponnet from "src/components/ScrollableComponnet";
import SurveyContent from "./SurveyContent";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/SurveyContentLoader";
import CultureScoreCard from "src/components/Graphs/CultureScoreCard";
import { FaPlus } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
import survey from "src/schema/survey";
import SocketService from "src/Services/socket.service";
import SurveyReportCardSkeleton from "src/components/SkeltonLoaders/SurveyReportCardSkeleton";

function AdminSurvey() {
  const navigate = useNavigate();
  const { permission } = useAuth();
  const { store: { surveytransmissions, surveygraphstats, surveyreports, status,surveyGraphStats }, getSurveyStats, getSurveyTransmission } = useSurveyTransmission();
  const [goalFilter, setGoalFilter] = useState("")
  const [showCreateNewSurveyModal, setShowCreateNewSurveyModal] = useState(false)
  const [filteredSurveys, setFilteredSurvey] = useState([])
  const [monthFilter, setMonthFilter] = useState(getCurrentMonthYearForInput())

  const handleCreateNewSurvey = () => {
    setShowCreateNewSurveyModal(!showCreateNewSurveyModal);
  };

  const completedSurveys = useMemo(() => {
    return surveyreports?.filter(
      (survey: any) => survey.completedPercentage > 0
    ) || [];
  }, [surveyreports]);

  const getSurveyCardVariant = (index: number): "primary" | "secondary" | "yellow" => {
    const variants = ["primary", "secondary", "yellow"] as const;
    return variants[index % 3];
  };

  useEffect(() => {
    getSurveyStats({ month: monthFilter });
  }, [monthFilter]);

  useEffect(() => {
    getSurveyTransmission();
  }, []);

  useEffect(() => {
    if (!goalFilter) return

    if (goalFilter === "COMPLETE") {
      let surveys = surveytransmissions.filter(elem => elem.completedPercentage === 100)
      setFilteredSurvey(surveys)
    }

    if (goalFilter === "ARCHIVES") {
      let surveys = surveytransmissions.filter(elem => elem.surveyTransmissionIsArchived !== false)
      setFilteredSurvey(surveys)
    }
  }, [goalFilter, surveytransmissions])

  // Initialize socket connection
  useEffect(() => {
    const socket = SocketService.connect();
    console.log("ADMIN: connected?", SocketService.isConnected());
    return () => {
      socket?.offAny();
    };
  }, []);

  // Listen for all survey-related socket events
  useEffect(() => {
    const handleSurveyCreated = (payload: any) => {
      console.log("✅ ADMIN survey-created payload:", payload);
      getSurveyStats({ month: monthFilter });
      getSurveyTransmission();
    };

    const handleSurveyDeleted = (payload: any) => {
      console.log("✅ ADMIN survey-deleted payload:", payload);
      getSurveyStats({ month: monthFilter });
      getSurveyTransmission();
    };

    const handleSurveyArchived = (payload: any) => {
      console.log("✅ ADMIN survey-archived payload:", payload);
      getSurveyStats({ month: monthFilter });
      getSurveyTransmission();
    };

    SocketService.on("survey-created", handleSurveyCreated);
    SocketService.on("survey-deleted", handleSurveyDeleted);
    SocketService.on("survey-update", handleSurveyArchived);

    return () => {
      SocketService.off("survey-created", handleSurveyCreated);
      SocketService.off("survey-deleted", handleSurveyDeleted);
      SocketService.off("survey-update", handleSurveyArchived);
    };
  }, [monthFilter, getSurveyStats]);

  return (
    <>
      <ScrollableComponnet>
        {/* {
        surveytransmissions?.length === 0 && status !== "pending" ?
          <div className={Styles.NotFound} >No Survey Found ?<span onClick={handleCreateNewSurvey} className={Styles.RedirectLink}>&nbsp;Try Creating</span></div>
          :  */}
        <>
          <div className={`d-flex gap-4 ${Styles.headerSection}`}>
            <Heading label="Surveys" variant="heading1" className="f40" />
            <div className={Styles.CreateSurveyBtn}>


              {permission['SurveysAdmin'] ? (
                <Button
                  label="Create New Survey"
                  variant="outlined"
                  color="black"
                  size="large"
                  icon={<FaPlus />}
                  customClasses="CreateSurveyBtnRim"
                  onClick={handleCreateNewSurvey}
                />
              ) : null}
            </div>
          </div>
          <Row>
            {permission['SurveysAdmin'] ?
              <Col lg={6} xl={7}>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <Heading label="Survey Progress" variant="heading1" className="f18 graphik-semibold" />
                  <input type="month" value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)} className={Styles.SurveyInputMonthDate} defaultValue={getCurrentMonthYearForInput()} />
                </div>
                <div className="mt-4">
                  <CultureScoreCard data={formatSurveyGraphData(surveygraphstats)} customizedDots={false} />
                </div>
              </Col>
              : null}

            <Col lg={6} xl={5}>
              <div className="d-flex justify-content-between align-items-center mt-3 ms-2">
                <Heading label="Overview Report" variant="heading1" className="f18 graphik-semibold" />
              </div>
              
              <div className={Styles.surveyReportsContainer}>
                {surveyGraphStats === "pending" ? (
                  <SurveyReportCardSkeleton qty={4} />
                ) : completedSurveys.length > 0 ? (
                  <div className={Styles.surveyReportsGrid}>
                    {completedSurveys.map((survey: any, index: number) => (
                      <Link 
                        key={survey.surveyTransmissionId}
                        to={`/admin/survey-report/${survey.surveyTransmissionId}`}
                        className={Styles.SurveyReportCardWrapper}
                      >
                        <SurveyReportCard
                          variant={getSurveyCardVariant(index)}
                          surveyName={survey.surveyTransmissionName}
                          percentage={survey.completedPercentage}
                          status="Completed"
                        />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className={Styles.noDataParent}>
                    <p>No completed reports to display</p>
                  </div>
                )}
              </div>
            </Col>
          </Row>
          <div className={`${Styles.tabsNav} surveyTabs`}>
            <Row>
              <Col sm={8} md={8} lg={9}>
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
              <Col sm={4} md={4} lg={3}>
                <div className={`d-flex align-items-center justify-content-end h-100 w-full gap-2 ${Styles.topBtns}`}>
                  <span className={Styles.seeAll_btn} onClick={() => navigate("/surveys-tabs")}>
                    <span>See all</span>
                  </span>
                </div>
              </Col>
            </Row>
          </div>
          <SkeletonLoading loaded={status !== "pending" ? true : false} loader={<PageSkeletonLoader qty={6} />}>
            <ScrollableComponnet className={Styles.surveyTABScroll}>
              <Row>
                <Col md={12} >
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
          </SkeletonLoading>
        </>
        {/* } */}
      </ScrollableComponnet>
      <CreateNewSurveyModal show={showCreateNewSurveyModal} setShow={setShowCreateNewSurveyModal} />
    </>
  );
}

export default AdminSurvey;