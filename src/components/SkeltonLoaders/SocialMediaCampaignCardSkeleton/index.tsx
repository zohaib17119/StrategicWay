import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

interface IsocialMediaCampaignCardSkeletonProps {
  count?: number;
}

function SocialMediaCampaignCardSkeleton(count: IsocialMediaCampaignCardSkeletonProps) {
  return (
    <>
      {[...Array(count ? count : 5)].map((_, index) => (
        <div key={index} className={`${Styles.surveyCard}`}>
          <div className={`position-relative ${Styles.surveyBox}`}>
            <div className={Styles.contentLeft}>
              <div className={`${Styles.catt} c-primary graphik-reg`}>
                <Skeleton width="80px" height={16} />
              </div>
              
              <div className={`${Styles.title} graphik-reg f20 mt-2`}>
                <Skeleton width="60%" height={20} />
              </div>
              
              <div className="c-gray mt-1">
                <Skeleton width="100px" height={14} />
              </div>
            </div>

            <div className="d-flex gap-4">
              <div className="graphik-reg f20">
                <Skeleton width="60px" height={20} />
              </div>
              <div className="graphik-reg f20">
                <Skeleton width="60px" height={20} />
              </div>
              <div className="graphik-reg f20">
                <Skeleton width="60px" height={20} />
              </div>
            </div>

            <div className={`${Styles.contentRight} dflexCenter justify-content-between gap-1`}>
              <div className="f20 c-primary">
                <Skeleton circle width={20} height={20} />
              </div>
              <div className="f20 mt-1">
                <Skeleton circle width={20} height={20} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default SocialMediaCampaignCardSkeleton;