import { FaCalendar, FaImage, FaVideo } from "react-icons/fa";
import Button from "../../components/common/Button";
import Styles from "./styles.module.scss";
import CreateNewPostModal from "../CreateNewPostModal";
import { useState } from "react";
import CreateNewEventModal from "../CreateNewEventModal";
import CreateNewRewardModal from "../CreateNewRewardModal";
import GoLiveModal from "../GoLiveModal";
import TextArea from "../common/TextArea";
import { useFeed } from "src/hooks/form/useFeed";
const rewardIconWhite = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/rewardIconWhite.svg";
const arrowDown = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/arrow-down-solid.png";

enum createPostBtns {
  REWARD = "REWARD",
  PHOTO = "PHOTO",
  VIDEO = "VIDEO",
  EVENT = "EVENT",
  NONE = "NONE",
}

interface ICreateNewPost {
  variant?: "primary" | "secondary";

  setLoading?: (value: boolean) => void;
}

const CreateNewPost = ({ setLoading, variant = "primary" }: ICreateNewPost) => {
  const [showPostModal, setShowPostModal] = useState(false);
  const [hovered, setHovered] = useState<createPostBtns>(() => createPostBtns.REWARD);
  const [showCreateEventModal, setShowCreateEventModal] = useState<boolean>(false);
  const [showCreateRewardModal, setshowCreateRewardModal] = useState<boolean>(false);
  const [showGoLiveModal, setShowGoLiveModal] = useState<boolean>(false);
  const { getNewsFeed } = useFeed()
  const handleclick = () => {
    setShowPostModal(true);
  };
  const handleclickEvent = () => {
    setShowCreateEventModal(true);
  };
  const handleclickReward = () => {
    setshowCreateRewardModal(true);
  };
  const handleclickGoLive = () => {
    setShowGoLiveModal(true);
  };

  const determineHoveredText = () => {
    if (hovered === createPostBtns.REWARD) {
      return "Who would you like to recognize?";
    }
    if (hovered === createPostBtns.PHOTO) {
      return "Upload photos or a video!";
    }
    if (hovered === createPostBtns.VIDEO) {
      return "Start sharing live video!";
    }
    if (hovered === createPostBtns.EVENT) {
      return "Schedule a live event and invite your Colleagues.";
    }
  };

  const determineHoveredArrowPos = () => {
    let base = 35;
    if (hovered === createPostBtns.REWARD) {
      return base;
    }
    if (hovered === createPostBtns.PHOTO) {
      return base * 7;
    }
    if (hovered === createPostBtns.VIDEO) {
      return base * 4;
    }
    if (hovered === createPostBtns.EVENT) {
      return base * 10;
    }
  };

  return (
    <>
      <div className={`${Styles.userCreatePost} ${Styles[variant]}`}>
        <div className={Styles.PostInput}>
          <TextArea
            placeholder={determineHoveredText()}
            variant="heightfiftypx"
          />
          <img
            src={arrowDown}
            style={{
              // @ts-ignore
              visibility: hovered === createPostBtns.NONE && "hidden",
              marginLeft: determineHoveredArrowPos() + "px",
            }}
            className={Styles.arrowImg}
          />
        </div>

        <div className={Styles.createpostBtnsMain}>
          <div className={Styles.createpostBtns}>
            <div onMouseEnter={() => setHovered(() => createPostBtns.REWARD)}>
              <Button
                label="Reward"
                variant="transparent"
                color="whiteColor"
                icon={<img fetchPriority="high" decoding="async"loading="lazy" src={rewardIconWhite} />}
                size="sizeAuto"
                onClick={handleclickReward}
              />
            </div>
            <div onMouseEnter={() => setHovered(() => createPostBtns.VIDEO)}>
              <Button
                label="Go Live"
                variant="transparent"
                color="whiteColor"
                icon={<FaVideo />}
                size="sizeAuto"
                onClick={handleclickGoLive}
              />
            </div>
            <div onMouseEnter={() => setHovered(() => createPostBtns.PHOTO)}>
              <Button
                label="Media"
                variant="transparent"
                color="whiteColor"
                icon={<FaImage />}
                size="sizeAuto"
                onClick={handleclick}
              />
            </div>
            <div onMouseEnter={() => setHovered(() => createPostBtns.EVENT)}>
              <Button
                label="Event"
                variant="transparent"
                color="whiteColor"
                icon={<FaCalendar />}
                size="sizeAuto"
                onClick={handleclickEvent}
              />
            </div>
          </div>
          <Button
            label="Post"
            variant="white"
            color="black"
            size="smallBtn"
            onClick={handleclick}
          />
        </div>
      </div>
      <CreateNewPostModal show={showPostModal} setShow={setShowPostModal} />
      <CreateNewEventModal show={showCreateEventModal} setShow={setShowCreateEventModal} />
      <CreateNewRewardModal show={showCreateRewardModal} setShow={setshowCreateRewardModal} />
      <GoLiveModal show={showGoLiveModal} setShow={setShowGoLiveModal} />
    </>
  );
};
export default CreateNewPost;
