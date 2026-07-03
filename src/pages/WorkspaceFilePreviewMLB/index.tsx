import { useNavigate, useSearchParams } from "react-router-dom";
import { domainConfig } from "src/hooks/useDomainConfig";
import "./style.css";
import { useEffect, useRef, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import {
  AiFillStar,
  AiOutlineVerticalAlignBottom
} from "react-icons/ai";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import { RiDownload2Line } from "react-icons/ri";
import { IoChevronBackOutline, IoEllipseOutline } from "react-icons/io5";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceFilePreviewLoader";
import RenderAvatar from "src/components/common/RenderAvatar";
import Switch from "src/components/common/Switch";
import { useAuth } from "src/hooks/useAuth";
import { ReactZoomPanPinchRef, } from "react-zoom-pan-pinch";
import { imageExtenions, videoExtenions } from "src/utils/fileextenions";
import PreviewFileMLB from "./PreviewFileMLB";
import { CiEdit } from "react-icons/ci";
import { FaPlay, FaPrint, FaSave } from "react-icons/fa";
import { GrRedo, GrUndo } from "react-icons/gr";
import { TbOvalVertical } from "react-icons/tb";
import { CgChevronRight, CgNotes } from "react-icons/cg";
import Button from "src/components/common/Button";
import TooltipCustom from "src/components/common/TooltipCustom";
import { Dropdown } from "react-bootstrap";
import { FaArrowRightLong } from "react-icons/fa6";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { PiTextAaFill } from "react-icons/pi";
import CommonModal from "src/components/Modals/CommonModal";
import AddNotesModalBody from "./AddNotesModalBody";
import SelectOne from "src/components/common/Form/SelectOne";
import { BiTargetLock } from "react-icons/bi";
import { RootState, useAppSelector } from "src/store";
const robiIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiIcon.svg'

const WorkspaceFilePreviewMLB = () => {
  const {
    getFileById,
    favouriteFile,
  } = useWorkspace();

  const workspace_file = useAppSelector((state: RootState) => state.Workspace.workspace_file);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const comments = useAppSelector((state: RootState) => state.Workspace.comments);

  const navigate = useNavigate();
  const [params] = useSearchParams();

  const file_id = params.get("file_id");
  const workspace_id = params.get("file_id");
  const [showMarkers, setShowMarkers] = useState(false);
  const [zoomPercentage, setZoomPercentage] = useState(0);
  const transformComponentRef = useRef<ReactZoomPanPinchRef | null>(null);
  const [zoomClicked, setZoomClicked] = useState(false);
  const [addedToFavorites, setAddedToFavorites] = useState(false);
  const [screenModal, setScreenModal] = useState(false);
    const { permission, user } = useAuth();

  const toggleFullscreen = () => {
    // Open image in new tab
    setScreenModal(true)
  }

  // function to download image
  const downloadImage = async (obj) => {
    if (!obj.url) {
      console.error('No image URL provided.');
      return;
    }

    try {
      const response = await fetch(obj.url);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', obj.name || 'image.jpg');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('There was a problem with the image download:', error);
    }
  }

  const setScalePercentage = (scale) => {
    const percentage = Math.round(scale * 20);
    // avoid NaN
    if (!percentage) return;
    setZoomPercentage(percentage);
  };

  const zoomInPreview = () => {
    setZoomClicked(true);
    if (transformComponentRef) {
      transformComponentRef?.current?.zoomIn();
      setScalePercentage(
        transformComponentRef?.current?.instance?.transformState?.scale
      );

      if (!transformComponentRef?.current?.instance?.transformState?.scale) {
        transformComponentRef?.current?.zoomIn();
      }
    }
  };

  const zoomOutPreview = () => {
    transformComponentRef?.current?.zoomOut();
    // set zoom percentage according to scale
    setScalePercentage(
      transformComponentRef?.current?.instance?.transformState?.scale
    );

    if (
      transformComponentRef?.current?.instance?.transformState?.scale == 1 ||
      !transformComponentRef?.current?.instance?.transformState?.scale
    ) {
      setZoomClicked(false);
      setZoomPercentage(0)
    }
  };

  const addToFavorites = (fileId) => {
    favouriteFile(fileId).then((res) => {
      setAddedToFavorites(!addedToFavorites);
    });
  }

  useEffect(() => {
    if (!file_id) return navigate(`/campaign/workspace-list`);
    getFileById(file_id);
  }, []);

  useEffect(() => {
    if (workspace_file?.favUserIds) {
      // check if the logged In user is already in the list.
      setAddedToFavorites(workspace_file?.favUserIds.includes(user?._id) ? true : false);
    }
  }, [workspace_file]);



  const [showNotesModal, setShowNotesModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [selectedWrokspaceFolder, setSelectedWrokspaceFolder] = useState(null);
  const [workspaceFolderList, setWorkspaceFolderList] = useState([]);


  return (
    <>
      {/* <OverlayLoader isLoading={true} /> */}
      <SkeletonLoading
        loaded={status === "pending" ? false : true}
        loader={<PageSkeletonLoader />}
      >
        <WorkspaceHeader />
        {workspace_file?.extension ? (
          <div className="workspace_file_main_wrapper">
            <div className="workspacesfile_wapper">
              <div className="inner_wepper">
                <div className="workspacesfilepng_section w-100">
                  <div className="dflexCenter justify-content-between mt-3 workSpacePrevHeader">
                    <p className="graphik-medium"> {workspace_file?.name} </p>
                    {/* <p
                      className="graphik-medium backToFiles cursor-pointer"
                      onClick={() => navigate(-1)}
                    >
                      <IoChevronBackOutline /> <span>Back to Files</span>
                    </p> */}
                    <TooltipCustom
                      content={
                        <div>
                          <h3 className="graphik-medium  f18">Modify and Adjust Plays</h3>
                          <ul>
                              <li className="graphik-reg  f14"> <b>Drag:</b> Move players and components around the field of play.</li>
                              <li className="graphik-reg  f14"><b>Hover over Player:</b> Quickly view player’s name and position.</li>
                              <li className="graphik-reg  f14">
                                  <b>Click on Player:</b> Open the action box to modify attributes, change positions, or set movement paths.
                                  <ul style={{marginLeft: '25px'}}>
                                      <li className="graphik-reg  f14"><b>- Player Action Box:</b> Access quick actions for players.</li>
                                      <li className="graphik-reg  f14"><b>- Change Shape:</b> Customize player shapes.</li>
                                      <li className="graphik-reg  f14"><b>- Change Position Number:</b> Adjust player position numbers.</li>
                                      <li className="graphik-reg  f14"><b>- Movement Paths:</b> Draw routes for player movements.</li>
                                  </ul>
                              </li>
                              <li className="graphik-reg  f14"><b>Draw:</b> Set up passes, shots, screens, and movements.</li>
                              <li className="graphik-reg  f14"><b>Undo/Redo:</b> Easily correct or adjust actions.</li>
                              <li className="graphik-reg  f14"><b>Erase:</b> Remove specific elements or sections.</li>
                              <li className="graphik-reg  f14"><b>Notes:</b> Add notes to players or plays for strategies and reminders.</li>
                              <li className="graphik-reg  f14"><b>Print:</b> Print or export plays as PDFs.</li>
                              <li className="graphik-reg  f14"><b>Analyze:</b> Get Robi’s insights to optimize plays.</li>
                              <li className="graphik-reg  f14"><b>Save:</b> Save to {domainConfig.brandName} Workspace for future use and sharing.</li>
                          </ul>
                        </div>
                      }
                      key="objective-tooltip-7"
                      placement="auto-end"
                      customClass="sportsInstructionsTooltip"
                    />

                  </div>
                  <PreviewFileMLB
                    workspace_file={workspace_file}
                    hideAnnotations={showMarkers}
                    zoomClicked={zoomClicked}
                    transformComponentRef={transformComponentRef}
                    screenModal={screenModal}
                    setScreenModal={setScreenModal}
                  />


                  {workspace_file?.extension && imageExtenions.includes(workspace_file?.extension) ?
                     <div className="workspace_file_footer">
                     <div className="dflexCenter gap-4">
                       <Dropdown className={`bottomMenuOptionBtn m-0 p-0`}>
                         <Dropdown.Toggle variant="transparent" id="dropdown-basic" className="m-0 p-0 c-white dflexCenter gap-2">
                           <span className="f20"><CiEdit /></span>
                           <span>Draw</span>
                         </Dropdown.Toggle>
                         <Dropdown.Menu>
                           <Dropdown.Item className="dflexCenter py-2 my-2 gap-2">
                             <FaArrowRightLong /> <span>Solid Arrow</span>
                           </Dropdown.Item>
                           <Dropdown.Item className="dflexCenter py-2 my-2 flex-nowrap gap-2">
                           <span className="d-flex" style={{fontSize:"17px", marginLeft:"-4px" }}><HiOutlineDotsHorizontal /> <CgChevronRight style={{ marginLeft: '-14px' }} /></span>
                             <span>Dotted Arrow</span>
                           </Dropdown.Item>
                           <Dropdown.Item className="dflexCenter py-2 my-2 gap-2">
                             <AiOutlineVerticalAlignBottom />
                             <span>Block</span>
                           </Dropdown.Item>
                           <Dropdown.Item className="dflexCenter py-2 my-2 gap-2">
                           <TbOvalVertical /> <span>Ellipse</span>
                           </Dropdown.Item>
                           <Dropdown.Item className="dflexCenter py-2 my-2 gap-2">
                            <span className="text-icon ">A</span> <span>Text Field</span>
                          </Dropdown.Item>
                         </Dropdown.Menu>
                       </Dropdown>
                       <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom">
                         <FaPlay className="cursor-pointer f14" />
                         <p className="f16">Animate</p>
                       </div>
                       <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom" onClick={() => setShowNotesModal(true)}>
                         <CgNotes className="cursor-pointer f14" />
                         <p className="f16">Notes</p>
                       </div>
                       <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom">
                         <FaPrint className="cursor-pointer f14" />
                         <p className="f16">Print</p>
                       </div>
                     </div>
                     <div className="dflexCenter gap-4">
                       <Button
                         label="Analyze" variant="white" color="black"
                         prefixicon={<img fetchPriority="high" decoding="async"src={robiIcon}
                           style={{ width: '20px', height: '20px' }} />}
                           className="f14 p-0 m-0"
                         type="button"
                         // `/workspacesfile/preview?file_id=${fileId}&workspace_id=${workspaceId}`
                         onClick={() => navigate(`/matchupfile/analyze-mlb?file_id=${file_id}&workspace_id=${workspace_id}`)}
                       />
                       <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom">
                         <span>
                           <GrUndo className="cursor-pointer" />
                         </span>
                         <span>
                           <GrRedo className="cursor-pointer" />
                         </span>
                       </div>
                       <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom" onClick={() => setShowSaveModal(true)}>
                         <FaSave className="cursor-pointer f14" />
                         <p className="f16">Save</p>
                       </div>
                     </div>
                   </div>
                    :
                    null
                  }


                  {
                    workspace_file?.extension && videoExtenions.includes(workspace_file?.extension) ?
                      <div className="workspace_file_footer pt-0">
                        <div className="dflexCenter gap-4 justify-content-between w-100">

                          <div className="dflexCenter gap-4">
                            <div onClick={() =>
                              addToFavorites(workspace_file?._id)
                            } className="workspacesfilepng_like cursor-pointer d-flex">
                              <AiFillStar
                                className={`align-self-center ${addedToFavorites ? "c-yellow" : "c-white"
                                  }`}
                              />
                              <p className="f16">{addedToFavorites ? 'In Favorites' : 'Favorite'}</p>
                            </div>

                            {comments?.length ?
                              <div className="workspacesfile_fullScreen d-flex align-items-center">
                                <p className="f16 me-2">Hide markers</p>
                                <Switch
                                  isOn={showMarkers}
                                  handleToggle={() => setShowMarkers(!showMarkers)}
                                  customSwitchLabelClasses={`customSwitchLabel ${showMarkers ? "customSwitchLabelActive" : ""
                                    }`}
                                  customSwitchButtonClasses={`customSwitchButtonClasses`}
                                />
                              </div>
                              :
                              null
                            }
                          </div>

                          <div
                            onClick={() => downloadImage(workspace_file)}
                            className="workspacesfile_download cursor-pointer"
                          >
                            <RiDownload2Line className="" />
                          </div>

                        </div>
                      </div>
                      :
                      null
                  }

                </div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}

        {
          workspace_file?.extension && imageExtenions.includes(workspace_file?.extension) ?
            <p className="graphik-reg mt-4 f16">
              The purpose of this standard play is to move a runner up one or two bases, with the runner going and the batter swinging. Ideally, the ball will be hit through the hole vacated by the second baseman; the runners wil end up at third and second bases at the completion of the play. It can be worked with one runner on first, runners at first and second, or runners at first and third.
            </p>
            : ''
        }

      </SkeletonLoading>


      <CommonModal
        show={showNotesModal}
        setShow={(e) => setShowNotesModal(e)}
        Component={<AddNotesModalBody onHide={() => setShowNotesModal(false)} />}
        backdrop="static"
        customClasses="workspaceAddNotesModalMain"
      />


      <CommonModal
        show={showSaveModal}
        setShow={(e) => setShowSaveModal(e)}
        Component={
          <>

            <div className="my-4">
              <SelectOne
                value={selectedWrokspaceFolder}
                options={workspaceFolderList}
                onChange={(e) => setSelectedWrokspaceFolder(e)}
                placeholder="Choose a Folder"
                noOptionMessage="Folder does not exists"
              />
            </div>
            <div className="text-right">
              <Button label='Save Notes' />
            </div>
          </>
        }
      />
    </>
  );
};

export default WorkspaceFilePreviewMLB;
