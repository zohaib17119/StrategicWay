import { useEffect, useState } from 'react'
import CampaignPostCard from '../../../../components/CampaignPostCard'
import SelectOne from 'src/components/common/Form/SelectOne'
import Styles from "./styles.module.scss"
import Button from "src/components/common/Button";
import RobiDataAnalyze from "src/components/Essity/RobiButton";
import { useSocialStrategy } from 'src/hooks/form/useSocialStrategy'
import { SocialStrategyAccounts, SocialStrategyContentType, SocialStrategyMediaType } from 'src/enums/socialStrategyEnum'
import { fileTypeMapping, platformIconMapping } from 'src/constants/SocialStrategyEngine'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import SocialCampaignDetailSkeletonLoader from 'src/components/SkeltonLoaders/SocialCampaignDetailSkeletonLoader'
import { IoChevronBackOutline } from 'react-icons/io5';
import MetaAdCampaignDetailSummary from "src/components/MetaAdCampaignDetailSummary";
import {
  INITIAL_META_AD_SETTING,
  type MetaAdSetting,
  type MetaCampaignObjective,
} from "src/types/metaAdCampaign";

function isMetaAdCampaign(item: any): boolean {
  if (item?.type === "META_AD_CAMPAIGN") return true;
  if (item?.type === "POST_CAMPAIGN") return false;
  return Boolean(item?.metaAdSetting && typeof item.metaAdSetting === "object");
}

/** API `campaignObjective` is string[]; tolerate legacy string or old `campaignObjectives`. */
function normalizeMetaCampaignObjectivesFromApi(mas: any): MetaCampaignObjective[] {
  if (!mas || typeof mas !== "object") return [];
  const raw = mas.campaignObjective;
  if (Array.isArray(raw) && raw.length) {
    return raw.filter(Boolean) as MetaCampaignObjective[];
  }
  if (typeof raw === "string" && raw) {
    return [raw as MetaCampaignObjective];
  }
  const legacy = mas.campaignObjectives;
  if (Array.isArray(legacy) && legacy.length) {
    return legacy.filter(Boolean) as MetaCampaignObjective[];
  }
  return [];
}

function metaSettingFromApi(mas: any): MetaAdSetting {
  if (!mas || typeof mas !== "object") return { ...INITIAL_META_AD_SETTING };
  const objectives = normalizeMetaCampaignObjectivesFromApi(mas);
  return {
    campaignName: String(mas.campaignName ?? ""),
    budget: mas.budget != null && mas.budget !== "" ? String(mas.budget) : "",
    campaignObjectives: objectives,
    isSpecialCategory: Boolean(mas.isSpecialCategory),
    audienceType: (mas.audienceType as MetaAdSetting["audienceType"]) || "",
    isEUTarget: Boolean(mas.isEUTarget),
  };
}

const SocialCampaignDetail = () => {
  const params = useParams()
  const SocialCampaginId = params.id
  const navigate = useNavigate()
  const { updateSocialCampaignStatus, updateSocialCampaignDetail, getCampaignDetailbyId,getAllPerformanceGoals, store: { socialCampagin,performanceGoals, status, updateStatus } } = useSocialStrategy(SocialCampaginId);
  const [ActivateLoader, setActivateLoader] = useState(false)
  const [CampaignPostData, setCampaignPostData] = useState({
    fileTypes: [] as SocialStrategyContentType[],
    mediaType: [] as SocialStrategyMediaType[],
    platforms: [] as SocialStrategyAccounts[],
    prompt: "",
    campaignName: "",
    performanceGoal: {
      _id: null
    },
    images: [],
    videos: [],
    documents: [],
    gmb: [],
    ugc: [],
    image_to_video: []
  });
  const [metaAdSetting, setMetaAdSetting] = useState<MetaAdSetting>(INITIAL_META_AD_SETTING);

  const HandleCreateCampaignPost = async () => {
    navigate("/social-strategy-engine/execution")
  };

  const ActivateCampaign = async () => {
    if (!isMetaAdCampaign(socialCampagin) && !CampaignPostData?.performanceGoal?._id) {
      return toast.error("Please Select Campagin Objective First.");
    }
    setActivateLoader(true)
    await updateSocialCampaignStatus(SocialCampaginId)
    await getCampaignDetailbyId(SocialCampaginId)
    setActivateLoader(false)

  }
  
  const UpdateCampaginDetail = async () => {
    const isMeta = isMetaAdCampaign(socialCampagin);
    if (!isMeta && !CampaignPostData?.performanceGoal?._id) {
      return toast.error("Please Select Campagin Objective First.");
    }

    const displayName =
      CampaignPostData?.campaignName?.trim() ||
      metaAdSetting.campaignName?.trim() ||
      (typeof socialCampagin?.name === "string" ? socialCampagin.name.trim() : "");

    const body: Record<string, unknown> = {
      name: displayName,
      images: CampaignPostData?.images,
      videos: CampaignPostData?.videos,
      documents: CampaignPostData?.documents,
      gmb: CampaignPostData?.gmb,
    };

    const pgId = CampaignPostData?.performanceGoal?._id;
    if (pgId) {
      body.performanceGoalId = pgId;
    }

    if (isMeta) {
      const budgetNum = parseFloat(metaAdSetting.budget);
      if (!metaAdSetting.budget.trim() || Number.isNaN(budgetNum) || budgetNum < 0) {
        return toast.error("Please enter a valid Meta campaign budget.");
      }
      if (!metaAdSetting.campaignObjectives.length) {
        return toast.error("Please select at least one Meta campaign objective.");
      }
      if (!metaAdSetting.audienceType) {
        return toast.error("Please select a Meta audience option.");
      }
      const prevMeta =
        typeof socialCampagin?.metaAdSetting === "object" && socialCampagin.metaAdSetting !== null
          ? (socialCampagin.metaAdSetting as Record<string, unknown>)
          : {};
      const { campaignObjectives: _removed, ...prevMetaRest } = prevMeta;
      body.metaAdSetting = {
        ...prevMetaRest,
        campaignName: displayName || metaAdSetting.campaignName.trim(),
        budget: budgetNum,
        campaignObjective: metaAdSetting.campaignObjectives,
        isSpecialCategory: metaAdSetting.isSpecialCategory,
        audienceType: metaAdSetting.audienceType,
        isEUTarget: metaAdSetting.isEUTarget,
      };
    }

    await updateSocialCampaignDetail(SocialCampaginId, body);
    await getCampaignDetailbyId(SocialCampaginId);
  }

  useEffect(() => {
    if (!socialCampagin?._id) return
    const metaName =
      socialCampagin?.metaAdSetting?.campaignName ?? socialCampagin?.name;
    setCampaignPostData({
      fileTypes: socialCampagin?.contentType,
      mediaType: socialCampagin?.mediaType ?? [],
      platforms: socialCampagin?.socialAccounts,
      prompt: socialCampagin?.prompt,
      campaignName: metaName,
      performanceGoal: socialCampagin?.performanceGoalId,
      images: socialCampagin?.images,
      videos: socialCampagin?.videos,
      documents: socialCampagin?.documents,
      gmb: socialCampagin?.gmb || [],
      ugc: socialCampagin?.ugc || [],
      image_to_video: socialCampagin?.image_to_video || []
    });
    setMetaAdSetting(metaSettingFromApi(socialCampagin?.metaAdSetting));
  }, [socialCampagin])

  useEffect(() => {
    if(performanceGoals?.length) return
    getAllPerformanceGoals({ page: 1, limit: 40 })
  }, [])

  const performanceData = performanceGoals?.result || [];

  if (status === "pending") {
    return <SocialCampaignDetailSkeletonLoader />;
  }

  return (
    <>
      <div className="c-primary cursor-pointer dflexCenter my-2" onClick={() => navigate(-1)}>
        <div className="f20 graphik-reg"><IoChevronBackOutline /> </div>
        <div className="f16 graphik-medium"> Back To Campaigns</div>
      </div>
      <div className="my-3">
        <div className="d-flex align-items-center flex-wrap gap-3 mb-2">
          <div className="graphik-reg f14">Select Platforms:</div>
          <div className="d-flex flex-wrap gap-3">
            {platformIconMapping?.map(({ account, Icon }) => (
              <div key={account} className={`${Styles.CampaignPlatform} ${CampaignPostData.platforms.includes(account) ? Styles.Selected : Styles.unSelected}`}>
                <Icon />
              </div>
            ))}
          </div>
        </div>
        <div className="d-flex align-items-center flex-wrap gap-3 my-2">
          <div className="graphik-reg f14">Select Media Types:</div>
          <div className="d-flex flex-wrap gap-3">
            {fileTypeMapping?.map((el, index) => {
              const IconLeft = el.iconLeft;
              const IconRight = el.iconRight;
              const IconArrow = el.iconArrow;
              return (
                <div key={index} className={`d-flex align-items-center gap-3 ${Styles.CampaignPlatform} ${CampaignPostData.mediaType.includes(el.id) ? Styles.Selected : Styles.unSelected}`}>
                  <span className="graphik-reg f14">{el.label}</span>
                  <span className="d-flex align-items-center gap-2">
                    <IconLeft size={14} />
                    <IconArrow size={12} />
                    <IconRight size={18} />
                  </span>
                </div>
              );
            })}

          </div>
        </div>

      </div>

      <div className={`${Styles.PostHeader} mb-3`}>
        <div>
          <RobiDataAnalyze
            placeholder="What kind of campaign would you like to create?"
            buttonLabel={"Re-Create"}
            onClick={HandleCreateCampaignPost}
            value={CampaignPostData.prompt}
            disabled={true}
          />
        </div>
      </div>

      {!isMetaAdCampaign(socialCampagin) && (
        <div className={Styles.CampaginHeader}>
          <div className={Styles.HeaderBox}>
            <div className={Styles.CampaignNameHeading}>Campaign Name</div>
            <input
              className={Styles.CampaignName}
              onChange={(e) => setCampaignPostData({ ...CampaignPostData, campaignName: e.target.value })}
              value={CampaignPostData?.campaignName}
              placeholder="Campaign Name"
            />
          </div>
          <div className={Styles.HeaderBox}>
            <div className={Styles.CampaignGoalHeading}>Campaign Objective</div>
            <div>
              <SelectOne
                value={CampaignPostData?.performanceGoal || null}
                options={performanceData || []}
                variant="bottomOutline"
                placeholder="Select a goal"
                onChange={(e) => setCampaignPostData({ ...CampaignPostData, performanceGoal: e })}
                customClasses="c-black"
                noOptionMessage={"No Goals Found"}
              />
            </div>
          </div>
        </div>
      )}

      {isMetaAdCampaign(socialCampagin) && (
        <div className="mb-4">
          <MetaAdCampaignDetailSummary
            embedded
            campaignName={CampaignPostData.campaignName}
            metaAdSetting={metaAdSetting}
            onMetaAdSettingChange={setMetaAdSetting}
          />
        </div>
      )}

      <div className={Styles.CampaignPostCardMainWrapper}>
        <CampaignPostCard
          CampaignPostData={CampaignPostData}
          setCampaignPostData={setCampaignPostData}
          status={status}
          isMetaAdCampaign={isMetaAdCampaign(socialCampagin)}
        />
      </div>
      <div className='d-flex justify-content-end'>
        <Button
          key={"Active Campaign"}
          label={socialCampagin?.isActivated ? "De-Activate Campaign " : "Activate Campaign"}
          variant={"filled"}
          color="secondary"
          size="medium"
          isLoading={ActivateLoader}
          disable={ActivateLoader || updateStatus === "pending"}
          onClick={() => ActivateCampaign()}
        />
        <Button
          key={"Save Changes"}
          label={"Save Changes"}
          variant={"filled"}
          disable={updateStatus === "pending"}
          color="primary"
          size="medium"
          isLoading={updateStatus === "pending"}
          onClick={() => UpdateCampaginDetail()}
        />
      </div>
    </>

  )
}

export default SocialCampaignDetail