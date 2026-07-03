import { useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { Modal, Dropdown } from "react-bootstrap";
import Button from 'src/components/common/Button'
import Styles from "./style.module.scss";
import Heading from "src/components/common/Heading";
import { IoIosArrowDown } from "react-icons/io";
import { RootState, useAppSelector } from "src/store";

interface IWorkspaceCopyFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
  workSpaceId?: string;
  folderId?: string;
  workSpaceName?: string;
  navigateToHomePage?: boolean;
  fileData?: any
}

const WorkspaceCopyFileModal = ({
  show,
  setShow,
  handleClick,
  workSpaceId,
  workSpaceName,
  folderId,
  navigateToHomePage = false,
  fileData
}: IWorkspaceCopyFileModal) => {

  const {
    uploadWorkspaceFileV2,
    getWorkspaceById,
  } = useWorkspace();
  const workspaceFolders = useAppSelector((state : RootState) => state.Workspace.workspaceFolders);

  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedWorkspaceFolders, setSelectedWorkspaceFolders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => {
    setShow(false);
  };

  const selectWorkspaceFolders = (selectedFolder) => {
    const currentExistingFolders = [...selectedWorkspaceFolders];
    if (currentExistingFolders?.length > 0) {
      const currentIndex = currentExistingFolders.findIndex(folder => folder?._id === selectedFolder?._id);
      if (currentIndex !== -1) {
        currentExistingFolders.splice(currentIndex, 1);
      } else {
        currentExistingFolders.push(selectedFolder);
      }
    } else {
      currentExistingFolders.push(selectedFolder);
    }
    setSelectedWorkspaceFolders(currentExistingFolders);
    setSelectedFolder(selectedFolder);
  }


  const onSubmit = async (e: any) => {
    e.preventDefault()
    setIsLoading(true)
    if (fileData?.name) {
      await uploadWorkspaceFileV2({
        workspace_name: workSpaceName,
        workspace_id: workSpaceId,
        folder_name: selectedFolder?.name,
        folderId: selectedFolder?._id,
        file: fileData,
        type: "AGENDA",
        url: fileData?.url,
        extension: fileData?.extension,
      });
    }
    getWorkspaceById(workSpaceId).then(()=>{
      handleClick();
      handleClose();
    })
    setIsLoading(false)

  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header closeButton>
       <Heading label="Copy File to Another Folder" variant="heading3" className="mt-1 text-center" />
      </Modal.Header>
      <Modal.Body >
        <form onSubmit={onSubmit}>
          <div>
            <section className="my-3" style={{ width: "100%" }}>
              {!folderId ? (
                <div className={`${Styles.WorkSpacesContainer} ${"gap-20 my-3"}`}>
                  <Dropdown
                    className="printExportBtnsDropdown"
                    onSelect={(eventKey) =>
                      selectWorkspaceFolders(
                        workspaceFolders?.find((folder) => folder._id === eventKey)
                      )
                    }
                  >
                    <Dropdown.Toggle>
                      <div className="w-100 d-flex justify-content-between">
                        <div className=" d-flex align-items-center w-100">
                          <Heading
                            label={
                              selectedFolder ? selectedFolder.name : "Choose a folder"
                            }
                            variant="heading4"
                            className="c-gray graphik-reg f20"
                          />
                        </div>
                        <div>
                          <IoIosArrowDown />
                        </div>
                      </div>
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      {workspaceFolders?.length === 0 ? (
                        <Dropdown.Item disabled>
                          No folders found in this workspace
                        </Dropdown.Item>
                      ) : (
                        workspaceFolders?.map((folder) => (
                          <Dropdown.Item key={folder._id} eventKey={folder._id}>
                            {folder.name}
                          </Dropdown.Item>
                        ))
                      )}
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              ) : null}

            </section>
          </div>


          <div className={Styles.uploadPostBtn}>
            <Button
              label={!isLoading ? "Copy File" : "Pasting"}
              isLoading={isLoading}
              type="submit"
              customClasses={`${Styles.postBtn}`}
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default WorkspaceCopyFileModal;