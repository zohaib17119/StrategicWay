import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Styles from "./styles.module.scss"
import { FiMoreHorizontal } from 'react-icons/fi'
import ConfirmationModal from '../Modals/ConfirmationModal'
import { useDispatch } from 'react-redux'
import { AppDispatch, useAppSelector } from 'src/store'
import { useWorkspace } from 'src/hooks/form/useWorkspace'
import { handleSetWorkspaceFolder } from 'src/store/apps/workspace'
import { useCustomEvent } from '@100mslive/react-sdk'
import { Dropdown } from 'react-bootstrap'

interface IFileOptionsDropdown {
    id: string
    identifier?: string
    setRenameFileModal?: (param: boolean) => void
    setCopyFileModal?: (param: boolean) => void
    setUpdateNewVersionFileModal?: (param: boolean) => void
    menuDocs?: boolean;
}
const WorkspaceFilesActionsDropdown = (props: IFileOptionsDropdown) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const dispatch = useDispatch<AppDispatch>()
    const { deleteFileById} = useWorkspace()
    const workspaceFolders = useAppSelector((state) => state.Workspace.workspaceFolders);


    const deleteFileEvent = useCallback((deletedFile) => {
        let folders = [...workspaceFolders]
        let folderIndex = folders.findIndex((folder) => folder._id === deletedFile.folderId)
        let filteredFiles = folders[folderIndex].files.filter((file) => file._id !== deletedFile._id)
        folders[folderIndex] = { ...folders[folderIndex], files: filteredFiles }
        dispatch(handleSetWorkspaceFolder(folders))
    }, [workspaceFolders]);

    const { sendEvent: handledeleteFileEvent } = useCustomEvent({
        type: 'DELETE_FILE',
        onEvent: deleteFileEvent
    });

    const handleDeleteFile = async (fileId) => {
        const { payload: { data } } = await deleteFileById(fileId)

        if (data) {
            handledeleteFileEvent(data)
        }
    }

    const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] = useState(false);
    const [deleteFileId, setDeleteFileId] = useState(null);

    const toggleConfirmationPopup = (id: any) => {
        setDeleteFileId(id)
        setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
    };

    const proceedFileInTrash = () => {
        handleDeleteFile(deleteFileId)
        setToggleConfirmationTrashPopup(false);
        setDeleteFileId(null);

    };
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setDropdownOpen(false);
            }
        };
        if (dropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownOpen]);
    return (
        <>
            <Suspense>
                <ConfirmationModal
                    show={toggleConfirmationTrashPopup}
                    onHide={() => setToggleConfirmationTrashPopup(false)}
                    okLabel={"YES"}
                    cancelLabel={"NO"}
                    title={"Confirmation!"}
                    confirmation={"Are you sure you want to delete this file?"}
                    cancel={() => setToggleConfirmationTrashPopup(false)}
                    proceed={proceedFileInTrash}
                />
            </Suspense>

            <div className={`${props.menuDocs ? Styles.ActionDropDownMainMenuDocWrapper : Styles.ActionDropDownMainWrapper}`} ref={dropdownRef}>
                <Dropdown
                drop="start" 
                >
                    <Dropdown.Toggle
                        variant="transparent"
                        className="dropdown-qambar f20 bg-white">
                        <FiMoreHorizontal />
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                        <Dropdown.Item onClick={() => props.setCopyFileModal(true)}>Copy File</Dropdown.Item>
                        <Dropdown.Item onClick={() => props.setUpdateNewVersionFileModal(true)}>Upload New Version</Dropdown.Item>
                        <Dropdown.Item onClick={() => props.setRenameFileModal(true)}>Rename File</Dropdown.Item>
                        <Dropdown.Item    className="c-red" onClick={() => toggleConfirmationPopup(props.id)}>Delete File</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </>
    )
}

export default WorkspaceFilesActionsDropdown