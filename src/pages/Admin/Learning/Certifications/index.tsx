import { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import PageHeader from "src/components/PageHeader";
import CertificateTable from "src/components/common/CertificateTable";
import { headersAdmin } from "src/config/navigation";
import { useCertificates } from "src/hooks/form/useCertificate";
import Styles from "src/pages/Certifications/styles.module.scss";

const Certifications = () => {
  const {
    getCertificates,
    store: { certificates },
  } = useCertificates(null);
  useEffect(() => {
    getCertificates();
  }, []);

  return (
    <>
      <Row>
        <Col md={12}>
          <PageHeader headers={headersAdmin} />
        </Col>
        {/* <Col md={5} className="d-flex">
          <WorkspaceParticipants />
        </Col> */}
      </Row>
      <div className={Styles.tabsMain}>
        <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="pills-all-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-all"
              type="button"
              role="tab"
              aria-controls="pills-all"
              aria-selected="true"
            >
              all
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-courses-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-courses"
              type="button"
              role="tab"
              aria-controls="pills-courses"
              aria-selected="false"
            >
              Active
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-videos-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-videos"
              type="button"
              role="tab"
              aria-controls="pills-videos"
              aria-selected="false"
            >
              Complete
            </button>
          </li>
        </ul>
        <div className="tab-content" id="pills-tabContent">
          <div
            className="tab-pane fade show active"
            id="pills-all"
            role="tabpanel"
            aria-labelledby="pills-all-tab"
          >
            {certificates?.length ? (
              <CertificateTable certificates={certificates} />
            ) : (
              ""
            )}
          </div>
          <div
            className="tab-pane fade"
            id="pills-courses"
            role="tabpanel"
            aria-labelledby="pills-courses-tab"
          >
            {certificates?.length ? (
              <CertificateTable certificates={certificates} />
            ) : (
              ""
            )}
          </div>
          <div
            className="tab-pane fade"
            id="pills-videos"
            role="tabpanel"
            aria-labelledby="pills-videos-tab"
          >
            {certificates?.length ? (
              <CertificateTable certificates={certificates} />
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Certifications;
