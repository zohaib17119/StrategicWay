import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { MdCheck } from "react-icons/md";       // Material Design
import moment from "moment";
import { saveCampaignScreenData } from "src/store/apps/campaign";
import { AppDispatch } from "src/store";
import AudioPlayer from "src/pages/WorkspaceFilePreview/AudioPlayer";
const possess = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/posses-icon.svg";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import global from "src/global.module.scss";
import Styles from "../../CreateCampaign/styles.module.scss";
import "../../CreateCampaign/CreateCampaign.css";

interface IProps {
  campaignInfo?: any;
  storedCampaignInfo?: any;
  planStepper?: any;
  reviewCampaignAsset?: any;
  showPreviewDetails?: any;
}

const Possess = ({
  campaignInfo,
  storedCampaignInfo,
  planStepper,
  reviewCampaignAsset,
  showPreviewDetails,
}: IProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [preview, setPreview] = useState<Boolean>(
    showPreviewDetails
      ? showPreviewDetails
      : storedCampaignInfo !== null
      ? true
      : false
  );
  const [campaignAssets, setCampaignAssets] = useState([]);

  const recognizeAndRenderAttachedAssetInfo = (slideImage) => {
    const extension =
      typeof slideImage == "string"
        ? String(slideImage)?.split(/[#?]/)[0].split(".").pop().trim()
        : String(slideImage?.type)?.split("/")?.pop();
    if (extension == "jpg" || extension == "jpeg" || extension == "png") {
      return (
        <img
          src={
            typeof slideImage == "string" && slideImage?.includes("http")
              ? slideImage
              : URL.createObjectURL(slideImage)
          }
          alt="campaigns"
        />
      );
    } else if (
      extension == "mp4" ||
      extension == "mov" ||
      extension == "avi" ||
      extension == "webm" ||
      extension == "mkv" ||
      extension == "flv" ||
      extension == "gif"
    ) {
      return (
        <video width="100%"  controls>
          <source
            src={
              typeof slideImage == "string"
                ? slideImage
                : URL.createObjectURL(slideImage)
            }
          />
        </video>
      );
    } else if (
      extension == "mp3" ||
      extension == "wav" ||
      extension == "webm" ||
      extension == "aac" ||
      extension == "aiff" ||
      extension == "mpeg"
    ) {
      return (
        <AudioPlayer
          audioFile={
            typeof slideImage == "string"
              ? slideImage
              : URL.createObjectURL(slideImage)
          }
          annotations={[]}
          customContainerClasses={"w-100"}
          waveHeight={230}
          showCommentButton={false}
        />
      );
    } else return null;
  };

  const handleGeneratePreview = () => {
    setPreview(!preview);
  };

  const assembleCampaignAssets = () => {
    let assets = [];
    if (campaignInfo?.position?.designCampaign) {
      if (
        campaignInfo?.position?.designCampaign?.native?.filePath &&
        campaignInfo?.position?.designCampaign?.native?.filePath !== ""
      ) {
        assets.push(campaignInfo?.position?.designCampaign?.native?.filePath);
      }
      if (
        campaignInfo?.position?.designCampaign?.display?.filePath &&
        campaignInfo?.position?.designCampaign?.display?.filePath !== ""
      ) {
        assets.push(campaignInfo?.position?.designCampaign?.display?.filePath);
      }
      if (
        campaignInfo?.position?.designCampaign?.video?.filePath &&
        campaignInfo?.position?.designCampaign?.video?.filePath !== ""
      ) {
        assets.push(campaignInfo?.position?.designCampaign?.video?.filePath);
      }
      if (
        campaignInfo?.position?.designCampaign?.audio?.filePath &&
        campaignInfo?.position?.designCampaign?.audio?.filePath !== ""
      ) {
        assets.push(campaignInfo?.position?.designCampaign?.audio?.filePath);
      }
    }
    // Check if the new assets are different from the current state
    const arraysEqual = (arr1, arr2) => {
      if (arr1.length !== arr2.length) return false;
      for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) return false;
      }
      return true;
    };

    if (!arraysEqual(campaignAssets, assets)) {
      setCampaignAssets(assets);
    }
    };
  const viewInWorkspace = () => {
    dispatch(
      saveCampaignScreenData({ campaignDetail: campaignInfo, planStepper })
    );
    navigate("/campaign/campaign-review", {
      state: {
        campaignInfo,
      },
    });
  };

  useEffect(() => {
    assembleCampaignAssets();
  }, [campaignInfo]);

  return (
    <>
      <div className="__Crt_cmpgn_possess__">
        <div className="crt_cmpgn_plan__">
          <div className={`${Styles.headingWithImg} ${global.dflexCenter}`}>
            <div className={global.roundImg55}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={possess} alt="headingImg" className={global.fullImg} />
            </div>
            <div>
              <Heading
                label="Possess"
                variant="heading2"
                customClasses="graphik-semibold"
              />
            </div>
          </div>
          {/* ==================CampaignGoal=========================== */}
          <div className="Position_crt_cmgn">
            <div className="campaign_goal_check_pr">
              <div className="campaign_goal_check_possess_ch">
                {preview ? (
                  <div
                    className="campaign_goal_check_alter campaign_design_check_Preview_alter"
                    style={{ marginTop: "25px" }}
                  >
                    <MdCheck className="cmpgn_check_icon_alter" />
                  </div>
                ) : (
                  <div
                    className="campaign_goal_check campaign_design_check_Preview"
                    style={{ marginTop: "25px" }}
                  >
                    <MdCheck className="cmpgn_check_icon" />
                  </div>
                )}
              </div>
            </div>
            <div className="position_h3_pr" id="ReviewCampaign">
              <div className="position_h3 mt-4 mb-3">
                <Heading label="Review Campaign" variant="heading3" />
              </div>

              {!preview ? (
                <Row>
                  <Col md={4} className="mb-4">
                    <Button
                      variant="filled"
                      color="primary"
                      size="medium"
                      label="Generate Preview"
                      type="button"
                      onClick={(e) => handleGeneratePreview()}
                    />
                  </Col>
                </Row>
              ) : null}

              {preview ? (
                <>
                  <div className="Position_crt_cmgn_review">
                    <div>
                      <Heading label="Campaign Title" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {campaignInfo?.plan?.campaignName}
                      </p>
                    </div>
                    <div>
                      <Heading label="Schedule" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        Start Date:{" "}
                        {campaignInfo?.plan?.schedule?.startDate
                          ? moment(
                              campaignInfo?.plan?.schedule?.startDate
                            ).format("MMM DD, YYYY")
                          : moment().format("MMM DD, YYYY")}
                      </p>
                      <p className="campaign-preview-sub-heading">
                        End Date:{" "}
                        {campaignInfo?.plan?.schedule?.endDate
                          ? moment(
                              campaignInfo?.plan?.schedule?.endDate
                            ).format("MMM DD, YYYY")
                          : moment().format("MMM DD, YYYY")}
                      </p>
                    </div>
                  </div>
                  <div className="_posses_title">
                    <div className="_posses_title_ch">
                      <Heading label="Campaign Goal" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {campaignInfo?.plan?.campaignGoal}
                      </p>
                    </div>
                  </div>
                  <div className="_posses_title">
                    <div className="_posses_title_ch">
                      <Heading
                        label="Campaign Description"
                        variant="heading5"
                      />
                      <p className="campaign-preview-sub-heading">
                        {
                          campaignInfo?.position?.designCampaign?.info
                            ?.jobDescription
                        }
                      </p>
                    </div>
                  </div>
                  <div className="_posses_title">
                    <div className="_posses_title_ch">
                      <Heading label="Campaign Location" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {
                          campaignInfo?.position?.designCampaign?.info
                            ?.jobLocation
                        }
                      </p>
                    </div>
                  </div>
                  <div className="Position_crt_cmgn_review my-2">
                    <div>
                      <Heading label="Employee Type" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {
                          campaignInfo?.position?.designCampaign?.info
                            ?.employmentType
                        }
                      </p>
                    </div>
                    <div>
                      <Heading label="Job Function" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {typeof campaignInfo?.position?.designCampaign?.info
                          ?.jobFunction == "string"
                          ? campaignInfo?.position?.designCampaign?.info
                              ?.jobFunction
                          : campaignInfo?.position?.designCampaign?.info?.jobFunction?.join(
                              " , "
                            )}
                      </p>
                    </div>
                  </div>
                  <div className="Position_crt_cmgn_review my-2">
                    <div>
                      <Heading label="Job Level" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {campaignInfo?.position?.designCampaign?.info?.jobLevel}
                      </p>
                    </div>
                    <div>
                      <Heading label="Company Industry" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {typeof campaignInfo?.position?.designCampaign?.info
                          ?.companyIndustry == "string"
                          ? campaignInfo?.position?.designCampaign?.info
                              ?.companyIndustry
                          : campaignInfo?.position?.designCampaign?.info?.companyIndustry?.join(
                              " , "
                            )}
                      </p>
                    </div>
                  </div>
                  <div className="Position_crt_cmgn_required_skills my-2">
                    <div>
                      <Heading label="Required Skills" variant="heading5" />
                      <p className="campaign-preview-sub-heading">
                        {typeof campaignInfo?.position?.designCampaign?.info
                          ?.addRequiredSkills == "string"
                          ? campaignInfo?.position?.designCampaign?.info
                              ?.addRequiredSkills
                          : campaignInfo?.position?.designCampaign?.info?.addRequiredSkills?.join(
                              " , "
                            )}
                      </p>
                    </div>
                  </div>
      
                  
                  <Row>
                    {campaignAssets?.length > 0 ? (
                      <div className={`${Styles.collageContainer}`}>
                        <Row className="align-items-center">
                        {campaignAssets.length === 1 && (
                          <Col md={12}>
                            <div className={`${Styles.singleImage}`}>
                              {recognizeAndRenderAttachedAssetInfo(campaignAssets[0])}
                            </div>
                          </Col>
                        )}
                        {campaignAssets.length === 2 && (
                          <>
                            <Col md={6} className="px-2">
                              <div className={`${Styles.singleImage}`}>
                                {recognizeAndRenderAttachedAssetInfo(campaignAssets[0])}
                              </div>
                            </Col>
                            <Col md={6} className="px-2">
                              <div className={`${Styles.singleImage}`}>
                                {recognizeAndRenderAttachedAssetInfo(campaignAssets[1])}
                              </div>
                            </Col>
                          </>
                        )}
                        {campaignAssets.length === 3 && (
                          <>
                            <Col md={4} className="px-2">
                              
                              <div className={`${Styles.doubleImage} `}>
                                {recognizeAndRenderAttachedAssetInfo(campaignAssets[1])}
                              </div>
                              <div className={`${Styles.doubleImage} mt-4`}>
                                {recognizeAndRenderAttachedAssetInfo(campaignAssets[2])}
                              </div>
                            </Col>
                            <Col md={8} className="px-2">
                            <div className={`${Styles.tripleImage}`}>
                                {recognizeAndRenderAttachedAssetInfo(campaignAssets[0])}
                              </div>
                            </Col>
                          </>
                        )}
                        </Row>
                      </div>
                    ) : null}
                  </Row>
                  <Row className="my-3 justify-content-center">
                    {showPreviewDetails ? (
                      <Col md={4}>
                        <Button
                          variant="filled"
                          color="primary"
                          size="large"
                          label="Save Changes"
                          type="submit"
                        />
                      </Col>
                    ) : (
                      <>
                        <Col md={5}>
                          <Button
                            variant="filled"
                            color="primary"
                            size="large"
                            label="View in Workspace"
                            type="button"
                            onClick={() => viewInWorkspace()}
                            customClasses="adjustThePaddingOfTheButtonOfCreateCampaign"
                          />
                        </Col>
                        <Col md={5}>
                          <Button
                            variant="filled"
                            color="primary"
                            size="large"
                            label="Post Campaign"
                            type="submit"
                            customClasses="adjustThePaddingOfTheButtonOfCreateCampaign"
                          />
                        </Col>
                      </>
                    )}
                  </Row>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Possess;
 