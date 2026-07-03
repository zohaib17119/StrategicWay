import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Col, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import  cloneDeep from "lodash/cloneDeep";
import { useCampaign } from "src/hooks/form/useCampaign";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { ISelectOneOption } from "src/components/common/Form/SelectOne";
import { uploadToS3 } from "src/utils/s3";
import { saveCampaignScreenData } from "src/store/apps/campaign";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import Loading from "src/components/Loading";
import Plan from "../Components/Common/Plan";
import Position from "../Components/Common/Position";
import Possess from "../Components/Common/Possess";
import global from "../../../global.module.scss";
import Styles from "./styles.module.scss";
import "./CreateCampaign.css";
import Heading from 'src/components/common/Heading';
import WorkspaceParticipants from "src/components/WorkspaceParticipants";

import { MdOutlineArrowForwardIos } from "react-icons/md";


const CreateCampaign = () => {
  const {
    campaignAdd: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
    store: {
      status,
      campaignGoals
    },
    addNewCampaign,
    fetchCampaignGoals
  } = useCampaign(null);
  const {
    getWorkspacesForDropdown,
  } = useWorkspace();
  const dropdownWorkspaces = useAppSelector((state: RootState) => state.Workspace.dropdownWorkspaces);
  const store = useSelector((state: any) => state.campaign);
  const dispatch = useDispatch<AppDispatch>();
  const watchPlanCampaign = watch("plan");
  const watchPositionDesignCampaign = watch("position.designCampaign");
  const [plan, setPlan] = useState(true); // Cmapign Header
  const [position, setPosition] = useState(true);
  const [possess, setPossess] = useState(true); // Cmapign Header
  const [show, setShow] = useState(false);
  const [sortPossess, setSortPossess] = useState(true); // Cmapign Header
  const [sortPosition, setSortPosition] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] =
    useState<ISelectOneOption>();
  const [selectedVoice, setSelectedVoice] =
    useState<ISelectOneOption>();
  const [selectedLanguage, setSelectedLanguage] =
    useState<ISelectOneOption>();
  const [selectedRecipientList, setSelectedRecipientList] =
    useState<any[]>();
  const [loading, setLoading] = useState("idle");
  // Campaign Info
  const [campaignInfo, setCampaignInfo] = useState(
    store?.campaignInfo !== null ? store?.campaignInfo?.campaignDetail : null
  );
  const [campaignReviewAssetsInfo, setCampaignReviewAssetsInfo] = useState([]);

  // CheckBox For Complete Data Filling
  const [planStepper, setPlanStepper] = useState(
    store?.campaignInfo !== null
      ? store?.campaignInfo?.planStepper
      : {
        plan: {
          campaignNameCheck: false,
          campaignGoalCheck: false,
          campaignWorkspaceCheck: false,
          campaignAudienceCheck: false,
          campaignScheduleCheck: false,
          campaignBudgetCheck: true,
        },
        position: {
          designCampaignCheck: false,
        },
      }
  );
  const [selectedBidType, setSelectedBidType] = useState(null);
  const [bidAmountMin, setBidAmountMin] = useState(0);
  const [bidAmountMax, setBidAmountMax] = useState(0);

  const planHandler = () => {
    if (plan === true) {
      setPlan(false);
      setPosition(true);
      setPossess(true);
    } else {
      setPlan(true);
    }
  };
  const positionHandling = () => {
    if (position === true) {
      setPosition(false);
      setPlan(true);
      setPossess(true);
    } else {
      setPosition(true);
    }
  };
  const possessHandler = () => {
    if (possess === true) {
      setPossess(false);
      setPlan(true);
      setPosition(true);
    } else {
      setPossess(true);
    }
  };
  const shortPlanHandler = (e) => {
    const id = document.getElementById("plan");
    if (id) {
      setShow(true);
      setSortPosition(false);
      setSortPossess(false);
    }
    if (show === true) {
      setShow(false);
    }
  };
  const shortPositionHandler = () => {
    const id = document.getElementById("position");
    if (id) {
      setSortPosition(true);
      setShow(false);
      setSortPossess(false);
    }
    if (sortPosition === true) {
      setSortPosition(false);
    }
  };
  const shortPossessHandler = () => {
    const id = document.getElementById("possess");
    if (id) {
      setSortPossess(true);
      setSortPosition(false);
      setShow(false);
    }
    if (sortPossess === true) {
      setSortPossess(false);
    }
  };
  const handleClickScroll = (name) => {
    const element = document.getElementById(name);
    if (element) {
      // 👇 Will scroll smoothly to the top of the next section
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const saveTotalBudget = () => {
    const nativeAdBudget = watchPositionDesignCampaign?.native?.budget
      ? Number(watchPositionDesignCampaign?.native?.budget)
      : 0;
    const displayAdBudget = watchPositionDesignCampaign?.display?.budget
      ? Number(watchPositionDesignCampaign?.display?.budget)
      : 0;
    const videoAdBudget = watchPositionDesignCampaign?.video?.budget
      ? Number(watchPositionDesignCampaign?.video?.budget)
      : 0;
    const audioAdBudget = watchPositionDesignCampaign?.audio?.budget
      ? Number(watchPositionDesignCampaign?.audio?.budget)
      : 0;
    const ctvAdBudget = watchPositionDesignCampaign?.ctv?.budget
      ? Number(watchPositionDesignCampaign?.ctv?.budget)
      : 0;
    const doohAdBudget = watchPositionDesignCampaign?.dooh?.budget
      ? Number(watchPositionDesignCampaign?.dooh?.budget)
      : 0;
    const totalBudget =
      nativeAdBudget + displayAdBudget + videoAdBudget + audioAdBudget + ctvAdBudget + doohAdBudget;
    setValue("plan.budget", totalBudget);
    if (!planStepper?.plan?.campaignBudgetCheck) {
      setPlanStepper((previousPlanStepperInfo) => ({
        ...previousPlanStepperInfo,
        plan: {
          ...previousPlanStepperInfo?.plan,
          campaignBudgetCheck: true,
        },
      }));
    }
  };
  const allocateWorkspaceDropdownInfo = () => {
    if (store?.campaignInfo?.campaignDetail) {
      const currentSelectedWorkspace = dropdownWorkspaces?.filter(
        (workspace, index) =>
          workspace?._id == store?.campaignInfo?.campaignDetail?.plan?.workspace
      );
      if (currentSelectedWorkspace?.length > 0) {
        setSelectedWorkspace(currentSelectedWorkspace[0]);
      }
    }
  };
  const submitCampaign = async (campaignData) => {
    const payload = cloneDeep(campaignData);
    const currentNativeAd = cloneDeep(
      payload?.position?.designCampaign?.native
    );
    delete currentNativeAd?.filePath;
    const currentDisplayAd = cloneDeep(
      payload?.position?.designCampaign?.display
    );
    delete currentDisplayAd?.filePath;
    const currentVideoAd = cloneDeep(
      payload?.position?.designCampaign?.video
    );
    delete currentVideoAd?.filePath;
    const currentAudioAd = cloneDeep(
      payload?.position?.designCampaign?.audio
    );
    delete currentAudioAd?.filePath;

    const currentDoohAd = cloneDeep(
      payload?.position?.designCampaign?.dooh
    );
    delete currentDoohAd?.filePath;

    const currentCtvAd = cloneDeep(
      payload?.position?.designCampaign?.ctv
    );
    delete currentCtvAd?.filePath;
    
    const currentCallAd = cloneDeep(
      payload?.position?.designCampaign?.call
    );
    delete currentCallAd?.filePath;

    const checkAllValuesOfNativeAreFilled = areAllFieldsFilled(currentNativeAd);
    const checkAllValuesOfDisplayAreFilled =
      areAllFieldsFilled(currentDisplayAd);
    const checkAllValuesOfVideoAreFilled = areAllFieldsFilled(currentVideoAd);
    const checkAllValuesOfAudioAreFilled = areAllFieldsFilled(currentAudioAd);
    const checkAllValuesOfDoohAreFilled = areAllFieldsFilled(currentDoohAd);
    const checkAllValuesOfCtvAreFilled = areAllFieldsFilled(currentCtvAd);
    const checkAllValuesOfCallAreFilled = areAllFieldsFilled(currentCallAd);

    payload["isDeleted"] = false;
    let uploadedAssetForNative,
      uploadedAssetForDisplay,
      uploadedAssetForVideo,
      uploadedAssetForDooh,
      uploadedAssetForCtv,
      uploadedAssetForAudio = null;

    if (
      !checkAllValuesOfNativeAreFilled &&
      !checkAllValuesOfDisplayAreFilled &&
      !checkAllValuesOfVideoAreFilled &&
      !checkAllValuesOfDoohAreFilled &&
      !checkAllValuesOfCtvAreFilled &&
      !checkAllValuesOfCallAreFilled &&
      !checkAllValuesOfAudioAreFilled
    ) {
      return toast.error(
        "Please add info in at least one type of design campaign native, display, video, audio, call, ctv and dooh"
      );
    }
    if (!checkAllValuesOfNativeAreFilled) {
      delete payload?.position?.designCampaign?.native;
    }
    if (!checkAllValuesOfDisplayAreFilled) {
      delete payload?.position?.designCampaign?.display;
    }
    if (!checkAllValuesOfVideoAreFilled) {
      delete payload?.position?.designCampaign?.video;
    }
    if (!checkAllValuesOfAudioAreFilled) {
      delete payload?.position?.designCampaign?.audio;
    }
    if (!checkAllValuesOfDoohAreFilled) {
      delete payload?.position?.designCampaign?.dooh;
    }
    if (!checkAllValuesOfCtvAreFilled) {
      delete payload?.position?.designCampaign?.ctv;
    }
    if (!checkAllValuesOfCallAreFilled) {
      delete payload?.position?.designCampaign?.call;
    }

    if (payload["plan"]["audienceTargeting"]["interestSegmentIds"]) {
      let interestSegmentIds = [];
      let result = await payload["plan"]["audienceTargeting"][
        "interestSegmentIds"
      ]?.map((item, index) => {
        interestSegmentIds.push(item?.value);
      });
      await Promise.all(result);
      payload["plan"]["audienceTargeting"]["interestSegmentIds"] =
        interestSegmentIds;
    }

    if (payload["plan"]["audienceTargeting"]["demoSegmentIds"]) {
      let demoSegmentIds = [];
      let result = await payload["plan"]["audienceTargeting"][
        "demoSegmentIds"
      ]?.map((item, index) => {
        demoSegmentIds.push(item?.value);
      });
      await Promise.all(result);
      payload["plan"]["audienceTargeting"]["demoSegmentIds"] = demoSegmentIds;
    }
    delete payload["plan"]["audienceTargeting"]["useCustomAudience"];
    
    if (payload["position"]["designCampaign"]["info"]) {
      if (!payload["position"]["designCampaign"]["info"]["jobFunction"])
        return toast.error("Please add info in job function");
      if (!payload["position"]["designCampaign"]["info"]["companyIndustry"])
        return toast.error("Please add info in company industry");
      if (!payload["position"]["designCampaign"]["info"]["addRequiredSkills"])
        return toast.error("Please add info in add required skills");
      payload["position"]["designCampaign"]["info"]["jobFunction"] =
        payload["position"]["designCampaign"]["info"][
          "jobFunction"
        ]?.toString();
      payload["position"]["designCampaign"]["info"]["companyIndustry"] =
        payload["position"]["designCampaign"]["info"][
          "companyIndustry"
        ]?.toString();
      payload["position"]["designCampaign"]["info"]["addRequiredSkills"] =
        payload["position"]["designCampaign"]["info"][
          "addRequiredSkills"
        ]?.toString();
    }
    if (payload["position"]["designCampaign"]["native"]) {
      if (!payload?.position?.designCampaign?.native?.adTitle)
        return toast.error("Please insert ad title for native");
      if (!payload?.position?.designCampaign?.native?.adDescription)
        return toast.error("Please insert ad description for native");
      if (!payload?.position?.designCampaign?.native?.url)
        return toast.error("Please insert ad url for native");
      if (!payload?.position?.designCampaign?.native?.budget)
        return toast.error("Please insert ad budget for native");
      if (Number(payload?.position?.designCampaign?.native?.budget) < 300)
        return toast.error("Please add budget for native ads of at-least $300");
      if (!payload?.position?.designCampaign?.native?.zipCodes)
        return toast.error("Please zip codes for native");
      if (!payload?.position?.designCampaign?.native?.filePath)
        return toast.error("Please upload asset in native");
      let presentAssetPath =
        payload?.position?.designCampaign?.native?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForNative = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["native"]["filePath"] =
          uploadedAssetForNative;
      } else {
        toast.error("Please upload asset in native");
        return;
      }
    }
    if (payload["position"]["designCampaign"]["display"]) {
      if (!payload?.position?.designCampaign?.display?.adTitle)
        return toast.error("Please insert ad title for display");
      if (!payload?.position?.designCampaign?.display?.adDescription)
        return toast.error("Please insert ad description for display");
      if (!payload?.position?.designCampaign?.display?.url)
        return toast.error("Please insert ad url for display");
      if (!payload?.position?.designCampaign?.display?.budget)
        return toast.error("Please insert ad budget for display");
      if (!payload?.position?.designCampaign?.display?.zipCodes)
        return toast.error("Please zip codes for display");
      if (Number(payload?.position?.designCampaign?.display?.budget) < 300)
        return toast.error(
          "Please add budget for display ads of at-least $300"
        );
      if (!payload?.position?.designCampaign?.display?.filePath)
        return toast.error("Please upload asset in display");
      let presentAssetPath =
        payload?.position?.designCampaign?.display?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForDisplay = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["display"]["filePath"] =
          uploadedAssetForDisplay;
      } else {
        toast.error("Please upload asset in display");
        return;
      }
    }
    if (payload["position"]["designCampaign"]["video"]) {
      if (!payload?.position?.designCampaign?.video?.videoTitle)
        return toast.error("Please insert ad title for video");
      if (!payload?.position?.designCampaign?.video?.videoDescription)
        return toast.error("Please insert ad description for video");
      if (!payload?.position?.designCampaign?.video?.url)
        return toast.error("Please insert ad url for video");
      if (!payload?.position?.designCampaign?.video?.budget)
        return toast.error("Please insert ad budget for video");
      if (Number(payload?.position?.designCampaign?.video?.budget) < 300)
        return toast.error("Please add budget for video ads of at-least $300");
      if (!payload?.position?.designCampaign?.video?.zipCodes)
        return toast.error("Please zip codes for video");
      if (!payload?.position?.designCampaign?.video?.filePath)
        return toast.error("Please upload asset in video");
      let presentAssetPath = payload?.position?.designCampaign?.video?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForVideo = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["video"]["filePath"] =
          uploadedAssetForVideo;
      } else {
        toast.error("Please upload asset in video");
        return;
      }
    }
    if (payload["position"]["designCampaign"]["audio"]) {
      if (!payload?.position?.designCampaign?.audio?.adTitle)
        return toast.error("Please insert ad title for audio");
      if (!payload?.position?.designCampaign?.audio?.adDescription)
        return toast.error("Please insert ad description for audio");
      if (!payload?.position?.designCampaign?.audio?.url)
        return toast.error("Please insert ad url for audio");
      if (!payload?.position?.designCampaign?.audio?.budget)
        return toast.error("Please insert ad budget for audio");
      if (!payload?.position?.designCampaign?.audio?.zipCodes)
        return toast.error("Please zip codes for audio");
      if (Number(payload?.position?.designCampaign?.audio?.budget) < 500)
        return toast.error("Please add budget for audio ads of at-least $500");
      if (!payload?.position?.designCampaign?.audio?.filePath)
        return toast.error("Please upload asset in audio");
      let presentAssetPath = payload?.position?.designCampaign?.audio?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForAudio = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["audio"]["filePath"] =
          uploadedAssetForAudio;
      } else {
        toast.error("Please upload asset in audio");
        return;
      }
    }
    if (payload["position"]["designCampaign"]["ctv"]) {
      if (!payload?.position?.designCampaign?.ctv?.adTitle)
        return toast.error("Please insert ad title for ctv");
      if (!payload?.position?.designCampaign?.ctv?.adDescription)
        return toast.error("Please insert ad description for ctv");
      if (!payload?.position?.designCampaign?.ctv?.url)
        return toast.error("Please insert ad url for ctv");
      if (!payload?.position?.designCampaign?.ctv?.budget)
        return toast.error("Please insert ad budget for ctv");
      if (Number(payload?.position?.designCampaign?.ctv?.budget) < 340)
        return toast.error("Please add budget for ctv ads of at-least $300");
      if (!payload?.position?.designCampaign?.ctv?.zipCodes)
        return toast.error("Please zip codes for ctv");
      if (!payload?.position?.designCampaign?.ctv?.filePath)
        return toast.error("Please upload asset in ctv");
      let presentAssetPath = payload?.position?.designCampaign?.ctv?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForCtv = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["ctv"]["filePath"] =
          uploadedAssetForCtv;
      } else {
        toast.error("Please upload asset in ctv");
        return;
      }
      
    }
    if (payload["position"]["designCampaign"]["dooh"]) {
      if (!payload?.position?.designCampaign?.dooh?.adTitle)
        return toast.error("Please insert ad title for ctv");
      if (!payload?.position?.designCampaign?.dooh?.adDescription)
        return toast.error("Please insert ad description for ctv");
      if (!payload?.position?.designCampaign?.dooh?.url)
        return toast.error("Please insert ad url for ctv");
      if (!payload?.position?.designCampaign?.dooh?.budget)
        return toast.error("Please insert ad budget for ctv");
      if (Number(payload?.position?.designCampaign?.dooh?.budget) < 300)
        return toast.error("Please add budget for ctv ads of at-least $300");
      if (!payload?.position?.designCampaign?.dooh?.zipCodes)
        return toast.error("Please zip codes for ctv");
      if (!payload?.position?.designCampaign?.dooh?.filePath)
        return toast.error("Please upload asset in ctv");
      let presentAssetPath = payload?.position?.designCampaign?.dooh?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForDooh = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["dooh"]["filePath"] =
        uploadedAssetForDooh;
      } else {
        toast.error("Please upload asset in dooh");
        return;
      }
      
    }
    setLoading("idle");
    if (
      (uploadedAssetForNative && typeof uploadedAssetForNative == "string") ||
      (uploadedAssetForDisplay && typeof uploadedAssetForDisplay == "string") ||
      (uploadedAssetForVideo && typeof uploadedAssetForVideo == "string") ||
      (uploadedAssetForAudio && typeof uploadedAssetForAudio == "string") || 
      (uploadedAssetForCtv && typeof uploadedAssetForCtv == "string") ||
      (uploadedAssetForDooh && typeof uploadedAssetForDooh == "string")
    ) {
      payload["plan"]["schedule"]["startDate"] = formatDateToUtcISOString(payload?.plan?.schedule?.startDate);
      payload["plan"]["schedule"]["endDate"] = formatDateToUtcISOString(payload?.plan?.schedule?.endDate);
      if (payload?.position?.designCampaign?.call?.type !== 'outbound') {
        delete payload?.position?.designCampaign?.call?.recipientList;
      }
      addNewCampaign(payload);
      dispatch(saveCampaignScreenData(null));
    }
  };

  const handleBidAmount = (positionAssetName, bidType) => {
    if (positionAssetName == "native" && bidType == "CPC") {
      setValue("position.designCampaign.native.bidAmount", "0.4");
      setBidAmountMin(0.4);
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
    }
    else if (positionAssetName == "ctv" && bidType == "CPC") {
      setValue("position.designCampaign.ctv.bidAmount", "0.4");
      setBidAmountMin(0.4);
      setBidAmountMax(20);
    } else if (positionAssetName == "audio" && bidType == "CPM") {
      setValue("position.designCampaign.ctv.bidAmount", "10");
      setBidAmountMin(10);
      setBidAmountMax(90);
    }
    else if (positionAssetName == "ctv" && bidType == "CPC") {
      setValue("position.designCampaign.ctv.bidAmount", "80");
      setBidAmountMin(10);
      setBidAmountMax(150);
    } else if (positionAssetName == "ctv" && bidType == "CPM") {
      setValue("position.designCampaign.ctv.bidAmount", "80");
      setBidAmountMin(10);
      setBidAmountMax(150);
    }
    else if (positionAssetName == "dooh" && bidType == "CPC") {
      setValue("position.designCampaign.dooh.bidAmount", "130");
      setBidAmountMin(3);
      setBidAmountMax(250);
    } else if (positionAssetName == "dooh" && bidType == "CPM") {
      setValue("position.designCampaign.dooh.bidAmount", "130");
      setBidAmountMin(3);
      setBidAmountMax(250);
    }
  };

  const areAllFieldsFilled = (obj: Record<string, any>): boolean => {
    for (const key in obj) {
      if (Array.isArray(obj[key])) {
        // Check if array is empty
        if (obj[key].length === 0) {
          return false;
        }
      } else {
        // Check if value is empty string, null, or undefined
        if (!obj[key] && obj[key] !== 0) {
          return false;
        }
      }
    }
    return true; // All fields are filled
  };
  const formatDateToUtcISOString = (dateString) => {
    // Create a new Date object from the input date string
    const date = new Date(dateString);
  
    // Set the time to 23:59:59 UTC
    date.setUTCHours(23, 59, 59, 999);
  
    // Convert to ISO string
    const utcISOString = date.toISOString();
  
    return utcISOString;
  }
  useEffect(() => {
    getWorkspacesForDropdown();
    fetchCampaignGoals();
    allocateWorkspaceDropdownInfo();
  }, []);
  useEffect(() => {
    if (
      watchPlanCampaign?.campaignName !== "" &&
      !planStepper?.plan?.campaignNameCheck
    ) {
      setPlanStepper((previousPlanStepperInfo) => ({
        ...previousPlanStepperInfo,
        plan: {
          ...previousPlanStepperInfo?.plan,
          campaignNameCheck: true,
        },
      }));
    }
  }, [watchPlanCampaign]);

  return (
    <Loading
      loaded={status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass={"loaderContainerStyle"}
      loaderWrapperClass={"loaderWrapperStyle"}
    >
      <Row>
        {/* header */}
        <Row>
          <Col md={6}>
            <Heading label="Create Campaign" variant="heading1" />
          </Col>
          <Col md={6} className="iconSpaceOnTab">
            <WorkspaceParticipants />
          </Col>
        </Row>
        <Row>
          <Col md={9}>
            <div className="crt_cmgn_drp_dn_pr mx-0 mt-3">
              <div className="crt_cmgn_drp_dn_ch m-0">
                <div className="crt_cmgn_drp_plan m-0 justify-content-start" onClick={planHandler}>
                  <Heading
                    label="Plan"
                    variant="heading3"
                    color={plan ? "gray" : null}
                    customClasses="graphik-semibold"
                  />
                  <MdOutlineArrowForwardIos
                    style={{ transform: plan ? "rotate(0deg)" : "rotate(90deg)", transition: '0.4s ease-in-out', color: 'var(--primary)' }}
                  />
                </div>
                <div
                  className="crt_cmgn_drp_position justify-content-start"
                  onClick={positionHandling}
                >
                  <Heading
                    label="Position"
                    variant="heading3"
                    color={position ? "gray" : null}
                    customClasses="graphik-semibold"
                  />
                  <MdOutlineArrowForwardIos
                    style={{ transform: position ? "rotate(0deg)" : "rotate(90deg)", transition: '0.4s ease-in-out', color: 'var(--primary)' }}
                  />
                </div>
                <div className="crt_cmgn_drp_possess justify-content-start" onClick={possessHandler}>
                  <Heading
                    label="Possess"
                    variant="heading3"
                    color={possess ? "gray" : null}
                    customClasses="graphik-semibold"
                  />
                  <MdOutlineArrowForwardIos
                    style={{ transform: possess ? "rotate(0deg)" : "rotate(90deg)", transition: '0.4s ease-in-out', color: 'var(--primary)' }}
                  />
                </div>
              </div>
              <div className="_ppp_header">
                {plan ? null : (
                  <div
                    className="Drop_Dwn_cnten_plan"
                    id="plan"
                    onClick={shortPlanHandler}
                  >
                    <p>
                      <i className="plan_drpdn">
                        <span
                          className={"subHeadingText"}
                          onClick={() => handleClickScroll("campaigngoal")}
                        >
                          Campaign Goal &nbsp; &nbsp;
                        </span>
                        |
                        <span
                          className={"subHeadingText"}
                          onClick={() => handleClickScroll("audiencetargeting")}
                        >
                          {" "}
                          &nbsp; &nbsp; Audience targeting &nbsp; &nbsp;
                        </span>{" "}
                        |{" "}
                        <span
                          className={"subHeadingText"}
                          onClick={() => handleClickScroll("schedule")}
                        >
                          &nbsp; &nbsp; Schedule &nbsp; &nbsp;
                        </span>{" "}
                        |
                        <span
                          className={"subHeadingText"}
                          onClick={() => handleClickScroll("Budget")}
                        >
                          &nbsp; &nbsp; Budget &nbsp; &nbsp;
                        </span>{" "}
                      </i>
                    </p>
                  </div>
                )}
                {position ? null : (
                  <div
                    className="Drop_Dwn_cnten_position"
                    id="position"
                    onClick={shortPositionHandler}
                  >
                    <p>
                      <i>
                        {" "}
                        <span
                          className="subHeadingText"
                          onClick={() => handleClickScroll("DesignCampaign")}
                        >
                          {" "}
                          Design Campaign{" "}
                        </span>
                      </i>
                    </p>
                  </div>
                )}
                {possess ? null : (
                  <div
                    className="Drop_Dwn_cnten_possess"
                    id="possess"
                    onClick={shortPossessHandler}
                  >
                    <p>
                      <i>
                        <span
                          className="subHeadingText"
                          onClick={() => handleClickScroll("ReviewCampaign")}
                        >
                          {" "}
                          Review Campaign
                        </span>
                      </i>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12} lg={12}>
            <div
              className={`${Styles.strRightMain} ${Styles.maxHeight70} ${global.scrollbarNone}`}
            >
              <Form
                onSubmit={handleSubmit(
                  async (data) => await submitCampaign(data)
                )}
              >
                <Plan
                  control={control}
                  watch={watch}
                  register={register}
                  setValue={setValue}
                  reset={reset}
                  errors={errors}
                  clearErrors={clearErrors}
                  campaignInfo={campaignInfo}
                  workspaceList={dropdownWorkspaces}
                  goalList={campaignGoals}
                  selectedWorkspace={selectedWorkspace}
                  setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
                  selectedBidType={selectedBidType}
                  setSelectedBidType={(e) => setSelectedBidType(e)}
                  setCampaignInfo={setCampaignInfo}
                  planStepper={planStepper}
                  setPlanStepper={setPlanStepper}
                  editCampaignPreviewDetails={false}
                />
                <Position
                  control={control}
                  watch={watch}
                  register={register}
                  setValue={setValue}
                  reset={reset}
                  errors={errors}
                  clearErrors={clearErrors}
                  watchPlanCampaign={watchPlanCampaign}
                  watchPositionDesignCampaign={watchPositionDesignCampaign}
                  saveTotalBudget={saveTotalBudget}
                  campaignInfo={campaignInfo}
                  setCampaignInfo={setCampaignInfo}
                  selectedBidType={selectedBidType}
                  setSelectedBidType={(e) => setSelectedBidType(e)}
                  bidAmountMin={bidAmountMin}
                  bidAmountMax={bidAmountMax}
                  planStepper={planStepper}
                  setPlanStepper={setPlanStepper}
                  handleBidAmount={handleBidAmount}
                  selectedVoice={selectedVoice}
                  handleVoiceChange={(e)=> {
                    setValue("position.designCampaign.call.voice", {id: '1',
                      provider: 'stretegic',
                      accent: 'English',
                      name: 'Light',
                      gender: 'Male'});
                    clearErrors("position.designCampaign.call.voice");
                    setSelectedVoice(e);
                  }}
                  selectedLanguage={selectedLanguage}
                  handleLanguageChange={(e)=> {
                    setValue("position.designCampaign.call.language", e?._id);
                    clearErrors("position.designCampaign.call.language");
                    setSelectedLanguage(e);
                  }}
                  selectedRecipientList={selectedRecipientList}
                  handleRecipientList={(e)=> {
                    setValue("position.designCampaign.call.recipientList", e?.label);
                    clearErrors("position.designCampaign.call.recipientList");
                    setSelectedRecipientList(e);
                  }}
                />
                <Possess
                  campaignInfo={{
                    plan: {
                      ...watchPlanCampaign,
                    },
                    position: {
                      designCampaign: {
                        ...watchPositionDesignCampaign,
                      },
                    },
                  }}
                  storedCampaignInfo={campaignInfo}
                  planStepper={planStepper}
                  reviewCampaignAsset={campaignReviewAssetsInfo}
                  showPreviewDetails={false}
                />
              </Form>
            </div>
          </Col>
        </Row>
      </Row>
    </Loading>
  );
};

export default CreateCampaign;
