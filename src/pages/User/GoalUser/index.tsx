import { Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Styles from "./styles.module.scss";
import GoalReportCard from "src/components/GoalReportCard";
import { FiTrash2 } from "react-icons/fi";
import { useGoals } from "src/hooks/form/useGoals";
import { toast } from "react-toastify";
import GoalContentComponent from "./GoalContent";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import { formatGoalGraphData } from "src/utils/graph";
import { dateFormatShort, getFirstDayOfCurrentYear, getTodayDateForInput, } from "src/utils/date";
import ScrollableComponnet from "src/components/ScrollableComponnet";
import SkeletonLoading from "src/components/SkeletonLoading";
import GraphPageSkeletonLoader from "src/components/SkeltonLoaders/GraphPageSkeletonLoader";
import PageHeader from "src/components/PageHeader";
import { headersUser } from "src/config/navigation";
import { AiOutlineCalendar } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import IconButton from "src/components/common/IconButton";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import CultureScoreCard from "src/components/Graphs/CultureScoreCard";
import { FaPlus, } from "react-icons/fa";
import CommonModal from "src/components/Modals/CommonModal";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

function GoalUser() {
  const navigate = useNavigate();
  const limit = 6;
  const { getAllGoalsUser, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus }, deleteGoal, getUserGoalStats } = useGoals(null)
  const [selectedGoal, setSelectedGoal] = useState<null | { id: string; title: string; }>(null);
  const [goalFilter, setGoalFilter] = useState({ query: "", type: "" });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [dateFilter, setDateFilter] = useState({ startDate: getFirstDayOfCurrentYear(), endDate: getTodayDateForInput(), })
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getAllGoalsUser({ page: 1, limit: limit, ...goalFilter });
  }, [currentPage, goalFilter]);

  useEffect(() => {
    getUserGoalStats({ startDate: dateFilter.startDate, endDate: dateFilter.endDate });
  }, [dateFilter.startDate, dateFilter.endDate]);

  const deletePerformanceGoal = () => {
    deleteGoal([selectedGoal.id]).then(() => {
      toggleDeleteModal();
    });
  };

  const navigateToCreateGoal = () => {
    navigate("/create-goal");
  };

  const toggleDeleteModal = () => {
    if (!selectedGoal) return toast.error("Please Select A Goal First");
    setShowDeleteModal(!showDeleteModal);
  };

  let defaultBoxVal = { percentage: 0, count: 0, totalCount: 0 }
  const notStarted = stats && stats.find(elem => elem.status === "NOT_STARTED") || defaultBoxVal
  const started = stats && stats.find(elem => elem.status === "STARTED") || defaultBoxVal
  const inProgress = stats && stats.find(elem => elem.status === "IN_PROGRESS") || defaultBoxVal
  const almostDone = stats && stats.find(elem => elem.status === "ALMOST_DONE") || defaultBoxVal
  const complete = stats && stats.find(elem => elem.status === "COMPLETE") || defaultBoxVal
  const blocked = stats && stats.find(elem => elem.status === "BLOCKED") || defaultBoxVal

  return (
    <>
      <div className={`my-3 gap-3 ${Styles.headingAndBtn}`}>
        <PageHeader headers={headersUser} />
        <div className={`${Styles.CreateGoalBtnWidth}`}>
          <Button
            label="Create Goal"
            variant="outlined"
            color="black"
            size="large"
            icon={<FaPlus />}
            customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
            onClick={navigateToCreateGoal}
          />
        </div>
      </div>
      <ScrollableComponnet>
        <Row>
          <SkeletonLoading
            loaded={graphStatus !== "pending" ? true : false}
            loader={<GraphPageSkeletonLoader />}>
            <Col lg={6}>
              <div className="mt-4">
                <Row className="my-3">
                  <Col md={6}>
                    <Heading label="Goal Progress Graph" />
                  </Col>
                  <Col md={6} className="d-flex justify-content-end">
                    <div>
                      From: &nbsp;
                      {
                        <label htmlFor="calender_date" className={`calenderIconOnly_label max-width-icon ${Styles.calenderIconOnly_label} ${Styles.maxwidthicon}`} >
                          <input
                            type="date"
                            className={`${Styles.roundInputDate} adjust-max-width`}
                            name="calender_date"
                            id="calender_date"
                            onChange={(e) => setDateFilter({ ...dateFilter, startDate: e.target.value })}
                            value={dateFilter.startDate}
                          />
                          <span className={`calendar-icon ${Styles.calendaricon}`}>
                            <AiOutlineCalendar />
                          </span>
                        </label>
                      }
                    </div>
                    <div>
                      &nbsp; To: &nbsp;
                      {
                        <label htmlFor="calender_date" className={`calenderIconOnly_label max-width-icon ${Styles.calenderIconOnly_label} ${Styles.maxwidthicon}`} >
                          <input
                            type="date"
                            className={`${Styles.roundInputDate} adjust-max-width`}
                            name="calender_date"
                            id="calender_date"
                            onChange={(e) => setDateFilter({ ...dateFilter, endDate: e.target.value })}
                            value={dateFilter.endDate}
                          />
                          <span className={`calendar-icon ${Styles.calendaricon}`}>
                            <AiOutlineCalendar />
                          </span>
                        </label>
                      }
                    </div>
                  </Col>
                  <div className={`${Styles.alignTheDateWidgetsDate} mb-2`}>
                    <div className={Styles.dateInpMain}>
                      <div className={Styles.dateFormateStart}>{dateFormatShort(dateFilter.startDate)}</div>
                      <div className={Styles.dateFormateEnd}>{dateFormatShort(dateFilter.endDate)}</div>
                    </div>
                  </div>
                </Row>
                <CultureScoreCard
                  data={formatGoalGraphData(graphStats)}
                  customizedDots={true}
                  height={260}
                />
              </div>
            </Col>
            <Col lg={6} className="d-flex justify-content-center flex-column">
              <Heading label="Overview" variant="heading4" />
              <div className={Styles.goalReportCardRow}>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="secondary"
                    survey_name="GOALS NOT STARTED"
                    achieve_perc={notStarted.percentage}
                    status={`${notStarted.count} ${notStarted.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </div>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="red"
                    survey_name="GOALS STARTED"
                    achieve_perc={started.percentage}
                    status={`${started.count} ${started.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </div>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="yellow"
                    survey_name="GOALS IN PROGRESS"
                    achieve_perc={inProgress.percentage}
                    status={`${inProgress.count} ${inProgress.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </div>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="darkBlue"
                    survey_name="GOALS ALMOST DONE"
                    achieve_perc={almostDone.percentage}
                    status={`${almostDone.count} ${almostDone.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </div>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="lightBlue"
                    survey_name="GOALS COMPLETED"
                    achieve_perc={complete.percentage}
                    status={`${complete.count} ${complete.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </div>
                {/* <Col md={6}>
                  <GoalReportCard
                    variant="secondary"
                    survey_name="GOALS BLOCKED"
                    achieve_perc={blocked.percentage}
                    status={`${blocked.count} ${notStarted.count === 1 ? 'Goal' : 'Goals'}`}
                  />
                </Col> */}
              </div>
            </Col>
          </SkeletonLoading>
        </Row>

        <div className={`${Styles.tabsNav} surveyTabs`}>
          <Row>
            <Col lg={10} >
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
                    onClick={() => setGoalFilter({ query: "", type: "" })}
                  >
                    All
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-personal-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-personal"
                    type="button"
                    role="tab"
                    aria-controls="pills-personal"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "", type: "EMPLOYEE" })
                    }
                  >
                    Personal Goals
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-company-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-company"
                    type="button"
                    role="tab"
                    aria-controls="pills-company"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "", type: "ORGANIZATION" })
                    }
                  >
                    Company Goals
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-not-started-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-not-started"
                    type="button"
                    role="tab"
                    aria-controls="pills-not-started"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "NOT_STARTED", type: "" })
                    }
                  >
                    Not Started
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-started-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-started"
                    type="button"
                    role="tab"
                    aria-controls="pills-not-started"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "STARTED", type: "" })
                    }
                  >
                    Started
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-in-progress-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-in-progress"
                    type="button"
                    role="tab"
                    aria-controls="pills-in-progress"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "IN_PROGRESS", type: "" })
                    }
                  >
                    In Progress
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-almost-done-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-almost-done"
                    type="button"
                    role="tab"
                    aria-controls="pills-almost-done"
                    aria-selected="false"
                    onClick={() =>
                      setGoalFilter({ query: "ALMOST_DONE", type: "" })
                    }
                  >
                    Almost Done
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
                    onClick={() =>
                      setGoalFilter({ query: "COMPLETE", type: "" })
                    }
                  >
                    Completed
                  </button>
                </li>
              </ul>
            </Col>
            <Col lg={2} >
              <div className={`d-flex justify-content-end align-items-center h-100 w-full gap-2 ${Styles.topBtns}`}>
                <IconButton
                  icon={<FiTrash2 className="f20 mb-1 f20 c-secondary cursor-pointer" />}
                  onClick={toggleDeleteModal}
                  content="Delete Goal"
                  customClass="adjustThePadding"
                  tooltipPlacement="auto"
                />
                <span className={Styles.seeAll_btn} onClick={() => navigate("/allgoals")}>
                  <span>See all</span>
                  <IoArrowForwardCircleOutline />
                </span>
              </div>
            </Col>
          </Row>
        </div>
        <ScrollableComponnet className={Styles.goalContentScroll}>
          <Row>
            <Col md={12}>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center">No Goals Found! Try <Link className="c-primary" to="/create-goal">creating a new goal</Link></h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-not-started" role="tabpanel" aria-labelledby="pills-not-started-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Not Started Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-started" role="tabpanel" aria-labelledby="pills-started-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Started Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-in-progress" role="tabpanel" aria-labelledby="pills-in-progress-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Goals In Progress Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-almost-done" role="tabpanel" aria-labelledby="pills-almost-done-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Almost Completed Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-complete" role="tabpanel" aria-labelledby="pills-complete-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Completed Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-personal" role="tabpanel" aria-labelledby="pills-personal-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Personal Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div className="tab-pane px-3 fade" id="pills-company" role="tabpanel" aria-labelledby="pills-company-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Company Goals Found!</h4>} />
                </div>
              </div>
            </Col>
          </Row>
        </ScrollableComponnet>
      </ScrollableComponnet>
  <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={
          <DeleteModalComponent goalModal={true} setShow={setShowDeleteModal} title={selectedGoal?.title} onSubmit={deletePerformanceGoal} />
        }/>
    </>
  );
}

export default GoalUser;