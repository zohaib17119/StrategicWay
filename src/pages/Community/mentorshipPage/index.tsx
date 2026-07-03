import { useEffect } from "react";
import SkeletonLoading from "src/components/SkeletonLoading";
import { Row, Col } from "react-bootstrap";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import { useMentorship } from "src/hooks/form/useMentorship";
import MentorshipProfileCard from "src/components/MentorshipProfileCard";
import MentorMenteeCard from "src/components/MentorMenteeCard";
import { useNavigate } from "react-router-dom";
import MentorshipRequestCard from "src/components/MentorshipRequestCard";
import MentorshipLoaderQA from "src/components/SkeltonLoaders/MentorshipLoaderQA";

const MentorshipPage = () => {

  const {
    updateMentorshipReqStatus,
    getIncomingMentorshipRequest, getOutgoingMentorshipRequest,
    getIncomingMentorshipOffers, getOutgoingMentorshipOffers,
    getMentors, getMentees, getMentorshipRecommendations,
    store: {
      outgoingRequests, incomingRequests,
      incomingOffers, outgoingOffers,
      mentors, mentees,
      status
    }
  } = useMentorship();


  const navigate = useNavigate();


  useEffect(() => {
    getIncomingMentorshipRequest({ page: 1, limit: 4, query: "" });
    getOutgoingMentorshipRequest({ page: 1, limit: 4, query: "" });
    getIncomingMentorshipOffers({ page: 1, limit: 4, query: "" });
    getOutgoingMentorshipOffers({ page: 1, limit: 4, query: "" });


    getMentors({ page: 1, limit: 4, query: "" });
    getMentees({ page: 1, limit: 4, query: "" });

    getMentorshipRecommendations({ page: 1, limit: 4 });

  }, []);



  return (
    <>
      <SkeletonLoading
        loaded={status !== "pending" ? true : false}
        loader={<MentorshipLoaderQA />}
      >
        <Row className="d-flex align-items-center mb-2">
          <Col md={12}>
            <PageHeader headers={headersAdmin} />
          </Col>
        </Row>

        <Row>
          <Col sm={4}>
            <MentorshipProfileCard />
          </Col>

          <Col md={8}>
            {/* ?? MENTORS LIST  */}
            <Row>
              <Col md={12}>
                <div className="dflexCenter justify-content-between">
                  <Heading label="Your Mentors" variant="heading3" />
                  <Button label='See All' variant='transparent' color='primary' size='smallBtn' onClick={() => navigate('/mentorship/mentors')} />
                </div>
              </Col>
            </Row>
            <Row>
              {
                mentors?.length ?
                  mentors?.slice(0, 2).map((ele) => {
                    return (
                      <Col md={6} className="mt-3" key={ele?._id}>
                        <MentorMenteeCard
                          mentorTopLeftHeading="Mentor"
                          mentorTopLeftHeadingColor="primary"
                          user={ele?.mentor}
                          key={ele?._id}
                        />
                      </Col>
                    )
                  })
                  :
                  <p className="mt-2 f16 c-gray">You currently have no mentors.</p>
              }
            </Row>

            {/* ?? MENTEES LIST  */}
            <Row className="mt-4">
              <Col md={12}>
                <div className="dflexCenter justify-content-between">
                  <Heading label="Your Mentees" variant="heading3" />
                  <Button label='See All' variant='transparent' color='primary' size='smallBtn' onClick={() => navigate('/mentorship/mentees')} />
                </div>
              </Col>
            </Row>
            <Row>
              {
                mentees?.length ?
                  mentees?.slice(0, 4).map((ele) => {
                    return (
                      <Col md={6} className="mt-3" key={ele?._id}>
                        <MentorMenteeCard
                          mentorTopLeftHeading="Mentee"
                          mentorTopLeftHeadingColor="yellow"
                          user={ele?.mentee}
                          key={ele?._id}
                        />
                      </Col>
                    )
                  })
                  :
                  <p className="mt-2 f16 c-gray">You currently have no mentees.</p>
              }
            </Row>
            <Row className="mt-4">
              <Col md={12}>
                <Heading label="Incoming Mentorship Requests" variant="heading3" />
                {
                  incomingRequests?.length ?
                    incomingRequests.map((ele) => {
                      return (
                        <MentorshipRequestCard
                          requestType="incoming"
                          requestHeadline="Seeking Mentor"
                          requestStatus={ele?.status}
                          user={ele?.mentee}
                          key={ele?._id}
                          action={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "accepted" })
                          }}
                          onIgnore={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "rejected" })
                          }}
                        />
                      )
                    })
                    :
                    <p className="mt-2 f16 c-gray">You currently have no incoming mentorship requests.</p>
                }
              </Col>
            </Row>
            <Row className="mt-4">
              <Col md={12}>
                <Heading label="Outgoing Mentorship Requests" variant="heading3" />
                {
                  outgoingRequests?.length ?
                    outgoingRequests.map((ele) => {
                      return (
                        <MentorshipRequestCard
                          requestType="outgoing"
                          requestStatus={ele?.status}
                          user={ele?.mentor}
                          key={ele?._id}
                        />
                      )
                    })
                    :
                    <p className="mt-2 f16 c-gray">You currently have no outgoing mentorship requests.</p>
                }
              </Col>
            </Row>

            <Row className="mt-4">
              <Col md={12}>
                <Heading label="Incoming Mentorship Offers" variant="heading3" />
                {
                  incomingOffers?.length ?
                    incomingOffers.map((ele) => {
                      return (
                        <MentorshipRequestCard
                          requestType="incoming"
                          requestHeadline="Open for mentorship"
                          requestHeadlineColor="primary"
                          requestStatus={ele?.status}
                          user={ele?.mentor}
                          key={ele?._id}
                          action={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "accepted" })
                          }}
                          onIgnore={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "rejected" })
                          }}
                        />
                      )
                    })
                    :
                    <p className="mt-2 f16 c-gray">You currently have no incoming mentorship offers.</p>
                }
              </Col>
            </Row>


            <Row className="mt-4">
              <Col md={12}>
                <Heading label="Outgoing Mentorship Offers" variant="heading3" />
                {
                  outgoingOffers?.length ?
                    outgoingOffers.map((ele) => {
                      return (
                        <MentorshipRequestCard
                          requestType="outgoing"
                          requestHeadline="Seeking mentorship"
                          requestStatus={ele?.status}
                          user={ele?.mentee}
                          key={ele?._id}
                          action={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "accepted" })
                          }}
                          onIgnore={() => {
                            updateMentorshipReqStatus(ele?._id, { status: "rejected" })
                          }}
                        />
                      )
                    })
                    :
                    <p className="mt-2 f16 c-gray">You currently have no outgoing mentorship offers.</p>
                }
              </Col>
            </Row>

          </Col>
        </Row>
      </SkeletonLoading>
    </>
  );
};

export default MentorshipPage;
