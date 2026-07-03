/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import SwiperCore from "swiper";
import { Navigation, Pagination } from "swiper/modules";
const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import { BiLike, BiSolidLike } from "react-icons/bi";
import MessageAction from "src/components/ChatMessage/components/messageActions";
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import Heading from "../common/Heading";
import { UserPresenceStatus } from "../Presence";
import RenderAvatar from "../common/RenderAvatar";

SwiperCore.use([Navigation, Pagination]);

const ChatMessage = (props: any) => {
  const senderId = props?.from?._id;
  const receiverId = props?.to?._id;
  const userId = props?.user?._id;
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(props?.likeCount);
  const [messageLikeUserId, setMessageLikeUserId] = useState("");
  const [text_reply, setTextReply] = useState(props?.text_reply);
  const [likes, setLikes] = useState(props?.likes);
  const [userInfo, setUserInfo] = useState(null);

  const recognizeAttachmentTypeAndReturn = (attachment: any) => {

    const fileInfo = String(attachment?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase();

    if (fileInfo === 'jpg' || fileInfo === "svg" || fileInfo === "jpeg" || fileInfo === "png" || fileInfo === "webp" || fileInfo === "gif" || fileInfo === "xml") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />


          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(attachment?.type)}`,
            }}
            target="_blank"
          >

            <img
              src={attachment?.url}
              alt="chat image"
              className={Styles.imagesStyling}
            />
          </Link>
        </div>
      );
    } else if (fileInfo === "mp4" || fileInfo === "avi" || fileInfo === "mkv" || fileInfo === "mov" || fileInfo === "webm" || fileInfo === "flv" || fileInfo === "mpeg") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />
          </div>
          <video height="200px" controls>
            <source src={attachment?.url} />
          </video>
        </div>
      );
    } else if (fileInfo === "mp3" || fileInfo === "aac" || fileInfo === "flac" || fileInfo === "ogg" || fileInfo === "wav" || fileInfo === "aiff" || fileInfo === "alac" || fileInfo === "wma" || fileInfo === "m4a") {
      return (

        <audio controls style={{ height: "80px", width: "400px" }}>
          <source src={attachment?.url} type="audio/ogg" />
          Your browser does not support the audio element.
        </audio>


      );
    } else if (fileInfo == "pdf") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />


          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(fileInfo)}`,
            }}
            target="_blank"
          >
            {/* <a href={attachment?.url} target="_blank"> */}
            <img fetchPriority="high" decoding="async"loading="lazy" src={PDF} alt="file" className={Styles.documentsStyling} />
            {/* </a> */}
          </Link>


        </div>

      );
    } else if (fileInfo == "doc" || fileInfo == "docx") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />
          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(fileInfo)}`,
            }}
            target="_blank"
          >
            <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} />
          </Link>
        </div>

      );
    } else if (fileInfo == "ppt" || fileInfo == "pptx") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />
          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(fileInfo)}`,
            }}
            target="_blank"
          >
            <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
          </Link>
        </div>
      );
    } else if (fileInfo == "xls" || fileInfo == "xlsx") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />
          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(fileInfo)}`,
            }}
            target="_blank"
          >
            <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
          </Link>
        </div>
      );
    } else if (fileInfo == "txt") {
      return (
        <div className={Styles.attachParent}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "80%" }} />
          </div>
          <Link
            to={{
              pathname: `/chat/open/asset/${props?.chatId}`,
              search: `?asset=${encodeURIComponent(
                attachment?.url
              )}&assetType=${encodeURIComponent(fileInfo)}`,
            }}
            target="_blank"
          >
            <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" />
          </Link>
        </div>
      );
    } else return null;
  };

  const onLikePress = async () => {
    if (!props?.disableFormIfSubmit) {
      setIsLiked((prevState) => !prevState);
      await props?.onLikePress(isLiked, messageLikeUserId);
    }
  };

  useEffect(() => {
    setLikeCount(props?.likeCount);
    setTextReply(props?.text_reply ? props?.text_reply : null);
    setLikes(props?.likes);
    setUserInfo(
      senderId == userId
        ? props?.from
        : senderId !== userId
          ? props?.from
          : receiverId == userId
            ? props?.to
            : props?.from
    );
  }, [props]);

  useEffect(() => {
    if (
      likes?.length > 0 &&
      likes?.filter((like, index) => like?.userId == props?.user?._id)?.length >
      0
    ) {
      setIsLiked(true);
      setMessageLikeUserId(likes[0]?.id);
    }
  }, [likes]);

  const renderAttachmentsSwiper = () => {
    return (
      <>
        {props.attachments?.map((attachment, index) => (
          <div key={index}>
            {recognizeAttachmentTypeAndReturn(attachment)}
          </div>
        ))}
      </>
    );
  };
  return (

    <>
      <Row>
        <Col>
          <div className={`${Styles.ChatMessageMain}`}>
            <div className={Styles.userInfo}>
              <div className={Styles.userImg45}>

                <RenderAvatar
                  image={userInfo?.profilePicUrl}
                  varaint="round"
                  name={`${userInfo?.firstName} ${userInfo?.lastName}`}
                  size="m-small"
                />
                {props.time === "online" ? "" : props.time}
                {userInfo?._id && userInfo?.businessId &&
                  <span style={{ position: "absolute", top: "22px", left: "26px", zIndex: 10 }} >
                    <UserPresenceStatus userId={userInfo?._id} businessId={userInfo?.businessId} fetchFromReduxOnly={true} showOfflineSymbol={true} />
                  </span>
                }
              </div>
              <span className={Styles.username}>
                <span>{`${userInfo?.first_name
                    ? userInfo?.first_name
                    : userInfo?.firstName ? userInfo?.firstName : 'Anonymous'
                  } ${userInfo?.last_name ? userInfo?.last_name : userInfo?.lastName ? userInfo?.lastName : ''
                  }`}</span>
                {props.user_time ? (
                  <span className={`${global.cGray} ${Styles.userTime}`}>
                    {" "}
                    {props.user_time}{" "}
                  </span>
                ) : (
                  ""
                )}
              </span>
            </div>
            {!props?.isDeleted && (
              <MessageAction {...props} text_reply={text_reply} />
            )}
          </div>
        </Col>
      </Row>
      <Row>
        <Col className={Styles.uploadContent}>
          {props?.isDeleted ? (
            <p className={`${Styles.reciever} `}> <em> Message was deleted</em></p>
          ) : (
            <>
              <div className={Styles.imgWrap}>
                {props.attachments?.length ? renderAttachmentsSwiper() : null}
              </div>
              {text_reply && (
                <>
                  {text_reply?.text ? (
                    <p
                      className={`${props.text === "sender"
                          ? Styles.reciever
                          : Styles.sender
                        } ${text_reply ? Styles.replied : ''}`}
                    >
                      {text_reply?.text}
                    </p>
                  ) : text_reply?.attachments?.length ? (
                    text_reply?.attachments?.map((attachment, index) => (
                      <React.Fragment key={index}>
                        {recognizeAttachmentTypeAndReturn(attachment)}
                      </React.Fragment>
                    ))
                  ) : null}
                </>
              )}
              {props.text_description && (
                <p
                  className={`${props.text === "sender" ? Styles.sender : Styles.reciever
                    } `}
                >
                  {props.text_description.trimEnd()}{" "}
                  {props?.isChatEdited && (
                    <span className={Styles.Edit}>(Edited)</span>
                  )}
                </p>
              )}
              <p className={Styles.replyButton}>
                <span
                  className={`cursor-pointer`}
                  onClick={() => props.onReplyPress()}
                >
                  Reply
                </span>
                <span
                  className={`cursor-pointer ${isLiked ? Styles.liked : ""}`}
                  onClick={() => onLikePress()}
                >
                  {isLiked ? (
                    <BiSolidLike className={Styles.mainMsgLikeIcon} />
                  ) : (
                    <BiLike className={Styles.mainMsgLikeIcon} />
                  )}{" "}
                  {likeCount !== 0 && likeCount}
                </span>
              </p>
            </>
          )}
        </Col>
      </Row>
    </>
  );
};

export default ChatMessage;
