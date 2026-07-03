import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Button from 'src/components/common/Button'
import { useParams, useNavigate } from "react-router-dom";
import { Col, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import { AiOutlineDown, AiOutlineRight } from "react-icons/ai";
import values from "lodash/values"; // Specific import for values
import isEmpty from "lodash/isEmpty";
import cloneDeep from "lodash/cloneDeep";
import isEqual from "lodash/isEqual";
import { useCampaign } from "src/hooks/form/useCampaign";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { ISelectOneOption } from "src/components/common/Form/SelectOne";
import { uploadToS3 } from "src/utils/s3";
import { saveCampaignScreenData } from "src/store/apps/campaign";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import Loading from "src/components/Loading";
import Heading from 'src/components/common/Heading';
import Plan from "../Components/Common/Plan";
import Position from "../Components/Common/Position";
import Possess from "../Components/Common/Possess";
import global from "../../../global.module.scss";
import Styles from "./styles.module.scss";
import "./Editcampaign.css";
import { formatDateToUtcISOString } from "src/business/Campaign";
import { IoMdArrowBack } from "react-icons/io";
import WorkspaceParticipants from "src/components/WorkspaceParticipants";


const EditCampaign = ({ infoForDisableTabs, handleUndo }) => {
  const {
    campaignEdit: {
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
    updateCampaign,
    fetchCampaignGoals,
  } = useCampaign(null);
  const {
    getWorkspacesForDropdown,
  } = useWorkspace();
  const dropdownWorkspaces = useAppSelector((state: RootState) => state.Workspace.dropdownWorkspaces);
  const store = useSelector((state: any) => state.campaign);
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const watchPlanCampaign = watch("plan");
  const watchPositionDesignCampaign = watch("position.designCampaign");
  const [plan, setPlan] = useState(true); // Campaign Header
  const [position, setPosition] = useState(true);
  const [possess, setPossess] = useState(true); // Campaign Header
  const [show, setShow] = useState(false);
  const [sortPossess, setSortPossess] = useState(true); // Campaign Header
  const [sortPosition, setSortPosition] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] =
    useState<ISelectOneOption>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState("idle");
  // Campaign Info
  const [campaignInfo, setCampaignInfo] = useState(
    store?.campaignInfo !== null ? store?.campaignInfo?.campaignDetail : null
  );
  const [campaignReviewAssetsInfo, setCampaignReviewAssetsInfo] = useState([]);
  const [selectedBidType, setSelectedBidType] = useState(null);
  const [bidAmountMin, setBidAmountMin] = useState(0);
  const [bidAmountMax, setBidAmountMax] = useState(0);
  const [availableCampaignAdType, setAvailableCampaignAdType] = useState([]);
  const [selectedVoice, setSelectedVoice] =
    useState(campaignInfo?.position?.designCampaign?.call?.voice
      ? {
        value: campaignInfo?.position?.designCampaign?.call?.voice?.name,
        label: campaignInfo?.position?.designCampaign?.call?.voice?.name,
        title: campaignInfo?.position?.designCampaign?.call?.voice?.name,
      }
      : []);
  const [selectedLanguage, setSelectedLanguage] =
    useState(campaignInfo?.position?.designCampaign?.call?.language
      ? {
        value: campaignInfo?.position?.designCampaign?.call?.language,
        label: campaignInfo?.position?.designCampaign?.call?.language,
        title: campaignInfo?.position?.designCampaign?.call?.language,
      }
      : []);
  const [selectedRecipientList, setSelectedRecipientList] =
    useState(campaignInfo?.position?.designCampaign?.call?.recipientList
      ? {
        value: campaignInfo?.position?.designCampaign?.call?.recipientList,
        label: campaignInfo?.position?.designCampaign?.call?.recipientList,
        title: campaignInfo?.position?.designCampaign?.call?.recipientList,
      }
      : []);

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
  const allocateDropdownInfo = () => {
    if (store?.campaignInfo?.campaignDetail) {
      const currentSelectedWorkspace = dropdownWorkspaces?.filter(
        (workspace, index) =>
          workspace?._id == store?.campaignInfo?.campaignDetail?.plan?.workspace
      );
      if (currentSelectedWorkspace?.length > 0) {
        setSelectedWorkspace(currentSelectedWorkspace[0]);
      }
    }
    const currentBidType = campaignInfo?.plan?.bidType;
    const bidType = [{ _id: "1", title: currentBidType }];
    setSelectedBidType(bidType);
  };
  const allocateCampaignData = () => {
    const nativeAd = values(
      campaignInfo?.position?.designCampaign?.native
    ).every(isEmpty);
    const displayAd = values(
      campaignInfo?.position?.designCampaign?.display
    ).every(isEmpty);
    const videoAd = values(
      campaignInfo?.position?.designCampaign?.video
    ).every(isEmpty);
    const audioAd = values(
      campaignInfo?.position?.designCampaign?.audio
    ).every(isEmpty);
    const ctvAd = values(
      campaignInfo?.position?.designCampaign?.ctv
    ).every(isEmpty);
    const doohAd = values(
      campaignInfo?.position?.designCampaign?.dooh
    ).every(isEmpty);
    const cloneCampaignInfo = cloneDeep(campaignInfo);
    if (nativeAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.native;
    }
    if (displayAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.display;
    }
    if (videoAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.video;
    }
    if (audioAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.audio;
    }
    if (ctvAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.ctv;
    }
    if (doohAd) {
      delete cloneCampaignInfo?.position?.designCampaign?.dooh;
    }
    setCampaignInfo(cloneCampaignInfo);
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
  const submitCampaign = async (campaignData) => {
    const payload = cloneDeep(campaignData);
    const currentNativeAd = cloneDeep(
      payload?.position?.designCampaign?.native
    );
    delete currentNativeAd?.filePath;
    delete currentNativeAd?.reason;
    const currentDisplayAd = cloneDeep(
      payload?.position?.designCampaign?.display
    );
    delete currentDisplayAd?.filePath;
    delete currentDisplayAd?.reason;
    const currentVideoAd = cloneDeep(
      payload?.position?.designCampaign?.video
    );
    delete currentVideoAd?.filePath;
    delete currentVideoAd?.reason;
    const currentAudioAd = cloneDeep(
      payload?.position?.designCampaign?.audio
    );
    delete currentAudioAd?.filePath;
    delete currentAudioAd?.reason;

    const currentCtvAd = cloneDeep(
      payload?.position?.designCampaign?.ctv
    );
    delete currentCtvAd?.filePath;
    delete currentCtvAd?.reason;
    const currentDoohAd = cloneDeep(
      payload?.position?.designCampaign?.dooh
    );
    delete currentDoohAd?.filePath;
    delete currentDoohAd?.reason;
    const checkAllValuesOfNativeAreFilled = areAllFieldsFilled(currentNativeAd);
    const checkAllValuesOfDisplayAreFilled =
      areAllFieldsFilled(currentDisplayAd);
    const checkAllValuesOfVideoAreFilled = areAllFieldsFilled(currentVideoAd);
    const checkAllValuesOfAudioAreFilled = areAllFieldsFilled(currentAudioAd);
    const checkAllValuesOfCtvAreFilled = areAllFieldsFilled(currentCtvAd);
    const checkAllValuesOfDoohAreFilled = areAllFieldsFilled(currentDoohAd);

    let uploadedAssetForNative,
      uploadedAssetForDisplay,
      uploadedAssetForVideo,
      uploadedAssetForCtv,
      uploadedAssetForDooh,
      uploadedAssetForAudio = null;
    if (
      !checkAllValuesOfNativeAreFilled &&
      !checkAllValuesOfDisplayAreFilled &&
      !checkAllValuesOfVideoAreFilled &&
      !checkAllValuesOfAudioAreFilled &&
      !checkAllValuesOfCtvAreFilled &&
      !checkAllValuesOfDoohAreFilled
    ) {
      return toast.error(
        "Please add info in at least one type of design campaign native, display, video and audio"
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
    if (!checkAllValuesOfCtvAreFilled) {
      delete payload?.position?.designCampaign?.ctv;
    }
    if (!checkAllValuesOfDoohAreFilled) {
      delete payload?.position?.designCampaign?.dooh;
    }
    if (isEqual(payload, store?.campaignInfo?.campaignDetail))
      return toast.error("Please update some info of campaign");
    if (payload["plan"]["audienceTargeting"]["interestSegmentIds"]) {
      let interestSegmentIds = [];
      let result = await payload["plan"]["audienceTargeting"][
        "interestSegmentIds"
      ]?.map((item, index) => {
        interestSegmentIds.push(item?.value ? item?.value : item?._id);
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
        demoSegmentIds.push(item?.value ? item?.value : item?._id);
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
      let presentAssetPath =
        payload?.position?.designCampaign?.native?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForNative = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["native"]["filePath"] =
          uploadedAssetForNative;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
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
      let presentAssetPath =
        payload?.position?.designCampaign?.display?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForDisplay = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["display"]["filePath"] =
          uploadedAssetForDisplay;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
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
      let presentAssetPath = payload?.position?.designCampaign?.video?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForVideo = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["video"]["filePath"] =
          uploadedAssetForVideo;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
        toast.error("Please upload asset in video");
        return;
      }
    }
    // ctv 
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
        return toast.error("Please add budget for ctv ads of at-least $340");
      if (!payload?.position?.designCampaign?.ctv?.zipCodes)
        return toast.error("Please zip codes for ctv");
      let presentAssetPath = payload?.position?.designCampaign?.ctv?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForCtv = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["ctv"]["filePath"] =
          uploadedAssetForCtv;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
        toast.error("Please upload asset in ctv");
        return;
      }
    }
    // dooh
    if (payload["position"]["designCampaign"]["dooh"]) {
      if (!payload?.position?.designCampaign?.dooh?.adTitle)
        return toast.error("Please insert ad title for dooh");
      if (!payload?.position?.designCampaign?.dooh?.adDescription)
        return toast.error("Please insert ad description for dooh");
      if (!payload?.position?.designCampaign?.dooh?.url)
        return toast.error("Please insert ad url for dooh");
      if (!payload?.position?.designCampaign?.dooh?.budget)
        return toast.error("Please insert ad budget for dooh");
      if (Number(payload?.position?.designCampaign?.dooh?.budget) < 300)
        return toast.error("Please add budget for dooh ads of at-least $300");
      if (!payload?.position?.designCampaign?.dooh?.zipCodes)
        return toast.error("Please zip codes for dooh");
      let presentAssetPath = payload?.position?.designCampaign?.dooh?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForDooh = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["dooh"]["filePath"] =
          uploadedAssetForDooh;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
        toast.error("Please upload asset in dooh");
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
      let presentAssetPath = payload?.position?.designCampaign?.audio?.filePath;
      if (typeof presentAssetPath === "object" && presentAssetPath !== null) {
        setLoading("pending");
        uploadedAssetForAudio = await uploadToS3(presentAssetPath).then(
          (res) => res.data.source
        );
        payload["position"]["designCampaign"]["audio"]["filePath"] =
          uploadedAssetForAudio;
      } else if (
        typeof presentAssetPath !== "object" &&
        typeof presentAssetPath !== "string"
      ) {
        toast.error("Please upload asset in audio");
        return;
      }
    }
    payload["isDeleted"] = false;
    setLoading("idle");
    if (
      (uploadedAssetForNative && typeof uploadedAssetForNative == "string") ||
      (uploadedAssetForDisplay && typeof uploadedAssetForDisplay == "string") ||
      (uploadedAssetForVideo && typeof uploadedAssetForVideo == "string") ||
      (uploadedAssetForAudio && typeof uploadedAssetForAudio == "string") ||
      (uploadedAssetForCtv && typeof uploadedAssetForCtv == "string") ||
      (uploadedAssetForDooh && typeof uploadedAssetForDooh == "string") ||
      (payload?.position?.designCampaign?.native?.filePath &&
        typeof payload?.position?.designCampaign?.native?.filePath ==
        "string") ||
      (payload?.position?.designCampaign?.display?.filePath &&
        typeof payload?.position?.designCampaign?.display?.filePath ==
        "string") ||
      (payload?.position?.designCampaign?.video?.filePath &&
        typeof payload?.position?.designCampaign?.video?.filePath ==
        "string") ||
      (payload?.position?.designCampaign?.audio?.filePath &&
        typeof payload?.position?.designCampaign?.audio?.filePath == "string")
      ||
      (payload?.position?.designCampaign?.ctv?.filePath &&
        typeof payload?.position?.designCampaign?.ctv?.filePath == "string")
      ||
      (payload?.position?.designCampaign?.dooh?.filePath &&
        typeof payload?.position?.designCampaign?.dooh?.filePath == "string")
    ) {
      payload["plan"]["schedule"]["startDate"] = formatDateToUtcISOString(
        payload?.plan?.schedule?.startDate
      );
      payload["plan"]["schedule"]["endDate"] = formatDateToUtcISOString(
        payload?.plan?.schedule?.endDate
      );

      if (payload?.position?.designCampaign?.call?.type !== 'outbound') {
        if (payload?.position?.designCampaign?.call?.recipientList) {
          delete payload?.position?.designCampaign?.call?.recipientList;
        }
      }
      const apiPayload = {
        data: payload,
        id: params?.id,
      };
      updateCampaign(apiPayload);
      dispatch(saveCampaignScreenData(null));
    }
  };
  const handleBidAmount = (positionAssetName) => {
    if (positionAssetName == "native" && selectedBidType?.title == "CPC") {
      setBidAmountMin(0.4);
      setBidAmountMax(20);
    } else if (
      positionAssetName == "native" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(3);
      setBidAmountMax(90);
    } else if (
      positionAssetName == "display" &&
      selectedBidType?.title == "CPC"
    ) {
      setBidAmountMin(0.8);
      setBidAmountMax(25);
    } else if (
      positionAssetName == "display" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(3);
      setBidAmountMax(500);
    } else if (
      positionAssetName == "video" &&
      selectedBidType?.title == "CPC"
    ) {
      setBidAmountMin(0.02);
      setBidAmountMax(0.2);
    } else if (
      positionAssetName == "video" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(10);
      setBidAmountMax(100);
    } else if (
      positionAssetName == "audio" &&
      selectedBidType?.title == "CPC"
    ) {
      setBidAmountMin(0.4);
      setBidAmountMax(20);
    } else if (
      positionAssetName == "audio" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(10);
      setBidAmountMax(90);
    }

    else if (
      positionAssetName == "ctv" &&
      selectedBidType?.title == "CPC"
    ) {
      setBidAmountMin(10);
      setBidAmountMax(150);
    } else if (
      positionAssetName == "ctv" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(10);
      setBidAmountMax(150);
    }
    else if (
      positionAssetName == "dooh" &&
      selectedBidType?.title == "CPC"
    ) {
      setBidAmountMin(3);
      setBidAmountMax(250);
    } else if (
      positionAssetName == "dooh" &&
      selectedBidType?.title == "CPM"
    ) {
      setBidAmountMin(3);
      setBidAmountMax(250);
    }
  };
  const assembleCampaignTypes = () => {
    let assembledCampaignTypes = [];
  
    if (store?.campaignInfo?.campaignDetail) {
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.native
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.native
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("native");
      }
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.display
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.display
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("display");
      }
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.video
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.video
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("video");
      }
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.audio
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.audio
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("audio");
      }
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.ctv
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.ctv
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("ctv");
      }
      if (
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.dooh
          ?.filePath &&
        store?.campaignInfo?.campaignDetail?.position?.designCampaign?.dooh
          ?.filePath !== ""
      ) {
        assembledCampaignTypes.push("dooh");
      }
    }
    setAvailableCampaignAdType(assembledCampaignTypes);
  };
  useEffect(() => {
    getWorkspacesForDropdown();
    fetchCampaignGoals();
    allocateCampaignData();
    assembleCampaignTypes();
    return () => {
      dispatch(saveCampaignScreenData(null));
    };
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
  useEffect(() => {
    if (dropdownWorkspaces?.length > 0 && selectedWorkspace == undefined) {
      allocateDropdownInfo();
    }
  }, [dropdownWorkspaces]);
  return (
    <Loading
      loaded={status === "pending" || loading == "pending" ? false : true}
      loaderContainerClass={"loaderContainerStyle"}
      loaderWrapperClass={"loaderWrapperStyle"}
    >
      <Row>
        <Col md={6}>
          <div className="my-3">
            <Button
              label="Back to Camapaign Detail"
              size="medium"
              variant="outlined"
              icon={<IoMdArrowBack />}
              iconLocation="before"
              onClick={handleUndo}
            />
          </div>
          <Heading label="Edit Campaign" variant="pixelsPerfontFOnt" />
        </Col>
        <Col md={6} className="iconSpaceOnTab">
          <div className="pe-2">
            <WorkspaceParticipants />
          </div>
        </Col>
        <Col md={12}>
          {/* header */}
          <div className="crt_cmgn_drp_dn_pr m-0">
            <div className="crt_cmgn_drp_dn_ch m-0">
              <div
                className="crt_cmgn_drp_plan justify-content-start m-0"
                onClick={planHandler}
              >
                {plan ? (
                  <>
                    <h4 style={{ color: "grey" }}>Plan</h4>
                    <AiOutlineRight size={20} color="#2394AE" />
                  </>
                ) : (
                  <>
                    <h4>Plan</h4>
                    <AiOutlineDown size={20} color="#2394AE" />
                  </>
                )}
              </div>
              <div
                className="crt_cmgn_drp_position justify-content-start"
                onClick={positionHandling}
              >
                {position ? (
                  <>
                    <h4 style={{ color: "grey" }}>Position</h4>
                    <AiOutlineRight size={20} color="#2394AE" />
                  </>
                ) : (
                  <>
                    <h4>Position</h4>
                    <AiOutlineDown size={20} color="#2394AE" />
                  </>
                )}
              </div>
              <div
                className="crt_cmgn_drp_possess justify-content-start"
                onClick={possessHandler}
              >
                {possess ? (
                  <>
                    <h4 style={{ color: "grey" }}>Possess</h4>
                    <AiOutlineRight size={20} color="#2394AE" />
                  </>
                ) : (
                  <>
                    <h4>Possess</h4>
                    <AiOutlineDown size={20} color="#2394AE" />
                  </>
                )}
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

          <div
            className={`${Styles.strRightMain} ${global.maxheight65} ${global.scrollbarNone}`}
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
                infoForDisableTabs={infoForDisableTabs}
                availableCampaignAdType={availableCampaignAdType}
                selectedVoice={selectedVoice}
                handleVoiceChange={(e) => {
                  setValue("position.designCampaign.call.voice", {
                    id: '1',
                    provider: 'stretegic',
                    accent: 'English',
                    name: 'Light',
                    gender: 'Male'
                  });
                  clearErrors("position.designCampaign.call.voice");
                  setSelectedVoice(e);
                }}
                selectedLanguage={selectedLanguage}
                handleLanguageChange={(e) => {
                  setValue("position.designCampaign.call.language", e?._id);
                  clearErrors("position.designCampaign.call.language");
                  setSelectedLanguage(e);
                }}
                selectedRecipientList={selectedRecipientList}
                handleRecipientList={(e) => {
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
                showPreviewDetails={true}
              />
            </Form>
          </div>
        </Col>
      </Row>
    </Loading>
  );
};

export default EditCampaign;
