import Skeleton from "react-loading-skeleton";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import "react-loading-skeleton/dist/skeleton.css";

const MentorshipPageLoader = () => {
  return (
    <Row>
      <Col>
        <Row>
          <Col sm={10}>
            <Heading label="Mentorship Profile" />
          </Col>
          <Col sm={2}>
            <Skeleton width={40} height={40} circle={true} />
          </Col>
        </Row>
        <Row>
          <BasicInfoLoader />
        </Row>
      </Col>
      <Col sm={5} className="px-5">
        <Heading label="Mentorship Statistics" />
        <Row style={{ padding: "20px 0" }}>
          <MentorshipStatisticsLoader />
        </Row>
        <Row>
          <Heading label="Outgoing Mentorship Requests" />
          <MentorshipRequestLoader />
        </Row>
        <Row>
          <Heading label="Incoming Mentorship Requests" />
          <MentorshipRequestLoader />
          <MentorshipRequestLoader />
        </Row>
      </Col>
      <Col sm={4}>
        <Heading label="Recommendations" />
        <Row>
          <Col sm={3}>
            <FilterBtnLoader />
          </Col>
          <Col sm={3}>
            <FilterBtnLoader />
          </Col>
        </Row>
        <MentorRecommendationLoader />
      </Col>
    </Row>
  );
};

export default MentorshipPageLoader;

function FilterBtnLoader() {
  return <Skeleton width={80} height={25} />;
}

FilterBtnLoader.defaultProps = {
  amount: 1,
};

function BasicInfoLoader() {
  return (
    <div
      style={{
        marginTop: "30px",
        boxShadow: "3px 4px 21px -10px grey",
        padding: "15px",
        borderRadius: "20px",
      }}
    >
      <Row>
        <Col sm={4}>
          <Skeleton circle={true} width={150} height={150} />
        </Col>
        <Col sm={1}></Col>
        <Col
          sm={5}
          style={{
            alignItems: "center",
            display: "flex",
          }}
        >
          <div>
            <Skeleton width={225} />
            <Skeleton width={75} />
            <Skeleton width={150} />
          </div>
        </Col>
      </Row>
      <Row style={{ padding: "5px 0" }}>
        <Skeleton width={410} count={7} />
      </Row>
      <hr style={{ width: "75%", color: "gray" }} />
      <SkillsListLoader />
    </div>
  );
}

function SkillsListLoader() {
  return (
    <>
      <Skeleton width={200} count={3} />
      <Skeleton width={100} />
      <hr style={{ width: "75%", color: "gray" }} />
      <Skeleton width={200} count={3} />
      <Skeleton width={100} />
      <hr style={{ width: "75%", color: "gray" }} />
      <Skeleton width={200} count={3} />
      <Skeleton width={100} />
    </>
  );
}

function MentorshipStatisticsLoader() {
  return (
    <div
      style={{
        boxShadow: "3px 4px 21px -10px grey",
        padding: "20px",
        borderRadius: "20px",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Skeleton width={600} height={300} />
    </div>
  );
}

function MentorshipRequestLoader() {
  return (
    <div
      style={{
        boxShadow: "3px 4px 21px -10px grey",
        padding: "20px",
        borderRadius: "20px",
        marginBottom: "20px",
      }}
    >
      <Row style={{ marginBottom: "5px" }}>
        <Skeleton width={150} height={25} />
      </Row>
      <Row>
        <Col sm={4}>
          <Skeleton circle={true} width={100} height={100} />
        </Col>
        <Col sm={5}>
          <Skeleton width={250} height={30} />
          <Skeleton width={150} height={20} count={2} />
        </Col>
        <Col sm={2}>
          <Skeleton width={100} height={40} />
          <Skeleton width={100} height={30} />
        </Col>
      </Row>
    </div>
  );
}

 function MentorRecommendationLoader() {
  return (
    <div
      style={{
        boxShadow: "3px 4px 21px -10px grey",
        padding: "20px",
        borderRadius: "20px",
        margin: "20px 0",
      }}
    >
      <Row style={{ marginBottom: "10px" }}>
        <Skeleton width={200} height={25} />
      </Row>
      <Row>
        <Col sm={4}>
          <Skeleton circle={true} width={150} height={150} />
        </Col>
        <Col sm={5}>
          <Skeleton width={200} height={40} />
          <Skeleton width={200} height={20} />
        </Col>
        <Col sm={3}>
          <Skeleton width={120} height={75} />
        </Col>
      </Row>
    </div>
  );
}
