import { useState, useLayoutEffect, useEffect, lazy } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Row, Col } from "react-bootstrap";
import { IoMdArrowBack } from "react-icons/io";
import { toast } from "react-toastify";
import values from "lodash/values"; // Specific import for values
import isEmpty from "lodash/isEmpty";
import { useAuth } from "src/hooks/useAuth";
import { useCampaign } from "src/hooks/form/useCampaign";
import { AppDispatch } from "src/store";
import { saveCampaignScreenData } from "src/store/apps/campaign";
import { createPayloadForCampaignEdit } from "src/business/Campaign";
import EditCampaign from "src/pages/Campaign/EditCampaign";
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(
  () => import("src/components/Modals/ConfirmationModal")
);
import PublishedCampaignsRequestPointsModal from "src/components/Modals/PublishedCampaignsRequestPointsModal";
import Button from 'src/components/common/Button'
import Plan from "./plan";
import Design from "./design";
import "./CampaignDetail.css";
import Heading from 'src/components/common/Heading';
import WorkspaceParticipants from "src/components/WorkspaceParticipants";

const CampaignDetail = () => {
  const params = useParams();
  const navigate = useNavigate();
  const {
    fetchAllTransactionPoints,
    campaignUserTransactionPoints,
    fetchCampaignDetail,
    deleteCampaign,
    changeStatusOfCampaign,
    store: { campaignDetail, campaignTransactionPointsInfo },
  } = useCampaign(null);
  const store = useSelector((state: any) => state.campaign);
  const dispatch = useDispatch<AppDispatch>();
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [toggleCampaignEdit, setToggleCampaignEdit] = useState(false);
  const [saveInfoForDisableTabs, setSaveInfoForDisableTabs] = useState('');
  const [campaignPublishPopup, setCampaignPublishPopup] = useState(false);
  const [campaignDesignInfo, setCampaignDesignInfo] = useState([]);
  const [activeTab, setActiveTab] = useState("plan");
    const { permission, user } = useAuth();
  // CheckBox For Complete Data Filling
  const [planStepper, setPlanStepper] = useState({
    plan: {
      campaignNameCheck: true,
      campaignGoalCheck: true,
      campaignWorkspaceCheck: true,
      campaignAudienceCheck: true,
      campaignScheduleCheck: true,
      campaignBudgetCheck: true,
    },
    position: {
      designCampaignCheck: true,
    },
  });
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const proceedCampaignInfoInTrash = () => {
    toggleConfirmationPopup();
    deleteCampaign(params?.id);
  };
  const allocateDataForDesign = () => {
    const currentCampaignDetails = { ...campaignDetail };
    if (currentCampaignDetails) {
      const getNativeInfo =
        currentCampaignDetails?.position?.designCampaign?.native?.zipCodes
          ?.length > 0
          ? currentCampaignDetails?.position?.designCampaign?.native
          : [];
      const getDisplayInfo =
        currentCampaignDetails?.position?.designCampaign?.display?.zipCodes
          ?.length > 0
          ? currentCampaignDetails?.position?.designCampaign?.display
          : [];
      const getVideoInfo =
        currentCampaignDetails?.position?.designCampaign?.video?.zipCodes
          ?.length > 0
          ? currentCampaignDetails?.position?.designCampaign?.video
          : [];
      const getAudioInfo =
        currentCampaignDetails?.position?.designCampaign?.audio?.zipCodes
          ?.length > 0
          ? currentCampaignDetails?.position?.designCampaign?.audio
          : [];
      const nativeAd = values(
        currentCampaignDetails?.position?.designCampaign?.native
      ).every(isEmpty);
      const displayAd = values(
        currentCampaignDetails?.position?.designCampaign?.display
      ).every(isEmpty);
      const videoAd = values(
        currentCampaignDetails?.position?.designCampaign?.video
      ).every(isEmpty);
      const audioAd = values(
        currentCampaignDetails?.position?.designCampaign?.audio
      ).every(isEmpty);
      let mergeExistingInfo = [];
      if (!nativeAd) {
        mergeExistingInfo?.push(getNativeInfo);
      }
      if (!displayAd) {
        mergeExistingInfo?.push(getDisplayInfo);
      }
      if (!videoAd) {
        mergeExistingInfo?.push(getVideoInfo);
      }
      if (!audioAd) {
        mergeExistingInfo?.push(getAudioInfo);
      }
      if (mergeExistingInfo) {
        setCampaignDesignInfo(mergeExistingInfo);
      }
    }
  };
  const changeStatusForCampaign = (id, status, adIndex) => {
    // if business has logo then allow to publish
    if (!user?.business?.logo) {
      toast.error("Please upload business logo first.");
      return;
    }

    if (
      status !== "" &&
      adIndex == null &&
      String(campaignDetail?.status)?.toLowerCase() == "published"
    )
      return toast.error("Campaign is already published");
    // @ts-ignore
    if (user?.role_code == "ADMIN") {
      if (
        Number(campaignTransactionPointsInfo?.points) >=
        Number(campaignDetail?.plan?.budget) * 100
      ) {
        let params = {
          id,
          status,
        };
        campaignUserTransactionPoints(
          Number(campaignDetail?.plan?.budget) * 100
        );
        changeStatusOfCampaign(params, null, params?.id);
      } else {
        setCampaignPublishPopup(true);
        return toast.error("Don't have enough points to publish the campaign");
      }
    }
    // @ts-ignore
    else if (user?.role_code == "USER") {
      if (
        Number(campaignTransactionPointsInfo?.pointsToReedem) >=
        Number(campaignDetail?.plan?.budget) * 100
      ) {
        let params = {
          id,
          status,
        };
        campaignUserTransactionPoints(
          Number(campaignDetail?.plan?.budget) * 100
        );
        changeStatusOfCampaign(params, {
          page: 1,
          limit: 10,
        });
        fetchCampaignDetail(params?.id);
      } else {
        setCampaignPublishPopup(true);
        return toast.error("Don't have enough points to publish the campaign");
      }
    } else {
      let params = {
        id,
        status,
      };
      changeStatusOfCampaign(params, {
        page: 1,
        limit: 10,
      });
      navigate(-1);
    }
  };
  const navigateEditCampaign = async (event, infoForNonDisableTab) => {
    const newCampaignInfo = await createPayloadForCampaignEdit(campaignDetail);
    dispatch(
      saveCampaignScreenData({ campaignDetail: newCampaignInfo, planStepper })
    );
    setToggleCampaignEdit(!toggleCampaignEdit);
    if (infoForNonDisableTab) {
      setSaveInfoForDisableTabs(infoForNonDisableTab)
    }
  };
  useLayoutEffect(() => {
    dispatch(saveCampaignScreenData(null));
    fetchCampaignDetail(params?.id);
    fetchAllTransactionPoints();
  }, []);
  useEffect(() => {
    allocateDataForDesign();
  }, [campaignDetail]);

  
  const handleUndo = () => {
    setToggleCampaignEdit(false);
  };

  return (
    <>
      {toggleCampaignEdit ? (
        <EditCampaign infoForDisableTabs={saveInfoForDisableTabs} handleUndo={handleUndo}  />
      ) : (
        <Loading
          loaded={store?.status !== "pending"}
          loaderContainerClass="loaderContainerStyle"
          loaderWrapperClass=""
        >
          <Row>
            <Col md={12}>
              <Button
                label="Back to campaigns"
                size="medium"
                variant="outlined"
                icon={<IoMdArrowBack />}
                iconLocation="before"
                onClick={() => navigate("/campaign/view")}
              />
              <Row>
                <Col md={6}>
                  <Heading
                    label="Campaigns"
                    variant="heading1"
                    customClasses="adjustThemarginTop"
                  />
                </Col>
                <Col md={6}>
                  <WorkspaceParticipants />
                </Col>
              </Row>
           
                <Row className="mt-3">
                  {campaignDetail?.status !== "Published" && campaignDetail?.status !== "Archive" ? (
                    <>
                      {campaignDetail?.status !== "Pause" && (
                        <Col md={4} lg={4} xl={3}>
                          <Button
                            variant="filled"
                            label="Edit Campaign"
                            color="yellowBtn"
                            size="large"
                            type="button"
                            className="f14 graphik-reg"
                            onClick={(e)=> navigateEditCampaign(e, 'campaign')}
                            customClasses="adjustThePaddingOfTheButtonOfMyCampaign"
                          />
                        </Col>
                      )}
                      <Col md={4} lg={4} xl={3}>
                        <Button
                          variant="filled"
                          label={
                            campaignDetail?.status == "Archive"
                              ? "Archived Campaign"
                              : "Archive Campaign"
                          }
                          color="grayBtn"
                          size="large"
                          type="button"
                          className="f14 graphik-reg c-white"
                          customClasses="adjustThePaddingOfTheButtonOfMyCampaign"
                          disable={
                            campaignDetail?.status == "Archive" ? true : false
                          }
                          onClick={() =>
                            changeStatusForCampaign(
                              campaignDetail?._id,
                              "Archive",
                              null
                            )
                          }
                        />
                      </Col>
                      <Col md={4} lg={4} xl={3}>
                        <Button
                          variant="filled"
                          label="Delete Campaign"
                          color="secondary"
                          size="large"
                          type="button"
                          className="f14 graphik-reg"
                          customClasses="adjustThePaddingOfTheButtonOfMyCampaign"
                          onClick={toggleConfirmationPopup}
                        />
                      </Col>
                      <Col md={4} lg={4} xl={3}>
                        <Button
                          variant="filled"
                          className="f14 graphik-reg"
                          label={
                            campaignDetail?.status == "Published"
                              ? campaignDetail?.status
                              : "Publish Campaign"
                          }
                          color="primary"
                          size="large"
                          type="button"
                          customClasses="adjustThePaddingOfTheButtonOfMyCampaign"
                          disable={
                            campaignDetail?.status == "Published" ||
                              campaignDetail?.status == "Resumed" ||
                              campaignDetail?.status == "Pause"
                              ? true
                              : false
                          }
                          onClick={() =>
                            changeStatusForCampaign(
                              campaignDetail?._id,
                              "Published",
                              null
                            )
                          }
                        />
                      </Col>
                    </>
                  ) : null}

                </Row>
              
              <Row className="my-3">
                <Col md={12}>
                  <Row>
                    <Col md={12}>
                      <span
                        className={`cursor-pointer tab-content ${activeTab == "plan" && "tab-active"
                          }`}
                        onClick={() => setActiveTab("plan")}
                      >
                        Plan
                      </span>
                      <span className="tab-content">|</span>
                      <span
                        className={`cursor-pointer tab-content ${activeTab == "design" && "tab-active"
                          }`}
                        onClick={() => setActiveTab("design")}
                      >
                        Design
                      </span>
                    </Col>
                    <Col md={12}>
                      {activeTab == "plan" ? (
                        <Plan campaignDetail={campaignDetail} />
                      ) : (
                        <Design campaignDetail={campaignDesignInfo} campaignId={campaignDetail?._id} handleCampaignUpdate={navigateEditCampaign} publishCampaign={changeStatusForCampaign} />
                      )}
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
            {/* <Col md={3}>
          <RightTabs />
        </Col> */}
          </Row>
          <ConfirmationModal
            show={toggleConfirmationTrashPopup}
            onHide={toggleConfirmationPopup}
            okLabel={"OK"}
            cancelLabel={"Cancel"}
            title={"Confirmation!"}
            confirmation={"Are you sure you want to delete this campaign?"}
            cancel={toggleConfirmationPopup}
            proceed={() => proceedCampaignInfoInTrash()}
          />
          <PublishedCampaignsRequestPointsModal
            show={campaignPublishPopup}
            setShow={setCampaignPublishPopup}
            handleClick={() => setCampaignPublishPopup(false)}
          />
        </Loading>
      )}
    </>
  );
};

export default CampaignDetail;
