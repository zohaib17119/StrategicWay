import { Col, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import Heading from "../common/Heading";
import Button from "../common/Button";
import Styles from "./Styles.module.scss";
const StepsImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Steps.png";
import { useNavigate } from "react-router";
import { useParams } from 'react-router-dom'
import { use100Ms } from "src/hooks/use100Ms";
import { useLiveStream } from "src/hooks/form/useLiveStream";
import { isJWTValid } from "src/utils/token";
import { HMSPeer } from "@100mslive/react-sdk";
import CountdownTimer from "./CountDownTimer";
import VideoComponent from "./GoLiveVideoComponent";
import { useAuth } from "src/hooks/useAuth";

const GoLiveDetail = () => {

  const params = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [timerEnd, setTimerEnd] = useState(false)
    const { user } = useAuth();


  const { joinRoom, endRoom, store: { liveStreamRoomToken, liveStreamStatus, liveStreamStartDate } } = useLiveStream()

  let { LocalPeer, joinCall, isConnected, peers, endCall } = use100Ms()

  const joinRoomHandler = async () => {
    if (params.id) {
      await joinRoom({ roomId: params.id })
    }
  }
  const join100msRoom = async () => {
    // Enable video for live streaming
    await joinCall(user?.firstName + " " + user?.lastName, liveStreamRoomToken, { profilePicUrl: user.profilePicUrl }, true)
  }

  useEffect(() => {
    joinRoomHandler()
  }, [])

  const joinCallHandler = () => {
    if (liveStreamRoomToken && isJWTValid(liveStreamRoomToken)) {
      join100msRoom()
    }
  }

  const WaitMessage = ({ liveStreamStartDate, setTimerEnd }) => {
    return (
      <div className={Styles.waitMessageContainer}>
        <h1 className={Styles.waitForMeetingHeading}>
          Wait <span className={Styles.headingPart1}>For</span> <span className={Styles.headingPart2}>The</span> <span className={Styles.headingPart3}>Meeting</span>
          <CountdownTimer date={liveStreamStartDate} onTimerComplete={() => setTimerEnd(true)} />
        </h1>
      </div>
    );
  };

  const SessionEnd = () => {
    return (
      <div className={Styles.waitMessageContainer}>
        <h1 className={Styles.waitForMeetingHeading}>
          <span className={Styles.headingPart1}>Session</span><span className={Styles.headingPart2}>End</span> <span className={Styles.headingPart1}>.</span><span className={Styles.headingPart2}>.</span><span className={Styles.headingPart3}>.</span></h1>
      </div>
    );
  }

  useEffect(() => {
    if (liveStreamStatus === 'JOINING') {
      joinCallHandler()
    }
    setLoading(false)
  }, [liveStreamRoomToken])

  useEffect(() => {
    if (timerEnd) {
      joinRoomHandler()
    }
  }, [timerEnd])

  if (loading) {
    return <h1 style={{ textAlign: 'center' }}>Loading...</h1>
  }

  return (
    <>
      <Row>
        <Col md={12}>
          <Heading label="Live Video" variant="heading1" />
        </Col>
      </Row>
      <Row>
        <Col md={12} mt-3 pt-5>
          {liveStreamStatus === 'BEFORE' ? (<WaitMessage liveStreamStartDate={liveStreamStartDate} setTimerEnd={setTimerEnd} />) : null}
          {liveStreamStatus === 'END' ? (<SessionEnd />) : null}
          {liveStreamStatus === 'JOINING' ? (
            <div className={Styles.LiveVideo}>
              {isConnected ? LocalPeer.roleName == 'host' ? <VideoComponent peer={LocalPeer} /> : peers.map((item: HMSPeer) => <VideoComponent peer={item} />) : null}
              <Row>
                <Col className="mb-5" md={9}>
                  <div className={Styles.postshead}>
                    <div
                      className={Styles.postOwner}
                    >
                      <div className={Styles.userImg}>
                        <img
                          src={StepsImg}
                          alt="User Avatar"
                          className={Styles.SmallImg}
                        />
                      </div>
                      <div>
                        <h4 style={{ textTransform: 'capitalize' }}>
                          {user?.firstName} {user?.lastName}
                        </h4>
                        <p style={{ textTransform: 'capitalize' }}>{user?.roleId?.name}</p>
                      </div>
                    </div>
                  </div>
                  <Heading label="Answer Developemnt Questions" />
                  <p>
                    Drop any question you have in chat. I'll be here about an hour
                    or so.
                  </p>
                </Col>
                <Col md={3}>
                  <Button
                    customClasses="GoliveENDButtonAdjustment"
                    label="End Video"
                    onClick={() => {
                      if (LocalPeer.roleName == 'host') {
                        endCall()
                        endRoom({ hmsroomId: String(params.id), status: 'end' })
                      }
                      setTimeout(() => {
                        navigate('/social-feed')
                      }, 2000)
                    }}
                  />
                </Col>
              </Row>
            </div>
          ) : null}
        </Col>
      </Row>
    </>
  );
};

export default GoLiveDetail;
