import { Modal } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import Button from 'src/components/common/Button'

interface IWorkspaceRenameFolderModalProps {
    fieldPlaceholder: string;
    buttonLabel: string;
    show: boolean;
    onHide: () => void;
    RenameFolderName: string;
    setRenameFolderName: (name: string) => void;
    renameFolderAction: () => void;
    updateFileNameStatus?: boolean;
}


const WorkspaceRenameFolderModal = ({ fieldPlaceholder, buttonLabel, show, onHide, RenameFolderName, setRenameFolderName, renameFolderAction, updateFileNameStatus }: IWorkspaceRenameFolderModalProps) => {

    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
        >

            <div className="d-flex justify-content-end f28 ">
                <RxCross2 className="cursor-pointer" onClick={() => onHide()}
                />
            </div>
            <div>
                <Heading label={buttonLabel} variant="heading1" customClasses="f20" />
            </div>
            <div >
                <input
                    placeholder={`${fieldPlaceholder} Name`}
                    type="text"
                    value={RenameFolderName}
                    className={Styles.SearchInput}
                    onChange={(e) => setRenameFolderName(e.target.value)}
                />
            </div>

            <div className="mt-2 p-0 m-0 d-flex justify-content-end">
                <Button
                    label={buttonLabel}
                    onClick={() => renameFolderAction()}
                    variant="filled"
                    color="primary"
                    isLoading={updateFileNameStatus}
                    disable={updateFileNameStatus}
                />
            </div>
        </Modal>
    )
}

export default WorkspaceRenameFolderModal