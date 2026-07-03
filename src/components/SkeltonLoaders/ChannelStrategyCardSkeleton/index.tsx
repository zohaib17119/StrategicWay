import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";
import { Col } from "react-bootstrap";

function ChannelStrategyCardSkeleton({ count = 3 }) {
  return (
    <>
      {[...Array(count)].map((_, index) => (
        <Col sm="12" md="6" lg="4" key={index} className="mb-3">
          <div className={`${Styles.mainCard}`}>
            {/* Header Section */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex align-items-center gap-2">
                <div className="c-primary f22">
                  <Skeleton circle width={24} height={24} />
                </div>
                <div className="f20">
                  <Skeleton width="100px" height={20} />
                </div>
              </div>
              <div>
                <Skeleton circle width={18} height={18} />
              </div>
            </div>

            {/* Content Section */}
            <div className="">
              {/* Primary Audience */}
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div className={`${Styles.label}`}>
                  <Skeleton width="100px" height={14} />
                </div>
                <div className={`${Styles.value}`}>
                  <Skeleton width="60px" height={14} />
                </div>
              </div>

              {/* Content Focus */}
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div className={`${Styles.label}`}>
                  <Skeleton width="85px" height={14} />
                </div>
                <div className={`${Styles.value}`}>
                  <Skeleton width="70px" height={14} />
                </div>
              </div>

              {/* Posting Frequency */}
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div className={`${Styles.label}`}>
                  <Skeleton width="110px" height={14} />
                </div>
                <div className={`${Styles.value}`}>
                  <Skeleton width="50px" height={14} />
                </div>
              </div>

              {/* Primary Goal */}
              <div className="d-flex justify-content-between align-items-center">
                <div className={`${Styles.label}`}>
                  <Skeleton width="80px" height={14} />
                </div>
                <div className={`${Styles.value}`}>
                  <Skeleton width="90px" height={14} />
                </div>
              </div>
            </div>
          </div>
        </Col>
      ))}
    </>
  );
}

export default ChannelStrategyCardSkeleton;