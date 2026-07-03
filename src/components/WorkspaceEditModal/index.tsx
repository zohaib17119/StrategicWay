import { useEffect, useRef, useState } from 'react'
import { Modal } from 'react-bootstrap'
import Heading from '../common/Heading'
import Button from '../common/Button';
import useAutosizeTextArea from "src/hooks/useAutoSizeTextArea";
import { uploadToS3 } from 'src/utils/s3';
import { useFireStore } from 'src/hooks/useFirestore';
import { useWorkspace } from 'src/hooks/form/useWorkspace';
import Styles from './styles.module.scss'
import './style.css'
import FileUploader from '../common/Form/FileUploader';
import { useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';
import { domainConfig } from 'src/hooks/useDomainConfig';

const WorkspaceEditModal = ({ opendia, handleClosedia, setOpendia, workspace_id = null, selectedWorkspace = null, fetchAll = false, isFetched = null, setIsFetched = null }) => {

    const textAreaRef = useRef<HTMLTextAreaElement>(null);
    const { fireStore, collection, query, where, updateDataInFireStore, getDataFromFireStore } = useFireStore();
    const { updateWorkspace, getWorkspaceById, getWorkspaces } = useWorkspace();
    const [firebaseWorkspaceDetail, setFirebaseWorkspaceDetail] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [workspaceStatusUpdating, setWorkspaceStatusUpdating] = useState(false);
    const [isWorkspaceUpdating, setIsWorkspaceUpdating] = useState(false);
    const [workspaceInfo, setWorkspaceInfo] = useState<{ name: string; description: string; photoUri: string | File, status? : string }>({
        name: "",
        description: "",
        photoUri: "",
        status: "",
    });
    const workspace = useAppSelector((state) => state.Workspace.workspace);

    useAutosizeTextArea(textAreaRef.current, workspaceInfo?.description);
  const { permission } = useAuth();


    const onChange = (e: any) => {
        setWorkspaceInfo({
            ...workspaceInfo,
            [e.target.name]: e.target.type !== "file" ? e.target.value : e.target.files[0],
        });
    };

    const onSubmit = async () => {
        if (isWorkspaceUpdating) return; // Prevent double submission
        
        setIsWorkspaceUpdating(true);
        try {
            let url = workspaceInfo?.photoUri;

            // Handle file upload if needed
            if (typeof workspaceInfo?.photoUri === "object") {
                url = await uploadToS3(workspaceInfo?.photoUri).then(
                    (res) => res.data.source
                );
            }

            // Only update Firebase if the document exists and has a valid ID
            if (firebaseWorkspaceDetail?.id) {
                console.log('Updating Firebase document with ID:', firebaseWorkspaceDetail.id);
                let firebasePayload = {
                    chatName: workspaceInfo?.name,
                    updatedAt: new Date().toISOString(),
                };
                await updateDataInFireStore(
                    firebaseWorkspaceDetail.id,
                    firebasePayload,
                    "chat"
                );
            } else {
                console.warn('Firebase workspace detail not found or invalid ID, skipping Firebase update');
                console.log('firebaseWorkspaceDetail:', firebaseWorkspaceDetail);
            }

            await updateWorkspace({
                ...workspaceInfo,
                photoUri: !url ? "" : url,
            });

            setOpendia(false);
            if (fetchAll) {
                setIsFetched(!isFetched);
            } else if (workspace_id) {
                getWorkspaceById(workspace_id);
            }

        } catch (error) {
            console.error('Error updating workspace:', error);
        } finally {
            setIsWorkspaceUpdating(false);
        }
    };

    const getWorkspaceChatDetailFromFirebase = async () => {
        if (!workspace_id) {
            console.warn('No workspace_id provided');
            return;
        }

        setIsLoading(true);
        try {            
            let workspaceChatQuery = query(
                collection(fireStore, `chat`),
                where("workspaceId", "==", workspace_id),
                where("type", "==", "workspace")
            );
            let workspaceChatInfo = await getDataFromFireStore(workspaceChatQuery);
            
            if (workspaceChatInfo?.length > 0) {
                setFirebaseWorkspaceDetail(workspaceChatInfo[0]);
            } else {
                setFirebaseWorkspaceDetail(null);
            }
        } catch (error) {
            console.error('Error fetching workspace chat detail:', error);
            setFirebaseWorkspaceDetail(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (selectedWorkspace) {
            setWorkspaceInfo(selectedWorkspace)
        } else {
            setWorkspaceInfo(workspace);
        }
        getWorkspaceChatDetailFromFirebase();
    }, [workspace, selectedWorkspace]);

    const archiveWorkspace = async () => {
        setWorkspaceStatusUpdating(true);
        try {
            await updateWorkspace({
            ...workspaceInfo,
            status: 'ARCHIVE'
        }).then(() => {
            setOpendia(false);
            if (fetchAll) return setIsFetched(!isFetched)
            getWorkspaceById(workspace_id)
        });
        } catch (error) {
            console.error('Error archiving workspace:', error);
        } finally {
            setWorkspaceStatusUpdating(false);
        }
    };

    const unArchiveWorkspace = async () => {
        setWorkspaceStatusUpdating(true);
        try {
            await updateWorkspace({
            ...workspaceInfo,
            status: 'ACTIVE',
        }).then(() => {
            setOpendia(false);
            if (fetchAll) return setIsFetched(!isFetched)
            getWorkspaceById(workspace_id)
        });
        } catch (error) {
            console.error('Error unarchiving workspace:', error);
        } finally {
            setWorkspaceStatusUpdating(false);
        }
    };

    return (
        <Modal
            centered
            className={`${Styles.workspace_edit_modal}`}
            show={opendia}
            onHide={handleClosedia}
        >
            <Modal.Header className={`pb-0`} closeButton>
                <Heading label="Edit Workspace" variant="heading3" />
            </Modal.Header>
            <hr className="mb-0 mt-1" />
            <Modal.Body>
                <div className={Styles.Edit_Icon}>
                    <div className={`${Styles.Workspace_edit_name}`}>
                        <Heading
                            customClasses="p-0"
                            label="Workspace Name"
                            variant="heading4"
                        />
                        <input
                            type="text"
                            value={
                                !workspaceInfo?.name ? "Workspace" : workspaceInfo?.name
                            }
                            name="name"
                            onChange={onChange}
                            placeholder={`${domainConfig.brandName} Workspace`}
                            disabled={workspaceStatusUpdating || isWorkspaceUpdating}
                        />
                    </div>
                    <div className={`${Styles.Workspace_edit_name} pt-0`}>
                        <Heading
                            customClasses="p-0 mb-0 mt-2"
                            label="Description"
                            variant="heading4"
                        />
                        <div className={`${Styles.autogrow_textarea}`}>
                            <textarea
                                style={{ maxHeight: "300px" }}
                                name="description"
                                id="text"
                                onChange={onChange}
                                placeholder="Enter Description"
                                ref={textAreaRef}
                                rows={1}
                                value={workspaceInfo?.description}
                                disabled={workspaceStatusUpdating || isWorkspaceUpdating}
                            />
                        </div>
                    </div>
                    <div className="mt-4 mb-1">
                        <Heading
                            customClasses="p-0"
                            label="Workspace Logo"
                            variant="heading4"
                        />
                    </div>
                    <div>
                        <FileUploader
                            getUploadedFile={(e) => {
                                const file = e.target.files[0];
                                setWorkspaceInfo((prevInfo) => ({
                                    ...prevInfo,
                                    photoUri: file,
                                }));
                            }}
                            multiple={false}
                            acceptExtension="image/*"
                            labelOftheButton="Upload an attachment"
                            singlefFileUrl={
                                typeof workspaceInfo?.photoUri === 'object'
                                    ? URL.createObjectURL(workspaceInfo?.photoUri)
                                    : !workspaceInfo?.photoUri
                                        ? domainConfig.logos.favicon
                                        : workspaceInfo?.photoUri
                            }
                            notAlloed={workspaceStatusUpdating || isWorkspaceUpdating}
                        />
                    </div>

                </div>
            </Modal.Body>
            <Modal.Footer className={`p-0`}>
                <div className={Styles.Workspace_edit_button}>
                    <Button 
                        variant="primary" 
                        label={isWorkspaceUpdating ? "Saving..." : "Save"} 
                        onClick={onSubmit}
                        isLoading={isWorkspaceUpdating}
                        disable={workspaceStatusUpdating || isWorkspaceUpdating || isLoading}
                    />
                    {permission['tasksAdmin'] && (
                        <Button
                            variant="secondary"
                            onClick={() => (workspaceInfo?.status === "Archive" ? unArchiveWorkspace() : archiveWorkspace())}
                            label={
                                workspaceStatusUpdating 
                                    ? "Processing..." 
                                    : workspaceInfo?.status === "Archive" 
                                        ? "Unarchive Workspace" 
                                        : "Archive Workspace"
                            }
                            isLoading={workspaceStatusUpdating}
                            disable={workspaceStatusUpdating || isLoading || isWorkspaceUpdating}
                        />
                    )}
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default WorkspaceEditModal