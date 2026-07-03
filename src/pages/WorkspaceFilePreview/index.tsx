import { useNavigate, useSearchParams } from "react-router-dom";
import "./style.css";
import { useEffect, useRef, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import {
  AiFillStar,
  AiOutlineZoomIn,
  AiOutlineZoomOut,
} from "react-icons/ai";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import { RiDownload2Line, RiFullscreenFill } from "react-icons/ri";
import { IoChevronBackOutline } from "react-icons/io5";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceFilePreviewLoader";
import Switch from "src/components/common/Switch";
import { useAuth } from "src/hooks/useAuth";
import { ReactZoomPanPinchRef, } from "react-zoom-pan-pinch";
import PreviewFile from "./PreviewFile";
import { imageExtenions } from "src/utils/fileextenions";
import { RootState, useAppSelector } from "src/store";
import { formatFileNameWithLocalTime } from "src/utils/text";

const WorkspaceFilePreview = () => {
  const {
    getFileById,
    favouriteFile,
    createRecentViewFile,
  } = useWorkspace();

  const workspace_file = useAppSelector((state: RootState) => state.Workspace.workspace_file);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const comments = useAppSelector((state: RootState) => state.Workspace.comments);

  const navigate = useNavigate();
  const [params] = useSearchParams();

  const workspaceId = params.get("workspace_id");
  const file_id = params.get("file_id");
  const [showMarkers, setShowMarkers] = useState(false);
  const [zoomPercentage, setZoomPercentage] = useState(0);
  const transformComponentRef = useRef<ReactZoomPanPinchRef | null>(null);
  const [zoomClicked, setZoomClicked] = useState(false);
  const [addedToFavorites, setAddedToFavorites] = useState(false);
  const [screenModal, setScreenModal] = useState(false);
    const [RenameFileName, setRenameFileName] = useState('');
  
    const { user } = useAuth();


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


    useEffect(() => {
      if (workspace_file?.name?.includes("{UTC}")) {
        let formattedName = formatFileNameWithLocalTime(workspace_file?.name, workspace_file?.createdAt)
        setRenameFileName(formattedName)
      } else {
        setRenameFileName(workspace_file?.name)
      }
    }, [workspace_file])


  useEffect(() => {
    if (!file_id && !workspaceId) return
    createRecentViewFile({ workspaceId: workspaceId, fileId: file_id })
  }, [file_id, workspaceId]);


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
                    <p className="graphik-medium workspace_name_top">{RenameFileName}</p>
                    <p className="graphik-medium backToFiles cursor-pointer " onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workspaceId}`)}>
                      <IoChevronBackOutline /> <span>Back to Files</span>
                    </p>
                  </div>
                  <PreviewFile
                    workspace_file={workspace_file}
                    hideAnnotations={showMarkers}
                    zoomClicked={zoomClicked}
                    transformComponentRef={transformComponentRef}
                    screenModal={screenModal}
                    setScreenModal={setScreenModal}
                    workspace_file_name={RenameFileName}
                  />
                  <div className="workspace_file_footer mt-3">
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
                </div>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </SkeletonLoading>
    </>
  );
};

export default WorkspaceFilePreview;
