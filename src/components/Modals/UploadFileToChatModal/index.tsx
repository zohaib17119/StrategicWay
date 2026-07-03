import React, { useState, lazy, useEffect } from "react";
import { Modal, Form } from "react-bootstrap";
import { GrClose } from "react-icons/gr";
import { Navigation, Pagination, } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
import { useInboxChat } from "src/hooks/form/useInboxChat";
import Button from 'src/components/common/Button'
const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import "./styles.css";
import { toast } from "react-toastify";
import { v4 as uuid } from 'uuid'
import TruncateWithTooltip from "src/components/TruncateWithTooltip";

interface IUploadFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  setFileAttachments: any;
  varient?: string;
  clearAttachmentModal: boolean,
  setClearAttachmentModal: Function
}
const UploadFileToChatModal = ({
  show,
  varient,
  setShow,
  setFileAttachments,
  clearAttachmentModal,
  setClearAttachmentModal
}: IUploadFileModal) => {
  const {
    workspaceDocumentAdd: {
      handleSubmit,
      clearErrors,
      formState: { errors },
    },
  } = useInboxChat();

  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);


  const recognizeAndRenderAttachedAssetInfo = (assetInfo) => {
    if (assetInfo?.type?.includes("image")) {
      return (
        <img
          src={URL.createObjectURL(assetInfo)}
          alt="file"
          className="native_file_uploader"
        />
      );
    } else if (assetInfo?.type?.includes("video")) {
      return (
        <video width="100%" controls>
          <source src={URL.createObjectURL(assetInfo)} />
        </video>
      );
    } else if (assetInfo?.type?.includes("audio")) {
      return (
        <audio controls style={{ width: "100%", height: "170px" }}>
          <source src={URL.createObjectURL(assetInfo)} type="audio/ogg" />
          Your browser does not support the audio element.
        </audio>
      );
    } else if (assetInfo?.type?.includes("pdf")) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={PDF} alt="file" className="native_file_uploader" />;
    } else if (assetInfo?.type?.includes("csv")) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" />;
    } else if (
      assetInfo?.type?.includes("doc") ||
      assetInfo?.type?.includes("docx")
    ) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className="native_file_uploader" />;
    } else if (
      assetInfo?.type?.includes("ppt") ||
      assetInfo?.type?.includes("pptx")
    ) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" />;
    } else if (
      assetInfo?.type?.includes("xls") ||
      assetInfo?.type?.includes("xlsx")
    ) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" />;
    } else if (assetInfo?.type?.includes("txt")) {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" />;
    } else {
      return <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className="native_file_uploader" />;
    }
  };
  const clearFormErrors = () => {
    clearErrors("workspace");
    clearErrors("folder");
    clearErrors("file");
    setUploadedAssets(null);
  };
  
  const onSubmit = () => {
    if (uploadedAssets?.length === 0) {
      toast.error("Please upload a file");
      return;
    }
  
    setDisableFormIfSubmit(true);
   uploadedAssets.forEach((file) => {
      file.id = uuid();
    });

    setFileAttachments(uploadedAssets);
    setDisableFormIfSubmit(false);
    setShow(false);
  };

  useEffect(()=>{
    if(clearAttachmentModal){
      setUploadedAssets(null)
      setClearAttachmentModal(false)
    }
  },[clearAttachmentModal])

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      dialogClassName="modal-660px fileUploader_modal"
      backdrop="static"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Body>
        <div className="text-right py-1 c-secondary f24 cursor-pointer">
          <GrClose
            onClick={() => {
              clearFormErrors();
              setShow(false);
            }}
          />
        </div>
        <Form 
         onSubmit={handleSubmit(() => {
          onSubmit();
        })}
        >
          <div className="mt-4">

            {uploadedAssets?.length ? (
              <>
                <Swiper
                  navigation={true}
                  autoplay
                  pagination
                  modules={[Pagination, Navigation]}
                >
                  {uploadedAssets?.map((assetInfo, index) => {
                    console.log("asset",assetInfo)
                    return (
                      <SwiperSlide key={index + 1}>
                        <div className={`slideImg ${varient} `}>
                          <div className="text-right py-1 c-secondary f24 cursor-pointer">
                            <div className="remove-uploaded-asset">
                              <GrClose
                                onClick={() => {
                                  setUploadedAssets(
                                    uploadedAssets?.filter(
                                      (asset, ind) => ind !== index
                                    )
                                  );
                                }}
                              />
                            </div>
                          </div>
                          {recognizeAndRenderAttachedAssetInfo(assetInfo)}
  <TruncateWithTooltip text={assetInfo?.name} className="text-dark text-center" limit={20} />
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </>
            ) : 
            (
              <FileUploader
                multiple={true}
                customClass="simpleButton"
                labelOftheButton="Upload File"
                getUploadedFile={(e) => {
                  setUploadedAssets([...e.target.files]);
                }}
              />
            )}

          </div>
          <div className="text-right mt-3">
            <Button
              label="Upload"
              type="submit"
              disable={disableFormIfSubmit}
              customClasses="newResourceGroupCreateButton"
              onClick={onSubmit}
            />
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default React.memo(UploadFileToChatModal);
