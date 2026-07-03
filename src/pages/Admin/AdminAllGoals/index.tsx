import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { FiTrash2 } from "react-icons/fi";
import { GoBlocked } from "react-icons/go";
import IconButton from "src/components/common/IconButton";
import { useGoals } from "src/hooks/form/useGoals";
import Styles from "./styles.module.scss";
import { toast } from "react-toastify";
import ScrollableComponnet from "src/components/ScrollableComponnet";
import GoalContentComponent from "../GoalAdmin/GoalContent";
import PaginationComponent from "src/components/Pagination";
import ArchiveModalComponent from "src/components/ArchiveModalComponent";
import { Link } from "react-router-dom";
import { StatusCode } from "src/constants/apiResponses";
import { getOneMonthPrevDateForInput, getTodayDateForInput, } from "src/utils/date";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import CommonModal from "src/components/Modals/CommonModal";


const AdminAllGoal = () => {
  const [selectedGoal, setSelectedGoal] = useState<null | { id: string; title: string; status: string; percentage: number; }>(null);
  const [goalFilter, setGoalFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [buttonText, setButtonText] = useState("Block Goal");
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [dateFilter, setDateFilter] = useState({ startDate: getOneMonthPrevDateForInput(), endDate: getTodayDateForInput(), });

  const { getAllGoals, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus, }, deleteGoal, getGoalStats, updateGoal, } = useGoals(null);

  const limit = 6;

  useEffect(() => {
    getAllGoals({ page: currentPage, limit: limit, query: goalFilter });
  }, [currentPage, goalFilter]);

  const updatePerformanceGoalStatus = () => {
    updateGoal(selectedGoal.id, {
      status:
        selectedGoal.status !== "BLOCKED"
          ? "BLOCKED"
          : selectedGoal.percentage < 100
            ? "IN_PROGRESS"
            : "COMPLETE",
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
      setButtonText("Unblock Goal");
    } else {
      setButtonText("Block Goal");
    }
    setShowBlockModal(!showBlockModal);
  };

  const deletePerformanceGoal = () => {
    deleteGoal([selectedGoal.id]).then(({ payload }) => {
      toggleDeleteModal();
      setSelectedGoal(null);
      refreshGoalsAfterDeletion();
      if (payload.statusCode === StatusCode.SUCCESS) {
        getGoalStats({
          startDate: dateFilter.startDate,
          endDate: dateFilter.endDate,
        });
      }
    });
  };

  const refreshGoalsAfterDeletion = () => {
    if (goalAll?.length <= (currentPage - 1) * limit && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
    getAllGoals({ page: currentPage, limit: limit, query: goalFilter });
  };

  return (
    <>
      <Row>
        <Col md={12}>
          <PageHeader headers={headersAdmin} />
        </Col>
        {/* <Col md={6}>
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <div
        className={`${Styles.tabsNav} ${Styles.AllGoalstabsNav} mt-3 surveyTabs`}
      >
        <Row>
          <Col  lg={11}>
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
          <Col lg={1}>
            <div className={`d-flex h-100 w-full align-items-center justify-content-end gap-2 ${Styles.topBtns}`} >
              <IconButton icon={<GoBlocked className="f24 c-secondary cursor-pointer" />} onClick={toggleBlockModal} content="Block Goal" customClass="adjustThePadding" tooltipPlacement="auto" />
              <IconButton icon={<FiTrash2 className="f24 c-secondary cursor-pointer" />} onClick={toggleDeleteModal} content="Delete Goal" customClass="adjustThePadding" tooltipPlacement="auto" />
            </div>
          </Col>
        </Row>
      </div>
      <ScrollableComponnet className={Styles.scrollableHeightAdminAllGoals}>
        <Row>
          <Col md={12}>
            <div className="tab-content" id="pills-tabContent">
              {/* ALL */}
              <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
                <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center">No Goals Found! Try <Link className="c-primary" to="/create-goal">creating a new goal</Link></h4>} />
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
            <Row col={12} className={`text-center ${Styles.paginationWrapperGoal}`}>
              <div className="d-flex ps-0">
                <PaginationComponent
                  currentPage={currentPage}
                  limit={limit}
                  setCurrentPage={setCurrentPage}
                  total={total}
                  className={Styles.paginationStyles}
                />
              </div>
            </Row>
          </Col>
        </Row>
      </ScrollableComponnet>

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
};

export default AdminAllGoal;