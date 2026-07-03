import { HMSPeer } from "@100mslive/react-sdk";
import Styles from './styles.module.scss'

interface ScreenShareProps {
    peer: HMSPeer;
    screenSharing: any;
}

const ScreenShare = ({ peer, screenSharing }: ScreenShareProps) => {
    return (
        <>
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
                    </div>
                </div>
            )}
        </>

    )
}

export default ScreenShare