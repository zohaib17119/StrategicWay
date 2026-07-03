import { lazy } from "react";
import { Row, Col, Container } from "react-bootstrap";
import Button from "../../../components/common/Button";
const BusinessInfoMain = lazy(() => import("src/components/BusinessInfoMain"));
const BusinessProfile = lazy(() => import("../BusinessProfile"));

const BusinessSetting = () => {
  return (
    <>
      <Row>
        <Col xs={8}>
          <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                id="pills-profile-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-profile"
                type="button"
                role="tab"
                aria-controls="pills-profile"
                aria-selected="false"
              >
                <Button label='Business Profile' />
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                id="pills-questions-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-questions"
                type="button"
                role="tab"
                aria-controls="pills-questions"
                aria-selected="false"
              >
                <Button label='Business Questions' 
                />
              </button>
            </li>
          </ul>

          <div className="tab-content" id="pills-tabContent">

            <div
              className="tab-pane fade show active"
              id="pills-profile"
              role="tabpanel"
              aria-labelledby="pills-profile-tab"
            >
              <div>
                <BusinessProfile />
              </div>
            </div>

            <div
              className="tab-pane fade"
              id="pills-questions"
              role="tabpanel"
              aria-labelledby="pills-questions-tab"
            >
              <Container>
                <Row>
                  <div className="businessSettingTab">
                    <BusinessInfoMain />
                  </div>

                </Row>
              </Container>
            </div>

          </div>
        </Col>
      </Row>
    </>
  );
};

export default BusinessSetting;
