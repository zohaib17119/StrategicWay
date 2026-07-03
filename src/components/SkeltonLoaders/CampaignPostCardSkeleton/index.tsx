import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function CampaignPostCardSkeleton() {
  return (
    <>
      {[...Array(6)].map((_, index) => (
        <div key={index} className={Styles.CampaignPostCard}>
          <div className={Styles.PostNUmberingIcon}>
            <span>
              <Skeleton width={16} height={16} />
            </span>
            <span className={Styles.Number}>
              <Skeleton width={12} height={14} />
            </span>
          </div>
          <div className={`${Styles.CampaignPostBox}`}>
            <div className={Styles.contentLeft}>
              <div>
                <div className={Styles.imageWrapper}>
                  <Skeleton
                    width={60}
                    height={60}
                    className={Styles.postImage}
                  />
                </div>
              </div>
              <div>
                <div className={`${Styles.catt} c-primary graphik-reg`}>
                  <Skeleton width="80px" height={16} />
                </div>
                <div className={`${Styles.title} graphik-reg f20 mt-2`}>
                  <Skeleton width="85%" height={20} />
                </div>
                <div className="c-gray mt-1">
                  <Skeleton width="120px" height={14} />
                </div>
              </div>
            </div>
            <div className={`${Styles.contentRight}`}>
              <Skeleton width={20} height={20} />
            </div>
          </div>
          <div className={`${Styles.PostDeleteIcon} f20 mt-1`}>
            <Skeleton width={16} height={16} />
          </div>
        </div>
      ))}
    </>
  );
}

export default CampaignPostCardSkeleton;