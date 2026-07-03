import { Suspense } from "react";
import { Outlet } from "react-router";
import InnerLoader from "src/components/InnerLoader";
import RecentCourses from "src/components/RecentCourses";
import Styles from "./styles.module.scss"
import { Col, Row } from "react-bootstrap";
const LearningLayout = () => {

  return (
    <div className={Styles.LearningLayoutMainWrapper}>
      <Row>
        <Col lg={8} className="pe-0">
          <div className={Styles.LeftSection}>
            <Suspense fallback={<InnerLoader />}>
              <Outlet></Outlet>
            </Suspense>
          </div>
        </Col>
        <Col lg={4}  >
          <div className={Styles.RightSection}>
            <RecentCourses />
          </div>
        </Col>
      </Row>
    </div >
  );
};

export default LearningLayout;