import { useNavigate, useSearchParams } from "react-router-dom";
import "./style.css";
import { useEffect, useRef, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceFilePreviewLoader";
import { useAuth } from "src/hooks/useAuth";
import { ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { imageExtenions } from "src/utils/fileextenions";
import PreviewFileNBA from "./PreviewFileNBA";
import Button from "src/components/common/Button";
import CommonModal from "src/components/Modals/CommonModal";
import AddNotesModalBody from "./AddNotesModalBody";
import SelectOne from "src/components/common/Form/SelectOne";
import { AiFillStar, AiOutlineZoomIn, AiOutlineZoomOut } from "react-icons/ai";
import { RiDownload2Line, RiFullscreenFill } from "react-icons/ri";
import Switch from "src/components/common/Switch";
import { IoArrowBack } from "react-icons/io5";
import { RootState, useAppSelector } from "src/store";

const WorkspaceFilePreviewNBA = () => {
  const {
    getFileById,
    favouriteFile,
  } = useWorkspace();

   const workspace_file = useAppSelector((state : RootState) => state.Workspace.workspace_file);
   const status = useAppSelector((state : RootState) => state.Workspace.status);
   const comments = useAppSelector((state : RootState) => state.Workspace.comments);
   const workspace = useAppSelector((state : RootState) => state.Workspace.workspace);

  const navigate = useNavigate();
  const [params] = useSearchParams();

  const file_id = params.get("file_id");
  const workspace_id = params.get("workspace_id");
  const [showMarkers, setShowMarkers] = useState(false);
  const transformComponentRef = useRef<ReactZoomPanPinchRef | null>(null);
  const [zoomClicked, setZoomClicked] = useState(false);
  const [addedToFavorites, setAddedToFavorites] = useState(false);
  const [zoomPercentage, setZoomPercentage] = useState(0);
  const [screenModal, setScreenModal] = useState(false);
    const { permission, user } = useAuth();


  const downloadImage = async (obj) => {
    if (!obj.url) {
      console.error("No image URL provided.");
      return;
    }

    try {
      const response = await fetch(obj.url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", obj.name || "image.jpg");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("There was a problem with the image download:", error);
    }
  };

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


  const toggleFullscreen = () => {
    // Open image in new tab
    setScreenModal(true)
  }

  const addToFavorites = (fileId) => {
    favouriteFile(fileId).then((res) => {
      setAddedToFavorites(!addedToFavorites);
    });
  };

  useEffect(() => {
    if (!workspace?.sportsTeamId) return;
    if (!file_id) return navigate(`/campaign/matchup-list`);
    getFileById(file_id)
  }, [file_id, workspace?.sportsTeamId]);

  useEffect(() => {
    if (workspace_file?.favUserIds) {
      setAddedToFavorites(
        workspace_file?.favUserIds.includes(user?._id) ? true : false
      );
    }
  }, [workspace_file]);

  const [showNotesModal, setShowNotesModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [selectedWrokspaceFolder, setSelectedWrokspaceFolder] = useState(null);
  const [workspaceFolderList, setWorkspaceFolderList] = useState([]);
  
  return (
    <>
      <SkeletonLoading
        loaded={status === "pending" ? false : true}
        loader={<PageSkeletonLoader />}
      >
        <WorkspaceHeader />
        {workspace_file?._id ? (
          <div className="workspace_file_main_wrapper">
            <div className="workspacesfile_wapper">
              <div className="inner_wepper">
                <div className="play_workspacesfilepng_section w-100">
                  {/* File header */}
                  {workspace_file.type !== "PLAY" ?
                    <div className="dflexCenter justify-content-between mt-3">
                      <p className="graphik-medium"> {workspace_file?.name} </p>
                      <Button 
                          variant="transparent"
                          label="Back to Files"
                          icon={<IoArrowBack />}
                          onClick={() => navigate(`/matchupfile/matchupfiles?id=${workspace_id}`)}
                          iconLocation="before"
                      />
                    </div>
                    :
                    null
                  }

                  <PreviewFileNBA
                    workspace_file={workspace_file}
                    hideAnnotations={showMarkers}
                    zoomClicked={zoomClicked}
                    transformComponentRef={transformComponentRef}
                    screenModal={screenModal}
                    setScreenModal={setScreenModal}
                  />

                  {/* Normal file action bar */}
                  {workspace_file.type !== "PLAY" ?
                    (
                      <div className="play_workspace_file_footer">
                        <div className="dflexCenter gap-4">
                          {workspace_file?.extension && imageExtenions.includes(workspace_file?.extension) ?
                            <div className="dflexCenter cursor-pointer gap-2 workspace_file_zoom">
                              <p className="f16">Zoom: {zoomPercentage}%</p>
                              <AiOutlineZoomIn
                                onClick={() => zoomInPreview()}
                                className="cursor-pointer"
                              />
                              <AiOutlineZoomOut
                                onClick={() => zoomOutPreview()}
                                className="cursor-pointer"
                              />
                            </div>
                            :
                            null
                          }
                          <div onClick={() =>
                            addToFavorites(workspace_file?._id)
                          } className="workspacesfilepng_like cursor-pointer d-flex">
                            <AiFillStar
                              className={`align-self-center ${addedToFavorites ? "c-yellow" : "c-white"
                                }`}
                            />
                            <p className="f16">{addedToFavorites ? 'In Favorites' : 'Favorite'}</p>
                          </div>
                          {workspace_file?.extension && imageExtenions.includes(workspace_file?.extension) ?
                            <div className="workspacesfile_fullScreen d-flex align-items-center">
                              <p className="f16">Full Screen</p>
                              <RiFullscreenFill
                                onClick={() => toggleFullscreen()}
                                className="cursor-pointer align-self-center"
                              />
                            </div>
                            :
                            null
                          }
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
                    )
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
      </SkeletonLoading>

      <CommonModal
        show={showNotesModal}
        setShow={(e) => setShowNotesModal(e)}
        Component={
          <AddNotesModalBody onHide={() => setShowNotesModal(false)} />
        }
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
              <Button label="Save Notes" />
            </div>
          </>
        }
      />
    </>
  );
};

export default WorkspaceFilePreviewNBA;
