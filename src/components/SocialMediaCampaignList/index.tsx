import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { FiEdit, FiClock } from "react-icons/fi";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import SkeletonLoading from "src/components/SkeletonLoading";
import SocialMediaCampaignCardSkeleton from "src/components/SkeltonLoaders/SocialMediaCampaignCardSkeleton";
import { RxCross1 } from "react-icons/rx";
import moment from "moment";

type ExecutionStatus = {
  images?: boolean;
  videos?: boolean;
  image_to_video?: boolean;
  ugc?: boolean;
  gmb?: boolean;
};

function isStillLoading(item: any): boolean {
  const status = item?.executionStatus as ExecutionStatus | undefined;
  if (!status || typeof status !== "object") return !item?.isExecuted;
  // return Object.values(status).some((v) => v === false); // All status should be true
  return !Object.values(status).some((v) => v === true); // Any status should be true
}

/** Meta / paid ad flow vs organic post campaign (uses API `type` or legacy `metaAdSetting`). */
function isMetaAdCampaign(item: any): boolean {
  if (item?.type === "META_AD_CAMPAIGN") return true;
  if (item?.type === "POST_CAMPAIGN") return false;
  return Boolean(item?.metaAdSetting && typeof item.metaAdSetting === "object");
}

function SocialMediaCampaignList({setShowDeleteModal,setSelectedSocialCampaign}) {
  const navigate = useNavigate();
  const { store: { socialCampagins, status } } = useSocialStrategy(null);

  const handleEditClick = (item) => {
    if (!isStillLoading(item)) {
      navigate(`social-campaign-detail/${item?._id}`);
    }
  };

  const handleDeleteClick = (item) => {
    if (!isStillLoading(item)) {
      setShowDeleteModal(true);
      setSelectedSocialCampaign(item);
    }
  };

  return (
    <div className={Styles.SocialCampaignListMainWrapper}>
      <SkeletonLoading loaded={status === "pending" ? false : true} loader={<SocialMediaCampaignCardSkeleton />}>
        {socialCampagins?.length ? socialCampagins?.map((item: any, index: number) => (
          <div key={index} className={`${Styles.SocialCampaignCardMain} ${isStillLoading(item) ? Styles.CampaignProcessing : ''}`}>
            <div className={`${Styles.SocialCampaignCard}`}>

              <div className={Styles.LeftSideContentMain}>
                <div className={`${Styles.CampaignStatus} ${isStillLoading(item) ? 'f14' : ''}`}>
                  {isStillLoading(item) ? (
                    <span className={Styles.ProcessingStatus}>
                      <FiClock className={Styles.ClockIcon} />
                      Processing
                    </span>
                  ) : (
                    item?.isActivated ? 'ACTIVE' : item?.status
                  )}
                </div>
                <span
                  className={`${Styles.campaignTypeBadge} ${
                    isMetaAdCampaign(item) ? Styles.campaignTypeBadgeAd : Styles.campaignTypeBadgePost
                  }`}
                  title={
                    isMetaAdCampaign(item)
                      ? "Paid Meta (Facebook / Instagram) ad campaign"
                      : "Standard social post campaign"
                  }
                >
                  {isMetaAdCampaign(item) ? "Meta ad" : "Post"}
                </span>
                <div className={`${Styles.CampaginName}`}>
                  { item?.metaAdSetting ? `${item?.metaAdSetting?.campaignName}` : item?.name || "Untitled Campaign"}
                  {/* {!item.isExecuted && (
                    <div className={Styles.ProcessingMessage}>
                      AI is generating content for this campaign...
                    </div>
                  )} */}
                </div>
                <p className={Styles.CampaginDueDate}>
                  {item?.createdAt ? moment(item.createdAt).format("MM/DD/YY [at] h:mm A") : "No date/time available"}
                </p>
              </div>

              <div className={Styles.MiddleContentMain}>
                {!isStillLoading(item) ? (
                  <>
                  {/* // TODO Dynamic it once analytics is done  */}
                    {/* <div className={Styles.CampaignInteractions}>10 imp</div>
                    <div className={Styles.CampaignInteractions}>10 Users</div>
                    <div className={Styles.CampaignInteractions}>10 Clicks</div> */}
                  </>
                ) : (
                  <div className={Styles.ProcessingStats}>
                    <div className={Styles.LoadingDots}>
                      <span className="bg-yellow"></span>
                      <span className="bg-primary"></span>
                      <span className="bg-secondary"></span>
                    </div>
                    <p>Preparing campaign data...</p>
                  </div>
                )}
              </div>

              <div className={Styles.RightSideContentMain}>
                <div 
                  className={`${Styles.EditIcon} ${isStillLoading(item) ? Styles.DisabledIcon : ''}`} 
                  onClick={() => handleEditClick(item)}
                  title={isStillLoading(item) ? "Campaign is still being processed" : "Edit campaign"}
                >
                  <FiEdit />
                </div>
                <div 
                  className={`${Styles.DeleteIcon} ${isStillLoading(item) ? Styles.DisabledIcon : ''}`} 
                  onClick={() => handleDeleteClick(item)}
                  title={isStillLoading(item) ? "Campaign is still being processed" : "Delete campaign"}
                >
                  <RxCross1 />
                </div>
              </div>

            </div>
          </div>
        )) : <div className={Styles.NotFound}>No Social Campaign Found...</div>}
      </SkeletonLoading>
    </div>
  );
}

export default SocialMediaCampaignList;