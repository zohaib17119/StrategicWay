import { HMSPeer } from "@100mslive/react-sdk";
import { use100Ms } from "src/hooks/use100Ms";
import Styles from './styles.module.scss'

function PeerVideo({ peer }: { peer: HMSPeer }) {
    const {isLocalVideoEnabled,isRemoteVideoEnabled,localAudioLevel, videoRef,screenSharing} = use100Ms(peer);

    const width = isRemoteVideoEnabled ? "100%" : "auto";

    return (
        <div className={`${Styles.videoMain}`} style={{ width }}>
            {screenSharing?.videoRef && (
                <>
                    <div className={Styles.screenSharing}>
                        <video
                            ref={screenSharing?.videoRef}
                            autoPlay
                            muted
                            playsInline
                        />
                        <p>{screenSharing?.peerData?.name} is sharing screen</p>
                    </div>
                </>
            )}
            {isLocalVideoEnabled && (
                <div className={`${peer.isLocal ? Styles.guestVideo : Styles.hosttVideo}`}>
                <video
                    ref={videoRef}
                    className={`peer-video ${Styles.norVideo} ${localAudioLevel > 10 ? Styles.meetingvideoSpeaker : Styles.meetingvideoNotSpeaker}  ${peer.isLocal ? "local" : ""}`}
                    autoPlay
                    muted
                    playsInline
                    style={{ display: peer.isLocal ? !isLocalVideoEnabled ? "none" : "block" : !isRemoteVideoEnabled ? "none" : "block", }}
                />
                 <p style={{ display: peer.isLocal ? !isLocalVideoEnabled ? "none" : "block" : !isRemoteVideoEnabled ? "none" : "block", }} >{peer?.name}</p>
            </div>
             )}
        </div>
    );
}

export default PeerVideo;
