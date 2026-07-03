import { useEffect, useRef } from "react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import SaveAgendaModal from "src/components/Workspace/Agenda/SaveModal";
import { IoMdArrowBack } from "react-icons/io";
import SkeletonLoading from "src/components/SkeletonLoading";
import AgendaUpdateSkeletonLoader from "src/components/SkeltonLoaders/AgendaUpdateLoader";
import { use100Ms } from "src/hooks/use100Ms";
import { useFireStore } from "src/hooks/useFirestore";
import { mergeEditorChanges } from "src/utils/mergeContent";
import { RootState, useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import CommonModal from "src/components/Modals/CommonModal";
import RenderAvatar from "src/components/common/RenderAvatar";
import AgendaTextEditor from "src/components/common/AgendaTextEditorWithTemplates";
import Button from 'src/components/common/Button'
import { IoChevronBackOutline } from "react-icons/io5";

interface ModalData {
  agendaName: string;
  selectedFolder: string;
}

type AgendaTextEditorRef = {
  getContent: () => string;
  setContent: (content: string) => void;
  setOnChange?: (callback: (content: string) => void) => void;
  saveSelection?: () => any;
  restoreSelection?: (bookmark: any) => void;
};

const index = () => {

  const editorRef = useRef<AgendaTextEditorRef>(null);
  const textRef = useRef('');
  const initialTextRef = useRef("");
  const { permission, user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const workspace_id = params.get("id") || null
  const fileId = params.get("fileId") || null
  const { addDataInFireStore, getSpecificDataFromFireStore, subscribeToSpecificRealtimeUpdates, updateDataInFireStoreUsingWhere } = useFireStore();
  const { uploadWorkspaceFileV2, getWorkspaceById, getFileById, createRecentViewFile } = useWorkspace();
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const workspace_file = useAppSelector((state: RootState) => state.Workspace.workspace_file);

  const [usersActive, setUsersActive] = useState([]);
  const [AgendaText, setAgendaText] = useState("");
  const [showSaveModal, setShowSaveModal] = useState<boolean>(false);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);

  const workspace_name = workspace.name;
  const folder_name = selectedFolder;
  const { LocalPeer } = use100Ms();
  const userRole = LocalPeer?.roleName;

  const handleFetchFile = async (url: string) => {
    if (url) {
      try {
        const response = await fetch(url);
        const content = await response?.text();
        setAgendaText(content);
        textRef.current = content;
        if (initialTextRef.current === "") {
          initialTextRef.current = content;
        }
        return content;
      } catch (error) {
        console.error("Error fetching the file:", error);
      }
    }
  };

  const createTxtFile = async (content: string, agendaName: string) => {
    const fileName = `${agendaName}.txt`;
    const fileType = "text/plain";
    const blob = new Blob([content], { type: fileType });
    const file = new File([blob], fileName, { type: fileType });
    return file;
  };

  const handleModalData = async (data: ModalData) => {
    const { agendaName, selectedFolder } = data;
    setSelectedFolder(selectedFolder);
    const file = await createTxtFile(textRef?.current ?? '', agendaName);
    // @ts-ignore
    if (file?.name) {
      const uploadedFile = await uploadWorkspaceFileV2({
        workspace_name,
        workspace_id,
        folder_name,
        folderId: selectedFolder,
        // @ts-ignore
        file,
        type: "AGENDA",
      });

      await addDataInFireStore({
        _id: uploadedFile._id,
        workspaceId: workspace_id,
        fileId: uploadedFile._id,
        content: textRef?.current ?? '',
        presence: []
      }, "workspacefiles");
    }
  };

  const submitWorkspaceAgenda = async () => {
    setIsSaving(true);
    if (!workspace_id) return;
    if (fileId) {
      updateFileContent();
    }
    else {
      setIsSaving(false);
      setShowSaveModal(true);
    }
  };

  const handleBackClick = () => {
    if (!fileId && textRef.current !== initialTextRef.current) {
      setShowUnsavedWarning(true);
      return;
    }
    navigate(-1);
  };
  
  useEffect(() => {
    if (!fileId) {
      setAgendaText("");
      initialTextRef.current = "";
    }
  }, [fileId]);

  const updateFileContent = async () => {
    if (textRef?.current && fileId) {
      const users = [...usersActive];
      if (users.indexOf(user._id) === -1) users.push(user._id);
      console.log("Updating file content with users:", users);
      updateDataInFireStoreUsingWhere("fileId", fileId, {
        content: textRef.current,
        presence: users
      }, "workspacefiles");
    }
  }



  useEffect(() => {
    if (workspace?._id) return;
    getWorkspaceById(workspace_id);
  }, [workspace?._id]);

  useEffect(() => {
    if (!workspace_id) return
    if (!fileId) return
    createRecentViewFile({ workspaceId: workspace_id, fileId: fileId })
  }, [fileId, workspace_id]);

  useEffect(() => {
    if (!workspace_file?._id && !workspace_file?.url) return setAgendaText("");
    handleFetchFile(workspace_file?.url);
  }, [workspace_file?._id]);

  const fetchFileContent = async () => {
    const record = await getSpecificDataFromFireStore("workspacefiles", "fileId", fileId)
    if (record) {
      console.log("Fetched file content:", record?.presence);
      setUsersActive(record.presence);
      setAgendaText(record.content);
      subscribeToSpecificRealtimeUpdates("workspacefiles", "fileId", fileId, (data: any) => {
        console.log("Realtime update received for fileId:", data.presence);
        if (editorRef.current) {
          const localContent = editorRef?.current?.getContent?.();
          const remoteContent = data.content;
          const merged = mergeEditorChanges(remoteContent, localContent);
          const bookmark = editorRef?.current?.saveSelection && editorRef?.current?.saveSelection();
          editorRef?.current?.setContent?.(merged);
          if (bookmark) {
            editorRef?.current?.restoreSelection && editorRef?.current?.restoreSelection(bookmark);
          }
        }
        setUsersActive(data.presence);
      });
    }
  }

  useEffect(() => {
    if (!fileId) return
    getFileById(fileId);
    fetchFileContent()
  }, [fileId]);

  useEffect(() => {
    if (editorRef?.current) {
      editorRef.current.setOnChange((updatedContent) => {
        textRef.current = updatedContent;
        updateFileContent()
      });
    }
  }, [editorRef?.current]);

  // Remove user from presence array on tab close or reload
  useEffect(() => {
    const handleRemovePresence = async () => {
      console.log("handleRemovePresence", fileId, user?._id);

      if (!fileId || !user?._id) return;
      try {
        // Remove user from presence array in Firestore
        const record = await getSpecificDataFromFireStore("workspacefiles", "fileId", fileId);
        if (record && Array.isArray(record.presence)) {
          const updatedPresence = record.presence.filter((id) => id !== user._id);
          console.log("handleRemovePresence updatedPresence", updatedPresence);
          navigator.sendBeacon(
            `${import.meta.env.VITE_APP_BASE_URL
            }/workspacefile/remove-presence/${fileId}/${user._id}`,
            JSON.stringify({ fileId, userId: user._id })
          );
        }
      } catch (err) {
        // Optionally handle error
      }
    };
    const handleBeforeUnload = (e) => {
      // Use navigator.sendBeacon for async call on unload
      handleRemovePresence();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [fileId, user?._id, getSpecificDataFromFireStore, updateDataInFireStoreUsingWhere]);

  useEffect(() => {
    console.log("usersActive", usersActive);
  }, [usersActive]);

  return (
    <>
      <WorkspaceHeader />
      <div>
        <div className="mt-2 dflexCenter gap-2">
          <p className="graphik-medium mt-4 c-primary cursor-pointer" onClick={handleBackClick}><IoChevronBackOutline />  <span>Back</span> </p>
        </div>

        {usersActive?.filter(id => id !== user?._id)?.length > 0 && (
          <div
            className="user-presence-list"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBlock: '15px',
            }}
          >
            <span style={{ fontWeight: 500, color: "#888" }}>
              Currently editing:
            </span>
            {usersActive.map((id) => {
              const participant = [...workspace?.workspacesession?.participants, workspace?.hostData]?.find(
                (p) => p._id === id
              );
              if (!participant) return null;
              return (
                <div
                  key={id}
                  style={{ display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <RenderAvatar
                    key={id}
                    image={participant?.profilePicUrl}
                    name={participant?.firstName + " " + participant?.lastName}
                    varaint="round"
                    size="xx-small"
                  />

                </div>
              );
            })}
          </div>
        )}
        <SkeletonLoading
          loaded={status !== "pending" ? true : false}
          loader={<AgendaUpdateSkeletonLoader />}
        >
          <div className="mt-4">
            <AgendaTextEditor
              ref={editorRef}
              value={AgendaText}
              disabled={userRole === "listener"}
            />
            {!fileId ? (
              <Button
                label="Save"
                customClasses="mt-4"
                onClick={submitWorkspaceAgenda}
                isLoading={isSaving}
                disable={userRole === "listener"}
              />
            ) : null}
          </div>
        </SkeletonLoading>

        <SaveAgendaModal
          show={showSaveModal}
          setShow={setShowSaveModal}
          onDataFromChild={handleModalData}
        />
        <CommonModal
          show={showUnsavedWarning}
          setShow={setShowUnsavedWarning}
          Component={
            <div className="text-center">
              <p className="f26">Unsaved changes</p>
              <p className="f16 mt-3">Your current work will be discarded if you go back without saving.</p>
              <div className="d-flex justify-content-center gap-1 mt-3">
                <Button
                  label="Cancel"
                  color="secondary"
                  onClick={() => setShowUnsavedWarning(false)}
                />
                <Button
                  label="Discard"
                  onClick={() => {
                    setShowUnsavedWarning(false);
                    navigate(-1);
                  }}
                />
              </div>
            </div>
          }
        />
      </div>
    </>
  );
};

export default index;
