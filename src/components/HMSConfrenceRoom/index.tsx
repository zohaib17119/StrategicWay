import { useEffect, useState } from "react";
import { use100Ms } from "src/hooks/use100Ms";
import {BsCameraVideo,BsCameraVideoOff,BsFillMicFill,BsFillMicMuteFill,BsRecordCircle,} from "react-icons/bs";
import { SlScreenDesktop } from "react-icons/sl";
import { TbScreenShareOff } from "react-icons/tb";
import { useCommunity } from "src/hooks/form/useCommunity";
import Peer from "./Peer";
import PeerVideo from "./peerVideo";
import Styles from "./styles.module.scss";
import { toast } from "react-toastify";
import Heading from "../common/Heading";
import { useAuth } from "src/hooks/useAuth";

interface IHMSConferenceRoomProps {
  meetingType?: string;
  varient?: string;
}

const HMSConferenceRoom = ({ meetingType = "" , varient }: IHMSConferenceRoomProps) => {
  const {
    peers,
    LocalPeer,
    isLocalAudioEnabled,
    toggleLocalAudio,
    isLocalVideoEnabled,
    toggleLocalVideo,
    amIScreenSharing,
    setScreenShareEnabled,
    toggleRecording,
    isRecordingOn,
  } = use100Ms();
    const { user } = useAuth();
  const {getPeersProfiles,getPeersProfilesGuest,store: { peerProfiles },} = useCommunity(null);
  const [peerWithDbData, stPeerWithDbData] = useState([]);

  useEffect(() => {
    if (!peers.length) return;
    const peersIds = peers?.map((peer) => peer.customerUserId);
    if (user) {
      getPeersProfiles(peersIds);
    } else {
      getPeersProfilesGuest(peersIds);
    }
  }, [peers]);

  useEffect(() => {
    if (meetingType == "interview") {
      stPeerWithDbData(peers);
    } else {
      if (!peerProfiles.length) return;
      const combinedData = peers.reduce((result, peer) => {
        const matchingProfile = peerProfiles.find(
          (profile) => profile._id === peer.customerUserId
        );
        if (matchingProfile) {
          result.push({
            ...peer,
            ...matchingProfile,
          });
        }
        return result;
      }, []);
      stPeerWithDbData(combinedData);
    }
  }, [peerProfiles, peers]);


  return (
    <>
      <div className={` ${Styles[meetingType]} ${Styles[varient]}`}>
         {varient == "essityGuestMeeting" &&
         <div className="mt-4">
           <Heading label="Meeting" variant="heading1" />
         </div>
         }
        {LocalPeer?.roleName == "host" || LocalPeer?.roleName == "speaker" ? (
          <ul className={`${Styles.eventActionsList} dflexCenter gap-3 mt-4`}>
            {LocalPeer?.roleName == "speaker" && (
              <>
                <li
                  className={`${Styles.recordScreen} ${isLocalAudioEnabled ? Styles.enablemic : ""} cursor-pointer`}
                  onClick={toggleLocalAudio}
                >
                  <span>
                    {isLocalAudioEnabled ? (
                      <span className={Styles.disableIcon}>
                        <BsFillMicFill />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <BsFillMicMuteFill />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {isLocalAudioEnabled ? "Mute" : "Unmute"}
                  </span>
                </li>
                <li
                  className={`${Styles.recordScreen} ${isLocalVideoEnabled ? Styles.enable : ""} cursor-pointer`}
                  onClick={toggleLocalVideo}
                >
                  <span>
                    {isLocalVideoEnabled ? (
                      <span className={Styles.disableIcon}>
                        <BsCameraVideo />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <BsCameraVideoOff />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {isLocalVideoEnabled ? "Turn off Camera" : "Turn on Camera"}
                  </span>
                </li>
              
              </>
            )}
            {LocalPeer?.roleName == "host" && (
              <>
                <li
                  className={`${Styles.recordScreen} ${isLocalAudioEnabled ? Styles.enable : ""} cursor-pointer`}
                  onClick={toggleLocalAudio}
                >
                  <span>
                    {isLocalAudioEnabled ? (
                      <span className={Styles.disableIcon}>
                        <BsFillMicFill />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <BsFillMicMuteFill />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {isLocalAudioEnabled ? "Turn off microphone" : "Turn on microphone"}
                  </span>
                </li>
                <li
                  className={`${Styles.recordScreen} ${isLocalVideoEnabled ? Styles.enable : ""} cursor-pointer`}
                  onClick={toggleLocalVideo}
                >
                  <span>
                    {isLocalVideoEnabled ? (
                      <span className={Styles.disableIcon}>
                        <BsCameraVideo />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <BsCameraVideoOff />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {isLocalVideoEnabled ? "Turn off Camera" : "Turn on Camera"}
                  </span>
                </li>
                <li
                  className={`${Styles.shareScreen} ${Styles.recordScreen} ${amIScreenSharing ? Styles.enable : ""} cursor-pointer`}
                  onClick={() =>
                    setScreenShareEnabled(amIScreenSharing ? false : true)
                  }
                >
                  <span>
                    {amIScreenSharing ? (
                      <span className={Styles.disableIcon}>
                        <TbScreenShareOff />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <SlScreenDesktop />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {!amIScreenSharing ? "Share" : "Stop Sharing"} Screen
                  </span>
                </li>
                <li
                  className={`${Styles.recordScreen} cursor-pointer`}
                  onClick={() => {
                    if (isRecordingOn) {
                      toast.success("Recording ended");
                    } else {
                      toast.success("Recording started");
                    }
                    toggleRecording();
                  }}
                >
                  <span>
                    {isRecordingOn ? (
                      <span className={Styles.recordingIcon}>
                        <BsRecordCircle />
                      </span>
                    ) : (
                      <span className={Styles.enableIcon}>
                        <BsRecordCircle />
                      </span>
                    )}
                  </span>
                  <span className={`px-1 ${Styles.iconText}`}>
                    {isRecordingOn ? "End Recording" : "Record"}
                  </span>
                </li>
              </>
            )}
          </ul>
        ) : (
          ""
        )}
        <div className={Styles.allScreen}>
          <div
            className={`${Styles.peerVideosMapCaontainer} dflexCenter align-items-start gap-3`}
          >
            {peers?.map((peer) => {
              return <PeerVideo key={peer.id} peer={peer} />;
            })}
          </div>
          <div>
            <p>Hosts:</p>
            <div className={`dflexCenter justify-content-center mb-3 ${Styles.AllHosts}`}>
              {peerWithDbData
                .filter((val) => val?.roleName == "host")
                .map((peer) => (
                  <Peer key={peer.id} peer={peer} />
                ))}
            </div>
            {peerWithDbData.filter((val) => val?.roleName == "speaker")
              .length ? (
              <p>Speakers:</p>
            ) : (
              ""
            )}
            <div className={`dflexCenter justify-content-center ${Styles.AllSpeakers}`}>
              {peerWithDbData
                .filter((val) => val?.roleName == "speaker")
                .map((peer) => (
                  <Peer key={peer.id} peer={peer} />
                ))}
            </div>

            {peerWithDbData.filter((val) => val?.roleName == "listener")
              .length ? (
              <p>Listener:</p>
            ) : (
              ""
            )}
            <div className="dflexCenter">
              {peerWithDbData
                .filter((val) => val?.roleName == "listener")
                .map((peer) => (
                  <Peer key={peer.id} peer={peer} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HMSConferenceRoom;
