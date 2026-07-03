import Styles from "../styles.module.scss";
import { HiOutlineVideoCamera } from "react-icons/hi";


const VideoAttachmentMenu = ({ menuToggle }: { menuToggle: Function }) => {
  return (
    <>
      <span className="cursor-pointer" style={{ display: "flex", position:"relative"}}>
        <div className="mx-md-2" onClick={() => menuToggle("video")}>
          <HiOutlineVideoCamera className={Styles.MainMegIconStyle} />
        </div>
      </span>
    </>
  );
};

export default VideoAttachmentMenu;
