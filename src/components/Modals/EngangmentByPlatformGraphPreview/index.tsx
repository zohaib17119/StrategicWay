import { Modal } from "react-bootstrap";
import "./style.css";
import { FiX } from "react-icons/fi";
import EngangementByPlatform from "src/components/Graphs/EngangementByPlatform";
import Heading from "src/components/common/Heading";

interface CampaignPostPreviewModalProps {
  opendia?: boolean;
  handleClosedia?: () => void;
  showDetails?: boolean;
}

const EngangmentByPlatformGraphPreviewModal: React.FC<CampaignPostPreviewModalProps> = ({
  opendia,
  handleClosedia,
  showDetails,

}) => {
  const staticEngagementData = [
    { name: "LinkedIn", count: 98 , detaailNum: '55k'},
    { name: "X", count: 80 , detaailNum: '50k'},
    { name: "Instagram", count: 70 , detaailNum: '50k'},
    { name: "Threads", count: 65 , detaailNum: '65k'},
    { name: "Youtube", count: 75 , detaailNum: '25k'},
  ];

  return (
    <Modal
      centered
      show={opendia}
      onHide={handleClosedia}
      contentClassName="py-3 px-2 modal-760px"
      dialogClassName="modal-760px"
    >

      <Modal.Body className="color-modal-body" >
        <div className="d-flex justify-content-center align-items-center position-relative">
          <Heading label="ENGAGEMENT BY PLATFORM" className="graphik-med" variant="heading3" />
          <div
            className="position-absolute cursor-pointer top-50 end-0 translate-middle-y bg-black text-white p-1 rounded-circle d-flex align-items-center justify-content-center"
            onClick={handleClosedia}
          >
            <FiX />
          </div>
        </div>

        <div className="text-end my-3">
          <select className="yearSelect borderLessInput f16 graphik-reg">
            {Array.from({ length: 5 }, (_, i) => {
              const year = new Date().getFullYear() - i;
              return (
                <option key={year} >Last 30 Days</option>
              );
            })}
          </select>
        </div>
        <EngangementByPlatform
          data={staticEngagementData}
          height={280}
          customizedDots={true}
          showDetails={showDetails}
        />
      </Modal.Body>
    </Modal>
  );
};

export default EngangmentByPlatformGraphPreviewModal;
