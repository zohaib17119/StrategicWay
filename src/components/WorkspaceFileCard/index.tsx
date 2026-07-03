import { Suspense, useCallback, useEffect, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { IWorkspaceFile } from "src/types/workspace";
import Styles from "./styles.module.scss";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useCustomEvent } from "@100mslive/react-sdk";
import { useDispatch } from "react-redux";
import { handleSetWorkspaceFolder } from "src/store/apps/workspace";
import { AppDispatch, useAppSelector } from "src/store";
import { capitalizeUppercaseSentence, truncateTextNoDots, formatFileNameWithLocalTime } from "src/utils/text";
import WorkspaceRenameFolderModal from "../Modals/WorkspaceRenameFolder&FileModal";
import WorkspaceFilesActionsDropdown from "../WorkspaceFilesActionsDropdown";
import { imageExtenions, videoExtenions,audioExtenions, docsExtenions, sheetsExtenions, pdfExtenions, } from "src/utils/fileextenions";
import { IoPlayCircleOutline } from "react-icons/io5";
import TooltipCustom from "../common/TooltipCustom";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const pdfIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const audioIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
import { CiCircleMore } from "react-icons/ci";
import { uploadToS3 } from "src/utils/s3";
import WorkspaceCopyFileModal from "../Modals/WorkspaceCopyFileModal";
import WorkspaceUpdateFIleNewVersionModal from "../Modals/WorkspaceUpdateFIleNewVersionModal";

interface IWorkspaceFileCard {
  file: IWorkspaceFile;
  variant?: "large" | "medium" | "small";
  fileDropdownAlignment?: "bottomRightQa";
  workspaceId?: string;
  menuDocs?: boolean;
}

const WorkspaceFileCard = ({ menuDocs = false, file, variant, fileDropdownAlignment, workspaceId, }: IWorkspaceFileCard) => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate();
  const { favouriteFile, updateFileById } = useWorkspace();
  const [RenameFileModal, setRenameFileModal] = useState(false);
  const [CopyFileModal, setCopyFileModal] = useState(false);
  const [updateFileNameStatus, setUpdateFileNameStatus] = useState(false);
  const [UpdateNewVersionFileModal, setUpdateNewVersionFileModal] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [folderLoading, setFolderLoading] = useState(false);
  const [RenameFileName, setRenameFileName] = useState('');
  const workspaceFolders = useAppSelector((state) => state.Workspace.workspaceFolders);
  const workspace = useAppSelector((state) => state.Workspace.workspace);


  const handleFavorite = (file_id: string) => {
    favouriteFile(file_id);
  };

  const renameFileEvent = useCallback((renamedFile) => {
    let folders = JSON.parse(JSON.stringify(workspaceFolders));
    let folderIndex = folders.findIndex((folder) => folder._id === renamedFile.folderId)
    let fileIndex = folders[folderIndex].files.findIndex((file) => file._id === renamedFile._id)
    folders[folderIndex].files[fileIndex] = renamedFile
    dispatch(handleSetWorkspaceFolder(folders))
  }, [workspaceFolders]);

  const { sendEvent: handleRenameFileEvent } = useCustomEvent({
    type: 'RENAME_FILE',
    onEvent: renameFileEvent
  });

  // Rename File
  const renameFileAction = async () => {
    try {
      setUpdateFileNameStatus(true);
      const { payload: { data } } = await updateFileById(file._id, {
        name: RenameFileName,
      })
      if (data) {
        handleRenameFileEvent(data)
        setRenameFileModal(false)
      }
    } catch (error) {
      console.error("File rename failed:", error);
    } finally {
      setUpdateFileNameStatus(false);
    }
  };
  // File Update New Version
  const fileUpdateNewVersionAction = async (uploadedFile: any) => {
    if (!uploadedFile) return;
    setFolderLoading(true);
    try {
      let { data: { source } } = await uploadToS3(uploadedFile);
      const fileInfo = source?.split(/[#?]/)[0].split(".").pop().trim();
      const { payload: { data } } = await updateFileById(file._id, {
        name: uploadedFile?.name,
        size: uploadedFile?.size,
        extension: `.${fileInfo}`,
        url: source,
      })
      if (data) {
        handleRenameFileEvent(data)
        setUpdateNewVersionFileModal(false)
      }
    } catch (error) {
      console.error("File update failed:", error);
    } finally {
      setFolderLoading(false);
    }
  };
  const helperCallUpdateFile = () => {
    if (uploadedFile) {
      fileUpdateNewVersionAction(uploadedFile);
    }
  };


  const handleClick = (fileType, fileId, workspaceIds, file) => {
    if (fileType === "AGENDA" || fileType === "ROBI_TASK") {
      navigate(`/workspacesfile/agenda?id=${workspaceIds}&fileId=${fileId}`);
    }
    else {
      navigate(workspace?.sportsTeamId ? `/matchupfile/preview-nba?file_id=${fileId}&workspace_id=${workspaceIds}` : `/workspacesfile/preview?file_id=${fileId}&workspace_id=${workspaceIds}`);
    }
  };

  useEffect(() => {
    if (file?.name?.includes("{UTC}")) {
      let formattedName = formatFileNameWithLocalTime(file?.name, file?.createdAt)
      setRenameFileName(formattedName)
    } else {
      setRenameFileName(file?.name)
    }
  }, [file?.name])

  return (
    <div className={Styles.FileCardMainWrapper}>
      <div className={`${Styles.FileImage} ${Styles.PlayPause}`}
        onClick={() => handleClick(file?.type, file?._id, workspaceId, file)}
      >
        {videoExtenions?.includes(file?.extension) ? (
          <>
            <video src={file?.url}></video>
            <span className={Styles.playIcon}>
              <IoPlayCircleOutline size={35} />
            </span>
          </>
        ) : imageExtenions?.includes(file?.extension) ? (
          <img fetchPriority="high" decoding="async"src={file?.url} alt={file?.name} />

        ) : sheetsExtenions?.includes(file?.extension) ? (
          <img fetchPriority="high" decoding="async"src={sheetIcon} alt={file?.name} />
        ) : audioExtenions?.includes(file?.extension) ? (
          <img fetchPriority="high" decoding="async"src={audioIcon} alt={file?.name} />
        ) :
          docsExtenions?.includes(file?.extension) ? (
            <img fetchPriority="high" decoding="async"src={docsIcon} alt={file?.name} />
          ) : pdfExtenions?.includes(file?.extension) ? (
            <img fetchPriority="high" decoding="async"src={pdfIcon} alt={file?.name} />
          ) : (
            <img fetchPriority="high" decoding="async"src={docsIcon} alt={file?.name} />
          )}

      </div>
      <div style={{ height: '72px' }} className="d-flex  pt-4 justify-content-between align-items-cener">
        <div className={`${Styles.FileName} ${Styles.BreakText}`}>
          {
            file?.name?.includes("{UTC}") ? formatFileNameWithLocalTime(file?.name, file?.createdAt) : capitalizeUppercaseSentence(truncateTextNoDots(file?.name || "", 40))
          }
          {file?.name && file?.name.length > 40 && <TooltipCustom
            content={file?.name}
            icon={
              <span className={`ms-1`}>
                <CiCircleMore />
              </span>
            }
            customClass={""}
            key="Strategy-ToolTip"
          />}
        </div>
        <WorkspaceFilesActionsDropdown
          setRenameFileModal={setRenameFileModal}
          setCopyFileModal={setCopyFileModal}
          setUpdateNewVersionFileModal={setUpdateNewVersionFileModal}
          identifier={`file${file?._id}`}
          id={file?._id}
          menuDocs={menuDocs}
        />

      </div>
      <div className="d-flex justify-content-between align-items-center">
        {file?.commentCount ?
          <div className={Styles.FileComment}>{file?.commentCount} Comment</div>
          : <div className={Styles.FileComment}>0 Comment</div>
        }
        {file?.fav ?
          <AiFillStar className="c-yellow cursor-pointer" size={20} onClick={(e) => handleFavorite(file?._id)} />
          : <AiOutlineStar className="cursor-pointer" size={20} onClick={(e) => handleFavorite(file?._id)} />
        }
      </div>
      <Suspense fallback={null}>
        <WorkspaceRenameFolderModal fieldPlaceholder={"File"} buttonLabel={"Rename File"} show={RenameFileModal} onHide={() => setRenameFileModal(false)} RenameFolderName={RenameFileName} setRenameFolderName={setRenameFileName} renameFolderAction={renameFileAction} updateFileNameStatus={updateFileNameStatus} />
        <WorkspaceCopyFileModal show={CopyFileModal} setShow={setCopyFileModal} handleClick={() => setCopyFileModal(false)} workSpaceName={workspace?.name} workSpaceId={workspace?._id} navigateToHomePage={false} fileData={file} />
        <WorkspaceUpdateFIleNewVersionModal helperCallUpdateFile={helperCallUpdateFile} show={UpdateNewVersionFileModal} onHide={() => setUpdateNewVersionFileModal(false)} setUploadedFile={setUploadedFile} uploadedFile={uploadedFile} folderLoading={folderLoading} />
      </Suspense>
    </div>
  );
};

export default WorkspaceFileCard;
