import { useEffect, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { Modal, Dropdown, Form } from "react-bootstrap";
import Button from 'src/components/common/Button'

import Styles from "./style.module.scss";
import Heading from "src/components/common/Heading";
import { IoIosArrowDown } from "react-icons/io";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { handleSelectCanvasByTeam } from "src/business/Workspace";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "src/store";
interface ICreateSportsPlayFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
  workSpaceId?: string;
  sportsTeamId?: string;
  sports?: string;
  canvasType?: string;
  folderId?: string;
  navigateToHomePage?: boolean;
}

const CreateSportsPlayFileModal = ({
  show,
  setShow,
  handleClick,
  workSpaceId,
  sportsTeamId,
  sports,
  canvasType,
  folderId,
  navigateToHomePage = false
}: ICreateSportsPlayFileModal) => {

  const {
    addSportsFile
  } = useWorkspace();
  const { getWorkspaceFolderInfoById } = useInboxChat();
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  const navigate = useNavigate()

  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedWorkspaceFolders, setSelectedWorkspaceFolders] = useState([]);
  const [workspaceDocuments, setWorkspaceDocuments] = useState(null);
  const [sportsFileName, setSportsFileName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const canvasURI = handleSelectCanvasByTeam(selectedSportsModule, canvasType);

  const fetchDocumentsOfWorkspace = async (id) => {
    const workspaceFolders = await getWorkspaceFolderInfoById(id);
    setWorkspaceDocuments(workspaceFolders);
  };

  useEffect(() => {
    fetchDocumentsOfWorkspace(workSpaceId);
  }, [workSpaceId]);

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

    const body = {
      name: sportsFileName ? sportsFileName : null,
      size: null,
      type: "PLAY",
      url: canvasURI,
      folderId: folderId ? folderId : selectedFolder?._id ? selectedFolder?._id : null,
      workspaceId: workSpaceId,
      extension: ".png",
      canvasType: "half-court",
      sportsTeamId: sportsTeamId ? sportsTeamId : null,
      sports: sports? sports: null,
    };

    await addSportsFile(body);
    handleClick();
    handleClose();

    if (navigateToHomePage) {
      navigate(`/matchupfile/matchupfiles?id=${workSpaceId}`)
    }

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
      </Modal.Header>
      <Modal.Body >
        <form onSubmit={onSubmit}>
          <div>
            <section>
              <img
                src={canvasURI}
                alt={canvasType}
                className="rounded"
                style={{
                  width: "100%",
                  objectFit: "cover",
                }}
              />
            </section>

            <section className="my-3" style={{ width: "100%" }}>
              <Form.Label className="fw-bold" htmlFor="name">
                <Heading label="File Name" variant="heading3" className="mt-1" />
              </Form.Label>
              <Form.Control
                onChange={(e) => setSportsFileName(e.target.value)}
                type="text"
                aria-describedby="sportsFileName"
                className={Styles.myFileInputField}
                placeholder="Enter File Name"
              />
              {!folderId ? (
                <div className={`${Styles.WorkSpacesContainer} ${"gap-20 my-3"}`}>
                  <Dropdown
                    className="printExportBtnsDropdown"
                    onSelect={(eventKey) =>
                      selectWorkspaceFolders(
                        workspaceDocuments?.find((folder) => folder._id === eventKey)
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
                      {workspaceDocuments?.length === 0 ? (
                        <Dropdown.Item disabled>
                          No folders found in this workspace
                        </Dropdown.Item>
                      ) : (
                        workspaceDocuments?.map((folder) => (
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
              label={!isLoading ? "Create" : "Creating"}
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

export default CreateSportsPlayFileModal;