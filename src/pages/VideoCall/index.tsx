import { lazy } from "react";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import "./style.css";
import Heading from "src/components/common/Heading";

interface IVideoRoomProps {
  buttonTitle?: string;
  meetingStatus?: string;
  customClass?: string;
  meetingType?: string;
  conversationRecap?: string;
  onJoinCall?: () => void;
  buttonLoading?: boolean;
}

const VideoRoom = ({
  buttonTitle = "",
  meetingStatus = "",
  conversationRecap,
  customClass = "",
  meetingType,
  onJoinCall = () => {},
  buttonLoading = false,
}: IVideoRoomProps) => {
    const { permission, user } = useAuth();
  return (
    <div className={`videoCallMain_div ${customClass}`}>
      {meetingType == "essityGuest" && 
        <div className="my-4">
          <Heading label="Meeting" variant="heading1"/> 
        </div>
      }
      <div className="videoCallnotJoin_screen_main">
        <div className="videoCallnotJoin_screen mb-3">
          <div className="UserImg">
            <RenderAvatar
              image={user?.profilePicUrl}
              name={user ? `${user?.firstName} ${user?.lastName}` : 'Guest User'}
              varaint="round"
              size="medium"
            />
          </div>
          {meetingStatus == "started" ? (
            <div className="camMicBtn">
              {/* <span className="microphone">
                <IoMicOutline />
              </span>
              <span className="video">
                <CiVideoOff />
              </span> */}
            </div>
          ) : null}
        </div> 
        {conversationRecap && (
          <div>
            <Heading label="Conversation Recap" customClasses="f20 graphik-reg"/>
            <p className="f14 graphik-reg color-grey mt-2 conversationRecap">{conversationRecap}</p>
          </div>
        )}
        {buttonTitle !== "ended" && (
          <Button
            type="submit"
            label={buttonTitle}
            onClick={onJoinCall}
            customClasses="videoSpaceBtn"
            isLoading={buttonLoading}
          />
        )}
      </div>
    </div>
  );
};

export default VideoRoom;
