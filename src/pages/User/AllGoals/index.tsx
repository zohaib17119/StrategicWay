import { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { FiTrash2 } from "react-icons/fi";
import IconButton from "src/components/common/IconButton";
import { useGoals } from "src/hooks/form/useGoals";
import Styles from "./styles.module.scss";
import { toast } from "react-toastify";
import PaginationComponent from "src/components/Pagination";
import { Link } from "react-router-dom";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import GoalContentComponent from "../GoalUser/GoalContent";
import PageHeader from "src/components/PageHeader";
import { headersUser } from "src/config/navigation";
import CommonModal from "src/components/Modals/CommonModal";

const UserAllGoal = () => {
  const [selectedGoal, setSelectedGoal] = useState<null | { id: string; title: string; status: string; percentage: number; }>(null);
  const [goalFilter, setGoalFilter] = useState({ query: "", type: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const { getAllGoalsUser, store: { goalStatus, goalAll, status, total, stats: { graphStats, stats }, graphStatus, }, deleteGoal, getUserGoalStats, } = useGoals(null);

  const limit = 6;

  useEffect(() => {
    getAllGoalsUser({ page: currentPage, limit: limit, ...goalFilter });
  }, [currentPage, goalFilter]);

  const toggleDeleteModal = () => {
    if (!selectedGoal) return toast.error("Please Select A Goal First");
    setShowDeleteModal(!showDeleteModal);
  };

  const deletePerformanceGoal = () => {
    deleteGoal([selectedGoal.id]).then(() => {
      toggleDeleteModal();
      setSelectedGoal(null);
      refreshGoalsAfterDeletion();
    });
  };

  const refreshGoalsAfterDeletion = () => {
    if (goalAll?.length <= (currentPage - 1) * limit && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
    getAllGoalsUser({ page: currentPage, limit: limit, ...goalFilter });
  };

  return (
    <>
      <Row>
        <Col md={12}>
          <PageHeader headers={headersUser} />
        </Col>
      </Row>
      <div className={`${Styles.tabsNav} ${Styles.AllGoalstabsNav} mt-3 surveyTabs`}>
        <Row className="align-items-center">
          <Col md={11} lg={11}>
            <ul className="nav nav-pills" id="pills-tab" role="tablist">
              <li className="nav-item" role="presentation">
                <button className={`active ${Styles.tab_button}`} id="pills-all-tab" data-bs-toggle="pill" data-bs-target="#pills-all" type="button" role="tab" aria-controls="pills-all" aria-selected="true" onClick={() => setGoalFilter({ query: "", type: "" })} > All </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-personal-tab" data-bs-toggle="pill" data-bs-target="#pills-personal" type="button" role="tab" aria-controls="pills-personal" aria-selected="false" onClick={() => setGoalFilter({ query: "", type: "EMPLOYEE" })} > Personal Goals </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-company-tab" data-bs-toggle="pill" data-bs-target="#pills-company" type="button" role="tab" aria-controls="pills-company" aria-selected="false" onClick={() => setGoalFilter({ query: "", type: "ORGANIZATION" })} > Company Goals </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-not-started-tab" data-bs-toggle="pill" data-bs-target="#pills-not-started" type="button" role="tab" aria-controls="pills-not-started" aria-selected="false" onClick={() => setGoalFilter({ query: "NOT_STARTED", type: "" })} > Not Started </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-started-tab" data-bs-toggle="pill" data-bs-target="#pills-started" type="button" role="tab" aria-controls="pills-started" aria-selected="false" onClick={() => setGoalFilter({ query: "STARTED", type: "" })} > Started </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-in-progress-tab" data-bs-toggle="pill" data-bs-target="#pills-in-progress" type="button" role="tab" aria-controls="pills-in-progress" aria-selected="false" onClick={() => setGoalFilter({ query: "IN_PROGRESS", type: "" })} > In Progress </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-almost-done-tab" data-bs-toggle="pill" data-bs-target="#pills-almost-done" type="button" role="tab" aria-controls="pills-almost-done" aria-selected="false" onClick={() => setGoalFilter({ query: "ALMOST_DONE", type: "" })} > Almost Done </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className={`${Styles.tab_button}`} id="pills-complete-tab" data-bs-toggle="pill" data-bs-target="#pills-complete" type="button" role="tab" aria-controls="pills-complete" aria-selected="false" onClick={() => setGoalFilter({ query: "COMPLETE", type: "" })} > Completed </button>
              </li>
            </ul>
          </Col>
          <Col md={1} lg={1}>
            <div className={`d-flex align-items-center justify-content-end gap-2 ${Styles.topBtns}`} >
              <IconButton icon={<FiTrash2 className="f24 c-secondary cursor-pointer" />} onClick={toggleDeleteModal} content="Delete Goal" customClass="adjustThePadding" tooltipPlacement="auto" />
            </div>
          </Col>
        </Row>
      </div>
      <Row>
        <Col md={12}>
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center"> No Goals Found! Try{" "} <Link className="c-primary" to="/create-goal"> creating a new goal </Link> </h4>} />
            </div>
          </div>
          {/* Personal */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-personal" role="tabpanel" aria-labelledby="pills-personal-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Personal Goals Found!</h4>} />
            </div>
          </div>
          {/* Company */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-company" role="tabpanel" aria-labelledby="pills-company-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3">No Company Goals Found!</h4>} />
            </div>
          </div>
          {/* Not Started */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-not-started" role="tabpanel" aria-labelledby="pills-not-started-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3"> No Not Started Goals Found! </h4>} />
            </div>
          </div>
          {/* Started */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-started" role="tabpanel" aria-labelledby="pills-started-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3"> No Started Goals Found! </h4>} />
            </div>
          </div>
          {/* In Progress */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-in-progress" role="tabpanel" aria-labelledby="pills-in-progress-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3"> No Goals In Progress Found! </h4>} />
            </div>
          </div>
          {/* Almost Done */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-almost-done" role="tabpanel" aria-labelledby="pills-almost-done-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3"> No Almost Done Goals Found! </h4>} />
            </div>
          </div>
          {/* Completed */}
          <div className="tab-content" id="pills-tabContent">
            <div className="tab-pane px-3 fade" id="pills-complete" role="tabpanel" aria-labelledby="pills-complete-tab" >
              <GoalContentComponent goalAll={goalAll} status={goalStatus} selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} notFoundText={<h4 className="text-center my-3"> No Completed Goals Found! </h4>} />
            </div>
          </div>
          <Row col={12} className={`text-center ${Styles.paginationWrapperGoal}`}>
            <div className={`d-flex ${Styles.paginationCenter}`}>
              <PaginationComponent currentPage={currentPage} limit={limit} setCurrentPage={setCurrentPage} total={total} className={Styles.paginationStyles} />
            </div>
          </Row>
        </Col>
      </Row>

      <CommonModal
        setShow={setShowDeleteModal}
        show={showDeleteModal}
        Component={
          <DeleteModalComponent goalModal={true} setShow={setShowDeleteModal} title={selectedGoal?.title} onSubmit={deletePerformanceGoal} />
        }
      />
      
    </>
  );
};

export default UserAllGoal;
