import { HMSPeer } from "@100mslive/react-sdk";
import { use100Ms } from "src/hooks/use100Ms";
import Styles from './styles.module.scss'
import { BsMicMuteFill } from "react-icons/bs";

const UserCard = ({ peer }: { peer: HMSPeer }) => {
    const { 
        isLocalVideoEnabled, 
        isRemoteVideoEnabled, 
        videoRef, 
        screenSharing,
        isLocalAudioEnabled, 
        isRemoteAudioEnabled,
        localAudioLevel,
        peerAudioLevel
    } = use100Ms(peer);
    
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
            {/* User Video */}
            {renderUserWindow() ? (
                <div className={`${Styles.videoWrapper} ${isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                    <div className={Styles.slideVideoFull}>
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            playsInline
                        />
                        <div className={Styles.slideNameOverlay}>
                            {peer.name}
                            {isMuted && (
                                <span className={Styles.mutedIcon}>
                                    <BsMicMuteFill />
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <div className={Styles.avatarContainer}>
                    <div className={Styles.avatarSection}>
                        {peer?.metadata?.length && JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl ? (
                            <>
                                <div className={`${Styles.avatarWrapper} ${isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                                    <div className={Styles.slideImage}>
                                        <img
                                            src={JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl}
                                            alt={peer.name} />
                                        {isMuted && !screenSharing?.videoRef && (
                                            <div className={Styles.mutedIconAvatar}>
                                                <BsMicMuteFill />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={`${Styles.avatarWrapper} ${isSpeaking && !isMuted ? Styles.speaking : ''}`}>
                                    <div className={Styles.slideImage}>
                                        <div className={Styles.initialsAvatar}>
                                            {peer.name ? peer.name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2) : 'U'}
                                        </div>
                                        {isMuted && (
                                            <div className={Styles.mutedIconAvatar}>
                                                <BsMicMuteFill />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div className={Styles.slideName}>
                        {peer.name}
                    </div>
                </div>
            )}
            
            {/* Screen Share - Show below user video if screen sharing */}
            {screenSharing?.videoRef && (
                <div className={Styles.slideVideoFull}>
                    <video
                        ref={screenSharing?.videoRef}
                        autoPlay
                        muted
                        playsInline
                    />
                    <div className={Styles.slideNameOverlay}>
                        {screenSharing?.peerData?.name} sharing screen
                        {isMuted && (
                            <div className={Styles.mutedIcon}>
                                <BsMicMuteFill />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}

export default UserCard