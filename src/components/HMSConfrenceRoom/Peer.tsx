  import {HMSPeer} from "@100mslive/react-sdk";
  import { use100Ms } from "src/hooks/use100Ms";
  import { Dropdown } from "react-bootstrap";
  import RenderAvatar from "../common/RenderAvatar";
  import Styles from './styles.module.scss'
  import { MdVerified } from "react-icons/md";

  function Peer({ peer }: { peer: HMSPeer }) {
    const {
      LocalPeer,
      isLocalVideoEnabled,
      isLocalAudioEnabled,
      toggleLocalAudio,
      toggleLocalVideo,
      isRemoteAudioEnabled,
      isRemoteVideoEnabled,
      toggleRemoteAudio,
      toggleRemoteVideo,
      changePeerRole,
      removePeer,
      localAudioLevel,
      setScreenShareEnabled,
      amIScreenSharing,
      isRecordingOn,
      toggleRecording
    } = use100Ms(peer);

    const changeRoleOfPeer = async (newPeerRole: "speaker" | "host" | "listener" | "contributor" | "viewer", peerId) => {
      changePeerRole(newPeerRole, peerId, true);
    };
    

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        className="peer-container"
      >

        {peer.isLocal && (
          <div>
            <Dropdown className={Styles.dropdownUser}>
              <Dropdown.Toggle className="dropdown-qambar" variant="transparent" id="dropdown-basic">
                <div className={`${Styles.peerAvatarMain} dflexCenter`} >
                  {/* @ts-ignore //added this beacuse when u extends interface it causes error in 100ms peer in other files   */}
                  <div className={localAudioLevel > 10 ? Styles.meetingSpeaker : Styles.meetingNotSpeaker}>
                    <RenderAvatar name={peer.name} varaint="round" size="large" />
                  </div>
                  <p className='text-center oneline-text f16 dflexCenter justify-content-center gap-1'>
                    <span>{peer.name}  <span className='c-primary'> <MdVerified /> </span></span>
                    <span className="d-block">{peer.isLocal ? "(You)" : ""}</span>
                  </p>
                  {
                    peer?.roleName == "host" &&
                    <p className='text-center oneline-text f10 c-gray'>Host</p>
                  }
                </div>
              </Dropdown.Toggle>
              {
                peer.isLocal && ["host", "speaker", "contributor"].includes(peer?.roleName) && (
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={toggleLocalAudio}>
                      {isLocalAudioEnabled ? "Mute" : "Unmute"} audio
                    </Dropdown.Item>
                    {peer?.roleName == "host" && (
                      <Dropdown.Item onClick={toggleLocalVideo}>
                        {isLocalVideoEnabled ? "Mute" : "Unmute"} video
                      </Dropdown.Item>
                    )}
                    {peer?.roleName == "host" && (
                      <>
                        <Dropdown.Item
                          onClick={() =>
                            setScreenShareEnabled(amIScreenSharing ? false : true)
                          }
                        >
                          {!amIScreenSharing ? "Share" : "End Screen"} Screen
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            toggleRecording()
                          }
                        >
                          {isRecordingOn ? "Stop" : "Start"} Recording
                        </Dropdown.Item>
                      </>
                    )}
                  </Dropdown.Menu>
                )
              }
            </Dropdown>
          </div>
        )}

        {!peer.isLocal && (
          <Dropdown className={Styles.dropdownUser}>
            <Dropdown.Toggle className="dropdown-qambar" variant="transparent" id="dropdown-basic">
              <div className={`${Styles.peerAvatarMain} dflexCenter`}>
                {/* @ts-ignore //added this beacuse when u extends interface it causes error in 100ms peer in other files   */}
                <RenderAvatar image={peer?.profilePicUrl} name={peer.name} varaint="round" size="large" />
                <p className='text-center oneline-text f16 dflexCenter justify-content-center gap-1'>
                  <span>{peer.name}</span> <span className='c-primary'> <MdVerified /> </span>
                </p>
                {
                  peer?.roleName == "host" &&
                  <p className='text-center oneline-text f10 c-gray'>Host</p>
                }
              </div>
            </Dropdown.Toggle>
            {LocalPeer?.roleName == "host" && (
              <Dropdown.Menu>
                <Dropdown.Item onClick={toggleRemoteAudio}>
                  {isRemoteAudioEnabled ? "Mute" : "Unmute"} user audio
                </Dropdown.Item>
                <Dropdown.Item onClick={toggleRemoteVideo}>
                  {isRemoteVideoEnabled ? "Mute" : "Unmute"} user video
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() =>
                    changeRoleOfPeer(
                      peer?.roleName == "listener"
                        ? "speaker"
                        : peer?.roleName == "speaker"
                          ? "host"
                          :  "contributor",
                      peer?.id
                    )
                  }
                >
                  Change role to
                  {peer?.roleName == "listener"
                    ? " Speaker"
                    : peer?.roleName == "speaker"
                      ? "Host"
                      :  "contributor"}
                </Dropdown.Item>

                <Dropdown.Item
                  onClick={() =>
                    removePeer(peer?.id, "Any reason to remove this member")
                  }
                >
                  Remove User
                </Dropdown.Item>
              </Dropdown.Menu>
            )}
          </Dropdown>
        )}
      </div>
    );
  }

  export default Peer;
