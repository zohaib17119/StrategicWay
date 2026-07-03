import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./WorkspaceHeader.css";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import Switch from "@mui/material/Switch";
import { use100Ms } from "src/hooks/use100Ms";
import WorkspaceEditModal from "../WorkspaceEditModal";
import Heading from "../common/Heading";
import { FiEdit } from "react-icons/fi";
import { useAppSelector } from "src/store";
import { IoClose } from "react-icons/io5";
import { MdContentCopy } from "react-icons/md";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";
import TooltipCustom from "../common/TooltipCustom";

const WorkspaceHeader = () => {
  const [params] = useSearchParams();
  const [checked1, setChecked1] = useState(true);
  const [checked, setChecked] = useState(true);
  const [opendia, setOpendia] = useState(false);
  const [openlink, setopenlink] = useState(false);
  const theme = useTheme();
  const workspace_id = params.get("id");
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const { LocalPeer } = use100Ms();
  const { isRecordingOn } = use100Ms(LocalPeer);
  const { permission, } = useAuth();

  const workspace = useAppSelector((state) => state.Workspace.workspace);

  const handleCloselink = () => {
    setopenlink(false);
  };
  const handleChange1 = (event) => {
    setChecked1(event.target.checked);
  };
  const handleChange = (event) => {
    setChecked(event.target.checked);
  };

  return (
    <div className="workspace_header_container mb-md-3">
      <div className="workspace_title">
        <div className="header_logo">
          <div className="position-relative">
            <img fetchPriority="high" decoding="async"className="p-1"
              src={!workspace?.photoUri ? domainConfig.logos.workspace : workspace?.photoUri}
              alt=""
            />
            {/* <span
              style={{ display: isRecordingOn ? "flex" : "none" }}
              className="workspace_recording_icon position-absolute"
            >
              <div className="outline-circle">
                <span className="white-dot"></span>
              </div>
            </span> */}
          </div>
          <WorkspaceEditModal
            opendia={opendia}
            setOpendia={setOpendia}
            handleClosedia={() => setOpendia(false)}
            workspace_id={workspace_id}
          />
        </div>
        <div className="ms-3">
          <div className="d-flex align-items-center">
            <Heading
              label={!workspace?.name ? "Workspace" : workspace?.name}
              customClasses="oneline-text p-0 graphik-medium f40"
              variant="heading4"
            />
            {permission['tasksAdmin'] && 
              <div className="editpendiv">
                <FiEdit className="Editpen" onClick={() => setOpendia(true)} />
              </div>
            }
          </div>
          <TooltipCustom
            content={
              <Heading
                label={!workspace?.description ? "Workspace Description Edit Now !" : workspace?.description}
                customClasses="p-0 mt-1 graphik-reg f16 c-gray"
                variant="heading4"
              />
            }
            key={`WD-tooltip`}
            icon={
              <Heading
                label={!workspace?.description ? "Workspace Description Edit Now !" : workspace?.description}
                customClasses="WDOnelineText p-0 mt-1 graphik-reg f16 c-gray"
                variant="heading4"
              />
            }
          />
        </div>
      </div>

      <div className="workspace_user_buttons">
        {/* <WorkspaceParticipants /> */}
        <Dialog
          fullScreen={fullScreen}
          open={openlink}
          onClose={handleCloselink}
          aria-labelledby="responsive-dialog-title"
        >
          <div className="Send_Link_container">
            <div className="send_link">
              <span>http:://meeting/192.168.0.0.0//videocall</span>
              <IoClose style={{ color: "#bf171f" }} />
            </div>
            <div className="enable_div">
              <div className="downloading">
                <Switch
                  checked={checked}
                  onChange={handleChange}
                  inputProps={{ "aria-label": "controlled" }}
                />
                Enable downloading
              </div>
              <div className="commenting">
                <Switch
                  checked={checked1}
                  onChange={handleChange1}
                  inputProps={{ "aria-label": "controlled" }}
                />
                Enable commenting
              </div>
            </div>
            <button className="copyLink">
              Copy Review Link{" "}
              <MdContentCopy style={{ width: "14px", height: "14px" }} />
            </button>
          </div>
        </Dialog>
      </div>
    </div>
  );
};

export default WorkspaceHeader;
