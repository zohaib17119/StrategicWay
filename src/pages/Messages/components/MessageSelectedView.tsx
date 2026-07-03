import { useState, useEffect } from "react"; // Import React and useState
const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import Styles from "../styles.module.scss";
import SwiperCore from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import Heading from "src/components/common/Heading";
import { FaTimes } from "react-icons/fa";

SwiperCore.use([Navigation, Pagination]);

interface IMessageSelectedViewProps {
  getFilesAttachments: any;
  uploadFilesPathway: any;
  selectedMessage: any;
  preferenceEditReplyMessage: any;
  setSelectedMessage: any;
  setInputTextOfMessage: any;
  setPreferenceEditReplyMessage: any;
  setUploadAttachments: any;
  setUploadedAttachments: any;
  setUploadFilesPathway: any;
  msgSendingSignal: boolean;
}

const MessageSelectedView = ({
  getFilesAttachments,
  uploadFilesPathway,
  selectedMessage,
  preferenceEditReplyMessage,
  setSelectedMessage,
  setInputTextOfMessage,
  setPreferenceEditReplyMessage,
  setUploadAttachments,
  setUploadedAttachments,
  setUploadFilesPathway,
  msgSendingSignal,
}: IMessageSelectedViewProps) => {
  const [attachments, setAttachments] = useState(getFilesAttachments); // State for attachments

  const removeAttachment = (index) => {
    setAttachments((prevAttachments) => {
      const updatedAttachments = [...prevAttachments];
      updatedAttachments.splice(index, 1);
      if (updatedAttachments.length === 0) {
        // Check if it's the last attachment
        setSelectedMessage(null);
        if (setInputTextOfMessage) {
          setInputTextOfMessage = '';
        }
        setPreferenceEditReplyMessage("");
        setUploadAttachments([]);
        setUploadedAttachments([]);
        setUploadFilesPathway("");
      }
      return updatedAttachments;
    });
  };

  useEffect(() => {
    setAttachments(getFilesAttachments);
  }, [getFilesAttachments]);

  const recognizeAndRenderAttachedAssetInfo = (assetInfo, index) => {
    const fileInfo = assetInfo?.url
      ? String(assetInfo?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase()
      : String(assetInfo?.name)?.split(".").pop().toLowerCase();

    const attachmentStyle = {
      opacity: msgSendingSignal ? 0.6 : 1,
    };

    const attachmentName = assetInfo?.name;
    return (
      <div key={index} className={Styles.attachmentWrapper} title={attachmentName} >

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
                removeAttachment(index);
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
  if (preferenceEditReplyMessage !== "" || attachments?.length > 0) {

    return (
      <div className={Styles.selected_message_Attachments} id={Styles.attachmentWrapper} style={{ height: (selectedMessage?.attachments?.length > 0 || attachments.length > 0) ? '150px' : '60px' }}>
        <div className={Styles.overflowWrapper}>
          <div className={Styles.deselect_message_icon_container}>
            <FaTimes
              className={`${Styles.deselect_message_icon}`}
              onClick={() => {
                if (!msgSendingSignal) {
                  setSelectedMessage(null);
                  setPreferenceEditReplyMessage("");
                  setUploadAttachments([]);
                  setUploadedAttachments([]);
                  setUploadFilesPathway("");
                }
              }}
              style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer' }}
            />
          </div>
          <div className={`${Styles.selected_message_text_Attachments} f14`}>
            {attachments?.length > 0 ? (
              attachments?.map((assetInfo, index) => (
                <div key={index}>
                  {recognizeAndRenderAttachedAssetInfo(assetInfo, index)}
                </div>
              ))
            ) : null}
            {preferenceEditReplyMessage === "reply" && selectedMessage?.text
              ? selectedMessage.text
              : ""}
          </div>
          {msgSendingSignal && (
            <div className={Styles.sendingStatus}>
              <span className={Styles.dot1}></span>
              <span className={Styles.dot2}></span>
              <span className={Styles.dot3}></span>
            </div>
          )}
        </div>
      </div>
    );
  } else return null;
};

export default MessageSelectedView;
