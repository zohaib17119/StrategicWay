import { useEffect, useRef, useState } from "react";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { Col, Row, Table } from "react-bootstrap";
import Button from "src/components/common/Button";
import CreateCall from "../CreateCall";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import PaginationComponent from "src/components/Pagination";
import moment from "moment";
import { useCrm } from "src/hooks/form/useCrm";
import { RxCross2 } from "react-icons/rx";
import CommonModal from "src/components/Modals/CommonModal";
import TooltipCustom from "src/components/common/TooltipCustom";
import { useAuth } from "src/hooks/useAuth";
import SelectOne from "src/components/common/Form/SelectOne";
import Search from "src/components/common/Search";

const VoiceMailTable = () => {
  const { user } = useAuth();
  const {
    getCrmVoiceMail,
    getCampaignStatus,
    store: { crmRCCVoiceMail, status },
  } = useCrm(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [showCreateCall, setShowCreateCall] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPhoneNumbersModal, setShowPhoneNumbersModal] = useState(false);
  const [selectedPhoneNumbers, setSelectedPhoneNumbers] = useState([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [campaignStatusResponse, setCampaignStatusResponse] = useState([]);
  const [salesAssistantFilter, setSalesAssistantFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");
  const [leadNumberFilter, setLeadNumberFilter] = useState("");
  const [selectedLeadOption, setSelectedLeadOption] = useState(null);
  const inputRef = useRef<any>(null);
  const timeoutRef = useRef<any>(null);
  const [searchText, setSearchText] = useState("");

  const limit = 5;

  // Extract the voicemail data array - handle nested data structure
  //@ts-ignore
  const voiceMailData = Array.isArray(crmRCCVoiceMail?.data) 
  //@ts-ignore
    ? crmRCCVoiceMail.data 
    : Array.isArray(crmRCCVoiceMail) 
    ? crmRCCVoiceMail 
    : [];

  // Create unique lead number options for filter
  const leadNumberOptions = voiceMailData
    .flatMap((voicemail) => voicemail?.leadNumbers || [])
    .filter((number, index, self) => self.indexOf(number) === index)
    .map((number, index) => ({
      _id: `lead-${index}`,
      label: number,
      value: number,
    }));

  // Calculate the records to display based on currentPage and limit
  const startIndex = (currentPage - 1) * limit;
  const endIndex = startIndex + limit;
  const displayedVoiceMails = voiceMailData.slice(startIndex, endIndex);

  // Function to handle view status click
  const handleViewStatus = async (sessionId) => {
    setSelectedCampaignId(sessionId);
    setLoadingStatus(true);

    try {
      const { payload } = await getCampaignStatus({
        sessionID: sessionId,
        option: "campaign_result",
      });
      setCampaignStatusResponse(payload);
      setShowStatusModal(true);
    } catch (error) {
      console.error("Error fetching campaign status:", error);
    } finally {
      setLoadingStatus(false);
    }
  };

  // Function to handle phone numbers modal
  const handleShowPhoneNumbers = (numbers) => {
    setSelectedPhoneNumbers(numbers);
    setShowPhoneNumbersModal(true);
  };

  // Function to strip HTML tags from prompt text
  const stripHtmlTags = (html) => {
    if (!html) return "";
    return html.replace(/<\/?[^>]+(>|$)/g, "");
  };

  // Function to truncate text
  const truncateText = (text, maxLength = 50) => {
    if (!text) return "";
    text = stripHtmlTags(text);
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
  };

  // Function to render phone number cell with count badge
  const renderPhoneNumberCell = (numbers) => {
    if (!numbers || numbers.length === 0) {
      return <span className={Styles.nameCell}>N/A</span>;
    }

    if (numbers.length === 1) {
      return <span className={Styles.nameCell}>{numbers[0]}</span>;
    }

    return (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span className={Styles.nameCell}>{numbers[0]}</span>
        <span
          className={Styles.phoneCountBadge}
          onClick={() => handleShowPhoneNumbers(numbers)}
        >
          +{numbers.length - 1}
        </span>
      </div>
    );
  };
 const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setSearchText(value);
      setCurrentPage(1);
    }, 500);
  };


  const handleLeadNumberChange = (option) => {
    setSelectedLeadOption(option);
    setLeadNumberFilter(option?.value || "");
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setMonthFilter("");
    setLeadNumberFilter("");
    setSelectedLeadOption(null);
    setSearchText("");
    setCurrentPage(1);
  };

  useEffect(() => {
    const filters = [];

    if (monthFilter) {
      filters.push(`date=${monthFilter}`);
    }

    if (leadNumberFilter) {
      filters.push(`search=${leadNumberFilter}`);
    }

    if (searchText) {
      filters.push(`search=${encodeURIComponent(searchText)}`);
    }

    setSalesAssistantFilter(filters.join("&"));
  }, [monthFilter, leadNumberFilter, searchText]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        await getCrmVoiceMail(salesAssistantFilter);
      } catch (err) {
        console.error("Error fetching voicemail:", err);
      }
    };
    fetchData();
  }, [currentPage, salesAssistantFilter]);

  const hasActiveFilters = monthFilter || leadNumberFilter;

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-4 p-0 m-0">
          <div className="AlignTheSearchAndHeading">
            <Heading
              label="Voice Messages"
              variant="heading1"
              customClasses="f28 graphik-medium mt-4"
            />
            <Heading
              label={`${voiceMailData.length} Messages`}
              variant="heading5"
              className="graphik-light c-gray mb-2 f16"
            />
          </div>
        </div>
      </div>

      <Row className="mb-3 mt-3 d-flex justify-content-end">
        <Col xs={12} md={4}>
          <div className={Styles.SearchWrapper}>
            <Search
              icon={true}
              placeholder="Search by lead number"
              variant="search1"
              onChange={handleSearchChange}
              buttonFunc={() => {}}
            />
          </div>
        </Col>
      </Row>

      <Row className="mb-3 mt-4 d-flex align-items-center">
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="status my-1 w-100">
            <SelectOne
              options={leadNumberOptions}
              variant="squared"
              customClasses="c-gray f16 graphik-reg"
              placeholder="Filter by lead number"
              name="leadNumber"
              showFullName={true}
              value={selectedLeadOption}
              onChange={handleLeadNumberChange}
              noOptionMessage="No lead numbers found"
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
          <CreateCall check={showCreateCall} setCheck={setShowCreateCall} />
        </div>
      ) : null}

      <div className={`${Styles.tableWrapper}`}>
        <div className={`${Styles.scrollableDiv}`}>
          <Table className={`${Styles.table}`}>
            <thead>
              <tr>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Lead Numbers
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Prompt
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Date
                </th>
                <th className={`c-gray graphik-reg-i ${Styles.th}`}>
                  Campaign Status
                </th>
              </tr>
            </thead>
            <SkeletonLoading
              loaded={status !== "pending"}
              loader={<PlayerRosterTableLoader rows={5} columns={4} />}
            >
              <tbody>
                {displayedVoiceMails.length > 0 ? (
                  displayedVoiceMails.map((voicemail, index) => (
                    <tr key={voicemail._id || index}>
                      <td className={`graphik-reg ${Styles.td}`}>
                        {renderPhoneNumberCell(voicemail?.leadNumbers)}
                      </td>
                      <td className={`graphik-reg ${Styles.td}`}>
                        <TooltipCustom
                          content={
                            <span>
                              {stripHtmlTags(voicemail?.prompt) || "N/A"}
                            </span>
                          }
                          key={`objective-tooltip-${index}`}
                          icon={
                            <span className={Styles.nameCell}>
                              {truncateText(voicemail?.prompt, 30) || "N/A"}
                            </span>
                          }
                        />
                      </td>
                      <td className={`graphik-reg ${Styles.td}`}>
                        {moment(voicemail?.datetime).format("MM-DD-YYYY")}
                      </td>
                      <td className={`graphik-reg ${Styles.td}`}>
                        <Button
                          label="View Status"
                          color="primary"
                          variant="transparent"
                          size="small"
                          customClasses="graphik-reg"
                          onClick={() =>
                            handleViewStatus(voicemail?.sessionId)
                          }
                          disabled={!voicemail?.sessionId}
                          isLoading={
                            loadingStatus &&
                            selectedCampaignId === voicemail?.sessionId
                          }
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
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
          total={voiceMailData.length}
        />
      </div>

      {/* Phone Numbers Modal */}
      <CommonModal
        show={showPhoneNumbersModal}
        setShow={(e) => {
          setShowPhoneNumbersModal(e);
          setSelectedPhoneNumbers([]);
        }}
        Component={
          <>
            <div className="dflexCenter justify-content-between">
              <p className="f28 graphik-medium">Lead Numbers</p>
              <span
                className="c-gray cursor-pointer"
                onClick={() => setShowPhoneNumbersModal(false)}
              >
                <RxCross2 />
              </span>
            </div>
            <div className="mt-3">
              {selectedPhoneNumbers && selectedPhoneNumbers.length > 0 ? (
                <div className={Styles.phoneNumbersList}>
                  {selectedPhoneNumbers.map((number, idx) => (
                    <div key={idx} className={Styles.phoneNumberItem}>
                      <span className={Styles.phoneNumberIndex}>
                        {idx + 1}.
                      </span>
                      <Heading
                        label={number}
                        variant="heading4"
                        className="graphik-reg"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-3">
                  <p className="graphik-reg c-gray">
                    No phone numbers available
                  </p>
                </div>
              )}
            </div>
          </>
        }
        size="w-500"
      />

      {/* Campaign Status Modal */}
      <CommonModal
        show={showStatusModal}
        setShow={(e) => {
          setShowStatusModal(e);
          setSelectedCampaignId(null);
        }}
        Component={
          <>
            <div className="dflexCenter justify-content-between">
              <p className="f28 graphik-medium">Campaign Status</p>
              <span
                className="c-gray cursor-pointer"
                onClick={() => setShowStatusModal(false)}
              >
                <RxCross2 />
              </span>
            </div>
            <div className="mt-3">
              {campaignStatusResponse && campaignStatusResponse?.length > 0 ? (
                <div className={Styles.statusTableContainer}>
                  <table className={Styles.statusTable}>
                    <thead>
                      <tr>
                        <th>
                          <Heading
                            label={"Carrier"}
                            variant="heading4"
                            className="graphik-reg-i c-gray"
                          />
                        </th>
                        <th>
                          <Heading
                            label={"Delivery Time"}
                            variant="heading4"
                            className="graphik-reg-i c-gray"
                          />
                        </th>
                        <th>
                          <Heading
                            label={"Dial Status"}
                            variant="heading4"
                            className="graphik-reg-i c-gray"
                          />
                        </th>
                        <th>
                          <Heading
                            label={"Fail Reason"}
                            variant="heading4"
                            className="graphik-reg-i c-gray"
                          />
                        </th>
                        <th>
                          <Heading
                            label={"To Phone"}
                            variant="heading4"
                            className="graphik-reg-i c-gray"
                          />
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaignStatusResponse?.map((status, idx) => (
                        <tr key={idx}>
                          <td>
                            <Heading
                              label={status?.carrier || "N/A"}
                              variant="heading4"
                              className="graphik-reg"
                            />
                          </td>
                          <td>
                            <Heading
                              label={
                                status["delivery time"]
                                  ? moment(status["delivery time"]).format(
                                      "MM-DD-YYYY HH:mm:ss"
                                    )
                                  : "N/A"
                              }
                              variant="heading4"
                              className="graphik-reg"
                            />
                          </td>
                          <td>
                            <Heading
                              label={status["dial status"] || "N/A"}
                              variant="heading4"
                              className="graphik-reg"
                            />
                          </td>
                          <td>
                            <Heading
                              label={status["fail reason"] || "N/A"}
                              variant="heading4"
                              className="graphik-reg"
                            />
                          </td>
                          <td>
                            <Heading
                              label={status["to phone"] || "N/A"}
                              variant="heading4"
                              className="graphik-reg"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-3">
                  <p className="graphik-reg c-gray">
                    No status information available
                  </p>
                </div>
              )}
            </div>
          </>
        }
        size="w-800"
      />
    </>
  );
};

export default VoiceMailTable;