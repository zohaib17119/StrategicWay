import { Row, Col } from "react-bootstrap";
import moment from "moment";
import Heading from 'src/components/common/Heading';

const Plan = ({ campaignDetail }) => {
  return (
    <Row>
      <Col md={12}>
        <Heading
          label={campaignDetail?.plan?.campaignName}
          variant="heading2"
          customClasses="my-3"
          className="f30 graphik-semibold"
        />
        <Heading
          label="Campaign Description"
          variant="heading4"
          customClasses="mt-3"
        />
        <p className="sub-description">{campaignDetail?.plan?.campaignGoal}</p>
      </Col>
      {/* <Col md={3}>
        <Heading
          label={"Audience Targeting"}
          variant="heading5"
          customClasses="mt-3"
        />
        {campaignDetail?.plan?.audienceTargeting?.useAudienceTargeting ? (
          <p className="sub-description">
            {campaignDetail?.plan?.audienceTargeting?.useAudienceTargeting}
          </p>
        ) : null}
        {campaignDetail?.plan?.audienceTargeting?.useCustomAudience ? (
          <>
            <p className="sub-description">Custom audiences</p>
            <p className="sub-description">
              Gender:{" "}
              {
                campaignDetail?.plan?.audienceTargeting?.useCustomAudience
                  ?.allGender
              }
            </p>
            <p className="sub-description">
              Ages:{" "}
              {
                campaignDetail?.plan?.audienceTargeting?.useCustomAudience
                  ?.allAges
              }
            </p>
          </>
        ) : null}
        <p></p>
      </Col> */}
      <Col md={3}>
        <Heading label={"Schedule"} variant="heading4" customClasses="mt-3" />
        <p className="sub-description">
          Starts:{" "}
          {moment.utc(campaignDetail?.plan?.schedule?.startDate).format(
            "MMM DD, YYYY"
          )}
        </p>
        <p className="sub-description">
          Ends:{" "}
          {moment.utc(campaignDetail?.plan?.schedule?.endDate).format(
            "MMM DD, YYYY"
          )}
        </p>
      </Col>
    </Row>
  );
};

export default Plan;
