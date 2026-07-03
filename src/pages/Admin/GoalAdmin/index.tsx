import { Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Styles from "./styles.module.scss";
import GoalReportCard from "src/components/GoalReportCard";
import { FiTrash2 } from "react-icons/fi";
import { GoBlocked } from "react-icons/go";
import { useGoals } from "src/hooks/form/useGoals";
import GoalContentComponent from "./GoalContent";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import ArchiveModalComponent from "src/components/ArchiveModalComponent";
import { formatGoalGraphData } from "src/utils/graph";
import { dateFormatShort, getFirstDayOfCurrentYear, getTodayDateForInput, } from "src/utils/date";
import IconButton from "src/components/common/IconButton";
import { StatusCode } from "src/constants/apiResponses";
import ScrollableComponnet from "src/components/ScrollableComponnet";
import SkeletonLoading from "src/components/SkeletonLoading";
import GraphPageSkeletonLoader from "src/components/SkeltonLoaders/GraphPageSkeletonLoader";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import CultureScoreCard from "src/components/Graphs/CultureScoreCard";
import { AiOutlineCalendar } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";
import CommonModal from "src/components/Modals/CommonModal";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

function GoalAdmin() {
  const navigate = useNavigate();
  const limit = 6
  const { getAllGoals, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus }, deleteGoal, getGoalStats, updateGoal } = useGoals(null)
  const [selectedGoal, setSelectedGoal] = useState<null | { id: string, title: string, status: string, percentage: number }>(null)
  const [goalFilter, setGoalFilter] = useState("")
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [buttonText, setButtonText] = useState("Block Goal");
  const [currentPage, setCurrentPage] = useState(1)
  const [dateFilter, setDateFilter] = useState({ startDate: getFirstDayOfCurrentYear(), endDate: getTodayDateForInput(), })

  useEffect(() => {
    getAllGoals({ page: 1, limit: limit, query: goalFilter });
  }, [currentPage, goalFilter]);

  useEffect(() => {
    getGoalStats({ startDate: dateFilter.startDate, endDate: dateFilter.endDate });
  }, [dateFilter.startDate, dateFilter.endDate]);

  const deletePerformanceGoal = () => {
    deleteGoal([selectedGoal.id]).then(({ payload }) => {
      toggleDeleteModal();
      setSelectedGoal(null);
      if (payload.statusCode === StatusCode.SUCCESS) {
        getGoalStats({
          startDate: dateFilter.startDate,
          endDate: dateFilter.endDate,
        });
      }
    });
  };

  const updatePerformanceGoalStatus = () => {
    updateGoal(selectedGoal.id, {
      status: selectedGoal.status !== "BLOCKED" ? "BLOCKED" : selectedGoal.percentage < 100 ? "IN_PROGRESS" : "COMPLETE",
    }).then(({ payload }) => {
      toggleBlockModal();
      setSelectedGoal(null);
      if (payload.statusCode === StatusCode.SUCCESS) {
        getGoalStats({
          startDate: dateFilter.startDate,
          endDate: dateFilter.endDate,
        });
      }
    });
  };

  const toggleDeleteModal = () => {
    if (!selectedGoal) return toast.error("Please Select A Goal First");
    setShowDeleteModal(!showDeleteModal);
  };

  const toggleBlockModal = () => {
    if (!selectedGoal) return toast.error("Please Select A Goal First");
    if (selectedGoal.status === "BLOCKED") {
      setButtonText("Unblock Goal")
    } else {
      setButtonText("Block Goal")
    }
    setShowBlockModal(!showBlockModal);
  };

  const navigateToCreateGoal = () => {
    navigate("/create-goal");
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
        <PageHeader headers={headersAdmin} />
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
              <div>
                <Row className="my-3">
                  <Col md={6}>
                    <Heading label="Goal Progress Graph" />
                  </Col>
                  <Col md={6} className="d-flex justify-content-end align-items-center">
                    <div>
                      From: &nbsp;
                      {
                        <label htmlFor="calender_date" className={`calenderIconOnly_label max-width-icon ${Styles.calenderIconOnly_label} ${Styles.maxwidthicon}`}>
                          <input
                            type="date"
                            className={`${Styles.roundInputDate} adjust-max-width`}
                            name="calender_date"
                            id="calender_date"
                            onChange={(e) => setDateFilter({ ...dateFilter, startDate: e.target.value })}
                            value={dateFilter.startDate}
                          />
                          <span className={`calendar-icon  ${Styles.calendaricon}`}>
                            <AiOutlineCalendar />
                          </span>
                        </label>
                      }
                    </div>
                    <div>
                      &nbsp; To: &nbsp;
                      {
                        <label htmlFor="calender_date" className={`calenderIconOnly_label max-width-icon ${Styles.calenderIconOnly_label} ${Styles.maxwidthicon}`}>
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
            <Col lg={6} className="my-2" >
              <Heading label="Overview" variant="heading4" />
              <Row className={`${Styles.goalReportCardRow}`}>
                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="black"
                    survey_name="GOALS NOT STARTED"
                    achieve_perc={notStarted.percentage}
                    status={`${notStarted.count} ${notStarted.count === 1 ? 'Goal' : 'Goals'}`}
                    InfoMessage={"These goals are ready and waiting for action. They haven't been started yet—currently at 0% progress."}
                  />
                </div>


                <div className={Styles.goaldCard}>
                  <GoalReportCard
                    variant="orange"
                    survey_name="GOALS STARTED"
                    achieve_perc={started.percentage}
                    status={`${started.count} ${started.count === 1 ? 'Goal' : 'Goals'}`}
                    InfoMessage={"These goals have been initiated and are off to a good start, with progress between 0.01% and 24.99%."}
                  />
                </div>
                <div className={Styles.goaldCard}>
                <GoalReportCard
                  variant="yellow"
                  survey_name="GOALS IN PROGRESS"
                  achieve_perc={inProgress.percentage}
                  status={`${inProgress.count} ${inProgress.count === 1 ? 'Goal' : 'Goals'}`}
                  InfoMessage={"You're moving forward! These goals are making solid progress, currently between 25% and 74.99% completion."}
                />
                </div>
                <div className={Styles.goaldCard}>
                <GoalReportCard
                  variant="darkBlue"
                  survey_name="GOALS ALMOST DONE"
                  achieve_perc={almostDone.percentage}
                  status={`${almostDone.count} ${almostDone.count === 1 ? 'Goal' : 'Goals'}`}
                  InfoMessage={"The finish line is in sight! These goals are nearing completion, with progress between 75% and 99.99%."}
                />
                </div>
                <div className={Styles.goaldCard}>
                <GoalReportCard
                  variant="lightBlue"
                  survey_name="GOALS COMPLETED"
                  achieve_perc={complete.percentage}
                  status={`${complete.count} ${complete.count === 1 ? 'Goal' : 'Goals'}`}
                  InfoMessage={"Success! These goals have been fully completed, with all tasks checked off and progress reaching 100%."}

                />
                </div>
                <div className={Styles.goaldCard}>
                <GoalReportCard
                  variant="secondary"
                  survey_name="GOALS BLOCKED"
                  achieve_perc={blocked.percentage}
                  status={`${blocked.count} ${blocked.count === 1 ? 'Goal' : 'Goals'}`}
                  InfoMessage={"These goals have been removed by an administrator."}
                />
                </div>
              </Row>
            </Col>
          </SkeletonLoading>
        </Row>

        <div className={`${Styles.tabsNav} surveyTabs`}>
          <Row className="align-items-center">
            <Col sm={9} >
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
                    id="pills-notStarted-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-notStarted"
                    type="button"
                    role="tab"
                    aria-controls="pills-notStarted"
                    aria-selected="false"
                    onClick={() => setGoalFilter("NOT_STARTED")}
                  >
                    Not Started
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-Started-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-Started"
                    type="button"
                    role="tab"
                    aria-controls="pills-Started"
                    aria-selected="false"
                    onClick={() => setGoalFilter("STARTED")}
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
                    onClick={() => setGoalFilter("IN_PROGRESS")}
                  >
                    In Progress
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-almost-done-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-almost-done-progress"
                    type="button"
                    role="tab"
                    aria-controls="pills-almost-done-progress"
                    aria-selected="false"
                    onClick={() => setGoalFilter("ALMOST_DONE")}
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
                    onClick={() => setGoalFilter("COMPLETE")}
                  >
                    Completed
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`${Styles.tab_button}`}
                    id="pills-block-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-block"
                    type="button"
                    role="tab"
                    aria-controls="pills-block"
                    aria-selected="false"
                    onClick={() => setGoalFilter("BLOCKED")}
                  >
                    Blocked
                  </button>
                </li>
              </ul>
            </Col>
            <Col sm={3}>
              <div className={`d-flex align-items-center justify-content-end h-100 w-full gap-2 ${Styles.topBtns}`}>
                <span className={Styles.seeAll_btn} onClick={() => navigate("/allgoals")}>
                  <span>See all</span>
                  <IoArrowForwardCircleOutline />
                </span>
                <IconButton
                  icon={<FiTrash2 className="f20 d-flex align-items-center c-secondary cursor-pointer" />}
                  onClick={toggleDeleteModal}
                  content="Delete Goal"
                  customClass="adjustThePadding "
                  tooltipPlacement="auto"
                />
                <IconButton
                  icon={<GoBlocked className="f20 d-flex align-items-center c-secondary cursor-pointer" />}
                  onClick={toggleBlockModal}
                  content="Block Goal"
                  customClass="adjustThePadding"
                  tooltipPlacement="auto"
                />
              </div>
            </Col>
          </Row>
        </div>
        <ScrollableComponnet className={`${Styles.goalContentScroll} mb-5`}>
          <Row>
            <Col md={12}>
              <div className="tab-content" id="pills-tabContent">
                {/* ALL */}
                <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center">No Goals Found! Try <Link className="c-primary" to="/create-goal">Creating A New Goal</Link></h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* Not Started */}
                <div className="tab-pane px-3 fade" id="pills-notStarted" role="tabpanel" aria-labelledby="pills-notStarted-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Not Started Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* Started */}
                <div className="tab-pane px-3 fade" id="pills-Started" role="tabpanel" aria-labelledby="pills-Started-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Started Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* In Progress */}
                <div className="tab-pane px-3 fade" id="pills-in-progress" role="tabpanel" aria-labelledby="pills-in-progress-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3" >No In Progress Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* Almost Done */}
                <div className="tab-pane px-3 fade" id="pills-almost-done-progress" role="tabpanel" aria-labelledby="pills-almost-done-progress-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3" >No Almost Completed Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* Completed */}
                <div className="tab-pane px-3 fade" id="pills-complete" role="tabpanel" aria-labelledby="pills-complete-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Completed Goals Found!</h4>} />
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                {/* Blocked */}
                <div className="tab-pane px-3 fade" id="pills-block" role="tabpanel" aria-labelledby="pills-block-tab" >
                  <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Blocked Goals Found!</h4>} />
                </div>
              </div>
            </Col>
          </Row >
        </ScrollableComponnet>
      </ScrollableComponnet >
      <CommonModal
        setShow={setShowDeleteModal}
        show={showDeleteModal}
        Component={
          <DeleteModalComponent goalModal={true} setShow={setShowDeleteModal} title={selectedGoal?.title} onSubmit={deletePerformanceGoal} />
        }
      />
      <CommonModal
        setShow={setShowBlockModal}
        show={showBlockModal}
        Component={
          <ArchiveModalComponent goalModal={true} buttonText={buttonText} setShow={setShowBlockModal} title={selectedGoal?.title} onSubmit={updatePerformanceGoalStatus} />
        }
      />

    </>
  );
}

export default GoalAdmin;