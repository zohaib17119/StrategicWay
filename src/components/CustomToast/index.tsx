import { useSpring, animated } from "@react-spring/web";
import { useNavigate } from "react-router-dom";
import { useTimeout } from "src/hooks/useTimeout"; // Adjust the path accordingly
import "./styles.css";
import { FileStorage } from "src/Services/FileStorage.service";
import { getInitials } from "src/utils/getInitials";
import { useEffect, useMemo, useState } from "react";
import { useTextProcessor } from "src/hooks/usePlainTextToMentionTextProcess";
import { TrimmerWithSpanStrcuture } from "src/utils/trimmer";

export const Toast = ({ id, children: { title, type, message, businessId = "", userName = "", senderId = "", image = "", url = "", state = {} }, close }) => {
    const [isImageValid, setIsImageValid] = useState(false);
    const navigate = useNavigate();
    const [processedText, setProcessedText] = useState<JSX.Element[]>([]);
    const { processTextWithMentionsAndLinks } = useTextProcessor();
    const { pause, resume } = useTimeout(() => close(id), 10000);

    function messageTrimmer(inputString) {
        return inputString.length > 60 ? inputString.substring(0, 60) + "..." : inputString;
    }
    useMemo(() => {
        if (FileStorage.userProfileGet(businessId, senderId)) {
            const img = new Image();
            img.src = FileStorage.userProfileGet(businessId, senderId);
            img.onload = () => setIsImageValid(true);
            img.onerror = () => setIsImageValid(false);
        } else {
            setIsImageValid(false);
        }
    }, [FileStorage.userProfileGet(businessId, senderId)]);
    const springs = useSpring({
        from: { y: 100 },
        to: { y: 0 },
    });

    const handleClick = () => {
        navigate(url, { state: state });
        close(id);
    };

    const handleDismissClick = (event) => {
        event.stopPropagation();
        close(id);
    };
    useEffect(() => {
        if (message) {
            const processed = processTextWithMentionsAndLinks(message);
            setProcessedText(processed);
        }
    }, [message]);
    const renderToast = () => {
        if (type === "direct" || type === "groupChat" || type === "subSpaceChat") {
            return (
                <animated.div
                    style={{ ...springs }}
                    onMouseEnter={pause}
                    onMouseLeave={resume}
                    className="notification-message-box"
                >
                    <div className="notification-header">{title}</div>
                    <div className="message-notification-content">
                        <div className="message-notification-image">
                            {!isImageValid ?
                                <p className="avatarStyling">{getInitials(userName)}</p> :
                                <img fetchPriority="high" decoding="async"className="message-notification-profile-image" src={FileStorage.userProfileGet(businessId, senderId)} alt="" />
                            }
                        </div>
                        <div className="message-notification-content-section">
                            <div className="message-notification-sender">{userName}</div>
                            <div className="message-notification-message" dangerouslySetInnerHTML={{ __html: message }} />
                            <div className="notification-button-box" style={{ marginTop: "10px" }}>
                                <button className="notification-reply" onClick={handleClick}>Reply</button>
                                <button onClick={handleDismissClick} className="notification-dismiss">Dismiss</button>
                            </div>
                        </div>
                    </div>
                </animated.div>
            );
        }

        if (type === "notification") {
            return (
                <animated.div
                    style={{ ...springs }}
                    onClick={handleClick}
                    onMouseEnter={pause}
                    onMouseLeave={resume}
                    className="notification-box"
                >
                    <div className="notification-header">{title}</div>
                    <div className="notification-content">
                        <div className="message-notification-message" dangerouslySetInnerHTML={{ __html: userName + " " + messageTrimmer(message) }} />
                        {/* QA Don't want the username in notification message */}
                        {/* <div className="message-notification-message" dangerouslySetInnerHTML={{ __html: messageTrimmer(message) }} /> */}
                        <div className="notification-button-box">
                            <button onClick={handleDismissClick} className="notification-dismiss">Dismiss</button>
                        </div>
                    </div>
                </animated.div>
            );
        }

        if (type === "message") {
            return (
                <animated.div
                    style={{ ...springs }}
                    onMouseEnter={pause}
                    onMouseLeave={resume}
                    className="notification-box"
                    onClick={handleClick}
                >
                    <div className="notification-header">{title}</div>
                    <div className="message-notification-content">
                        <div className="message-notification-image">
                            {!isImageValid ?
                                <p className="avatarStyling">{getInitials(userName)}</p> :
                                <img fetchPriority="high" decoding="async"src={FileStorage.userProfileGet(businessId, senderId)} alt="" />
                            }
                        </div>
                        <div className="message-notification-content-section">
                            <div className="message-notification-sender">{userName}</div>
                            <div className="message-notification-message">{TrimmerWithSpanStrcuture(processedText,20)}</div>
                            <div className="notification-button-box" style={{ marginTop: "10px" }}>
                                <button className="notification-reply">Reply</button>
                                <button onClick={handleDismissClick} className="notification-dismiss">Dismiss</button>
                            </div>
                        </div>
                    </div>
                </animated.div>
            );
        }
    };

    return <>{renderToast()}</>;
};
