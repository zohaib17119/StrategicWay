import { HMSPeer } from "@100mslive/react-sdk";
import { use100Ms } from "src/hooks/use100Ms";
import Styles from './styles.module.scss'
import { Tooltip } from "react-bootstrap";
import RenderAvatar from "../common/RenderAvatar";
import { BsMicMuteFill } from "react-icons/bs";

function WorkspacePeerVideo({ peer }: { peer: HMSPeer }){
    const {
        // Local Peer Actions
        isLocalVideoEnabled,
        isLocalAudioEnabled,
        localAudioLevel,

        // Remote Peer Actions
        isRemoteVideoEnabled,
        isRemoteAudioEnabled,
        peerAudioLevel,
        videoRef,
    } = use100Ms(peer);

    const tooltip = (
        <Tooltip id="tooltip" >
            <strong>{peer?.name}</strong>
        </Tooltip>
    );

    const renderUserWindow = () => {
        if (peer?.isLocal && !isLocalVideoEnabled) {
            return false
        } else if (peer?.isLocal && isLocalVideoEnabled) {
            return true
        } else if (!peer?.isLocal && !isRemoteVideoEnabled) {
            return false
        } else if (!peer?.isLocal && isRemoteVideoEnabled) {
            return true
        }
    }

    // Check if peer is speaking - use appropriate audio level based on local/remote
    const audioLevel = peer?.isLocal ? localAudioLevel : peerAudioLevel;
    const isSpeaking = audioLevel > 8;
    
    // Check if peer is muted - use appropriate state based on local/remote
    const isMuted = peer?.isLocal ? !isLocalAudioEnabled : !isRemoteAudioEnabled;

    return (
        <>
            {renderUserWindow() ? (
                <div className={`${Styles.videoContainer} ${isSpeaking && !isMuted ? Styles.speaking : ''} `}>
                    <video
                        ref={videoRef}
                        className={`peer-video ${peer?.isLocal ? "local" : ""} ${Styles.mainVideo}`}
                        autoPlay
                        muted
                        playsInline
                        style={{
                            display: peer?.isLocal
                                ? !isLocalVideoEnabled
                                    ? "none"
                                    : "block"
                                : !isRemoteVideoEnabled
                                    ? "none"
                                    : "block",

                        }}
                    />
                    {isMuted && (
                        <div className={Styles.videoMutedIcon}>
                            <BsMicMuteFill />
                        </div>
                    )}
                </div>
            ) : (
                <div className={`py-2 h-100 ${Styles.myAvatar}`}>
                    <div className={Styles.avatarWithIndicator}>
                        <div className={` ${!isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                            {peer?.metadata?.length && JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl ?
                                <div className={`${Styles.avatarWrapper} ${isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                                    <div className={Styles.slideImage}>
                                        <img
                                            src={JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl}
                                            alt={peer?.name} />
                                    </div>
                                    {isMuted && (
                                        <div className={Styles.mutedIconAvatar}>
                                            <BsMicMuteFill />
                                        </div>
                                    )}
                                </div>
                                :
                                <div className={`${Styles.avatarWrapper} ${isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                                    <div className={Styles.slideImage}>
                                        <div className={Styles.initialsAvatar}>
                                            {peer?.name ? peer.name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2) : 'U'}
                                        </div>
                                    </div>
                                    {isMuted && (
                                        <div className={Styles.mutedIconAvatar}>
                                            <BsMicMuteFill />
                                        </div>
                                    )}
                                </div>
                            }
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default WorkspacePeerVideo;
