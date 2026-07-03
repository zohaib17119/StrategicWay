const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import Styles from "../styles.module.scss";
import SwiperCore from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import Heading from "src/components/common/Heading";
import { getMediaType } from "src/utils/chat";
import { getFileExtension } from "src/utils/chat";
import { FaTimes } from "react-icons/fa";

SwiperCore.use([Navigation, Pagination]);

interface IAttachmentSelectedViewProps {
  uploadFilesPathway: any;
  selectedMessage: any;
  preferenceEditReplyMessage: any;
  setSelectedMessage: any;
  setInputTextOfMessage: any;
  setPreferenceEditReplyMessage: any;
  setUploadAttachments: any;
  setUploadFilesPathway: any;
  msgSendingSignal: boolean;

  chatId: string;
  emptyDirectMessageChatMessageReference: Function;

  audioAttachments: File[];
  setAudioAttachments: Function;

  videoAttachments: File[];
  setVideoAttachments: Function;

  fileAttachments: File[];
  setFileAttachments: Function;
}

const AttachmentSelectedView = ({
  uploadFilesPathway,
  selectedMessage,
  preferenceEditReplyMessage,
  setSelectedMessage,
  setInputTextOfMessage,
  setPreferenceEditReplyMessage,
  setUploadAttachments,
  setUploadFilesPathway,
  msgSendingSignal,
  emptyDirectMessageChatMessageReference,
  chatId,

  audioAttachments,
  setAudioAttachments,

  videoAttachments,
  setVideoAttachments,

  fileAttachments,
  setFileAttachments

}: IAttachmentSelectedViewProps) => {

  const removeVideoAttachment = (id) => {
    setVideoAttachments((prevAttachments) =>
      prevAttachments.filter((videoAttachment) => videoAttachment.id !== id)
    );
  }

  const removeAudioAttachment = (id) => {
    setAudioAttachments((prevAttachments) =>
      prevAttachments.filter((audioAttachment) => audioAttachment.id !== id)
    );
  }

  const removeFileAttachment = (id) => {
    setFileAttachments((prevAttachments) =>
      prevAttachments.filter((fileAttachment) => fileAttachment.id !== id)
    );
  }


  const renderAudioAttachments = (assetInfo) => {
    const fileInfo = getFileExtension(assetInfo);
    const attachmentStyle = {
      opacity: msgSendingSignal ? 0.6 : 1,
    };

    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo.id} className={Styles.attachmentWrapper} title={attachmentName} >

        <div className={Styles.attachmentContainer}>

          {(getMediaType(fileInfo) === "audio")
            && (
              <audio controls style={attachmentStyle}>
                <source
                  src={
                    assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)
                  }
                  type="audio/ogg"
                />
                Your browser does not support the audio element.
              </audio>
            )}

        </div>
        <div className={`${Styles.attachmentHoverEffect}`}>
          <Heading label={attachmentName} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "70%" }} />
          <div
            onClick={() => {
              if (!msgSendingSignal) {
                removeAudioAttachment(assetInfo.id);
              }
            }}
            style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer', position: "absolute", right: "5px", top: "3px", zIndex: "10" }}
          >
            <FaTimes />
          </div>
        </div>
      </div>
    );
  };

  const renderVideoAttachments = (assetInfo) => {
    const fileInfo = assetInfo?.url
      ? String(assetInfo?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase()
      : String(assetInfo?.name)?.split(".").pop().toLowerCase();

    const attachmentStyle = {
      opacity: msgSendingSignal ? 0.6 : 1,
    };

    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo.id} className={Styles.attachmentWrapper} title={attachmentName} >

        <div className={Styles.attachmentContainer}>
          {(getMediaType(fileInfo) === "video")
            && (
              <video height="200px" controls style={attachmentStyle}>
                <source
                  src={
                    assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)
                  }
                />
              </video>
            )}


        </div>
        <div className={`${Styles.attachmentHoverEffect}`}>
          <Heading label={attachmentName} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "70%" }} />
          <div
            onClick={() => {
              if (!msgSendingSignal) {
                removeVideoAttachment(assetInfo.id);
              }
            }}
            style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer', position: "absolute", right: "5px", top: "3px", zIndex: "10" }}
          >
            <FaTimes />
          </div>
        </div>
      </div>
    );
  };


  const recognizeAndRenderFileAttachments = (assetInfo) => {
    const fileInfo = assetInfo?.url
      ? String(assetInfo?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase()
      : String(assetInfo?.name)?.split(".").pop().toLowerCase();

    const attachmentStyle = {
      opacity: msgSendingSignal ? 0.6 : 1,
    };

    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo?.id} className={Styles.attachmentWrapper} title={attachmentName} >

        <div className={Styles.attachmentContainer}>
          {(fileInfo === 'jpg' || fileInfo === "svg" || fileInfo === "jpeg" || fileInfo === "png" || fileInfo === "webp" || fileInfo === "gif" || fileInfo === "xml")
            && (
              <img
                src={
                  assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)
                }
                alt={attachmentName}
                className={`${Styles.attachmentImage} native_file_uploader`}
                style={attachmentStyle}
              />
            )}
          {
            (fileInfo === "mp4" || fileInfo === "avi" || fileInfo === "mkv" || fileInfo === "mov" || fileInfo === "webm" || fileInfo === "flv" || fileInfo === "mpeg")
            && (
              <video height="200px" controls style={attachmentStyle}>
                <source
                  src={
                    assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)
                  }
                />
              </video>
            )}
          {(fileInfo === "mp3" || fileInfo === "aac" || fileInfo === "flac" || fileInfo === "ogg" || fileInfo === "wav" || fileInfo === "aiff" || fileInfo === "alac" || fileInfo === "wma" || fileInfo === "m4a")
            && (
              <audio controls style={attachmentStyle}>
                <source
                  src={
                    assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)
                  }
                  type="audio/ogg"
                />
                Your browser does not support the audio element.
              </audio>
            )}
          {(fileInfo === "pdf" || fileInfo === "doc" || fileInfo === "docx" || fileInfo === "txt") && (
            <img
              loading="lazy"
              src={fileInfo === "pdf" ? PDF : DOCX}
              alt={attachmentName}
              className={`${Styles.attachmentImage} native_file_uploader`}
              style={attachmentStyle}
            />
          )}
          {(fileInfo === "ppt" || fileInfo === "pptx" || fileInfo === "xls" || fileInfo === "xlsx" || fileInfo === "csv") && (
            <img
              loading="lazy"
              src={SHEET}
              alt={attachmentName}
              className={`${Styles.attachmentImage} native_file_uploader`}
              style={attachmentStyle}
            />
          )}

        </div>
        <div className={`${Styles.attachmentHoverEffect}`}>

          <Heading label={attachmentName} className="c-white f17 " customClasses="online-text" variant="heading6" style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", width: "70%" }} />

          <div
            onClick={() => {
              if (!msgSendingSignal) {
                removeFileAttachment(assetInfo.id);
              }
            }}
            style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer', position: "absolute", right: "5px", top: "3px", zIndex: "10" }}
          >
            <FaTimes />
          </div>
        </div>
      </div>
    );
  };

  if (audioAttachments?.length > 0 || videoAttachments?.length > 0 || fileAttachments?.length > 0) {

    return (
      <div className={Styles.selected_message_Attachments} id={Styles.attachmentWrapper} style={{ height: '150px' }}>
        <div className={Styles.overflowWrapper}>
          <div className={Styles.deselect_message_icon_container}>
            <FaTimes
              className={`${Styles.deselect_message_icon}`}
              onClick={() => {
                if (!msgSendingSignal) {
                  setSelectedMessage(null);
                  setPreferenceEditReplyMessage("");
                  setUploadAttachments([]);
                  setVideoAttachments([])
                  setUploadFilesPathway("");
                  setAudioAttachments([])
                  emptyDirectMessageChatMessageReference(chatId)
                }
              }}
              style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer' }}
            />
          </div>
          <div className={`${Styles.selected_message_text_Attachments} f14`}>
            {/*  render video attachments */}

            {videoAttachments?.length > 0 ? (
              videoAttachments?.map((assetInfo) => (
                // @ts-ignore additional type
                <div key={assetInfo.id}>
                  {renderVideoAttachments(assetInfo)}
                </div>
              ))
            ) : null}

            {audioAttachments?.length > 0 ? (
              audioAttachments?.map((assetInfo) => (
                // @ts-ignore additional type
                <div key={assetInfo?.id}>
                  {renderAudioAttachments(assetInfo)}
                </div>
              ))
            ) : null}
            {fileAttachments?.length > 0 ? (
              fileAttachments?.map((assetInfo) => (
                // @ts-ignore additional type
                <div key={assetInfo?.id}>
                  {recognizeAndRenderFileAttachments(assetInfo)}
                </div>
              ))
            ) : null}
          </div>
          {/* {msgSendingSignal && (
          <div className={Styles.sendingStatus}>
            <span className={Styles.dot1}></span>
            <span className={Styles.dot2}></span>
            <span className={Styles.dot3}></span>
          </div>
        )} */}
        </div>
      </div>
    );
  } else return null;
};

export default AttachmentSelectedView;
