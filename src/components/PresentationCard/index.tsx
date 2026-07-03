import { useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import { PiDotsThreeBold } from "react-icons/pi";
import { ManageTemplates } from "src/pages/PresentationDisruptionV2/slides/ManageTemplates";

interface IPresentationCard {
  image?: string;
  heading?: string;
  desc?: string;
  link?: string;
  presentationData?: any
}

const PresentationCard = ({ image, heading, desc, link, presentationData }: IPresentationCard) => {
  const navigate = useNavigate();

  const thumbnailSlide = presentationData?.thumbnailData?.[0];
  const slideRenderer = ManageTemplates[presentationData?.presentationType]?.['1'];
  const renderedThumbnail = slideRenderer ? slideRenderer(thumbnailSlide?.videoObj) : null;

  return (
    <div className={Styles.PresentationCard}>
      <div onClick={() => navigate(`/${link}`)} className="cursor-pointer">
        {renderedThumbnail ?? (
          <div className={Styles.PresentationCardPlaceholder}>
            <span>{presentationData?.presentationType || 'Presentation'}</span>
          </div>
        )}
      </div>
      <div className="px-3 py-3">
        <div className="d-flex justify-content-between">
          <h2>{heading}</h2>
          <div>
            <PiDotsThreeBold />
          </div>
        </div>
        <p>{desc}</p>
      </div>
    </div>
  );
};

export default PresentationCard;
