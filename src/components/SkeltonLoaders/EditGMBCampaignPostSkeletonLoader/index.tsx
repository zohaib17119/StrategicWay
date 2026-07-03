import { Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "../../../pages/SocialStrategyExecution/Pages/EditGMBCampaignPost/styles.module.scss";

function EditGMBCampaignPostSkeletonLoader() {
  return (
    <div>
      <Row>
        <Col md={12}>
          <div className="c-primary cursor-pointer dflexCenter mb-3">
            <Skeleton width={150} height={20} />
          </div>
        </Col>
        <Col md={12}>
          <div>
            <div className="d-flex py-2 gap-2">
              <Col md={6} className={Styles.leftPanel}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Skeleton width={120} height={24} />
                  <Skeleton circle width={20} height={20} />
                </div>
                <div className={Styles.wrapper}>
                  <div className={Styles.leftBox}>
                    <div className={`position-relative border rounded-3 mb-3 ${Styles.aiImageContainer}`}>
                      <Skeleton height="100%" style={{ borderRadius: '6px' }} />
                    </div>
                  </div>
                  <div className={Styles.rightBox}>
                    <Skeleton height={120} style={{ borderRadius: '6px' }} />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-3 mb-3">
                  <Skeleton width={80} height={24} />
                  <Skeleton width={80} height={20} />
                </div>
                <div className={Styles.belowBox}>
                  <Skeleton height={120} style={{ borderRadius: '6px' }} />
                </div>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Skeleton width={140} height={40} style={{ borderRadius: '4px' }} />
                  <Skeleton width={100} height={40} style={{ borderRadius: '4px' }} />
                  <Skeleton width={90} height={40} style={{ borderRadius: '4px' }} />
                </div>
                <div className="mt-4">
                  <Skeleton width={100} height={24} className="mb-2" />
                  <Skeleton width={200} height={40} style={{ borderRadius: '4px' }} />
                </div>
              </Col>
              <Col md={6} className={Styles.rightPanel}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Skeleton width={100} height={24} />
                  <Skeleton circle width={20} height={20} />
                </div>
                <div className="d-flex justify-content-center align-items-center gap-0 flex-wrap mb-3">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="d-flex align-items-center">
                      <Skeleton circle width={24} height={24} />
                      {i !== 7 && <div className={Styles.separatorIcon} />}
                    </div>
                  ))}
                </div>
                <div className={Styles.CompanyImgPreview}>
                  <div className="mb-3 dflexCenter gap-3 mt-2">
                    <Skeleton circle width={40} height={40} />
                    <Skeleton width={80} height={16} />
                  </div>
                  <div>
                    <div>
                      <div className={`position-relative border rounded-3 mb-3 ${Styles.previewAiImageContainer}`}>
                        <Skeleton height="100%" style={{ borderRadius: '6px' }} />
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <Skeleton height={16} count={3} />
                  </div>
                </div>
                <Skeleton height={40} style={{ borderRadius: '4px' }} />
              </Col>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default EditGMBCampaignPostSkeletonLoader;
