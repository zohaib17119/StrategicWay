import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "../../../pages/SocialStrategyExecution/Pages/SocialCampaignDetail/styles.module.scss";
import CampaignPostCardSkeleton from "../CampaignPostCardSkeleton";

function SocialCampaignDetailSkeletonLoader() {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center my-3">
        <div>
          <div className="d-flex align-items-center gap-3 mb-2">
            <Skeleton width={120} height={16} />
            <div className="d-flex gap-3">
              {[...Array(4)].map((_, index) => (
                <div key={index} className={Styles.CampaignPlatform}>
                  <Skeleton width={24} height={24} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="d-flex align-items-center gap-3 mb-2">
            <Skeleton width={120} height={16} />
            <div className="d-flex gap-3">
              {[...Array(8)].map((_, index) => (
                <div key={index} className={Styles.CampaignPlatform}>
                  <Skeleton width={24} height={24} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`${Styles.PostHeader} mb-3`}>
        <div style={{ padding: '15px' }}>
          <Skeleton height={50} style={{ borderRadius: '6px' }} />
        </div>
      </div>

      <div className={Styles.CampaginHeader}>
        <div className={Styles.HeaderBox}>
          <Skeleton width={150} height={24} className="mb-2" />
          <Skeleton height={30} style={{ borderRadius: '4px' }} />
        </div>
        <div className={Styles.HeaderBox}>
          <Skeleton width={150} height={24} className="mb-2" />
          <Skeleton height={40} style={{ borderRadius: '4px' }} />
        </div>
      </div>

      <div className={Styles.CampaignPostCardMainWrapper}>
        <CampaignPostCardSkeleton />
      </div>

      <div className="d-flex justify-content-end gap-2">
        <Skeleton width={180} height={40} style={{ borderRadius: '4px' }} />
        <Skeleton width={140} height={40} style={{ borderRadius: '4px' }} />
      </div>
    </>
  );
}

export default SocialCampaignDetailSkeletonLoader;

