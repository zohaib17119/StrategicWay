import { Modal } from "react-bootstrap";
import "./style.css";
import { FiX } from "react-icons/fi";

interface CampaignPostPreviewModalProps {
  opendia?: boolean;
  handleClosedia?: () => void;
  previewtext?: string;
  platform?: any;
  mediaPreview?: any;
  mediaType?: any;
  imageData?: string; // Original post image/video data
  type?: string; // POST type from params (IMAGE/VIDEO)
}

const CampaignPostPreviewModal: React.FC<CampaignPostPreviewModalProps> = ({
  opendia,
  handleClosedia,
  mediaPreview,
  platform,
  previewtext,
  mediaType,
  imageData,
  type,
}) => {

  const renderMedia = () => {
    // First priority: Check if user uploaded new media
    if (mediaPreview) {
      return mediaType === 'Image' ? (
        <img
          src={mediaPreview}
          alt="Uploaded Media"
          className="img-fluid rounded"
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      ) : (
        <video
          src={mediaPreview}
          controls
          className="img-fluid rounded"
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      );
    }
    
    // Second priority: Check original post content based on type
    if (imageData && type) {
      return type === 'IMAGE' || type === "GMB" ? (
        <img
          src={imageData}
          alt="Original Post Media"
          className="img-fluid rounded"
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      ) : type === 'VIDEO' ? (
        <video
          src={imageData}
          controls
          className="img-fluid rounded"
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      ) : null;
    }
    
    // Fallback: Show placeholder
    return (
      <div 
        style={{ height: '300px', backgroundColor: '#f4f4f4' }} 
        className="text-center dflexCenter justify-content-center"
      >
        <div className="graphik-reg">No Media Available</div>
      </div>
    );
  };

  return (
    <Modal centered show={opendia} onHide={handleClosedia}>
      <Modal.Body className="color-modal-body">
        <div className="d-flex justify-content-between align-items-center">
          <div className="graphik-medium f20">Preview</div>
          <div
            className="bg-black text-white p-1 cursor-pointer rounded-circle d-flex justify-content-center align-items-center"
            onClick={handleClosedia}
          >
            <FiX />
          </div>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap my-3">
          {platform?.map((plat, idx) => {
            const Icon = plat.icon;
            return (
              <div
                key={idx}
                className={`d-flex align-items-center gap-1 ps-2 ${idx !== 0 ? 'border-start border-secondary' : ''}`}
                style={{ paddingLeft: idx !== 0 ? '1px' : '0' }}
              >
                <Icon className={`${idx === 0 ? 'graphik-medium f14' : 'graphik-reg f14'}`} />
                <span className={`${idx === 0 ? 'graphik-medium f14' : 'graphik-reg f14'}`}>{plat.name}</span>
              </div>
            );
          })}
        </div>

        <div className="mb-3 dflexCenter gap-3 mt-2">
          <div className="rounded-circle bg-secondary" style={{ width: 40, height: 40 }} />
          <div className="text-black mt-1">Company</div>
        </div>

        {renderMedia()}

        <div className="f14 graphik-reg mt-3">
          {previewtext}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CampaignPostPreviewModal;