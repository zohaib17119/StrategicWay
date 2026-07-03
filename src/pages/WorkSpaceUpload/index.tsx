import { useCallback, useState } from "react";
import "./WorkpacesUpload.css";
import "../WorkspaceFiles/WorkspaceFiles.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useFireStore } from "src/hooks/useFirestore";
import { audioTypes, videoTypes, sheetsTypes, imageTypes, pdfTypes } from "src/utils/fileextenions";
import { toast } from "react-toastify";
import Styles from "./styles.module.scss"
import WorkspaceHeader from "src/components/WorkspaceHeader";
import { handleSetWorkspaceFolder } from "src/store/apps/workspace";
import { useDispatch } from "react-redux";
import { useCustomEvent } from "@100mslive/react-sdk";
import { IoMdArrowBack } from "react-icons/io";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { FiUpload } from "react-icons/fi";
import WorkspaceFolderCreateModal from "src/components/Modals/WorkspaceFolderCreateModal";
import { IoAddOutline } from "react-icons/io5";
import CreateSportsPlayFileModal from "src/components/Workspace/CreateSportsPlayFileModal";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/WorkspaceUploadLoader";
import { FaTimes } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
// FILE ICONS IMPORT
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const mp4Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
const pdfIconNew = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'

const index = () => {
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { user } = useAuth();

  const workspace_id = params.get("workspace_id");
  const workspace_name = params.get("workspace_name");
  const folder_name = params.get("folder_name");
  const folder_id = params.get("folder_id");
  const workspaceType = params.get("type") || null

  const { createWorkspaceFolder, uploadWorkspaceFile, getWorkspaceById } = useWorkspace();
  const { addDataInFireStore, updateDataInFireStore } = useFireStore();
  const [uploadedFile, setUploadedFile] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(folder_id);
  const [ResultImg, setResultImg] = useState([]);
  const [openNewFolderModal, setOpenNewFolderModal] = useState(false);
  const [NewFolderName, setNewFolderName] = useState("");
  const [loading, SetLoading] = useState(false)
  const [folderloading, setFolderLoading] = useState(false)
  const [showCreateFileModal, setCreateFileModal] = useState(false);
  const [canvasType, setCanvasType] = useState('');

  const foldersStatus = useAppSelector((state: RootState) => state.Workspace.foldersStatus);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const workspaceFolders = useAppSelector((state: RootState) => state.Workspace.workspaceFolders);

  let redirect = workspaceType === "MATCHUP" ? `/matchupfile/matchupfiles?id=${workspace?._id}` : `/workspacesfile/workspacefiles?id=${workspace?._id}`

  const addFileEvent = useCallback(
    (createdFile) => {
      let folders = [...workspaceFolders];
      let fileIndex = folders.findIndex(
        (folder) => folder._id === createdFile.folderId
      );
      folders[fileIndex] = {
        ...folders[fileIndex],
        files: [...folders[fileIndex].files, createdFile],
      };
      dispatch(handleSetWorkspaceFolder(folders));
    },
    [workspaceFolders]
  );

  const { sendEvent: handleaddFileEvent } = useCustomEvent({
    type: "ADD_FILE",
    onEvent: addFileEvent,
  });

  const handleUpload = async () => {
    SetLoading(true)
    for await (const file of uploadedFile) {
      if (file?.name) {
        const uploadedFile = await uploadWorkspaceFile({
          workspace_name,
          workspace_id,
          folder_name,
          // @ts-ignore
          file,
        });
        if (file) {
          handleaddFileEvent(uploadedFile);
          let workspaceMembersId = workspace?.workspacesession?.participants?.map(
            (user) => user?._id
          ) || [];
          let firebasePayload = {
            admins: [user?._id],
            businessId: user?.businessId,
            id: null,
            createdBy: user?._id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            lastSentMessage: "",
            members: null,
            membersId: [...workspaceMembersId, ...[user?._id]],
            type: "file",
            chatName: workspace?.name,
            workspaceId: workspace_id,
            fileId: uploadedFile?._id,
            resourceGroupId: "",
          };
          let result = await addDataInFireStore(firebasePayload, "chat");
          if (result && result?.id) {
            let firebaseUploadPayload = {
              ...firebasePayload,
              id: result?.id,
            };
            await updateDataInFireStore(
              result?.id,
              firebaseUploadPayload,
              "chat"
            );
          }
        }
      }
    }
    toast.success(`File(s) Uploaded To ${workspace?.name} Workspace ${folder_name} Folder!`);
    SetLoading(false)
    getWorkspaceById(workspace_id).then(() => {
      navigate(redirect);
    })

  };

  const selectFolder = (id: string, name: string) => {
    params.set("folder_name", name);
    params.set("folder_id", id);
    setParams(params);
    setSelectedFolder(id);
  };

  const createNewFolder = async () => {
    setFolderLoading(true)
    createWorkspaceFolder({
      name: NewFolderName,
      workspaceId: workspace_id,
      sports: workspace.sports,
      files: []
    }).then(() => {
      setOpenNewFolderModal(false);
      setFolderLoading(false)
      // @ts-ignore will revamp this code in future so it's good for now
      if (uploadedFile?.length) setUploadedFile([])
      if (ResultImg?.length) setResultImg([])
    });
  };

  const handleFilesUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);

    const newResults = files.map((file: File) => {
      const fileNameParts = file.name.split(".");
      const extension = (fileNameParts.pop() || "").toLowerCase();

      let icon: string;
      if (imageTypes.includes(extension)) {
        icon = URL.createObjectURL(file); 
      } else if (audioTypes.includes(extension)) {
        icon = mp3Icon;
      } else if (videoTypes.includes(extension)) {
        icon = mp4Icon;
      } else if (sheetsTypes.includes(extension)) {
        icon = sheetIcon;
      } else if (pdfTypes.includes(extension)) {
        icon = pdfIconNew;
      } else {
        icon = docsIcon;
      }

      return { name: file.name, icon, file };
    });

    setUploadedFile((prev: File[]) => [...prev, ...files]);
    setResultImg((prev: any[]) => [...prev, ...newResults]);
    event.target.value = "";
  };
  const HandleDelete = (image: any) => {
    const filterblobImages = ResultImg?.filter((el) => el?.name !== image?.name)
    const filterAPiImages = uploadedFile?.filter((el) => el?.name !== image?.name)
    setResultImg(filterblobImages)
    setUploadedFile(filterAPiImages)
  }

  const handleHalfCourt = () => {
    setCreateFileModal(true);
    setCanvasType('half-court')
  }
  const handleFullCourt = () => {
    setCreateFileModal(true);
    setCanvasType('full-court')
  }

  return (
    <>
      <CreateSportsPlayFileModal
        show={showCreateFileModal}
        setShow={setCreateFileModal}
        handleClick={() => setCreateFileModal(false)}
        workSpaceId={workspace?._id}
        sportsTeamId={workspace?.sportsTeamId}
        sports={workspace?.sports}
        canvasType={canvasType}
        folderId={folder_id}
        navigateToHomePage={true}
      />
      <SkeletonLoading
        loaded={foldersStatus === "pending" ? false : true}
        loader={<PageSkeletonLoader />}
      >
        <div className="px-2">
          <div>
            <Button label="Back to workspace" size="medium" variant="outlined" icon={<IoMdArrowBack />} iconLocation="before" onClick={() => navigate(redirect)} />
          </div>
          <div className="mt-3">
            <WorkspaceHeader />
          </div>

          <div className="mt-3">
            {workspaceFolders?.length && workspace?.sportsTeamId ?
              <div className="d-flex">
                <Button
                  color="secondary"
                  label={"Half Court"}
                  iconLocation="before"
                  className="f16 graphik-reg  px-2"
                  icon={<IoAddOutline />}
                  onClick={() => handleHalfCourt()}
                />
                <Button
                  color="secondary"
                  label={"Full Court"}
                  iconLocation="before"
                  className="f16 graphik-reg  px-2"
                  icon={<IoAddOutline />}
                  onClick={() => handleFullCourt()}
                />
              </div>
              :
              null
            }

            {workspaceFolders?.length ?
              <label htmlFor="uploadV" className={Styles.UploadFileMain}>
                <div className={Styles.UploadButton}>Upload File <FiUpload /></div>
                <input
                  id="uploadV"
                  type="file"
                  multiple
                  style={{ width: "0px", height: "0px", display: 'none' }}
                  onChange={handleFilesUpload}
                  accept=".bmp,.csv,.odt,.doc,.docx,.gif,.htm,.html,.jpg,.jpeg,.pdf,.png,.ppt,.pptx,.tiff,.txt,.xls,.xlsx,.mp4,.webp,.mp3,.m4a,.flac,.wav,.wma,.aac,.ogg"
                />
                <div className={Styles.UploadFileText}>or drag and drop</div>
              </label>
              : <div className="mt-3">No Folders? Start by creating folders to categorize and organize your files.</div>}
          </div>

          <div className=" ">
            {ResultImg && ResultImg?.length ? ResultImg?.map((el: any) => {
              return (
                <div className={Styles.UploadiFileMainWrapper}>
                  <img fetchPriority="high" decoding="async" loading="lazy" src={el?.icon} alt="file" />
                  <div className={Styles.UploadedFileName}>{el?.name}</div>
                  <FaTimes
                    onClick={() => HandleDelete(el)}
                  />
                </div>
              )
            }) : null}
          </div>

          {ResultImg && ResultImg?.length ?
            <Button
              variant="filled"
              color="primary"
              size="medium"
              customClasses="f20 graphik-reg mt-2 px-4 py-2"
              label={loading ? "Uploading" : "Upload File"}
              disable={!selectedFolder}
              onClick={handleUpload}
              isLoading={loading}
            />
            : null}

          <div className="mt-2">
            {workspaceFolders?.length ? workspaceFolders?.map((folder) => {
              return (
                <button className={`${Styles.AllFoldersButton} ${selectedFolder === folder?._id ? Styles.Active : null}`} key={folder?._id} onClick={() => selectFolder(folder?._id, folder?.name)}>{folder?.name}</button>
              );
            })
              : null}

            <Button
              variant="outlined"
              color="secondary"
              size="small"
              customClasses="f16 graphik-reg px-3 py-2"
              label={"New +"}
              onClick={() => setOpenNewFolderModal(true)}
            />

          </div>
          <WorkspaceFolderCreateModal show={openNewFolderModal} onHide={() => setOpenNewFolderModal(false)} buttonLabel={"Create Folder"} setRenameFolderName={setNewFolderName} NewFolderName={NewFolderName} renameFolderAction={createNewFolder} />
        </div>
      </SkeletonLoading>
    </>
  );
};

export default index;