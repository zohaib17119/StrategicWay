import { lazy, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import { dateFormatShortStringFormat } from "src/utils/date";
import "./WorkspaceList.css";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/TablePaginationLoader";
import { IWorkspace } from "src/types/workspace";
import { Dropdown } from "react-bootstrap";

// Components
import WorkspaceJoinModal from "src/components/Workspace/JoinModal";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { StatusCode } from "src/constants/apiResponses";
import DeleteModalComponent from "src/components/common/DeleteModal/DeleteModal";
import CommonModal from "src/components/Modals/CommonModal";
import WorkspaceEditModal from "src/components/WorkspaceEditModal";
import Styles from "./styles.module.scss"
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { FaChevronDown } from "react-icons/fa";
import PaginationComponent from "src/components/Pagination";

const WorkspaceListComponentMLB = ({
  workspaces, status, selectedMonth, setSelectedMonth, selectedYear, setSelectedYear, notFoundMsg, isFetched, setIsFetched,
  currentPage, limit, total, setLimit, setCurrentPage,data
}) => {
  const navigate = useNavigate();
  const { deleteWorkspace } = useWorkspace()

  const [loading, setLoading] = useState(false);
  const [showModal, setModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedWorkspace, setWorkspace] = useState<IWorkspace>();

  // save workspace in redux
  const selectWorkspace = (selectedWorkspace: IWorkspace) => {

        moveToWorksapce(selectedWorkspace);
  };

  const moveToWorksapce = (selectedWorkspace: IWorkspace) => {

    navigate(`/matchupfile/matchupfiles?id=66bd70f58b02c7d30adeeced`);

  };

  const handleRemainingParticipantsCount = (participants) => {
    const remainingParticipants = participants.slice(4)
    return `+${remainingParticipants.length}` || "0"
  }

  const handleDeleteWorkspace = async () => {
    setShowDeleteModal(false)
    setLoading(true)
    const { payload } = await deleteWorkspace(selectedWorkspace?._id)
    if (payload.statusCode === StatusCode.SUCCESS) {
      setIsFetched(!isFetched)
    }
    setLoading(false)
  }

  const handleDeleteModal = (workspace: IWorkspace) => {
    setShowDeleteModal(true)
  }

  const handleEditModal = (workspace: IWorkspace) => {
    setShowEditModal(true)
  }



  const [isOpen, setIsOpen] = useState(false);

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setCurrentPage(1);
    setIsOpen(false)
  };

  return (
    <div>
      <div className={`${Styles.customDropdownDiv} mx-2 d-flex mt-3 mb-2 ${Styles.itemPerPage}`}>
        <span>Items Per Page</span>
        <div className={Styles.customDropdownContainer}>
          <div
            className={`${Styles.customDropdown} mx-4`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span style={{ color: 'black' }}>{limit}</span>
            <FaChevronDown style={{ marginLeft: '10px', color: 'black' }} />
          </div>
          {isOpen && (
            <div className={Styles.dropdownMenuItemsPerPage}>
              <div onClick={() => handleLimitChange(10)} className={Styles.dropdownItem}>10</div>
              <div onClick={() => handleLimitChange(15)} className={Styles.dropdownItem}>15</div>
              <div onClick={() => handleLimitChange(20)} className={Styles.dropdownItem}>20</div>
            </div>
          )}
        </div>
        <span>{((currentPage - 1) * limit) + 1} - {Math.min(currentPage * limit, total)} of {total} items</span>
      </div>
      <section className={`workspaceWrapper mt-4`}>
        <SkeletonLoading
          loaded={(status === "pending") || loading ? false : true}
          loader={<PageSkeletonLoader qty={8} />}
        >
          <WorkspaceJoinModal
            show={showModal}
            setShow={setModal}
            handleClick={() => moveToWorksapce(selectedWorkspace)}
          />

          <Row>
            {data?.length
              ? data?.map((workspace, index) => {
                return (
                  <Col md={6}>
                    <div key={`${workspace?._id}-${index}}`}
                      style={{ minHeight: "126px" }}
                      className={`d-flex workspace_card_new_mlb align-items-center cursor-pointer ${workspace?.sessionStatus === 'ARCHIVED'? 'bgColorOfArchivedCards': '' }`}>
                      <div className="d-flex flex-column ">
                        <RenderAvatar
                          image={workspace?.photoUri}
                          name={workspace?.name}
                          backgroundColor={
                            index % 2 == 0 ? "primary" : "secondary"
                          }
                          customClass="workspace__card__avatar"
                          varaint="round"
                        />
                      </div>

                      <div onClick={() => selectWorkspace(workspace)} className="workspace__card__heading_column  align-items-start d-flex flex-column">
                        <div>
                          <p className="c-primary graphik-medium f14" style={{ textTransform: 'uppercase' }}>{workspace?.sessionStatus}</p>
                          <h2 className="oneline-text f24 graphik-semibold text-capitalize">{workspace?.name}</h2>
                          <p className="twoLineText c-gray graphik-reg f16">
                            {workspace?.description || "..."}
                          </p>
                          <div style={{ height: "22px" }} className="workspace_members my-1">
                            {workspace?.participants?.map((participant, index) => {
                              if (index > 4) return
                              return (
                                <RenderAvatar
                                  image={participant?.profilePicUrl}
                                  name={participant?.firstName}
                                  varaint="round"
                                  initialStyle={{ fontSize: "8px" }}
                                  style={{
                                    height: "22px", width: "22px",
                                    objectFit: "cover",

                                  }}
                                  containerStyle={{ height: "22px", width: "22px", }}
                                />
                              )
                            })}

                            {workspace?.participants?.length > 5 ?
                              <RenderAvatar
                                image={""}
                                name={handleRemainingParticipantsCount(workspace?.participants)}
                                initialStyle={{ fontSize: "5px" }}
                                varaint="round"
                                backgroundColor="black"
                                customClass="workspaceParticipants"
                              />
                              :
                              null
                            }
                          </div>
                        </div>
                      </div>

                      <div className={`d-flex flex-column ${Styles.Card} ${workspace?.sessionStatus === 'ARCHIVED'? 'bgColorOfArchivedCards': '' } `} style={{
                        height: "93px", padding: "0 1rem"
                      }}>
                        <Dropdown className={Styles.dots}>
                          <Dropdown.Toggle className={Styles.dotIcon}>
                            <HiOutlineDotsHorizontal />
                          </Dropdown.Toggle>
                          <Dropdown.Menu className={Styles.dropdownMenu}>
                            <Dropdown.Item
                              disabled={status === "pending" ? true : false}
                              onClick={() => handleEditModal(workspace)}
                            >
                              Edit Workspace
                            </Dropdown.Item>
                            <Dropdown.Item
                              disabled={status === "pending" ? true : false}
                              onClick={() => handleDeleteModal(workspace)}
                              className={Styles.Delete}
                            >
                              Delete Workspace
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                        <div style={{ height: "21px", width: "58px", alignSelf: "flex-start" }} className="text-right f9 c-gray graphik-medium">
                          {workspace?.startDate ? (
                            <>
                              <p>
                                {dateFormatShortStringFormat(
                                  workspace?.startDate
                                )}
                              </p>
                              {/* <p>
                                {getTimeFromUTCEST(
                                  workspace?.startDate
                                )}
                                EST
                              </p> */}
                            </>
                          ) : (
                            ""
                          )}

                        </div>

                      </div>
                    </div>
                  </Col>
                );
              })
              : <div className="text-center w-100 mt-5">
                {notFoundMsg}
              </div>
            }
          </Row>
          <Row>
            <Col md={12}>
              <div className="dflexCenter justify-content-end mt-3">
                <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={total - 1} limit={limit} />
              </div>
            </Col>
          </Row>
        </SkeletonLoading>
      </section>


      <WorkspaceEditModal
        opendia={showEditModal}
        setOpendia={setShowEditModal}
        handleClosedia={() => setShowEditModal(false)}
        workspace_id={selectedWorkspace?._id}
        selectedWorkspace={selectedWorkspace}
        fetchAll={true}
        isFetched={isFetched}
        setIsFetched={setIsFetched}
      />

      <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={<DeleteModalComponent setShow={setShowDeleteModal} onSubmit={handleDeleteWorkspace} deleteValueKey="workspace" deleteValueTitle={selectedWorkspace?.name} />}
      />

    </div >
  );
};

export default WorkspaceListComponentMLB;
