import React, { useState, useEffect, lazy } from "react";
import { Col, Modal, Form } from "react-bootstrap";
import { GrClose } from "react-icons/gr";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
const SelectOne  = lazy(() => import("src/components/common/Form/SelectOne"));
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Button from "src/components/common/Button";
import "./styles.css";
import { toast } from "react-toastify";
import { RootState, useAppSelector } from "src/store";

const PDF_IMG  = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX_IMG = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET_IMG = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";

interface IUploadFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  varient?: string;
  workspaceId?: string;
  pendingFile?: File | null;
  onUploadComplete?: () => void;
}

const FilePreview: React.FC<{ file: File }> = ({ file }) => {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (file.type.startsWith("image/"))
    return <img src={URL.createObjectURL(file)} alt="preview" className="native_file_uploader" />;
  if (file.type.startsWith("video/"))
    return <video width="100%" controls><source src={URL.createObjectURL(file)} /></video>;
  if (file.type.startsWith("audio/"))
    return <audio controls style={{ width: "100%", height: 170 }}><source src={URL.createObjectURL(file)} type="audio/ogg" /></audio>;
  if (file.type.includes("pdf") || ext === "pdf")
    return <img fetchPriority="high" decoding="async" loading="lazy" src={PDF_IMG}  alt="PDF"  className="native_file_uploader" />;
  if (["doc","docx"].includes(ext))
    return <img fetchPriority="high" decoding="async" loading="lazy" src={DOCX_IMG} alt="DOCX" className="native_file_uploader" />;
  if (["ppt","pptx","xls","xlsx","txt"].includes(ext))
    return <img fetchPriority="high" decoding="async" loading="lazy" src={SHEET_IMG} alt="file" className="native_file_uploader" />;
  return <img fetchPriority="high" decoding="async" loading="lazy" src={DOCX_IMG} alt="file" className="native_file_uploader" />;
};

const UploadFileToSpaceModal = ({
  show,
  setShow,
  varient,
  workspaceId,
  pendingFile,
  onUploadComplete,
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

  const { uploadWorkspaceFile } = useWorkspace();

  const dropdownWorkspaces = useAppSelector((state: RootState) => state.Workspace.dropdownWorkspaces);

  const [uploadedAssets, setUploadedAssets]           = useState<File[]>([]);
  const [allWorkspaces, setAllWorkspaces]             = useState<any[]>([]);
  const [selectedWorkspace, setSelectedWorkspace]     = useState<any>(null);
  const [workspaceDocuments, setWorkspaceDocuments]   = useState<any[]>([]);
  const [selectedWorkspaceDocument, setSelectedWorkspaceDocument] = useState<any>(null);
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);

  /** True when the pre-loaded PDF is waiting for user confirmation */
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  // ── On open: pre-load the stored PDF if one exists ───────────────────────────
 useEffect(() => {
  if (!show) return;
  if (pendingFile) {
    setUploadedAssets([pendingFile]);
    setAwaitingConfirmation(true);
  } else {
    setUploadedAssets([]);
    setAwaitingConfirmation(false);
  }
}, [show, pendingFile]);

  const fetchWorkspaces = () => {
    const ws = dropdownWorkspaces ?? [];
    if (ws.length && workspaceId) {
      const found = ws.find((w) => w._id === workspaceId);
      if (found) {
        const opt = { _id: found._id, value: found._id, label: found.name, name: found.name };
        setSelectedWorkspace(opt);
        setValue("workspace", found._id);
      }
    }
    setAllWorkspaces(ws);
  };

  const fetchDocumentsOfWorkspace = async (id: string) => {
    const folders = await getWorkspaceFolderInfoById(id);
    setWorkspaceDocuments(folders);
  };

  const clearFormState = () => {
    clearErrors("workspace");
    clearErrors("folder");
    clearErrors("file");
    setSelectedWorkspace(null);
    setSelectedWorkspaceDocument(null);
    setUploadedAssets([]);
    setAwaitingConfirmation(false);
  };

  useEffect(() => {
    if (dropdownWorkspaces?.length) fetchWorkspaces();
    return () => clearFormState();
  }, [show]);

  useEffect(() => {
    if (selectedWorkspace?._id) fetchDocumentsOfWorkspace(selectedWorkspace._id);
  }, [selectedWorkspace]);

  const onSubmit = async (data: any) => {
    if (!uploadedAssets?.length) return toast.error("Please upload a file");

    setDisableFormIfSubmit(true);
    try {
      await uploadWorkspaceFile({
        workspace_name: selectedWorkspace?.label,
        workspace_id: data?.workspace,
        folder_name: selectedWorkspaceDocument?.label,
        // @ts-ignore
        file: uploadedAssets[0],
        folderId: data?.folder,
        type: null,
        isNavigate: false,
      });

      toast.success("File uploaded to workspace successfully!");
      // Tell the parent to clear localStorage + reset pdfReady
      onUploadComplete?.();
    } catch (err) {
      toast.error("Upload failed. Please try again.");
    } finally {
      setDisableFormIfSubmit(false);
    }
  };

  return (
    <Modal
      show={show}
      onHide={() => { clearFormState(); setShow(false); }}
      dialogClassName="modal-660px fileUploader_modal"
      backdrop="static"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Body>
        <div className="text-right py-1 c-secondary f24 cursor-pointer">
          <GrClose onClick={() => { clearFormState(); setShow(false); }} />
        </div>

        {awaitingConfirmation && uploadedAssets.length > 0 && (
          <div style={{
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: 8,
            padding: "12px 16px",
            marginBottom: 16,
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
          }}>
            {/* PDF thumbnail */}
            <img
              src={PDF_IMG}
              alt="PDF"
              style={{ width: 40, height: 40, objectFit: "contain", flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 600, color: "#1e40af", fontSize: 14 }}>
                Upload your downloaded PDF?
              </p>
              <p style={{ margin: "4px 0 10px", color: "#3b82f6", fontSize: 13 }}>
                <strong>{uploadedAssets[0].name}</strong> is ready to be uploaded to your workspace.
                Select a workspace and folder below, then click Upload.
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => setAwaitingConfirmation(false)}
                  style={{
                    border: "1px solid #bfdbfe", background: "transparent", color: "#1e40af",
                    padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12,
                  }}
                >
                  Use a different file
                </button>
              </div>
            </div>
          </div>
        )}

        <Form onSubmit={handleSubmit(async (data) => await onSubmit(data))}>
          <div className="mt-4">
            {uploadedAssets?.length > 0 && !awaitingConfirmation ? (
              <Swiper navigation pagination autoplay modules={[Pagination, Navigation]}>
                {uploadedAssets.map((file, index) => (
                  <SwiperSlide key={index}>
                    <div className={`slideImg ${varient}`}>
                      <div className="text-right py-1 c-secondary f24 cursor-pointer">
                        <div className="remove-uploaded-asset">
                          <GrClose onClick={() => setUploadedAssets((prev) => prev.filter((_, i) => i !== index))} />
                        </div>
                      </div>
                      <FilePreview file={file} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : uploadedAssets?.length > 0 && awaitingConfirmation ? (
              <Swiper navigation pagination modules={[Pagination, Navigation]}>
                {uploadedAssets.map((file, index) => (
                  <SwiperSlide key={index}>
                    <div className={`slideImg ${varient}`}>
                      <FilePreview file={file} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <FileUploader
                multiple={true}
                customClass="simpleButton"
                labelOftheButton="Upload File"
                getUploadedFile={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setUploadedAssets(Array.from(e.target.files ?? []));
                  setAwaitingConfirmation(false);
                }}
              />
            )}

            {/* Workspace selector */}
            <Form.Group as={Col} md="12" className="my-3">
              <SelectOne
                {...register("workspace", { required: true })}
                value={selectedWorkspace}
                placeholder="Select Workspace"
                options={allWorkspaces}
                disabled={!!workspaceId}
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
                <p className="errorMsg">
                  <Form.Control.Feedback type="invalid">Please select a workspace</Form.Control.Feedback>
                </p>
              )}
            </Form.Group>

            {/* Folder selector */}
            <Form.Group as={Col} md="12" className="my-2">
              <SelectOne
                {...register("folder")}
                value={selectedWorkspaceDocument}
                placeholder="Choose a Folder"
                options={workspaceDocuments}
                disabled={!selectedWorkspace}
                onChange={(e: any) => {
                  setSelectedWorkspaceDocument(e);
                  setValue("folder", e?._id);
                  clearErrors("folder");
                }}
                customClasses="rewardsSelector chatselectcomp"
                noOptionMessage="No workspace folder found"
              />
              {errors.folder && (
                <p className="errorMsg">
                  <Form.Control.Feedback type="invalid">Please select a folder</Form.Control.Feedback>
                </p>
              )}
            </Form.Group>
          </div>

          <div className="text-right">
            <Button
              label="Upload"
              type="submit"
              disable={disableFormIfSubmit}
              isLoading={disableFormIfSubmit}
              customClasses="newResourceGroupCreateButton"
            />
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default React.memo(UploadFileToSpaceModal);