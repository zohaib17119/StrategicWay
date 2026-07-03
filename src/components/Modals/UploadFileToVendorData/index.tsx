import { useState, lazy, useEffect, FormEvent } from "react";
import { Modal, Form } from "react-bootstrap";
import { GrClose } from "react-icons/gr";
import { toast } from "react-toastify";
import { v4 as uuid } from "uuid";

import { uploadToS3 } from "src/utils/s3";
import { useGds } from "src/hooks/form/useGds";

const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
import Button from 'src/components/common/Button'

const PDF = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";

import "./styles.css";

type RecordKind = "vendorData" | "billingInvoice";

type FilesByType = {
  vendorData: File | null;
  billingInvoice: File | null;
};

interface IUploadFileModal {
  show: boolean;
  fileType: string; // comes from parent ➜ send to API
  setShow: (show: boolean) => void;
  setFileAttachments: (payload: any) => void;
  varient?: string;
  clearAttachmentModal: boolean;
  setClearAttachmentModal: (v: boolean) => void;
  onUploadSuccess?: (uploadedFileType: string) => void; // New callback prop
  currentFilter?: string; // Current filter state from parent to use in getFiles call
}

const UploadFileToVendorData = ({
  show,
  fileType,
  varient,
  setShow,
  setFileAttachments,
  clearAttachmentModal,
  setClearAttachmentModal,
  onUploadSuccess,
  currentFilter,
}: IUploadFileModal) => {
  /* ---------------------------------------------------------------- hooks */
  const { createPatientRecord, getFiles } = useGds();

  /* ------------------------------------------------------------- state */
  const [filesByType, setFilesByType] = useState<FilesByType>({
    vendorData: null,
    billingInvoice: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* ------------------------------------------------ helper: upload + post */
  const uploadAndPost = async (file: File, recordType: RecordKind) => {
    const {
      data: { source: fileUrl },
    } = await uploadToS3(file);
    const fileName = file.name;

    await createPatientRecord(file, fileType, fileName, fileUrl);

    return { id: uuid(), fileName, fileUrl, fileType, file, recordType } as const;
  };


  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!filesByType.vendorData && !filesByType.billingInvoice) {
      toast.error("Please upload at least one file (Vendor Data or Billing Invoice)");
      return;
    }

    setIsSubmitting(true);
    // Show loading toast and keep its id
    const uploadingToastId = toast.loading("Uploading…");

    try {
      const excelTypes = [
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ];

      if (filesByType.vendorData && !excelTypes.includes(filesByType.vendorData.type)) {
        toast.update(uploadingToastId, { render: "Vendor Data must be an Excel file (.xls or .xlsx)", type: "error", isLoading: false, autoClose: 3000 });
        return;
      }


      const results = {
        vendorData: [] as any[],
        billingInvoice: [] as any[],
      };

      if (filesByType.vendorData) {
        setShow(false);
        const vendorRes = await uploadAndPost(filesByType.vendorData, "vendorData");
        results.vendorData.push(vendorRes);
      }



      setFileAttachments(results);
      // Call getFiles with current filter from parent component
      const filterToUse = currentFilter === "All" ? undefined : currentFilter;
      getFiles({ page: 1, limit: 10, fileType: filterToUse, month: null, sort: null, uploadedBy: null });
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
      toast.dismiss(uploadingToastId);
    }
  };

  useEffect(() => {
    if (clearAttachmentModal) {
      setFilesByType({ vendorData: null, billingInvoice: null });
      setClearAttachmentModal(false);
    }
  }, [clearAttachmentModal, setClearAttachmentModal]);

  // reset when modal closes to ensure empty on reopen
  useEffect(() => {
    if (!show) {
      setFilesByType({ vendorData: null, billingInvoice: null });
    }
  }, [show]);

  /* --------------------------------------------------- preview helper */
  const preview = (file: File) => {
    const wrap = (child: JSX.Element) => (
      <>
        {child}
        <p className="file-name">{file.name}</p>
      </>
    );
    if (file.type.startsWith("image"))
      return wrap(<img fetchPriority="high" decoding="async"src={URL.createObjectURL(file)} className="native_file_uploader" />);
    if (file.type.startsWith("video"))
      return wrap(
        <video width="100%" controls>
          <source src={URL.createObjectURL(file)} />
        </video>
      );
    if (file.type.startsWith("audio"))
      return wrap(
        <audio controls style={{ width: "100%", height: "170px" }}>
          <source src={URL.createObjectURL(file)} />
        </audio>
      );
    if (file.type.includes("pdf")) return wrap(<img fetchPriority="high" decoding="async"src={PDF} className="native_file_uploader" />);
    if (file.type.includes("sheet") || file.type.includes("excel"))
      return wrap(<img fetchPriority="high" decoding="async"src={SHEET} className="native_file_uploader" />);
    return wrap(<img fetchPriority="high" decoding="async"src={DOCX} className="native_file_uploader" />);
  };

  /* --------------------------------------------------- uploader block */
  const Uploader = ({ label, accept, kind }: { label: string; accept: string; kind: RecordKind }) => {
    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) {
        const validExtensions = accept.split(",").map((ext) => ext.trim().toLowerCase());
        const fileExtension = file.name.split(".").pop()?.toLowerCase();

        if (fileExtension && validExtensions.includes(`.${fileExtension}`)) {
          setFilesByType((prev) => ({ ...prev, [kind]: file }));
        } else {
          toast.error(`Invalid file type. Please upload a file of type: ${accept}`);
        }
      }
    };

    return (
      <div
        className={kind === "billingInvoice" ? "uploader-section mt-4" : "uploader-section"}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="mb-0">{label}</h5>
          <span className="file-types">{`File Types: ${accept.toUpperCase().replace(/\./g, "")}`}</span>
        </div>

        {filesByType[kind] ? (
          <div className={`slideImg ${varient ?? ""}`}>
            <div className="text-right py-1 c-secondary f24 cursor-pointer remove-uploaded-asset">
              <GrClose onClick={() => setFilesByType((prev) => ({ ...prev, [kind]: null }))} />
            </div>
            {preview(filesByType[kind]!)}
          </div>
        ) : (
          <FileUploader
            customClass="simpleButton"
            labelOftheButton={`Upload ${accept.toUpperCase().replace(/\./g, "")} File`}
            acceptExtension={accept}
            getUploadedFile={(e) =>
              setFilesByType((prev) => ({ ...prev, [kind]: e.target.files?.[0] || null }))
            }
          />
        )}
      </div>
    );
  };

  /* --------------------------------------------------- JSX */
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
          <GrClose onClick={() => setShow(false)} />
        </div>
        <Form onSubmit={onSubmit} noValidate>
          <div className="mt-4">
            <Uploader label={`${fileType === "GDS" ? "Upload Vendor Data" : "Upload PACS Data"}`} accept=".xls,.xlsx" kind="vendorData" />
            {/* <Uploader label="Billing Invoice" accept=".pdf" kind="billingInvoice" /> */}
          </div>
          <div className="text-right mt-4">
            <Button
              label="Upload"
              type="submit"
              disable={isSubmitting}
              customClasses="newResourceGroupCreateButton"
            />
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default UploadFileToVendorData;
