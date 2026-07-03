import { useEffect, useState } from "react";
import { Modal, } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { uploadToS3 } from "src/utils/s3";
import { FaTimes } from "react-icons/fa";
import Button from 'src/components/common/Button'

interface IWorkspaceUpdateFIleNewVersionModal {
    show: boolean,
    onHide: () => void,
    setUploadedFile: any,
    uploadedFile: any,
    folderLoading: boolean,
    helperCallUpdateFile: any,
}

const WorkspaceUpdateFIleNewVersionModal = ({ show, onHide, setUploadedFile, uploadedFile, folderLoading = false, helperCallUpdateFile }: IWorkspaceUpdateFIleNewVersionModal) => {
    const [ResultImg, setResultImg] = useState('');

    const getFileImage = async () => {
        if (!uploadedFile) return; // Guard clause
        try {
            let { data: { source } } = await uploadToS3(uploadedFile);
            setResultImg(source);
        } catch (error) {
            console.error("Error getting file preview:", error);
        }
    };

    useEffect(() => {
        if (uploadedFile) {
            getFileImage();
        }
        // Reset state when modal is closed
        if (!show) {
            setUploadedFile(null);
            setResultImg('');
        }
    }, [uploadedFile, show]);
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
                <RxCross2 className="cursor-pointer" onClick={() => onHide()} />
            </div>
            <div>
                <label htmlFor="uploadV" className={Styles.UploadFileMain}>
                    <div className={Styles.UploadButton}>Upload File <FiUpload /></div>
                    <input
                        id="uploadV"
                        type="file"
                        style={{ width: "0px", height: "0px" }}
                        onChange={(e) => setUploadedFile(e.target.files[0])}
                        accept=".bmp,.csv,.odt,.doc,.docx,.gif,.htm,.html,.jpg,.jpeg,.pdf,.png,.ppt,.pptx,.tiff,.txt,.xls,.xlsx,.mp4,.webp"
                    />
                    <div className={Styles.UploadFileText}>or drag and drop</div>
                </label>
                {uploadedFile?.name ?
                    <div className={Styles.UploadiFileMainWrapper}>
                        <img fetchPriority="high" decoding="async"loading="lazy" src={ResultImg} alt="file" />
                        <FaTimes onClick={() => setUploadedFile(null)} />
                    </div>
                    : null}
            </div>
            <div className={Styles.UploadedFileName}>{uploadedFile?.name}</div>
            <div className="mt-2 p-0 m-0 text-end">
                <Button
                    label={folderLoading ? "Updating File" : "Update File"}
                    onClick={helperCallUpdateFile}
                    isLoading={folderLoading}
                    variant="filled"
                    color="primary"
                />
            </div>
        </Modal>
    )
}

export default WorkspaceUpdateFIleNewVersionModal