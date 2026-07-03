import { Suspense, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
// Styles
import Styles from "./styles.module.scss";

// Components
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import { RootState, useAppSelector } from "src/store";
import Button from 'src/components/common/Button'

interface ISaveAgendaModal {
  show: boolean;
  setShow: (param: boolean) => void;
  onDataFromChild: (data: object) => void;
}

const SaveAgendaModal = ({
  show,
  setShow,
  onDataFromChild,
}: ISaveAgendaModal) => {
  const { getWorkspaceById } = useWorkspace();
  
  const workspaceFolders = useAppSelector((state : RootState) => state.Workspace.workspaceFolders);

  const navigate = useNavigate();

  const [params] = useSearchParams();
  const workspaceId = params.get("id");

  const [agendaName, setAgendaName] = useState("");
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleClose = () => {
    setShow(false);
  };
  const onSubmit = async (event: any) => {
    event.preventDefault();

    if (!agendaName || !selectedFolder) {
      return;
    }
    setIsSaving(true);
    try {
      onDataFromChild({
        agendaName: agendaName,
        selectedFolder: selectedFolder,
      });

      toast.success("Document saved successfully!");
      await getWorkspaceById(workspaceId);
      navigate(`/workspacesfile/workspacefiles?id=${workspaceId}`);
      handleClose();
    } catch (error) {
      console.error("Error saving Docs", error);
      toast.error("Failed to save Docs. Try again!");
      setIsSaving(false);
    }
  };

  const handleChange = (event: any) => {
    // Get the selected value
    const selectedValue = event.target.value;
    setSelectedFolder(selectedValue);
  };

  return (
    <Suspense>
      <Modal
        show={show}
        onHide={handleClose}
        centered
        dialogClassName={`${Styles.width_550}`}
        contentClassName={`${Styles.modalBody}`}
      >
        <Modal.Body >
          <form onSubmit={onSubmit}>
            <div className={`${Styles.postInput}`}>
              <Form.Label className="fw-bold" htmlFor="name">
                Name
              </Form.Label>
              <Form.Control
                onChange={(e) => setAgendaName(e.target.value)}
                type="text"
                aria-describedby="agendaName"
                placeholder="Enter Doc name"
              />

              <Form.Label className="fw-bold my-1" htmlFor="folder_name">
                Choose a folder
              </Form.Label>
              <Form.Select
                onChange={handleChange}
                aria-label="Default select example"
              >
                <option>Select folder</option>
                {workspaceFolders?.map((folder: any) => (
                  <option key={folder._id} value={folder._id}>
                    {folder.name}
                  </option>
                ))}
              </Form.Select>
            </div>

            <div className={Styles.uploadPostBtn}>
              <Button
                label="Save"
                type="submit"
                isLoading={isSaving}
                customClasses={`${Styles.postBtn}`}
              />
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </Suspense>
  );
};

export default SaveAgendaModal;
