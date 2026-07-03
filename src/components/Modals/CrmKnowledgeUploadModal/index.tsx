import { useState } from "react";
import { Col, Modal, Row, } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { useCrm } from "src/hooks/form/useCrm";
import InputField from "src/components/common/Form/InputField";
import Heading from "src/components/common/Heading";
import Button from 'src/components/common/Button'
import { toast } from "react-toastify";
import { BsFileEarmarkPdf } from "react-icons/bs";
import { HiMiniXMark } from "react-icons/hi2";


interface ICrmKnowledgeUploadModal {
    show: boolean
    setShow: (param: boolean) => void
}

const CrmKnowledgeUploadModal = ({ show, setShow }: ICrmKnowledgeUploadModal) => {

    const [selectedFiles, setSelectedFiles] = useState([]);

    const {
        kbForm: {
            control,
            handleSubmit,
            reset
        },
        getCrmCallKnowledgeBaseById,
        addCrmCallKnowledgeBase,
        store: {
            status
        }
    } = useCrm(null);


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || []);
        setSelectedFiles(prev => [...prev, ...files]); // append to existing
    };


    const handleRemoveFile = (indexToRemove: number) => {
        setSelectedFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
    };


    const onHideModal = () => {
        setSelectedFiles([]);
        reset()
        setShow(false)
    }


    const onSubmit = async (data) => {
        if (!selectedFiles?.length) {
            toast.error("Please select a file to upload.");
            return;
        }

        const formData = new FormData();
        for (let i = 0; i < selectedFiles.length; i++) {
            formData.append('file', selectedFiles[i]);
        }
        formData.append('name', data?.name);
        formData.append('description', data?.description);
        const response = await addCrmCallKnowledgeBase({ formData })
        if (response?.payload?.status === 201) {
            setSelectedFiles([]);
            reset()
            getCrmCallKnowledgeBaseById("id")
            setShow(false)
        }
    }

    return (
        <Modal
            show={show}
            onHide={onHideModal}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
        >
            <div className="d-flex justify-content-end f28 ">
                <RxCross2 className="cursor-pointer" onClick={onHideModal} />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col md={12}>
                        <Heading label="Add KnowledgeBase" variant="heading2" />
                    </Col>
                    <Col md={6} className="pt-4">
                        <InputField control={control} name="name" label="Name" placeholder="Enter name here.." />
                    </Col>
                    <Col md={6} className="pt-4">
                        <InputField control={control} name="description" label="Description" placeholder="Enter description here.." />
                    </Col>
                    <Col md={12} className="pt-4">
                        <div>
                            <label htmlFor="uploadV" className={Styles.UploadFileMain}>
                                <div className={Styles.UploadButton}>Upload File <FiUpload /></div>
                                <input
                                    id="uploadV"
                                    type="file"
                                    style={{ width: "0px", height: "0px" }}
                                    onChange={handleFileChange}
                                    accept=".bmp,.csv,.odt,.doc,.docx,.gif,.htm,.html,.jpg,.jpeg,.pdf,.png,.ppt,.pptx,.tiff,.txt,.xls,.xlsx,.mp4,.webp"
                                    multiple
                                />
                                <div className={Styles.UploadFileText}>or drag and drop</div>
                            </label>
                        </div>
                        <div className="mt-2 p-0 m-0">
                            <Button
                                label={"Upload"}
                                variant="filled"
                                color="primary"
                                type="submit"
                                isLoading={status === "pending"}
                                disable={status === "pending"}
                            />
                        </div>
                    </Col>
                </Row>
            </form>
            {
                selectedFiles?.length ?
                    <div className="mt-4">
                        {
                            selectedFiles.map((file, index) => (
                                <div key={index} className="dflexCenter gap-2 mt-2">
                                    <span className="f40">
                                        <BsFileEarmarkPdf />
                                    </span>
                                    <span className="f18">{file.name}</span>
                                    <span
                                        onClick={() => handleRemoveFile(index)}
                                        className="f40"
                                    >
                                        <HiMiniXMark />
                                    </span>
                                </div>
                            ))
                        }
                    </div>
                    :
                    ''
            }
        </Modal>
    )
}

export default CrmKnowledgeUploadModal