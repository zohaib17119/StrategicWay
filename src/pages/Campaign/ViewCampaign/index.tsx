import React, { useState, useEffect, lazy } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Table, Card, ListGroup, Col, Row } from "react-bootstrap";
import { Tab, Tabs, TabList } from "react-tabs";
import { RiDraftFill } from "react-icons/ri";
import { PiPauseDuotone } from "react-icons/pi";
import { useCampaign } from "src/hooks/form/useCampaign";
import { useAuth } from "src/hooks/useAuth";
import { saveCampaignScreenData } from "src/store/apps/campaign";
import { AppDispatch } from "src/store";
import { BsFillCircleFill, BsSortDown, BsSortUp } from "react-icons/bs";
import { formatCampaignGraphData } from "src/utils/graph";
import Loading from "src/components/Loading";
const PublishedCampaignsRequestPointsModal = lazy(() => import("src/components/Modals/PublishedCampaignsRequestPointsModal"));
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import PaginationComponent from "src/components/Pagination";
import CampaignInfo from "./campaignInfo";
import Styles from "./styles.module.scss";
import "./Campaign.css";
import CampaignGraphCard from "src/components/Graphs/CampaignGraphCard";
import Switch from "src/components/common/Switch";
import moment from "moment";
import { dateFormatShort } from "src/utils/date";
import { FiCalendar } from "react-icons/fi";
import { FaPlus } from "react-icons/fa6";
import { useSelector } from "react-redux";

const Campaign = () => {
  const navigate = useNavigate();
  const {
    fetchAllGraphInfo,
    fetchAllTransactionPoints,
    campaignUserTransactionPoints,
    fetchAllCampaigns,
    fetchCampaignsByStatus,
    changeStatusOfCampaign,
    store: { campaigns, campaignTransactionPointsInfo, campaignStatus, status, campaignGraphStats },
  } = useCampaign(null);
  const dispatch = useDispatch<AppDispatch>();
  const [allCampaigns, setAllCampaigns] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [tabIndex, setTabIndex] = useState(0);
  const pagePostsLimit = 10;
  const [openIndex, setOpenIndex] = useState(null);
  const [publishCampaignPopup, setPublishCampaignPopup] = useState(false);
  const [archiveCampaignPopup, setArchiveCampaignPopup] = useState(false);
  const [campaignPublishPopup, setCampaignPublishPopup] = useState(false);
  const [graphToggle, setGraphToggle] = useState(false);
  const [
    selectedCampaignInfoForPublishing,
    setSelectedCampaignInfoForPublishing,
  ] = useState<{ [key: string]: any }>({});
  const [campaignSorting, setCampaignSorting] = useState("");
  const { permission, user } = useAuth();
  const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);

  const handleSort = async (e, sortType) => {
    e?.preventDefault();
    let sortedCampaigns = [...allCampaigns];
    if (sortType == "name") {
      if (campaignSorting == "name") {
        setAllCampaigns(campaigns?.campaigns);
      } else {
        sortedCampaigns?.sort((a, b) =>
          a?.plan?.campaignName.localeCompare(b?.plan?.campaignName)
        );
        setAllCampaigns(sortedCampaigns);
      }
    } else if (sortType == "progress") {
      if (campaignSorting == "progress") {
        setAllCampaigns(campaigns?.campaigns);
      } else {
        // Define a function to compare dates
        const compareDates = (a: any, b: any): number => {
          const dateA = new Date(a.plan.schedule.endDate);
          const dateB = new Date(b.plan.schedule.endDate);
          return dateA.getTime() - dateB.getTime();
        };

        // Filter objects with status 'Published'
        const publishedData: any[] = sortedCampaigns?.filter(
          (obj) => obj.status === "Published"
        );

        // Sort the published data based on endDate
        const sortedPublishedData: any[] = publishedData.sort(compareDates);

        // Filter objects with status other than 'Published'
        const otherStatusData: any[] = sortedCampaigns?.filter(
          (obj) => obj.status !== "Published"
        );

        // Concatenate sortedPublishedData and otherStatusData
        const finalSortedData: any[] =
          sortedPublishedData.concat(otherStatusData);

        setAllCampaigns(finalSortedData);
      }
    } else if (sortType == "impression") {
    } else if (sortType == "reach") {
    }
    setCampaignSorting((previousCampaignSorting) => {
      if (previousCampaignSorting == sortType) return "";
      else return sortType;
    });
  };
  const handleStatusForCampaign = (type: any) => {
    switch (type) {
      case "All":
        fetchAllCampaigns({ page: currentPage, limit: pagePostsLimit });
        break;
      case "Pending":
        fetchCampaignsByStatus(type, {
          page: currentPage,
          limit: pagePostsLimit,
        });
        break;
      case "Active":
        fetchCampaignsByStatus("Published", {
          page: currentPage,
          limit: pagePostsLimit,
        });
        break;
      case "Pause":
        fetchCampaignsByStatus(type, {
          page: currentPage,
          limit: pagePostsLimit,
        });
        break;
      case "Completed":
        fetchCampaignsByStatus(type, {
          page: currentPage,
          limit: pagePostsLimit,
        });
        break;
      default:
        fetchAllCampaigns({ page: currentPage, limit: pagePostsLimit });
        break;
    }
    setSelectedStatus(type);
  };
  const navigateAddCampaign = () => {
    navigate("/campaign/create-campaigns");
  };
  const changeCurrentCampaignStatus = (id, status, paginationStatus) => {
    let params = {
      id,
      status,
    };
    let pagination = paginationStatus
      ? {
        page: currentPage,
        limit: pagePostsLimit,
      }
      : null;
    changeStatusOfCampaign(params, pagination);
  };
  const handleReviewCampaign = () => {
    navigate(`/campaign/detail/${selectedCampaignInfoForPublishing?.id}`);
  };
  const handlePublishCampaign = () => {
    campaignUserTransactionPoints(
      Number(selectedCampaignInfoForPublishing?.info?.plan?.budget) * 100
    );
    changeCurrentCampaignStatus(
      selectedCampaignInfoForPublishing?.id,
      selectedCampaignInfoForPublishing?.campaignStatus,
      true
    );
    fetchAllTransactionPoints();
    toggleCampaignPublishPopup();
  };
  const handleArchiveCampaign = () => {
    changeCurrentCampaignStatus(
      selectedCampaignInfoForPublishing?.id,
      selectedCampaignInfoForPublishing?.campaignStatus,
      true
    );
    toggleCampaignArchivePopup();
  };
  const toggleCampaignPublishPopup = () => {
    setPublishCampaignPopup(!publishCampaignPopup);
  };
  const toggleCampaignArchivePopup = () => {
    setArchiveCampaignPopup(!archiveCampaignPopup);
  };

  //get today date
  const getTodayDateForInput = () => {
    return moment().toISOString();
  }

  //1 month before date
  const getOneMonthPrevDateForInput = () => {
    const oneMonthAgo = moment().subtract(1, 'months').toISOString();
    return oneMonthAgo
  }

  const [dateFilter, setDateFilter] = useState({
    startDate: getOneMonthPrevDateForInput(),
    endDate: getTodayDateForInput(),
  });

  const budget = Number(selectedCampaignInfoForPublishing?.info?.plan?.budget) || 0;
  const campaignGroupData = selectedCampaignInfoForPublishing?.info?.campaignGroupId?.data || [];
  const totalCost = campaignGroupData?.length > 0 ? Number(campaignGroupData[0]?.deliveryStats?.total?.cost) || 0 : 0;
  const totalProfit = campaignGroupData.length > 0 ? Number(campaignGroupData[0]?.deliveryStats?.total?.profit) || 0 : 0;
  const remainingBudget = budget - (totalCost + totalProfit);

  const archiveCampaignConfirmationMessage = (
    <div>
      <p className="f14">
        Please review the campaign spending before archiving?
      </p>{" "}
      <br />
      <p className="f14 text-left px-3">Campaign Total Budget: $ {budget}</p>
      <p className="f14 text-left px-3">Campaign Spend Budget: $ {totalCost}</p>
      <p className="f14 text-left px-3">Campaign Remaining Budget: $ {Number(remainingBudget)}</p>
    </div>
  );

  useEffect(() => {
    let params = {
      startDate: dateFilter.startDate,
      endDate: dateFilter.endDate,
    }
    fetchAllGraphInfo(params);
    dispatch(saveCampaignScreenData(null));
    handleStatusForCampaign("All");
    fetchAllTransactionPoints();

  }, [dateFilter.startDate, dateFilter.endDate]);
  useEffect(() => {
    if (selectedStatus !== "All") {
      handleStatusForCampaign(selectedStatus);
    } else {
      handleStatusForCampaign("All");
    }
  }, [currentPage]);
  useEffect(() => {
    setAllCampaigns(campaigns?.campaigns);
  }, [campaigns]);
  return (
    <Loading
      loaded={campaignStatus === "pending" ? false : true}
      loaderContainerClass="loaderContainerStyle"
      loaderWrapperClass=""
    >

      <div className={`my-3 gap-3 ${IsSidebarOpen ? Styles.headingAndBtnSideBarOpen : Styles.headingAndBtn}`}>
        <Heading label="Campaigns" variant="heading1" />
        {permission["campaignAdmin"] ? (
          <div className={`${Styles.CreateGoalBtnWidth}`}>
            <Button
              label="Create New Campaign"
              variant="outlined"
              color="black"
              size="large"
              icon={<FaPlus />}
              customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
              onClick={navigateAddCampaign}
            />
          </div>
        ) : null}
      </div>


      <div>
        {permission["campaignAdmin"] ? (
          <>
            <div className="nav-campaign-tabs">
              <Tabs
                selectedIndex={tabIndex}
                onSelect={(index) => setTabIndex(index)}
              >
                <ul className="nav campaign-tabs">
                  <TabList>
                    <Tab
                      onClick={() => handleStatusForCampaign("All")}
                      className={
                        tabIndex == 0
                          ? "bg-primary c-white cursor-pointer f22"
                          : "cursor-pointer f22"
                      }
                    >
                      All
                    </Tab>
                    <Tab
                      onClick={() => handleStatusForCampaign("Pending")}
                      className={
                        tabIndex == 1
                          ? "bg-primary c-white cursor-pointer f22"
                          : "cursor-pointer f22"
                      }
                    >
                      Pending
                    </Tab>
                    <Tab
                      onClick={() => handleStatusForCampaign("Active")}
                      className={
                        tabIndex == 2
                          ? "bg-primary c-white cursor-pointer"
                          : "cursor-pointer"
                      }
                    >
                      Active
                    </Tab>
                    <Tab
                      onClick={() => handleStatusForCampaign("Completed")}
                      className={
                        tabIndex == 3
                          ? "bg-primary c-white cursor-pointer"
                          : "cursor-pointer"
                      }
                    >
                      Complete
                    </Tab>
                    <Tab
                      onClick={() => handleStatusForCampaign("Pause")}
                      className={
                        tabIndex == 4
                          ? "bg-primary c-white cursor-pointer"
                          : "cursor-pointer"
                      }
                    >
                      Pause
                    </Tab>
                  </TabList>
                </ul>
              </Tabs>
            </div>
          </>
        ) : null}
        {permission["campaignAdmin"] ? (
          <Row>
            <Col md={12} className="d-flex justify-content-end">
              <div className="d-flex justify-content-around me-4">
                <span className="subHeadingText" style={{ fontSize: "16px", fontFamily: "Grpahik Medium" }}>Hide graph &nbsp;</span>
                <Switch
                  isOn={graphToggle}
                  handleToggle={() => setGraphToggle(!graphToggle)}
                  customSwitchLabelClasses={"customSwitchLabel"}
                  customSwitchButtonClasses={"customSwitchButton"}
                />
              </div>
            </Col>
            {!graphToggle && (
              <>
                <Col lg={2} className={Styles.addMarginTopForGraphFields}>
                  <Row>
                    <Col md={12} className="my-2">
                      <div className="d-flex align-items-center">
                        <BsFillCircleFill size={15} color="#2394AE" />
                        <span className="subHeadingText mx-2 f20 graphik-medium" style={{ maxWidth: '80px' }}>
                          Impressions
                        </span>
                      </div>
                    </Col>
                    <Col md={12} className="my-2">
                      <div className="d-flex align-items-center">
                        <BsFillCircleFill size={15} color="#f5a41d" />
                        <span className="subHeadingText mx-2 f20 graphik-medium" style={{ maxWidth: '80px' }} >Clicks</span>
                      </div>
                    </Col>
                    {/* <Col md={12} className="my-2">
                       <div className="d-flex align-items-center">
                         <BsFillCircleFill size={15} color="#bf161f" />
                         <span className="subHeadingText mx-2 f20 graphik-medium" style={{maxWidth: '80px'}} >Responses</span>
                       </div>
                     </Col> */}
                  </Row>
                </Col>
                <Col lg={10}>
                  <div className="mb-4">
                    <div className="dflexCenter justify-content-end mt-4">
                      <div className={Styles.alignTheDateWidgetsIcon}>
                        <div className="dflexCenter justify-content-between">
                          <p className="f20 graphik-reg">From: </p>
                          <label htmlFor="calender_date" className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`} >
                            <input
                              type="date"
                              name="calender_date"
                              id="calender_date"
                              value={dateFilter.startDate}
                              onChange={(e) =>
                                setDateFilter({
                                  ...dateFilter,
                                  startDate: moment.utc(e.target.value).toISOString(),
                                })
                              }
                            />
                            <span>
                              <FiCalendar style={{ cursor: 'pointer' }} />
                            </span>
                          </label>
                        </div>
                        <div className="dflexCenter justify-content-between align-items-center px-4">
                          <p className="f20 graphik-reg" >To: </p>
                          <label htmlFor="calender_date" className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`} >
                            <input
                              type="date"
                              name="calender_date"
                              id="calender_date"
                              value={dateFilter.endDate}
                              onChange={(e) =>
                                setDateFilter({
                                  ...dateFilter,
                                  endDate: moment.utc(e.target.value).toISOString(),
                                })
                              }
                            />
                            <span>
                              <FiCalendar />
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className={`${Styles.alignTheDateWidgetsDate} mb-2`}>
                      <div className={Styles.dateInpMain}>
                        <div className={Styles.dateFormateStart}>{dateFormatShort(dateFilter.startDate)}</div>
                        <div className={Styles.dateFormateEnd}>{dateFormatShort(dateFilter.endDate)}</div>
                      </div>
                    </div>
                  </div>
                  {campaignGraphStats && campaignGraphStats.length > 0 ? (
                    <CampaignGraphCard chartData={formatCampaignGraphData(campaignGraphStats)} />
                  ) : (
                    <div className="d-flex justify-content-center align-items-center my-5">
                      <h4>No Graph Data Found</h4>
                    </div>
                  )}
                </Col>
              </>
            )}
          </Row>
        ) : (
          null
        )}


        {permission["campaignAdmin"] ? (
          <>
            <div className="campaign-wraper mt-4 overflow-auto CampaignScrollBarStyling">
              <div className="campaign-table">
                <Table className="table">
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="w-100 d-inline-flex  align-items-center"
                      >
                        <Heading label={"Campaign"} variant="heading5" className="f20 graphik-medium" />
                        <span
                          className="mx-2"
                          onClick={(e) => handleSort(e, "name")}
                        >
                          {campaignSorting == "name" ? (
                            <BsSortUp color="#2394ae" />
                          ) : (
                            <BsSortDown color="#2394ae" />
                          )}
                        </span>
                      </th>
                      <th scope="col">
                        <Heading label={"Status"} variant="heading5" className="f20 graphik-medium" />
                      </th>
                      <th scope="col">
                        <div className="d-flex align-items-center">
                          <Heading label={"Progress"} variant="heading5" className="f20 graphik-medium" />
                          <span
                            className="mx-2"
                            onClick={(e) => handleSort(e, "progress")}
                          >
                            {campaignSorting == "progress" ? (
                              <BsSortUp color="#2394ae" />
                            ) : (
                              <BsSortDown color="#2394ae" />
                            )}
                          </span>
                        </div>
                      </th>
                      <th scope="col">
                        <div className="d-flex align-items-center">
                          <Heading label={"Impression"} variant="heading5" className="f20 graphik-medium" />
                          <span
                            className="mx-2"
                            onClick={(e) => handleSort(e, "impression")}
                          >
                            {campaignSorting == "impression" ? (
                              <BsSortUp color="#2394ae" />
                            ) : (
                              <BsSortDown color="#2394ae" />
                            )}
                          </span>
                        </div>
                      </th>
                      <th scope="col">
                        <div className="d-flex align-items-center">
                          <Heading label={"Reach"} variant="heading5" className="f20 graphik-medium" />
                          <span
                            className="mx-2"
                            onClick={(e) => handleSort(e, "reach")}
                          >
                            {campaignSorting == "reach" ? (
                              <BsSortUp color="#2394ae" />
                            ) : (
                              <BsSortDown color="#2394ae" />
                            )}
                          </span>
                        </div>
                      </th>
                      <th scope="col">
                        <Heading label={"Click"} variant="heading5" className="f20 graphik-medium" />
                      </th>
                      <th scope="col">
                        <Heading label={"Publishing"} variant="heading5" className="f20 graphik-medium" />
                      </th>
                      <th scope="col">
                        <Heading label={""} variant="heading5" />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {allCampaigns?.length > 0 ? (
                      allCampaigns?.map((result, index) => {
                        return (
                          <React.Fragment key={index + 1}>
                            <CampaignInfo
                              info={result}
                              index={index}
                              tabIndex={tabIndex}
                              changeCurrentCampaignStatus={
                                changeCurrentCampaignStatus
                              }
                              navigate={navigate}
                              openIndex={openIndex}
                              setOpenIndex={setOpenIndex}
                              setSelectedCampaignInfoForPublishing={
                                setSelectedCampaignInfoForPublishing
                              }
                              toggleCampaignPublishPopup={
                                toggleCampaignPublishPopup
                              }
                              toggleCampaignArchivePopup={
                                toggleCampaignArchivePopup
                              }
                              campaignTransactionPointsInfo={
                                campaignTransactionPointsInfo
                              }
                              setCampaignPublishPopup={setCampaignPublishPopup}
                              user={user}
                            />
                            {openIndex === index && (
                              <tr>
                                <td className="p-3" colSpan={8}>
                                  <Card>
                                    <Card.Body className="bg-light">
                                      <label htmlFor="brandName">Brands</label>
                                      <ListGroup variant="flush">
                                        {result?.campaignGroupId?.data.map(
                                          (dataItem, index) => {
                                            return (
                                              <ListGroup.Item
                                                className="d-flex align-items-center justify-content-between"
                                                key={`campaign-groupId-list-${index}`}
                                              >
                                                <section className="">
                                                  <div>
                                                    <h4 className="text-capitalize">
                                                      {dataItem?.name}
                                                    </h4>
                                                    <h6
                                                      style={{
                                                        fontSize: "12px",
                                                        color: "#929292",
                                                      }}
                                                    >
                                                      {dataItem.brandname}
                                                    </h6>
                                                    <div>
                                                      {dataItem.paused && (
                                                        <span
                                                          className={`me-2`}
                                                        >
                                                          <PiPauseDuotone className="me-1" />{" "}
                                                          Paused
                                                        </span>
                                                      )}

                                                      {dataItem.isDraft && (
                                                        <span
                                                          className={`${Styles.chip}`}
                                                        >
                                                          Draft{" "}
                                                          <RiDraftFill className="ms-1" />
                                                        </span>
                                                      )}
                                                    </div>
                                                  </div>
                                                </section>

                                                <section
                                                  className={`${Styles.campaign_brand_data} d-flex flex-grow-1 align-items-center justify-content-around`}
                                                >
                                                  <div className="d-flex flex-column align-items-center">
                                                    <h6
                                                      className={`${Styles.label} mb-1`}
                                                    >
                                                      Conversions
                                                    </h6>
                                                    <h6
                                                      className={`${Styles.label_value}`}
                                                    >
                                                      {
                                                        dataItem?.deliveryStats
                                                          ?.total.conversion
                                                      }
                                                    </h6>
                                                  </div>

                                                  <div className="d-flex flex-column align-items-center">
                                                    <h6
                                                      className={`${Styles.label} mb-1`}
                                                    >
                                                      Conversions Clicks
                                                    </h6>
                                                    <h6
                                                      className={`${Styles.label_value}`}
                                                    >
                                                      {dataItem?.deliveryStats
                                                        ?.total
                                                        .conversionClick || 0}
                                                    </h6>
                                                  </div>

                                                  <div className="d-flex flex-column align-items-center">
                                                    <h6
                                                      className={`${Styles.label} mb-1`}
                                                    >
                                                      Cost
                                                    </h6>
                                                    <h6
                                                      className={`${Styles.label_value}`}
                                                    >
                                                      {
                                                        dataItem?.deliveryStats
                                                          ?.total.cost
                                                      }
                                                    </h6>
                                                  </div>

                                                  <div className="d-flex flex-column align-items-center">
                                                    <h6
                                                      className={`${Styles.label} mb-1`}
                                                    >
                                                      Revenue
                                                    </h6>
                                                    <h6
                                                      className={`${Styles.label_value}`}
                                                    >
                                                      {
                                                        dataItem?.deliveryStats
                                                          ?.total.revenue
                                                      }
                                                    </h6>
                                                  </div>
                                                </section>
                                              </ListGroup.Item>
                                            );
                                          }
                                        )}
                                      </ListGroup>
                                    </Card.Body>
                                  </Card>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <tr className="my-5">
                        <th colSpan={6} className="text-center">
                          No Campaign Data Found
                        </th>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
            <div className="campaign_footer my-4">
              <PaginationComponent
                currentPage={currentPage}
                limit={pagePostsLimit}
                setCurrentPage={setCurrentPage}
                total={campaigns?.totalCampaigns || 10}
              />
            </div>
          </>
        ) : null}
      </div>
      <ConfirmationModal
        show={publishCampaignPopup}
        onHide={toggleCampaignPublishPopup}
        okLabel={"Publish"}
        cancelLabel={"Review Campaign"}
        title={"Confirmation!"}
        confirmation={
          "Please review the campaign before publishing? If reviewed then publish the campaign."
        }
        noteText={'Note: If a campaign is published, the updating feature for the campaign would be disabled.'}
        cancel={() => handleReviewCampaign()}
        proceed={() => handlePublishCampaign()}
      />
      <ConfirmationModal
        show={archiveCampaignPopup}
        onHide={toggleCampaignArchivePopup}
        okLabel={"Archive"}
        cancelLabel={"Cancel"}
        title={"Confirmation!"}
        confirmation={archiveCampaignConfirmationMessage}
        cancel={() => toggleCampaignArchivePopup()}
        proceed={() => handleArchiveCampaign()}
      />
      <PublishedCampaignsRequestPointsModal
        show={campaignPublishPopup}
        setShow={setCampaignPublishPopup}
        handleClick={() => setCampaignPublishPopup(false)}
      />
    </Loading>
  );
};

export default Campaign;
