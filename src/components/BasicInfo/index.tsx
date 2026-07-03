import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
import { FiEdit } from "react-icons/fi"; // Feather icons
import Button from "../common/Button";
const userImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/admin-img.png";

function BasicInfo(props: {
  handleAvatarChange?: () => void;
  handleApplyForMentorship?: () => void;
  mentorshipPage?: boolean;
  profileSettingPage?: boolean;
  userImg: string;
  userName: string;
  designation?: string;
  openToMentorship?: boolean;
}) {

  const defaultDescription =
    "I have been in the workforce for over 10 years. Throughout that time, I have gained a lot of success, but only after 5 times as many failures. I am the kind of mentor who is not afraid to tell you that you've failed, but will inspire you to get back up.";

  if (props.profileSettingPage) {
    return (
      <div>
        <Row>
          <Col sm={5}>
            <div className={Styles.userProfileImg}>
              <img
                id="Profile"
                src={props.userImg}
                alt="Profile"
                className={Styles.imgFull}
              />
            </div>
          </Col>
        </Row>
      </div>
    )
  } else if (props.mentorshipPage) {
    return (
      <div>
        <Row>
          <Col sm={5}>
            <div className={Styles.userProfileImg}>
              <img
                id="Profile"
                src={props.userImg}
                alt="Profile"
                className={Styles.imgFull}
              />
            </div>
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
              <h3>{props.userName}</h3>
              <h4 className={Styles.userDesignation}> {props.designation} </h4>
              {props.openToMentorship === true ? (
                <p className={Styles.openToText}>Open to Mentorship</p>
              ) : (
                <Button
                  label="Apply for Mentorship"
                  onClick={props.handleApplyForMentorship}
                />
              )}
            </div>
          </Col>
        </Row>
        <Row className="mt-3">
          <p className={Styles.description}>{defaultDescription}</p>
        </Row>
      </div>
    );
  } else {
    return (
      <>
        <div className={Styles.userBasicInfo}>
          <div className={Styles.userProfileImg}>
            <Button
              icon={<FiEdit />}
              size="changeProfileBtn"
              onClick={props.handleAvatarChange}
            />
            <img
              id="Profile"
              src={props.userImg}
              alt="Profile"
              className={Styles.imgFull}
            />
          </div>
          <h3 className={Styles.username}> {props.userName} </h3>
          <h4 className={Styles.userDesignation}> {props.designation} </h4>
          {props.openToMentorship === true ? (
            <p className={Styles.openToText}>Open to Mentorship</p>
          ) : (
            <Button
              label="Apply for Mentorship"
              onClick={props.handleApplyForMentorship}
            />
          )}
        </div>

      </>
    );
  }
}

BasicInfo.defaultProps = {
  userImg: userImage,
  designation: "Manager",
};

export default BasicInfo;
