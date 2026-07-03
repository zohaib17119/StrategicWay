const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import Styles from "../styles.module.scss";
import SwiperCore from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import Heading from "src/components/common/Heading";
import { getAudioFileExtension, getMediaType } from "src/utils/chat";
import { FaTimes } from "react-icons/fa";
import React from "react";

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
    const fileInfo = getAudioFileExtension(assetInfo);
    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo?.id} style={{ position: "relative" }} title={attachmentName} >
        <div className="d-flex">
          {(getMediaType(fileInfo) === "audio") && (
            <audio controls >
              <source src={assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)} type="audio/ogg" />
              Your browser does not support the audio element.
            </audio>
          )}
        </div>
        <div className={`${Styles.AttachmentCrossButton}`} onClick={() => {
          if (!msgSendingSignal) {
            removeAudioAttachment(assetInfo.id);
          }
        }}>
          <FaTimes />
        </div>
      </div>
    );
  };

  const renderVideoAttachments = (assetInfo) => {
    const fileInfo = assetInfo?.url ? String(assetInfo?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase() : String(assetInfo?.name)?.split(".").pop().toLowerCase();
    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo?.id} className={Styles.AttachmentWrapper} title={attachmentName} >
        <div className="d-flex">
          {(getMediaType(fileInfo) === "video") && (
            <video controls>
              <source src={assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)} />
            </video>
          )}
        </div>
        <div className={`${Styles.AttachmentCrossButton}`} onClick={() => {
          if (!msgSendingSignal) {
            removeVideoAttachment(assetInfo.id);
          }
        }}>
          <FaTimes />
        </div>
      </div>
    );
  };


  const recognizeAndRenderFileAttachments = (assetInfo) => {
    const fileInfo = assetInfo?.url ? String(assetInfo?.url)?.split(/[#?]/)[0].split(".").pop().trim().toLowerCase() : String(assetInfo?.name)?.split(".").pop().toLowerCase();
    const attachmentName = assetInfo?.name;
    return (
      <div key={assetInfo?.id} className={Styles.AttachmentWrapper} title={attachmentName} >
        <div className="d-flex">
          {(fileInfo === 'jpg' || fileInfo === "svg" || fileInfo === "jpeg" || fileInfo === "png" || fileInfo === "webp" || fileInfo === "gif" || fileInfo === "xml") && (
            <img fetchPriority="high" decoding="async"src={assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)} alt={attachmentName} className={`${Styles.AttachmentImage}`} />
          )}

          {(fileInfo === "mp4" || fileInfo === "avi" || fileInfo === "mkv" || fileInfo === "mov" || fileInfo === "webm" || fileInfo === "flv" || fileInfo === "mpeg") && (
            <video controls>
              <source src={assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)} />
            </video>
          )}

          {(fileInfo === "mp3" || fileInfo === "aac" || fileInfo === "flac" || fileInfo === "ogg" || fileInfo === "wav" || fileInfo === "aiff" || fileInfo === "alac" || fileInfo === "wma" || fileInfo === "m4a") && (
            <audio controls >
              <source src={assetInfo?.url ? assetInfo?.url : URL.createObjectURL(assetInfo)} type="audio/ogg" />
              Your browser does not support the audio element.
            </audio>
          )}

          {(fileInfo === "pdf" || fileInfo === "doc" || fileInfo === "docx" || fileInfo === "txt") && (
            <div style={{ position: "relative" }}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={fileInfo === "pdf" ? PDF : DOCX} className={`${Styles.AttachmentImage} `} />
              <div className={`${Styles.AttachmentName} `}>
                <Heading label={attachmentName} className="" variant="heading6" />
              </div>
            </div>
          )}
          {(fileInfo === "ppt" || fileInfo === "pptx" || fileInfo === "xls" || fileInfo === "xlsx" || fileInfo === "csv") && (
            <div style={{ position: "relative" }}>
              <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} className={`${Styles.AttachmentImage}`} />
              <div className={`${Styles.AttachmentName} `}>
                <Heading label={attachmentName} className="" variant="heading6" />
              </div>
            </div>
          )}

        </div>
        <div className={`${Styles.AttachmentCrossButton}`} onClick={() => {
          if (!msgSendingSignal) {
            removeFileAttachment(assetInfo.id);
          }
        }}>
          <FaTimes />
        </div>
      </div>
    );
  };

  if (audioAttachments?.length > 0 || videoAttachments?.length > 0 || fileAttachments?.length > 0) {

    return (
      <>
        <div className={Styles.ReplyAttachmentMainWrapper}>
          <div className={Styles.SelectedAttachementMainWrapper}>

            {videoAttachments?.length > 0 ? (videoAttachments?.map((assetInfo) => (
              // @ts-ignore additional type
              <div key={assetInfo.id}>{renderVideoAttachments(assetInfo)} </div>
            ))) : null}

            {audioAttachments?.length > 0 ? (audioAttachments?.map((assetInfo) => (
              // @ts-ignore additional type
              <div key={assetInfo?.id}>{renderAudioAttachments(assetInfo)} </div>
            ))) : null}

            {fileAttachments?.length > 0 ? (fileAttachments?.map((assetInfo) => (
              // @ts-ignore additional type
              <div key={assetInfo?.id}>{recognizeAndRenderFileAttachments(assetInfo)}</div>
            ))) : null}

          </div>
          <div>
            <FaTimes className={`${Styles.ReplyAttachmentCancelButton}`} onClick={() => {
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
            />
          </div>
        </div>
      </>
    );
  } else return null;
};

export default React.memo(AttachmentSelectedView);
