
import { useEffect, useState } from 'react';
import Styles from './styles.module.scss';
import { MdCancel, MdDownload, MdPreview } from 'react-icons/md';
import CommonModal from '../Modals/CommonModal';
import { FaRegFile } from 'react-icons/fa6';
import DocumentViewer from '../DocumentViewer';
import CrmServices from 'src/Services/crm.service';
import { useAuth } from 'src/hooks/useAuth';

const EmailAttachmentViewer = ({ attachments = [], accountType }) => {
  const { user } = useAuth()

  const [attachmentPreviews, setAttachmentPreviews] = useState([]);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewType, setPreviewType] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const generateBlobUrl = (attachment) => {
    const byteCharacters = atob(attachment.contentBytes);
    const byteArray = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteArray[i] = byteCharacters.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: attachment.contentType });
    return URL.createObjectURL(blob);
  };

  const handlePreview = (attachment) => {
    const url = attachment.previewUrl || generateBlobUrl(attachment);
    setPreviewUrl(url);
    setPreviewType(attachment.contentType);
    setShowPreview(true);
  };

  const handleDownloadAll = (e) => {
    e.preventDefault();
    const targetList = accountType === 'GOOGLE' ? attachmentPreviews : attachments;

    targetList.forEach((att) => {
      const url = att.previewUrl || generateBlobUrl(att);
      const link = document.createElement('a');
      link.href = url;
      link.download = att.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  const renderAttachment = (attachment) => {
    const url = attachment.previewUrl || generateBlobUrl(attachment);
    const isImage = attachment.contentType.startsWith('image/');

    return (
      <div key={attachment.id} className={Styles.attachmentCard}>
        {isImage && <img fetchPriority="high" decoding="async"src={url} alt={attachment.name} className={Styles.previewImage} />}

        <div className={Styles.attachmentInfo}>
          <div className="dflexCenter justify-content-between gap-2 mb-4">
            <div className="dflexCenter gap-2">
              <FaRegFile />
              <p className={`${Styles.fileName} f14 graphik-medium`}>{attachment.name}</p>
            </div>
            <span className="f14 c-gray graphik-medium">
              {Math.ceil((attachment.size || attachment.contentBytes || 0) / 1024)} KB
            </span>
          </div>

          <div className="dflexCenter gap-2 my-2">
            <button className="c-primary dflexCenter gap-2 f14" onClick={() => handlePreview(attachment)}>
              <MdPreview />
              <span>Preview</span>
            </button>
            <a href={url} download={attachment.name} className="c-primary dflexCenter gap-2 f14">
              <MdDownload />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    );
  };

  const fetchAllAttachmentsForGmail = async () => {
    const previews = await Promise.all(
      attachments.map(async (att) => {
        try {
          const res = await CrmServices.getGoogleEmailAttachments(att.messageId, att.id)
          const base64Data = res.data.data.replace(/-/g, '+').replace(/_/g, '/');
          const byteCharacters = atob(base64Data);
          const byteArray = new Uint8Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteArray[i] = byteCharacters.charCodeAt(i);
          }
          const blob = new Blob([byteArray], { type: att.contentType });
          const url = URL.createObjectURL(blob);

          return {
            ...att,
            previewUrl: url,
            blob,
          };
        } catch (error) {
          console.error('Attachment fetch failed:', error);
          return null;
        }
      })
    );
    setAttachmentPreviews(previews.filter(Boolean));
  };

  useEffect(() => {
    if (accountType === 'GOOGLE' && attachments?.length) {
      fetchAllAttachmentsForGmail();
    }
  }, [accountType, attachments]);

  const listToRender = accountType === 'GOOGLE' ? attachmentPreviews : attachments;

  return (
    <div className={Styles.attachmentViewer}>
      {listToRender?.length > 0 && (
        <>
          <div className="dflexCenter gap-2 justify-content-between">
            <p className="graphik-medium f16">{listToRender.length} attachment{listToRender.length > 1 ? 's' : ''}</p>
            <a href="#" className="c-primary dflexCenter gap-2 f14" onClick={handleDownloadAll}>
              <MdDownload size={14} style={{ marginRight: 4 }} />
              Download all
            </a>
          </div>

          <div className="d-flex flex-column gap-4 mt-4">
            {listToRender.map(renderAttachment)}
          </div>

          <CommonModal
            show={showPreview}
            setShow={(e) => setShowPreview(e)}
            Component={
              <div>
                <div className="text-right my-2">
                  <span onClick={() => setShowPreview(false)} className="cursor-pointer f26">
                    <MdCancel />
                  </span>
                </div>
                {previewType.startsWith('image/') ? (
                  <img fetchPriority="high" decoding="async"src={previewUrl} alt="Preview" className={Styles.modalContentImg} />
                ) :
                previewType.startsWith('video/') ?
                  <video src={previewUrl} className={Styles.modalContentImg} controls ></video>
                :
                (
                  <div className="EmailDocViewMain">
                    <DocumentViewer url={previewUrl} extension={previewType} height="80vh" />
                  </div>
                )}
              </div>
            }
            size="w-800"
            backdrop="static"
          />
        </>
      )}
    </div>
  );
};

export default EmailAttachmentViewer;
