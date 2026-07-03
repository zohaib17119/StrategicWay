import { Modal} from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import Button from 'src/components/common/Button'

const UploadFileModal = ({ show, onHide, handleFileChange, selectedFile, handleSend, isUploading,handleClearFile}) => {

    return (
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={'modal-760px'}
            scrollable
            size="sm"
        >
            <div className="d-flex justify-content-end f28 ">
                <RxCross2 className="cursor-pointer" onClick={() => onHide()} />
            </div>
            <div>
                <label htmlFor="uploadV" className={Styles.UploadFileMain}>
                    <div className={Styles.UploadButton}>Upload File <FiUpload /></div>
                    <input
                        id="uploadV"
                        type="file"
                        style={{ width: "0px", height: "0px" }}
                        onChange={handleFileChange}
                        accept=".bmp,.csv,.odt,.doc,.docx,.gif,.htm,.html,.jpg,.jpeg,.pdf,.png,.ppt,.pptx,.tiff,.txt,.xls,.xlsx,.mp4,.webp"
                    />
                    <div className={Styles.UploadFileText}>or drag and drop</div>
                </label>
            </div>
            <div className="d-flex justify-content-between align-items-center">
            {selectedFile && (
                <div className={Styles.UploadedFileName}>
                    <p><b>Selected File:</b> {selectedFile.name}</p>
                    <span className="cursor-pointer c-red" onClick={handleClearFile}>X</span>
                    </div>
            )}
            <div className="mt-3 p-0 m-0 w-100 d-flex justify-content-end">
                <Button
                    label={isUploading ? "Uploading..." : "Upload"}
                    onClick={() => handleSend()}
                    isLoading={isUploading}
                    variant="filled"
                    color="primary"
                />
            </div>

            </div>
        </Modal>
    )
}

export default UploadFileModal