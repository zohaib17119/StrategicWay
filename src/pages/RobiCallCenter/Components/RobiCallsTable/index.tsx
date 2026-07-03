import { useEffect, useState } from "react";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { FaRegFileAlt } from "react-icons/fa";
import PaginationComponent from "src/components/Pagination";
import { getOutComeDotsColor } from "src/utils/getOutComeDotsColor";
import { validateOutcome } from "src/utils/validateOutcome";
import moment from "moment";
import { useSalesAssistant } from "src/hooks/form/useSalesAssistant";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { Col, Row, Table } from "react-bootstrap";
import SelectOne from "src/components/common/Form/SelectOne";
import { IoPlayOutline } from "react-icons/io5";
import Button from "src/components/common/Button";
import CreateCall from "../CreateCall";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";

const RobiCallsTable = () => {
  const navigate = useNavigate();
  const {
    getAllSalesAssistants,
    salesAssistantStore: { salesAssistants, total, status },
  } = useSalesAssistant();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [salesAssistantFilter, setSalesAssistantFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5;
  const [showCreateCall, setShowCreateCall] = useState(false);

  const [monthFilter, setMonthFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [contactFilter, setContactFilter] = useState("");
  const [selectedContactOption, setSelectedContactOption] = useState(null);

  const statusOptions = [
    { _id: "1", label: "Pending", value: "pending" },
    { _id: "2", label: "Ended", value: "ended" },
  ];

  const contactOptions = salesAssistants?.map((call) => ({
    _id: call._id,
    label: call?.contactInfo?.name || "Unknown",
    value: call?.contactInfo,
    contactId: call?.contactInfo,
  })) || [];

  // Remove duplicates
  const uniqueContactOptions = contactOptions.filter(
    (option, index, self) =>
      index === self.findIndex((t) => t._id === option._id)
  );

  // Update filter string whenever filters change
  useEffect(() => {
    const filters = [];
    
    if (monthFilter) {
      filters.push(`date=${monthFilter}`);
    }
    
    if (statusFilter) {
      filters.push(`status=${statusFilter}`);
    }

    if (contactFilter) {
      filters.push(`contactId=${contactFilter}`);
    }
    
    setSalesAssistantFilter(filters.join('&'));
  }, [monthFilter, statusFilter, contactFilter]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        await getAllSalesAssistants({
          page: currentPage,
          limit: limit,
          query: salesAssistantFilter,
        });
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, salesAssistantFilter]);

  const handleReviewClick = (id) => {
    navigate(`/call-center/${id}`);
  };

  const handleStatusChange = (option) => {
    setStatusFilter(option?.value || "");
    setCurrentPage(1);
  };

  const handleContactChange = (option) => {
    setSelectedContactOption(option);
    setContactFilter(option._id || "");
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setMonthFilter("");
    setStatusFilter("");
    setContactFilter("");
    setSelectedContactOption(null);
    setCurrentPage(1);
  };

  const selectedStatusOption = statusOptions.find(opt => opt.value === statusFilter) || null;
  const hasActiveFilters = statusFilter || monthFilter || contactFilter;

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-4 p-0 m-0">
          <div className="AlignTheSearchAndHeading">
            <Heading
              label="Recordings"
              variant="heading1"
              customClasses="f28 graphik-medium mt-4"
            />
            <Heading
              label={`${total} Recordings`}
              variant="heading5"
              className="graphik-light c-gray mb-2 f18"
            />
          </div>
        </div>
      </div>

      <Row className="mb-3 mt-4 d-flex align-items-center">
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="status my-1 w-100">
            <SelectOne
              options={uniqueContactOptions}
              variant="squared"
              customClasses="c-gray f16 graphik-reg"
              placeholder="Filter by contact"
              name="contact"
              showFullName={true}
              value={selectedContactOption}
              onChange={handleContactChange}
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
              placeholder="Select Status"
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
              onChange={(e) => {
                setMonthFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={`${Styles.SurveyInputMonthDate} w-100 c-gray`}
            />
          </div>
        </Col>
        <Col xs={12} sm={6} md={4} lg={3}>
          {hasActiveFilters && (
            <Button
              label="Reset Filters"
              color="hoverRedBorder"
              variant="outlined"
              onClick={handleResetFilters}
            />
          )}
        </Col>
      </Row>

      {showCreateCall ? (
        <div className="mt-4">
          <CreateCall
            check={showCreateCall}
            setCheck={setShowCreateCall}
          />
        </div>
      ) : null}

      <div className={`${Styles.tableWrapper}`}>
        <div className={`${Styles.scrollableDiv}`}>
          <Table className={`${Styles.table}`}>
            <thead>
              <tr>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Contact
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Duration
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Date
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Status
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Outcome
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Recording
                </th>
              </tr>
            </thead>
            <SkeletonLoading
              loaded={status !== "pending"}
              loader={<PlayerRosterTableLoader rows={5} columns={6} />}
            >
              <tbody>
                {salesAssistants?.length > 0 ? (
                  salesAssistants?.map((recording, index) => {
                    const duration = moment.duration(recording?.duration, "seconds");
                    const minutes = Math.floor(duration.asMinutes());
                    const seconds = Math.floor(duration.seconds());
                    const formattedDuration = `${minutes
                      .toString()
                      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

                    return (
                      <tr key={index}>
                        <td className={`graphik-reg ${Styles.td}`}>
                          <span className={Styles.nameCell}>
                            {recording?.contactInfo?.name || "N/A"}
                          </span>
                        </td>
                        <td className={`graphik-reg ${Styles.td}`}>
                          {formattedDuration}
                        </td>
                        <td className={`graphik-reg ${Styles.td}`}>
                          {moment(recording?.endTime).format("MM-DD-YYYY")}
                        </td>
                        <td className={`graphik-reg ${Styles.td}`}>
                          {recording?.status || "N/A"}
                        </td>
                        <td className={`graphik-reg ${Styles.td}`}>
                          <div className={Styles.AlignTheIconAndHeading}>
                            <div
                              className={Styles.StatusFilterCircle}
                              style={getOutComeDotsColor(recording?.outCome)}
                            ></div>
                            <span>
                              {capitalizeUppercaseSentence(
                                validateOutcome(recording?.outCome)
                              )}
                            </span>
                          </div>
                        </td>
                        <td className={`graphik-reg ${Styles.td}`}>
                          <div className={`${Styles.recordingCell}`}>
                            <div
                              className={`${Styles.actionLink} c-primary`}
                              onClick={() => handleReviewClick(recording?._id)}
                            >
                              <IoPlayOutline />
                              <span>Listen</span>
                            </div>
                            <div
                              className={`${Styles.actionLink} c-primary`}
                              onClick={() => handleReviewClick(recording?._id)}
                            >
                              <FaRegFileAlt />
                              <span>Read</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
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
  );
};
export default RobiCallsTable;