import React, { useState, useEffect, lazy } from "react";
import { Col, Modal, Form } from "react-bootstrap";
import { GrClose } from "react-icons/gr";
import { Navigation, Pagination, } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Button from 'src/components/common/Button'
const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
import "./styles.css";
import { toast } from "react-toastify";
import { RootState, useAppSelector } from "src/store";

interface IUploadFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  varient?: string;
  workspaceId?: string;
}
const UploadFileToSpaceModal = ({
  show,
  varient,
  setShow = () => {},
  workspaceId,
}: IUploadFileModal) => {
  const {
    workspaceDocumentAdd: {
      control,
      handleSubmit,
      register,
      setValue,
      clearErrors,
      formState: { errors },
    },
    getWorkspaceFolderInfoById,
  } = useInboxChat();
  const {
    uploadWorkspaceFile,
  } = useWorkspace();
  const dropdownWorkspaces = useAppSelector((state : RootState) => state.Workspace.dropdownWorkspaces);
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [allWorkspaces, setAllWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [workspaceDocuments, setWorkspaceDocuments] = useState([]);
  const [selectedWorkspaceDocument, setSelectedWorkspaceDocument] =
    useState(null);
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);

  const fetchWorkspaces = async () => {
    const myWorkspaces = dropdownWorkspaces;
    if (myWorkspaces?.length && workspaceId) {
      const findCurrentWorkspace = myWorkspaces?.filter(
        (info) => info?._id == workspaceId
      );
      setSelectedWorkspace({
        _id: findCurrentWorkspace[0]?._id,
        value: findCurrentWorkspace[0]?._id,
        label: findCurrentWorkspace[0]?.name,
        name: findCurrentWorkspace[0]?.name,
      });
      setValue("workspace", findCurrentWorkspace[0]?._id);
    }
    setAllWorkspaces(myWorkspaces);
  };
  const fetchDocumentsOfWorkspace = async (id) => {
    const workspaceFolders = await getWorkspaceFolderInfoById(id);
    setWorkspaceDocuments(workspaceFolders);
  };
  const recognizeAndRenderAttachedAssetInfo = (assetInfo) => {
    const fileInfo = assetInfo?.name?.split(".").pop();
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
    setSelectedWorkspace(null);
    setSelectedWorkspaceDocument(null);
    setUploadedAssets(null);
  };
  const onSubmit = async (data) => {
    if (uploadedAssets?.length == 0) return toast.error("Please upload a file");
    const payload = { ...data };
    setDisableFormIfSubmit(true);
    const uploadedFile = await uploadWorkspaceFile({
      workspace_name: selectedWorkspace?.label,
      workspace_id: payload?.workspace,
      folder_name: selectedWorkspaceDocument?.label,
      // @ts-ignore
      file: uploadedAssets[0],
      folderId: payload?.folder,
      type : null,
      isNavigate:false
    });
    setDisableFormIfSubmit(false);
    setShow(false);
  };
  useEffect(() => {
    if (dropdownWorkspaces?.length) fetchWorkspaces();
    return () => clearFormErrors();
  }, [show]);
  useEffect(() => {
    if (selectedWorkspace !== null && selectedWorkspace?._id) {
      fetchDocumentsOfWorkspace(selectedWorkspace?._id);
    }
  }, [selectedWorkspace]);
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
        <Form onSubmit={handleSubmit(async (data) => await onSubmit(data))}>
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
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </>
            ) : (
              <FileUploader
                multiple={true}
                customClass="simpleButton"
                labelOftheButton="Upload File"
                getUploadedFile={(e) => {
                  setUploadedAssets([...e.target.files]);
                }}
              />
            )}
            <Form.Group as={Col} md="12" className="my-3">
              <SelectOne
                {...register("workspace", { required: true })}
                value={selectedWorkspace}
                placeholder="Select Workspace"
                options={allWorkspaces}
                disabled={workspaceId ? true : false}
                onChange={(e: any) => {
                  setSelectedWorkspace(e);
                  setValue("workspace", e?._id);
                  clearErrors("workspace");
                  setSelectedWorkspaceDocument(null);
                  setValue("folder", "");
                }}
                customClasses="rewardsSelector chatselectcomp"
                noOptionMessage="No workspace found"
              />
              {errors.workspace && (
                <p className={"errorMsg"}>
                  <Form.Control.Feedback type="invalid">
                    Please select a workspace
                  </Form.Control.Feedback>
                </p>
              )}
            </Form.Group>
            <Form.Group as={Col} md="12" className="my-2">
              <SelectOne
                {...register("workspace", { required: true })}
                value={selectedWorkspaceDocument}
                placeholder="Choose a Folder"
                options={workspaceDocuments}
                disabled={selectedWorkspace == null ? true : false}
                onChange={(e: any) => {
                  setSelectedWorkspaceDocument(e);
                  setValue("folder", e?._id);
                  clearErrors("folder");
                }}
                customClasses="rewardsSelector chatselectcomp"
                noOptionMessage="No workspace folder found"
              />
              {errors.folder && (
                <p className={"errorMsg"}>
                  <Form.Control.Feedback type="invalid">
                    Please select a folder
                  </Form.Control.Feedback>
                </p>
              )}
            </Form.Group>
          </div>
          <div className="text-right">
            <Button
              label="Upload"
              type="submit"
              disable={disableFormIfSubmit}
              customClasses="newResourceGroupCreateButton"
            />
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default React.memo(UploadFileToSpaceModal);
