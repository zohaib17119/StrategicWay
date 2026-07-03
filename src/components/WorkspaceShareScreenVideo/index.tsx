import { HMSPeer } from "@100mslive/react-sdk";
import { use100Ms } from "src/hooks/use100Ms";
import Styles from "./styles.module.scss";
import { Tooltip, OverlayTrigger, ProgressBar } from "react-bootstrap";
import { MdCoPresent } from "react-icons/md";
import { BsFullscreen } from "react-icons/bs";
import { useLocation } from "react-router-dom";

function WorkspaceShareScreenVideo({ amIScreenSharing, peer, width, height, displayText, miniLayout = false, progressBar = 0, dismissPopup, handleFullScreenToggle, bottomPeer, isInModal = false }:
    { amIScreenSharing?: boolean; peer: HMSPeer, width: string, height?: string, displayText: boolean, miniLayout?: boolean, bottomPeer?: boolean, progressBar?: number, dismissPopup?: (param: boolean) => void, handleFullScreenToggle?: (peerId: string) => void, isInModal?: boolean }) {
    const {
        screenSharing,
    } = use100Ms(peer);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get("id");

    const isOnSpecificRoute = location.pathname === "/workspacesfile/webcams" && id;
    const tooltip = (
        <Tooltip id="tooltip" >
            <strong>{peer?.name} sharing screen</strong>
        </Tooltip>
    );
    const fullScreenTooltip = (
        <Tooltip id="fullScreenTooltip">
            <strong>Full screen</strong>
        </Tooltip>
    );
    return (
        <div className={miniLayout ? "d-flex flex-column align-items-center justify-content-center shadow" : ""} style={{ position: "relative" }}>

            {screenSharing?.videoRef && (
                <>
                    {bottomPeer &&
                        <span className={Styles.screenSharingPerson}>
                            <MdCoPresent className={Styles.myshareScreenIcon} />
                            {screenSharing?.peerData?.name} is presenting
                        </span>
                    }

                    {miniLayout &&
                        <div className="">
                            {displayText && miniLayout ?
                                <>
                                    <div style={{ fontSize: "11px" }} className="d-flex align-items-center bg-white px-2 rounded-top justify-content-between w-100 rounded-3 position-relative">

                                        {
                                            <span>
                                                {screenSharing?.peerData?.name} is presenting
                                            </span>
                                        }

                                        <span onClick={() => dismissPopup(false)} className="c-secondary cursor-pointer">
                                            Dismiss
                                        </span>
                                    </div>
                                    <ProgressBar
                                        style={{ width: width, height: "5px" }}
                                        variant="red" animated={true} now={progressBar} />
                                </>
                                : ""}

                        </div>}
                    <div className={Styles.mainLayout}>
                        {(screenSharing?.videoRef && !isInModal && isOnSpecificRoute) && ( // Check if on the specific route
                            <div className={Styles.fullScreenBtnContainer}>
                                <OverlayTrigger placement="top" overlay={fullScreenTooltip}>
                                    <button className={Styles.fullScreenBtn}  onClick={() => handleFullScreenToggle?.(peer.id)}>
                                        <BsFullscreen />
                                    </button>
                                </OverlayTrigger>
                            </div>
                        )}
                        <video
                            ref={screenSharing?.videoRef}
                            autoPlay
                            muted
                            playsInline
                            style={{
                                width: width,
                                height: height,
                                borderRadius: miniLayout ? "0px 0px 10px 10px" : "10px",
                                background: "#000",
                                display: "flex",
                                marginBottom: miniLayout ? 0 : 0
                            }}

                        />
                    </div>

                    {displayText && !miniLayout ?
                        <OverlayTrigger placement="right" overlay={tooltip}>
                            <p style={{ display: screenSharing?.videoRef ? "block" : "none" }} className={Styles.UsersNameStyling}>{screenSharing?.peerData?.name} sharing screen</p>
                        </OverlayTrigger>
                        : null}

                </>
            )}
        </div>
    );
}

export default WorkspaceShareScreenVideo;