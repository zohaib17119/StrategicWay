import React, { lazy, useState } from "react";
import { Form, Row, Col, Tab, Tabs } from "react-bootstrap";
import { toast } from "react-toastify";
import { MdCheck } from "react-icons/md";       // Material Design
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const LocationField = lazy(
  () => import("src/components/common/Form/LocationField")
);
import { ILocation } from "src/types/global";
// Images
import Heading from 'src/components/common/Heading';
import Tags from "src/components/Tags";
const position = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/campaign/go-circle.svg";
import PositionAssetInfo from "./PositionAssetInfo";
import global from "src/global.module.scss";
import Styles from "../../CreateCampaign/styles.module.scss";
import "./styles.css";
import TextareaField from "src/components/common/Form/TextareaField";


const nativeAdImageWidth = {
  600: 600,
  800: 800,
  1200: 1200,
};
const nativeAdImageHeight = {
  600: 600,
  627: 627,
};
// 320x50, 728x90, 160x600, 300x250, 300x600, 970x250, 320x480, 480x320, 768x1024, 1024x768, 300x50, 320x100, 970x90, 300x100
const displayAdImageWidth = {
  160: 160,
  300: 300,
  320: 320,
  480: 480,
  728: 728,
  768: 768,
  970: 970,
  1024: 1024,
};
const displayAdImageHeight = {
  50: 50,
  90: 90,
  250: 250,
  320: 320,
  480: 480,
  600: 600,
  768: 768,
  1024: 1024,
};
const nativeAdImageAdjustment = {
  "600x600": "600x600",
  "800x600": "800x600",
  "1200x627": "1200x627",
};
const displayAdImageAdjustment = {
  "320x480": "320x480",
  "480x320": "480x320",
  "768x1024": "768x1024",
  "1024x768": "1024x768",
  "300x250": "300x250",
  "320x50": "320x50",
  "728x90": "728x90",
  "300x600": "300x600",
  "160x600": "160x600",
  "970x250": "970x250",
};
const Position: React.FC<{
  control: any;
  watch: any;
  register: any;
  setValue: any;
  reset: any;
  errors: any;
  clearErrors: any;
  watchPlanCampaign: any;
  watchPositionDesignCampaign: any;
  saveTotalBudget: any;
  campaignInfo: any;
  setCampaignInfo: any;
  planStepper: any;
  setPlanStepper: any;
  selectedBidType: any;
  setSelectedBidType: any;
  bidAmountMin: any;
  bidAmountMax: any;
  handleBidAmount: any;
  infoForDisableTabs?: string;
  availableCampaignAdType?: any;
  selectedVoice?: any;
  handleVoiceChange?: any;
  selectedLanguage?: any;
  handleLanguageChange?: any;
  selectedRecipientList?: any;
  handleRecipientList?: any;

}> = ({
  control,
  watch,
  register,
  setValue,
  reset,
  errors,
  clearErrors,
  watchPositionDesignCampaign,
  saveTotalBudget,
  campaignInfo,
  planStepper,
  setPlanStepper,
  infoForDisableTabs,
  availableCampaignAdType,

}) => {
   
    const watchAdPositionDesignInfo = watch(`position.designCampaign.info`);
    const [tabIndex, setTabIndex] = useState("info");
    const [location, setLocation] = useState<ILocation>(
      watchAdPositionDesignInfo?.jobLocation
        ? {
          type: "Point",
          coordinates: [0, 0],
          formattedAddress: watchAdPositionDesignInfo?.jobLocation,
          street: "",
          zipcode: "",
          city: "",
          state: "",
          country: "",
        }
        : {
          type: "Point",
          coordinates: [0, 0],
          formattedAddress: "",
          street: "",
          zipcode: "",
          city: "",
          state: "",
          country: "",
        }
    );
    const eventKey = tabIndex;
    const isDOOH = eventKey === "dooh"; 
    const [selectedType, setSelectedType] = useState( isDOOH ? 'STATIC' : "DEFAULT");
    
    const imageHandler = (files, saveForType) => {
      saveStatusOfStepper();
      const selectedFile = files?.target?.files[0];
      if (selectedFile) {
        if (saveForType == "native") {
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result;
            if (typeof result === "string") {
              const img = new Image();
              img.onload = () => {
                const width = img.width;
                const height = img.height;
                if (
                  width === nativeAdImageWidth[width] &&
                  height === nativeAdImageHeight[height] &&
                  nativeAdImageAdjustment[`${width}x${height}`]
                ) {
                  // Image dimensions match the required size (300x480)
                  // Proceed with uploading the image
                  // You can call your upload API function here
                  setValue(
                    "position.designCampaign.native.filePath",
                    selectedFile
                  );
                  toast.success("Image uploaded successfully!");
                } else {
                  toast.error("Please upload image in the mentioned dimension");
                }
              };
              img.src = result;
            } else {
              console.log("Image dimensions must be 300x480.");
            } 
          };
          reader.readAsDataURL(selectedFile);
        } else if (saveForType == "display") {
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result;
            if (typeof result === "string") {
              const img = new Image();
              img.onload = () => {
                const width = img.width;
                const height = img.height;
                if (
                  width === displayAdImageWidth[width] &&
                  height === displayAdImageHeight[height] &&
                  displayAdImageAdjustment[`${width}x${height}`]
                ) {
                  // Image dimensions match the required size (300x480)
                  // Proceed with uploading the image
                  // You can call your upload API function here
                  setValue(
                    "position.designCampaign.display.filePath",
                    selectedFile
                  );
                  toast.success("Image uploaded successfully!");
                } else {
                  toast.error("Please upload image in the mentioned dimension");
                }
              };
              img.src = result;
            } 
          };
          reader.readAsDataURL(selectedFile);
        } else if (saveForType == "video") {
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result;
            if (result && typeof result !== "string") {
              // Handle ArrayBuffer case if necessary
              const videoBlob = new Blob([result], { type: selectedFile.type });
              const videoUrl = URL.createObjectURL(videoBlob);
              const video = document.createElement("video");
              video.src = videoUrl;

              video.onloadedmetadata = () => {
                const duration = video.duration; // Video duration in seconds
                const fileSizeInBytes = selectedFile.size;
                const fileSizeInKB = fileSizeInBytes / 1024; // Convert bytes to KB
                const fileSizeInMB = Math.ceil(fileSizeInKB / 1024); // Convert KB to MB
                if (duration <= 300 && fileSizeInMB <= 150) {
                  // Video duration is less than or equal to 1 minute (60 seconds)
                  // Proceed with uploading the video
                  // You can call your upload API function here
                  setValue(
                    "position.designCampaign.video.filePath",
                    selectedFile
                  );
                  toast.success("Video uploaded successfully!");
                } else {
                  toast.error(
                    "Video duration must be less than 15 minute and 150MB."
                  );
                }

                URL.revokeObjectURL(videoUrl); // Clean up the object URL
              };
            }
          };
          reader.readAsArrayBuffer(selectedFile);
        }
        else if (saveForType == "ctv") {
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result;
            if (result && typeof result !== "string") {
              // Handle ArrayBuffer case if necessary
              const videoBlob = new Blob([result], { type: selectedFile.type });
              const videoUrl = URL.createObjectURL(videoBlob);
              const video = document.createElement("video");
              video.src = videoUrl;
        
              video.onloadedmetadata = () => {
                const duration = video.duration;
                const fileSizeInBytes = selectedFile.size;
                const fileSizeInKB = fileSizeInBytes / 1024;
                const fileSizeInMB = fileSizeInKB / 1024;
                const fileSizeInGB = fileSizeInMB / 1024;
                const width = video.videoWidth;
                const height = video.videoHeight;
                const aspectRatio = width / height;
                const validAspectRatios = [16 / 9, 4 / 3];
        
                if (
                  duration <= 120 &&
                  fileSizeInGB <= 2 &&
                  width >= 1280 &&
                  height >= 720 &&
                  validAspectRatios.includes(aspectRatio)
                ) {
                  setValue("position.designCampaign.ctv.filePath", selectedFile);
                  toast.success("Video uploaded successfully!");
                } else {
                  toast.error(
                    "Video duration must be less than or equal to 2 minutes, file size must be less than or equal to 2GB, dimensions must be at least 1280x720, and aspect ratio must be 16:9 or 4:3."
                  );
                }
                URL.revokeObjectURL(videoUrl);
              };
            }
          };
          reader.readAsArrayBuffer(selectedFile);
        }
        else if (saveForType == "dooh") {
          if (selectedType === "VIDEO") {
            const reader = new FileReader();
            reader.onloadend = () => {
              const result = reader.result;
              if (result && typeof result !== "string") {
                // Handle ArrayBuffer case if necessary
                const videoBlob = new Blob([result], { type: selectedFile.type });
                const videoUrl = URL.createObjectURL(videoBlob);
                const video = document.createElement("video");
                video.src = videoUrl;
        
                video.onloadedmetadata = () => {
                  const duration = video.duration; // Video duration in seconds
                  const fileSizeInBytes = selectedFile.size;
                  const fileSizeInKB = fileSizeInBytes / 1024; // Convert bytes to KB
                  const fileSizeInMB = fileSizeInKB / 1024; // Convert KB to MB
                  if (duration <= 60 && fileSizeInMB <= 50) {
                    // and file size is less than or equal to 50MB
                    // Proceed with uploading the video
                    // You can call your upload API function here
                    setValue(
                      "position.designCampaign.dooh.filePath",
                      selectedFile
                    );
                    toast.success("Video uploaded successfully!");
                  } else {
                    toast.error(
                      "Video duration must be less than or equal to 1 minute and file size must be less than or equal to 50MB."
                    );
                  }
        
                  URL.revokeObjectURL(videoUrl); // Clean up the object URL
                };
              }
            };
            reader.readAsArrayBuffer(selectedFile);
          } else if (selectedType === "STATIC") {
            const reader = new FileReader();
            reader.onloadend = () => {
              const result = reader.result;
              if (typeof result === "string") {
                const img = new Image();
                img.onload = () => {
                  const width = img.width;
                  const height = img.height;
                  if (width < 12000 && height < 12000) {
                    
                      // Image dimensions match the required size (300x480)
                      // Proceed with uploading the image
                      // You can call your upload API function here
                      setValue(
                        "position.designCampaign.dooh.filePath",
                        selectedFile
                      );
                      toast.success("Image uploaded successfully!");
                    
                  } else {
                    toast.error("Image dimensions must be less than 12000x12000.");
                  }
                };
                img.src = result;
              } 
            };
            reader.readAsDataURL(selectedFile);
          }
        }
        else if (saveForType == "audio") {
          const audio = new Audio();
          audio.src = URL.createObjectURL(selectedFile);

          audio.onloadedmetadata = () => {
            // Check audio duration (in seconds)
            const durationInSeconds = audio.duration;
            const fileSizeInBytes = selectedFile.size;
            const fileSizeInKB = fileSizeInBytes / 1024; // Convert bytes to KB
            const fileSizeInMB = Math.ceil(fileSizeInKB / 1024); // Convert KB to MB

            if (durationInSeconds > 60 && fileSizeInMB <= 150) {
              toast.error(
                "Audio duration should not exceed 1 minute and size should be less than 500MB."
              );
              return null;
            } else {
              setValue("position.designCampaign.audio.filePath", selectedFile);
            }
          };
        }
      }
    };
    const saveStatusOfStepper = () => {
      if (!planStepper?.position?.designCampaignCheck) {
        setPlanStepper((previousPlanStepperInfo) => ({
          ...previousPlanStepperInfo,
          position: {
            ...previousPlanStepperInfo?.position,
            designCampaignCheck: true,
          },
        }));
      }
    };

     
    const handleSelectedTypeChange = (type) => {
      setSelectedType(type?.value);
    };
    return (
      <>
        <div className="crt_cmpgn_plan__">
          <div className={`${Styles.headingWithImg} ${global.dflexCenter}`}>
            <div className={global.roundImg55}>
              <img
                loading="lazy"
                src={position}
                alt="headingImg"
                className={global.fullImg}
              />
            </div>
            <div>
              <Heading
                label="Position"
                variant="heading2"
                customClasses="graphik-semibold"
              />
            </div>
          </div>

          {/* ==================CampaignGoal=========================== */}
          <div className="Position_crt_cmgn">
            <div className="campaign_goal_check_pr">
              <div className="campaign_goal_check_possess_ch">
                {planStepper?.position?.designCampaignCheck ? (
                  <div
                    className="campaign_goal_check_alter campaign_design_check_alter"
                    style={{ marginTop: "25px" }}
                  >
                    <MdCheck className="cmpgn_check_icon_alter" />
                  </div>
                ) : (
                  <div
                    className="campaign_goal_check campaign_design_check"
                    style={{ marginTop: "25px" }}
                  >
                    <MdCheck className="cmpgn_check_icon" />
                  </div>
                )}
              </div>
            </div>

            <div className="position_h3_pr" id="DesignCampaign">
              <div style={{ height: "30px" }}></div>
              <div className="campaign_h3">
                <h4 className="f26">Design campaign</h4>
              </div>
              <div className="position_tabs">
                <Tabs
                  activeKey={tabIndex}
                  onSelect={(k) => setTabIndex(k)}
                  className="campaign_position_tabs_header"
                >
                  <Tab eventKey="info" title="INFO">
                    <Row className="my-3">
                      <Form.Group as={Col} md="12" className="text-left">
                        <InputField
                          control={control}
                          type="text"
                          name="position.designCampaign.info.jobTitle"
                          placeholder="Job Title"
                          haveMarginVertical={false}
                          color="transparent"
                          varaint="borderBottom"
                          customClass="addFontSizeForDesignCampaigJobTitlenAccToXD"
                        />
                      </Form.Group>
                      <Form.Group as={Col} md="12" className="text-left">
                        <TextareaField
                          control={control}
                          name="position.designCampaign.info.jobDescription"
                          placeholder="Job Description"
                          haveMarginVertical={false}
                          customClass="addFontSizeForDesignCampaignAccToXD"
                          variant="borderBottom"
                        />
                      </Form.Group>
                      <Form.Group as={Col} md="12" className="text-left">
                        <LocationField
                          placeholder="Job Location"
                          showLabel={false}
                          haveMarginVertical={false}
                          locationObj={location}
                          variant="borderBottom"
                          customClass="addFontSizeForDesignCampaignAccToXD"
                          setLocationObj={(place) => {
                            setValue(
                              "position.designCampaign.info.jobLocation",
                              place?.formattedAddress
                            );
                            setLocation(place);
                            clearErrors(
                              "position.designCampaign.info.jobLocation"
                            );
                          }}
                        />
                        {errors?.position?.designCampaign?.info?.jobLocation && (
                          <p className="c-secondary f16">
                            {
                              errors?.position?.designCampaign?.info?.jobLocation
                                ?.message
                            }
                          </p>
                        )}
                      </Form.Group>
                      <Col md={12}>
                        <Row>
                          <Form.Group as={Col} md="6" className="text-left">
                            <InputField
                              control={control}
                              type="text"
                              name="position.designCampaign.info.employmentType"
                              placeholder="Employment Type"
                              haveMarginVertical={false}
                              color="transparent"
                              varaint="borderBottom"
                              customClass="addFontSizeForDesignCampaignAccToXD"
                            />
                          </Form.Group>
                          <Form.Group
                            as={Col}
                            md="6"
                            className="text-left customTagStyleForDesignCampaign"
                          >
                            <Tags
                              tags={watchAdPositionDesignInfo?.jobFunction}
                              handleAddition={(value) => {
                                setValue(
                                  "position.designCampaign.info.jobFunction",
                                  value
                                );
                                clearErrors(
                                  "position.designCampaign.info.jobFunction"
                                );
                              }}
                              name="jobFunctions"
                              placeholder="Add Job Functions (press enter to make a tag)"
                              customInputClasses={"customTagInput"}
                              customTagClasses={"customTags"}
                              autofocus={false}
                            />
                            {errors?.position?.designCampaign?.info
                              ?.jobFunction && (
                                <p className="c-secondary f16">
                                  Please enter job functions
                                </p>
                              )}
                          </Form.Group>
                        </Row>
                      </Col>
                      <Col md={12}>
                        <Row>
                          <Form.Group as={Col} md="6" className="text-left">
                            <InputField
                              control={control}
                              type="text"
                              name="position.designCampaign.info.jobLevel"
                              placeholder="Job Level"
                              haveMarginVertical={false}
                              color="transparent"
                              varaint="borderBottom"
                              customClass="addFontSizeForDesignCampaignAccToXD"
                            />
                          </Form.Group>
                          <Form.Group
                            as={Col}
                            md="6"
                            className="text-left customTagStyleForDesignCampaign"
                          >
                            <Tags
                              tags={watchAdPositionDesignInfo?.companyIndustry}
                              handleAddition={(value) => {
                                setValue(
                                  "position.designCampaign.info.companyIndustry",
                                  value
                                );
                                clearErrors(
                                  "position.designCampaign.info.companyIndustry"
                                );
                              }}
                              placeholder="Add Company Industry (press enter to make a tag)"
                              name="companyIndustry"
                              customInputClasses={"customTagInput"}
                              customTagClasses={"customTags"}
                              autofocus={false}
                            />
                            {errors?.position?.designCampaign?.info
                              ?.companyIndustry && (
                                <p className="c-secondary f16">
                                  Please enter company industry
                                </p>
                              )}
                          </Form.Group>
                        </Row>
                      </Col>
                      <Form.Group
                        as={Col}
                        md="12"
                        className="text-left customTagStyleForDesignCampaign customTagsForSkills"
                      >
                        <Tags
                          tags={watchAdPositionDesignInfo?.addRequiredSkills}
                          handleAddition={(value) => {
                            setValue(
                              "position.designCampaign.info.addRequiredSkills",
                              value
                            );
                            clearErrors(
                              "position.designCampaign.info.addRequiredSkills"
                            );
                          }}
                          placeholder="Add Required Skills+ (press enter to make a tag)"
                          name="addRequiredSkills"
                          customInputClasses={"customTagInput"}
                          customTagClasses={"customTags"}
                          autofocus={false}
                        />
                        {errors?.position?.designCampaign?.info
                          ?.addRequiredSkills && (
                            <p className="c-secondary f16">
                              Please enter required skills
                            </p>
                          )}
                      </Form.Group>
                    </Row>
                  </Tab>
                  <Tab eventKey="native" title="NATIVE" disabled={infoForDisableTabs == 'native' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'native')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"adTitle"}
                      adDescription={"adDescription"}
                      url={"url"}
                      positionAssetName={"native"}
                      acceptExtension={"image/jpg"}
                      acceptedResolution={
                        "Please upload a image of the following dimensions: 600x600, 800x600, 1200x627"
                      }
                    />
                  </Tab>
                  <Tab eventKey="display" title="DISPLAY" disabled={infoForDisableTabs == 'display' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'display')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"adTitle"}
                      adDescription={"adDescription"}
                      url={"url"}
                      positionAssetName={"display"}
                      acceptExtension={"image/jpg"}
                      acceptedResolution={
                        "Please upload a image of the following dimensions: 320x480, 480x320, 768x1024, 1024x768, 300x250, 320x50, 728x90, 300x600, 160x600, 970x250"
                      }
                    />
                  </Tab>
                  <Tab eventKey="video" title="VIDEO" disabled={infoForDisableTabs == 'video' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'video')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"videoTitle"}
                      adDescription={"videoDescription"}
                      url={"url"}
                      positionAssetName={"video"}
                      acceptExtension={"video/mp4"}
                      acceptedResolution={
                        "Please upload a video less than 5 min and 150MB"
                      }
                    />
                  </Tab>
                  <Tab eventKey="audio" title="AUDIO" disabled={infoForDisableTabs == 'audio' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'audio')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"adTitle"}
                      adDescription={"adDescription"}
                      url={"url"}
                      positionAssetName={"audio"}
                      acceptExtension={"audio/mpeg"}
                      acceptedResolution={
                        "Please upload an audio less than 60 sec and 500MB"
                      }
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                    />
                  </Tab>
                  <Tab eventKey="ctv" title="CTV" disabled={infoForDisableTabs == 'ctv' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'ctv')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"adTitle"}
                      adDescription={"adDescription"}
                      url={"url"}
                      positionAssetName={"ctv"}
                      acceptExtension={"video/mp4"}
                      acceptedResolution={"Please upload a video less than 2 min and 2GB"}
                      onSelectedTypeChange={handleSelectedTypeChange}
                    />
                  </Tab>
                  <Tab eventKey="dooh" title="DOOH" disabled={infoForDisableTabs == 'dooh' ? false : !infoForDisableTabs ? false : availableCampaignAdType?.length && availableCampaignAdType?.filter((campaignType) => campaignType == 'dooh')?.length > 0 ? false : true}>
                    <PositionAssetInfo
                      control={control}
                      watch={watch}
                      register={register}
                      setValue={setValue}
                      reset={reset}
                      errors={errors}
                      clearErrors={clearErrors}
                      campaignInfo={campaignInfo}
                      watchPositionDesignCampaign={watchPositionDesignCampaign}
                      saveTotalBudget={saveTotalBudget}
                      uploadAssets={imageHandler}
                      adTitle={"adTitle"}
                      adDescription={"adDescription"}
                      url={"url"}
                      positionAssetName={"dooh"}
                      acceptExtension={selectedType === 'STATIC' ? 'image/jpg' : selectedType === 'VIDEO' ? 'video/mp4' : ''}
                      acceptedResolution={selectedType === 'STATIC' ? 'Please upload an image of less than 12000 x 12000' : selectedType === 'VIDEO' ? 'Please upload a video with a duration of 1 minute and less than 50MB' : 'Please upload an image of less than 12000 x 12000'}
                      onSelectedTypeChange={handleSelectedTypeChange}
                    />
                  </Tab>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

export default Position;
