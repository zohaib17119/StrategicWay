import { useEffect, useState } from "react";
import { Col, Row, Table } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { IoAdd, IoPlayOutline, IoReaderOutline } from "react-icons/io5";
import Button from "src/components/common/Button";
import { useNavigate } from "react-router-dom";
import { RiErrorWarningLine } from "react-icons/ri";
import { useCrm } from "src/hooks/form/useCrm";
import { dateFormatQA, getTimeFromDate } from "src/utils/date";
import CreateCall from "../CreateCall";
import { FaTrashAlt } from "react-icons/fa";
import CommonModal from "src/components/Modals/CommonModal";
import Heading from "src/components/common/Heading";
import { useAuth } from "src/hooks/useAuth";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import SelectOne from "src/components/common/Form/SelectOne";
import PaginationComponent from "src/components/Pagination";

const delImg =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png";

const CallsTab = ({ contactInfo }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [showCreateCall, setShowCreateCall] = useState(false);
  const [SelectedCallForModal, setSelectedCallForModal] = useState(null);

  const [contactFilter, setContactFilter] = useState("");
  const [selectedContactOption, setSelectedContactOption] = useState(null);
  const [monthFilter, setMonthFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [filterQuery, setFilterQuery] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5;
  
  const statusOptions = [
    { _id: "1", label: "Found", value: "found" },
    { _id: "2", label: "Not found", value: "not_found" },
  ];

  const {
    deleteCrmCallById,
    getRobiCallList,
    store: { status, total, robiCalls },
  } = useCrm(null);

  // Build filter query string whenever filters change
  useEffect(() => {
    const filters = [];
    
    if (contactFilter) {
      filters.push(`contactId=${contactFilter}`);
    }
    
    if (monthFilter) {
      filters.push(`date=${monthFilter}`);
    }
    
    if (statusFilter) {
      filters.push(`recording=${statusFilter}`);
    }
    
    setFilterQuery(filters.join('&'));
  }, [contactFilter, monthFilter, statusFilter]);

  // Fetch data whenever page or filters change, or when returning from create call view
  useEffect(() => {
    if (showCreateCall) return; // Don't fetch while create call form is open

    const fetchData = async () => {
      try {
        await getRobiCallList({
          page: currentPage,
          limit: limit,
          query: filterQuery,
        });
      } catch (err) {
        console.log("Failed to fetch data");
      }
    };
    fetchData();
  }, [currentPage, filterQuery, showCreateCall]);

  const onDeleteCrmCall = () => {
    if (!SelectedCallForModal) return;
    deleteCrmCallById(SelectedCallForModal).then(({ payload }) => {
      if (payload?.statusCode === "10000") {
        setSelectedCallForModal(null);
        // Refresh the current page after deletion
        getRobiCallList({
          page: currentPage,
          limit: limit,
          query: filterQuery,
        });
      }
    });
  };

  const onChangeContactFilter = (option) => {
    setSelectedContactOption(option);
    setContactFilter(option?.contactId?._id || "");
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handleStatusChange = (option) => {
    setStatusFilter(option?.value || "");
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handleMonthChange = (e) => {
    setMonthFilter(e.target.value);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const onResetFilters = () => {
    setContactFilter("");
    setSelectedContactOption(null);
    setMonthFilter("");
    setStatusFilter("");
    setCurrentPage(1); // Reset to first page when clearing filters
  };

  const selectedStatusOption = statusOptions.find(opt => opt.value === statusFilter) || null;
  const hasActiveFilters = contactFilter || monthFilter || statusFilter;

  return (
    <>
      <div className={Styles.callsTabContainer}>
        {showCreateCall ? (
          <div className="mt-4">
            <CreateCall check={showCreateCall} setCheck={setShowCreateCall} />
          </div>
        ) : (
          <>
            <div className='d-flex justify-content-between align-items-center'>
              <div className="d-flex flex-column">
                <Heading
                  label="Calls"
                  variant="heading1"
                  customClasses="f28 graphik-medium mt-4"
                />
                <Heading
                  label={`${total} Calls`}
                  variant="heading5"
                  className="graphik-light c-gray mb-2 f16"
                />
              </div>
              {user?.business?.phone?.number ? ( 
                <Button
                  label="Create"
                  icon={<IoAdd />}
                  color="hoverYellowBorder"
                  variant="outlined"
                  onClick={() => setShowCreateCall(!showCreateCall)}
                />
              ) : (
                <p
                  className="c-primary f20 graphik-reg cursor-pointer"
                  onClick={() => navigate("/setting/account-sync")}
                >
                  <RiErrorWarningLine />
                  <span className={Styles.syncText}>
                    Sync Your Phone Number
                  </span>
                </p>
              )}
            </div>

            <Row className="mb-3 mt-4 d-flex align-items-center">
              <Col xs={12} sm={6} md={4} lg={3}>
                <div className="status my-1 w-100">
                  <SelectOne
                    options={robiCalls}
                    variant="squared"
                    customClasses="c-gray f16 graphik-reg"
                    placeholder="Filter by name"
                    name="status"
                    showFullName={true}
                    value={selectedContactOption}
                    onChange={onChangeContactFilter}
                    noOptionMessage="No contact found"
                  />
                </div>
              </Col>
              <Col xs={12} sm={6} md={4} lg={3}>
                <div className="status my-1 w-100">
                  <SelectOne
                    options={statusOptions}
                    variant="squared"
                    customClasses="c-gray f16 graphik-reg"
                    placeholder="Recording Status"
                    name="status"
                    value={selectedStatusOption}
                    onChange={handleStatusChange}
                    showFullName={true}
                  />
                </div>
              </Col>
              <Col xs={12} sm={6} md={4} lg={3}>
                <div className="my-1 moonthFilter w-100">
                  <input
                    type="month"
                    value={monthFilter}
                    onChange={handleMonthChange}
                    className={`${Styles.SurveyInputMonthDate} w-100 c-gray`}
                  />
                </div>
              </Col>
              <Col xs={12} sm={6} md={4} lg={3}>
                {hasActiveFilters && (
                  <Button
                    label="Reset Filters"
                    variant="outlined"
                    onClick={onResetFilters}
                  />
                )}
              </Col>
            </Row>

            <div className={`${Styles.tableWrapper}`}>
              <div className={`${Styles.scrollableDiv}`}>
                <Table className={`${Styles.table}`}>
                  <thead>
                    <tr>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Name
                      </th>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Date
                      </th>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Time
                      </th>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Duration
                      </th>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Recording
                      </th>
                      <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <SkeletonLoading
                    loaded={status !== "pending"}
                    loader={<PlayerRosterTableLoader rows={5} columns={6} />}
                  >
                    <tbody>
                      {robiCalls.length > 0 ? (
                        robiCalls?.map((item, index) => (
                          <tr key={index}>
                            <td className={`graphik-reg ${Styles.td}`}>
                              <span className={Styles.nameCell}>
                                {item?.name ||
                                  contactInfo?.name ||
                                  "Unknown"}
                              </span>
                            </td>
                            <td className={`graphik-reg ${Styles.td}`}>
                              {dateFormatQA(item.datetime)}
                            </td>
                            <td className={`graphik-reg ${Styles.td}`}>
                              {getTimeFromDate(item?.datetime)}
                            </td>
                            <td
                              className={`graphik-reg ${Styles.td} ${
                                item?.duration == "pending"
                                  ? "c-red"
                                  : item?.duration == "upcoming"
                                  ? "c-primary"
                                  : "c-black"
                              }`}
                            >
                              {item?.duration
                                ? item?.duration
                                : "Not Available"}
                            </td>
                            <td className={`graphik-reg ${Styles.td}`}>
                              <div className={`${Styles.recordingCell}`}>
                                {item?.recording ? (
                                  <div
                                    className={`${Styles.actionLink} c-primary`}
                                    onClick={() =>
                                      navigate(
                                        `/call-center/${item?._id}?source=crm`
                                      )
                                    }
                                  >
                                    <IoPlayOutline />
                                    <span>Listen</span>
                                  </div>
                                ) : (
                                  <div
                                    className={`${Styles.actionLink} c-red`}
                                  >
                                    <IoPlayOutline />
                                    <span>Not Found</span>
                                  </div>
                                )}
                                {item?.recordingTranscript ? (
                                  <div
                                    className={`${Styles.actionLink} c-primary`}
                                    onClick={() =>
                                      navigate(
                                        `/call-center/${item?._id}?source=crm`
                                      )
                                    }
                                  >
                                    <IoReaderOutline />
                                    <span>Read</span>
                                  </div>
                                ) : (
                                  <div
                                    className={`${Styles.actionLink} c-red`}
                                  >
                                    <IoReaderOutline />
                                    <span>Not Found</span>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className={`graphik-reg ${Styles.td}`}>
                              <span
                                className={`${Styles.deleteIcon} onhover-c-red`}
                                onClick={() =>
                                  setSelectedCallForModal(item?._id)
                                }
                              >
                                <FaTrashAlt />
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className={`${Styles.noData} text-center py-3 c-seconday`}
                          >
                            No data found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </SkeletonLoading>
                </Table>
              </div>
            </div>
            <div className={`row row-cols-12 my-3 text-center`}>
              <PaginationComponent
                currentPage={currentPage}
                limit={limit}
                setCurrentPage={setCurrentPage}
                total={total}
              />
            </div>
          </>
        )}
      </div>

      <CommonModal
        show={SelectedCallForModal?.length}
        setShow={() => setSelectedCallForModal(null)}
        Component={
          <div className="text-center">
            <img
              fetchPriority="high"
              decoding="async"
              loading="lazy"
              src={delImg}
              alt="Delete Icon"
            />
            <br />
            <Heading label="Are you Sure?" variant="heading2" />
            <p className="f16 graphik-reg my-2">You are deleting a Call</p>
            <p className={`f16 graphik-reg my-2 ${Styles.warning}`}>
              All data will be deleted and cannot be undone. Do you still want
              to continue?
            </p>
            <Button
              label="Delete Call"
              onClick={onDeleteCrmCall}
              variant="secondary"
              size="large"
              customClasses="mt-2"
              isLoading={status === "pending"}
              disable={status === "pending"}
            />
            <Button
              label="Cancel"
              onClick={() => setSelectedCallForModal(null)}
              variant="outlined"
              color="black"
              size="large"
              customClasses="mt-2"
              disable={status === "pending"}
            />
          </div>
        }
        backdrop="static"
      />
    </>
  );
};

export default CallsTab;