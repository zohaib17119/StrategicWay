import React, { useState, useRef, useEffect, lazy } from "react";
import { Form, Row, Col } from "react-bootstrap";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import Tags from "src/components/Tags";
import Button from 'src/components/common/Button'
const upload = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets//campaign/file_upload.png";
import "./positionStyles.css";
import { RiCloseCircleLine, RiUploadCloud2Line } from "react-icons/ri";
import IconButton from "src/components/common/IconButton";
import TextareaField from "src/components/common/Form/TextareaField";
import Heading from 'src/components/common/Heading';
const PositionAssetInfo: React.FC<{
  control?: any;
  watch?: any;
  register?: any;
  setValue?: any;
  reset?: any;
  errors?: any;
  clearErrors?: any;
  campaignInfo: any;
  watchPositionDesignCampaign: any;
  saveTotalBudget: any;
  uploadAssets: any;
  adTitle: any;
  adDescription: any;
  url: any;
  positionAssetName: any;
  acceptExtension: any;
  acceptedResolution?: any;
  onSelectedTypeChange?: any;
}> = ({
  control,
  watch,
  register,
  setValue,
  reset,
  errors,
  clearErrors,
  campaignInfo,
  watchPositionDesignCampaign,
  saveTotalBudget,
  uploadAssets,
  adTitle,
  adDescription,
  url,
  positionAssetName,
  acceptExtension,
  acceptedResolution,
  onSelectedTypeChange,
}) => {
    const bidType = [
      { _id: "1", title: "CPM" },
      { _id: "2", title: "CPC" },
    ];
    const budgets = {
      native: 340,
      display: 340,
      video: 340,
      audio: 500,
      ctv: 340,
      dooh: 340,
    };
    const watchAdPositionDesignCampaign = watch(
      `position.designCampaign[${positionAssetName}]`
    );
    const [selectedBidType, setSelectedBidType] = useState(
      campaignInfo?.plan?.audienceTargeting?.interestSegmentIds
        ? {
          value:
            campaignInfo?.position?.designCampaign[positionAssetName]?.bidType,
          label:
            campaignInfo?.position?.designCampaign[positionAssetName]?.bidType,
          title:
            campaignInfo?.position?.designCampaign[positionAssetName]?.bidType,
        }
        : null
    );
    const [bidAmountMin, setBidAmountMin] = useState<any>();
    const [bidAmountMax, setBidAmountMax] = useState<any>();

    const infoFileRef = useRef(null);
    const [showErrorIsBudgetNotMatches, setShowErrorIsBudgetNotMatches] =
      useState(false);
    const [showErrorIsZipCodesNotEntered, setShowErrorIsZipCodesNotEntered] =
      useState(false);
    const recognizeAndRenderAttachedAssetInfo = (acceptExtension) => {
      const subPathWithRelevantInstance = watchAdPositionDesignCampaign;


      if (acceptExtension == "image/jpg") {
        return (
          <>
            <img
              src={
                subPathWithRelevantInstance?.filePath !== "" &&
                  typeof subPathWithRelevantInstance?.filePath == "string" &&
                  subPathWithRelevantInstance?.filePath?.includes("http")
                  ? subPathWithRelevantInstance?.filePath
                  : subPathWithRelevantInstance?.filePath
                    ? URL.createObjectURL(subPathWithRelevantInstance?.filePath)
                    : upload
              }
              onClick={(e) => {
                e?.preventDefault();
                infoFileRef.current.click();
              }}
              alt="file"
              className="native_file_uploader"
            />
          </>
        );
      } else if (acceptExtension == "video/mp4") {
        return (
          <>
            {subPathWithRelevantInstance?.filePath !== "" &&
              subPathWithRelevantInstance?.filePath !== undefined ? (
              <video
                width="240"
                height="150"
                controls
                onClick={(e) => {
                  e?.preventDefault();
                  infoFileRef.current.click();
                }}
              >
                <source
                  src={
                    typeof subPathWithRelevantInstance?.filePath == "string" &&
                      subPathWithRelevantInstance?.filePath?.includes("http")
                      ? subPathWithRelevantInstance?.filePath
                      : URL.createObjectURL(subPathWithRelevantInstance?.filePath)
                  }
                />
              </video>
            ) : (
              <></>
            )}
          </>
        );
      } else if (acceptExtension == "audio/mpeg") {
        return (
          <>
            {subPathWithRelevantInstance?.filePath !== "" &&
              subPathWithRelevantInstance?.filePath !== undefined ? (
              <audio
                controls
                onClick={(e) => {
                  e?.preventDefault();
                  infoFileRef.current.click();
                }}
              >
                <source
                  src={
                    typeof subPathWithRelevantInstance?.filePath == "string" &&
                      subPathWithRelevantInstance?.filePath?.includes("http")
                      ? subPathWithRelevantInstance?.filePath
                      : URL.createObjectURL(subPathWithRelevantInstance?.filePath)
                  }
                  type="audio/ogg"
                />
                Your browser does not support the audio element.
              </audio>
            ) : (
              <></>
            )}
          </>
        );
      } else return null;
    };
    const checkTotalBudget = (e) => {
      e?.preventDefault();
      if (
        positionAssetName == "native" &&
        Number(watchAdPositionDesignCampaign?.budget) < 300
      ) {
        setShowErrorIsBudgetNotMatches(true);
      } else if (
        positionAssetName == "display" &&
        Number(watchAdPositionDesignCampaign?.budget) < 300
      ) {
        setShowErrorIsBudgetNotMatches(true);
      } else if (
        positionAssetName == "dooh" &&
        Number(watchAdPositionDesignCampaign?.budget) < 340
      ) {
        setShowErrorIsBudgetNotMatches(true);
      }else if (
        positionAssetName == "ctv" &&
        Number(watchAdPositionDesignCampaign?.budget) < 340
      ) {
        setShowErrorIsBudgetNotMatches(true);
      } else if (
        positionAssetName == "video" &&
        Number(watchAdPositionDesignCampaign?.budget) < 300
      ) {
        setShowErrorIsBudgetNotMatches(true);
      } else if (
        positionAssetName == "audio" &&
        Number(watchAdPositionDesignCampaign?.budget) < 500
      ) {
        setShowErrorIsBudgetNotMatches(true);
      } else {
        setShowErrorIsBudgetNotMatches(false);
      }
      saveTotalBudget();
    };
    const optionsForCampaignBidType = () => {
      if (positionAssetName == "video") return [bidType[0]];
      else if (positionAssetName == "audio") return [bidType[0]];
      else if (positionAssetName == "ctv") return [bidType[0]];
      else if (positionAssetName == "dooh") return [bidType[0]];

      else return bidType;
    };
  
    const handleBidAmount = (positionAssetName, bidType) => {
      if (positionAssetName == "native" && bidType == "CPC") {
        setValue("position.designCampaign.native.bidAmount", "0.4");
        setBidAmountMin(0);
        setBidAmountMax(20);
      } else if (positionAssetName == "native" && bidType == "CPM") {
        setValue("position.designCampaign.native.bidAmount", "3");
        setBidAmountMin(3);
        setBidAmountMax(90);
      } else if (positionAssetName == "display" && bidType == "CPC") {
        setValue("position.designCampaign.display.bidAmount", "0.8");
        setBidAmountMin(0.8);
        setBidAmountMax(25);
      } else if (positionAssetName == "display" && bidType == "CPM") {
        setValue("position.designCampaign.display.bidAmount", "3");
        setBidAmountMin(3);
        setBidAmountMax(500);
      } else if (positionAssetName == "video" && bidType == "CPC") {
        setValue("position.designCampaign.video.bidAmount", "0.02");
        setBidAmountMin(0.02);
        setBidAmountMax(0.2);
      } else if (positionAssetName == "video" && bidType == "CPM") {
        setValue("position.designCampaign.video.bidAmount", "10");
        setBidAmountMin(10);
        setBidAmountMax(100);
      } else if (positionAssetName == "audio" && bidType == "CPC") {
        setValue("position.designCampaign.audio.bidAmount", "0.4");
        setBidAmountMin(0.4);
        setBidAmountMax(20);
      } else if (positionAssetName == "audio" && bidType == "CPM") {
        setValue("position.designCampaign.audio.bidAmount", "10");
        setBidAmountMin(10);
        setBidAmountMax(90);
      } else if (positionAssetName == "ctv") {
        setValue("position.designCampaign.ctv.bidAmount", "80");
        setBidAmountMin(10);
        setBidAmountMax(150);
      } else if (positionAssetName == "ctv") {
        setValue("position.designCampaign.ctv.bidAmount", "80");
        setBidAmountMin(10);
        setBidAmountMax(150);
      }
      else if (positionAssetName == "dooh") {
        setValue("position.designCampaign.dooh.bidAmount", "130");
        setBidAmountMin(3);
        setBidAmountMax(250);
      } else if (positionAssetName == "dooh" ) {
        setValue("position.designCampaign.dooh.bidAmount", "130");
        setBidAmountMin(3);
        setBidAmountMax(250);
      }
    };
    const calculateBidAmount = (bidType, positionAssetName, bidAmountType) => {
      if (
        positionAssetName == "native" &&
        bidType == "CPC" &&
        bidAmountType == "min"
      ) {
        return "0.4";
      } else if (
        positionAssetName == "native" &&
        bidType == "CPC" &&
        bidAmountType == "max"
      ) {
        return "20";
      } else if (
        positionAssetName == "native" &&
        bidType == "CPM" &&
        bidAmountType == "min"
      ) {
        return "3";
      } else if (
        positionAssetName == "native" &&
        bidType == "CPM" &&
        bidAmountType == "max"
      ) {
        return "90";
      } else if (
        positionAssetName == "display" &&
        bidType == "CPC" &&
        bidAmountType == "min"
      ) {
        return "0.8";
      } else if (
        positionAssetName == "display" &&
        bidType == "CPC" &&
        bidAmountType == "max"
      ) {
        return "25";
      } else if (
        positionAssetName == "display" &&
        bidType == "CPM" &&
        bidAmountType == "min"
      ) {
        return "3";
      } else if (
        positionAssetName == "display" &&
        bidType == "CPM" &&
        bidAmountType == "max"
      ) {
        return "500";
      } else if (
        positionAssetName == "video" &&
        bidType == "CPC" &&
        bidAmountType == "min"
      ) {
        return "0.02";
      } else if (
        positionAssetName == "video" &&
        bidType == "CPC" &&
        bidAmountType == "max"
      ) {
        return "0.2";
      } else if (
        positionAssetName == "video" &&
        bidType == "CPM" &&
        bidAmountType == "min"
      ) {
        return "3";
      } else if (
        positionAssetName == "video" &&
        bidType == "CPM" &&
        bidAmountType == "max"
      ) {
        return "500";
      } else if (
        positionAssetName == "audio" &&
        bidType == "CPC" &&
        bidAmountType == "min"
      ) {
        return "0.4";
      } else if (
        positionAssetName == "audio" &&
        bidType == "CPC" &&
        bidAmountType == "max"
      ) {
        return "20";
      } else if (
        positionAssetName == "audio" &&
        bidType == "CPM" &&
        bidAmountType == "min"
      ) {
        return "10";
      } else if (
        positionAssetName == "audio" &&
        bidType == "CPM" &&
        bidAmountType == "max"
      ) {
        return "90";
      } else if (
        positionAssetName == "ctv" &&
        bidType == "CPC" &&
        bidAmountType == "min"
      ) {
        return "10";
      } else if (
        positionAssetName == "ctv" &&
        bidType == "CPC" &&
        bidAmountType == "max"
      ) {
        return "150";
      } else if (
        positionAssetName == "ctv" &&
        bidAmountType == "min"
      ) {
        return "10";
      } else if (
        positionAssetName == "ctv" &&
        bidAmountType == "max"
      ) {
        return "150";
      }
      else if (
        positionAssetName == "dooh" &&

        bidAmountType == "min"
      ) {
        return "3";
      } else if (
        positionAssetName == "dooh" &&

        bidAmountType == "max"
      ) {
        return "250";
      } else if (
        positionAssetName == "dooh" &&
        bidAmountType == "min"
      ) {
        return "3";
      } else if (
        positionAssetName == "dooh" &&
        bidAmountType == "max"
      ) {
        return "250";
      }
      else {
        return "";
      }
    };
    const checkZipCodeEntered = (e) => {
      e?.preventDefault();
      if (watchAdPositionDesignCampaign?.zipCodes?.length == 0) {
        setShowErrorIsZipCodesNotEntered(true);
      } else {
        setShowErrorIsZipCodesNotEntered(false);
      }
    }
    useEffect(() => {
      if (
        bidAmountMin == undefined &&
        bidAmountMax == undefined &&
        campaignInfo?.position?.designCampaign[positionAssetName]?.bidType
      ) {
        handleBidAmount(
          positionAssetName,
          campaignInfo?.position?.designCampaign[positionAssetName]?.bidType
        );
      }
    }, []);
    const subTypeOptions = positionAssetName === "ctv" ? [
      { _id: '1', value: 'DEFAULT', label: 'DEFAULT' }
    ] : [
      { _id: '1', value: 'STATIC', label: 'STATIC' },
      { _id: '2', value: 'VIDEO', label: 'VIDEO' },
    ];
    const defaultSubType = positionAssetName === "dooh" ? 'STATIC' : 'DEFAULT';
    const [selectedSubType, setSelectedSubType] = useState(defaultSubType);
    const handleSubTypeChange = (e) => {
      setSelectedSubType(e);
      onSelectedTypeChange(e);
    };
    return (
      <Row className="my-3">
        <Col md={6}>
          <Row>
            <Form.Group as={Col} md="12" className="text-left">
              <InputField
                control={control}
                type="text"
                name={`position.designCampaign[${positionAssetName}][${adTitle}]`}
                placeholder="Ad Title"
                haveMarginVertical={false}
                color="transparent"
                varaint="borderBottom"
                customClass="addFontSizeForDesignCampaigJobTitlenAccToXD"
              />
            </Form.Group>
            <Form.Group as={Col} md="12" className="text-left">
              <TextareaField
                control={control}
                name={`position.designCampaign[${positionAssetName}][${adDescription}]`}
                placeholder="Ad Description"
                haveMarginVertical={false}
                customClass="addFontSizeForDesignCampaignAccToXD"
                variant="borderBottom"
              />
            </Form.Group>
            <div className="selecter">
              <Form.Group as={Col} md="12" className="text-left f20">
                <SelectOne
                  value={selectedBidType}
                  placeholder="Select Bid Type"
                  options={optionsForCampaignBidType()}
                  onChange={(e: any) => {
                    setSelectedBidType(e);
                    handleBidAmount(positionAssetName, e?.label);
                    setValue(
                      `position.designCampaign[${positionAssetName}].bidType`,
                      e?.label
                    );
                    clearErrors(
                      `position.designCampaign[${positionAssetName}].bidType`
                    );
                  }}
                  variant="bottomOutline"
                  customClasses="customSelector designCampaignBidType"
                />
                {errors?.position?.designCampaign[positionAssetName]?.bidType && (
                  <p className="c-secondary f16">Please select bid type</p>
                )}
              </Form.Group>
            </div>
            {selectedBidType !== null ? (
              <div className="">
                <Form.Group as={Col} md="12" className="text-left my-2 f20">
                  <div className="d-flex justify-content-between">
                    <label className="f16 graphik-reg">$ {bidAmountMin}</label>
                    <label className="f16 graphik-reg colors"> {`$  ${watchPositionDesignCampaign[positionAssetName]?.bidAmount}`}</label>
                    <label className="f16 graphik-reg">$ {bidAmountMax}</label>
                  </div>
                  <InputField
                    control={control}
                    type="range"
                    name={`position.designCampaign[${positionAssetName}].bidAmount`}
                    placeholder="Bid Amount"
                    min={calculateBidAmount(
                      `position.designCampaign[${positionAssetName}].bidType`,
                      positionAssetName,
                      "min"
                    )}
                    max={calculateBidAmount(
                      `position.designCampaign[${positionAssetName}].bidType`,
                      positionAssetName,
                      "max"
                    )}
                    customClass="custom-range"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="borderBottom"
                  />
                </Form.Group>
              </div>
            ) : null}
            <Form.Group
              as={Col}
              md="12"
              className="text-left"
              controlId={`budgetValidation`}
            >
              <InputField
                control={control}
                type="number"
                name={`position.designCampaign[${positionAssetName}].budget`}
                placeholder="Budget"
                haveMarginVertical={false}
                color="transparent"
                varaint="borderBottom"
                customClass="addFontSizeForDesignCampaignAccToXD"
                onBlur={(e) => checkTotalBudget(e)}
              />
              {showErrorIsBudgetNotMatches && (
                <span className="text-danger">
                  Minimum budget for {positionAssetName} ad is{" "}
                  {budgets[positionAssetName]}  min={bidAmountMin}
                  max={bidAmountMax}
                </span>
              )}
            </Form.Group>
            {positionAssetName == "dooh" || positionAssetName == "ctv" ? (
              <Form.Group as={Col} md="12" className="text-left f20">
                <SelectOne
                  value={selectedSubType}
                  placeholder="Select Sub Types"
                  variant="bottomOutline"
                  customClasses="customSelector designCampaignBidType "
                  options={subTypeOptions}
                  onChange={
                    (e: any) =>{ 
                      handleSubTypeChange(e)
                      setValue(
                        `position.designCampaign[${positionAssetName}].subType`,
                        e?.value
                      );
                    }
                  }
                />
                {errors?.position?.designCampaign[positionAssetName]?.subType && (
                  <p className="c-secondary f16">Sub Type</p>
                )}
              </Form.Group>
            ) : null}
            <Form.Group
              as={Col}
              md="12"
              className="text-left"
              controlId={`countryValidation`}
            >
              <InputField
                control={control}
                type="text"
                name={`position.designCampaign[${positionAssetName}].country`}
                placeholder="Country"
                haveMarginVertical={false}
                color="transparent"
                varaint="borderBottom"
                customClass="addFontSizeForDesignCampaignAccToXD"
              />
            </Form.Group>
            <Form.Group
              as={Col}
              md="12"
              className="text-left customTagStyleForDesignCampaign"
              controlId="requiredZipCodesValidation"
            >
              <Tags
                tags={watchAdPositionDesignCampaign?.zipCodes}
                handleAddition={(value) => {
                  setValue(
                    `position.designCampaign[${positionAssetName}].zipCodes`,
                    value
                  );
                  clearErrors(
                    `position.designCampaign[${positionAssetName}].zipCodes`
                  );
                  setShowErrorIsZipCodesNotEntered(false);
                }}
                placeholder="Add Zip Codes+ (press enter to make a tag)"
                name="zipCodes"
                customInputClasses={"customTagInput"}
                customTagClasses={"customTags"}
                autofocus={false}
                onBlur={(e) => checkZipCodeEntered(e)}
              />
              {
                showErrorIsZipCodesNotEntered && (
                  <p className="c-secondary f16">Please enter zip codes</p>
                )
              }
            </Form.Group>
            <Form.Group
              as={Col}
              md="12"
              className="text-left"
              controlId={`${adTitle}Validation`}
            >
              <InputField
                control={control}
                type="url"
                name={`position.designCampaign[${positionAssetName}].url`}
                placeholder="Url"
                haveMarginVertical={false}
                color="transparent"
                varaint="borderBottom"
                customClass="addFontSizeForDesignCampaignAccToXD"
              />
            </Form.Group>
            <Col md={12} className="text-right adjustTheButtonInTheEnd">
              <Button
                variant="filled"
                color="primary"
                size="medium"
                type="button"
                iconLocation="before"
                icon={<IconButton icon={<RiUploadCloud2Line className="own-icon" style={{ color: "white" }} />} content={acceptedResolution} tooltipPlacement="top" iconFontSize="f20" className="m-0" />}
                label="Upload File"
                customClasses="designCampaignUploadFileBtn"

                onClick={(e) => {
                  e?.preventDefault();
                  infoFileRef.current.click();
                }}
              />
            </Col>
          </Row>
        </Col>
        <Col md={6}>
          <div className="position_native_asideright_fileupload">
            {watchAdPositionDesignCampaign?.filePath && (
              <div className="adjustTheAlignmentOfCrossIconAndAttachment">
                <div className="delete-upload-icon">
                  <RiCloseCircleLine
                    onClick={() => {
                      setValue(
                        `position.designCampaign[${positionAssetName}].filePath`,
                        null
                      );
                      if (infoFileRef.current) {
                        infoFileRef.current.value = "";
                      }
                    }}
                  />
                </div>
                {recognizeAndRenderAttachedAssetInfo(acceptExtension)}
              </div>
            )}
            <input
              type="file"
              ref={infoFileRef}
              onChange={(e) => {
                uploadAssets(e, positionAssetName);
              }}
              className="d-none"
              accept={acceptExtension}
            />
            {!watchAdPositionDesignCampaign?.filePath && (
              <div
                onClick={(e) => {
                  e?.preventDefault();
                  infoFileRef.current.click();
                }}
                className="UploadFilesAreaForDesignCampaign"
              >
                <div className="uploadIcon d-flex justify-content-center">
                  <IconButton icon={<RiUploadCloud2Line className="own-icon" />} content={acceptedResolution} tooltipPlacement="bottom" iconFontSize="f30" />
                </div>
                <Heading
                  label="Upload Files"
                  variant="heading4"
                  className="c-primary graphik-reg mt-2"
                />
              </div>
            )}
          </div>

          {/* <span>{acceptedResolution}</span> */}
        </Col>
      </Row>
    );
  };

export default PositionAssetInfo;
