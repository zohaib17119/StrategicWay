import React, { useCallback, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { FiUpload, FiAlertCircle } from "react-icons/fi";
import { uploadToS3 } from "src/utils/s3";

export type UploadedAttachment = {
  name: string;
  url: string;
  mimeType: string;
  size: number;
  thumbnailUrl?: string;
  fileExtension?: string;
};

interface CommentAttachmentsUploaderProps {
  onAttachmentReady: (file: UploadedAttachment) => void;
  buttonLabel?: string;
  maxSizeMB?: number;
  className?: string;
  id?: string;
}

// Accept all common file types
const ACCEPTED_TYPES = [
  // Images
  "image/*",
  // Documents
  ".pdf",
  ".doc", ".docx",
  ".xls", ".xlsx",
  ".ppt", ".pptx",
  ".txt",
  ".csv",
  // Archives
  ".zip", ".rar", ".7z",
  // Other
  ".json", ".xml"
].join(",");

const CommentAttachmentsUploader: React.FC<CommentAttachmentsUploaderProps> = ({
  onAttachmentReady,
  buttonLabel = "Upload Files",
  maxSizeMB = 10,
  className,
  id = "comment-upload",
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingFileName, setUploadingFileName] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const getFileExtension = (fileName: string): string => {
    const parts = fileName.toLowerCase().split('.');
    return parts.length > 1 ? parts[parts.length - 1] : '';
  };

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || !files.length) return;
      
      // Clear any previous error
      setErrorMessage("");
      
      const validFiles: File[] = Array.from(files);

      // Process valid files
      for (const f of validFiles) {
        if (maxSizeMB && f.size / (1024 * 1024) > maxSizeMB) {
          setErrorMessage(`${f.name} exceeds ${maxSizeMB}MB size limit.`);
          setTimeout(() => setErrorMessage(""), 5000);
          continue;
        }

        try {
          setIsUploading(true);
          setUploadingFileName(f.name);

          const { data } = await uploadToS3(f);
          const source = data?.source;
          
          if (!source) {
            console.error("uploadToS3 did not return data.source");
            continue;
          }

          const fileExtension = getFileExtension(f.name);
          const mimeType = f.type || `application/${fileExtension}`;

          onAttachmentReady({
            name: f.name,
            url: source,
            mimeType: mimeType,
            size: f.size,
            thumbnailUrl: source,
            fileExtension: fileExtension,
          });
        } catch (e) {
          console.error("uploadToS3 failed:", e);
          setErrorMessage(`Failed to upload ${f.name}. Please try again.`);
          setTimeout(() => setErrorMessage(""), 5000);
        } finally {
          setIsUploading(false);
          setUploadingFileName("");
        }
      }
    },
    [maxSizeMB, onAttachmentReady]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    if (e.target) e.target.value = "";
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleBoxClick = () => {
    if (!isUploading && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className={Styles.UploadWrapper}>
      <div
        className={`${Styles.UploadFileMain} ${isDragging ? Styles.dragActive : ""} ${errorMessage ? Styles.errorState : ""} ${className || ""}`}
        onClick={handleBoxClick}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(false);
        }}
        onDrop={onDrop}
      >
        {isUploading ? (
          <div className={Styles.UploadingState}>
            <div className={Styles.Spinner}></div>
            <div className={Styles.UploadingText}>
              Uploading {uploadingFileName}...
            </div>
          </div>
        ) : (
          <>
            <div className={Styles.UploadButton}>
              {buttonLabel} <FiUpload />
            </div>

            <input
              id={id}
              ref={fileInputRef}
              type="file"
              className={Styles.hiddenInput}
              onChange={onInputChange}
              multiple
              accept={ACCEPTED_TYPES}
              disabled={isUploading}
            />

            <div className={Styles.UploadFileText}>
              or drag and drop files here
            </div>
            <div className={Styles.AllowedFormats}>
              Images, PDFs, Documents, Spreadsheets (Max {maxSizeMB}MB)
            </div>
          </>
        )}
      </div>
      
      {errorMessage && (
        <div className={Styles.ErrorMessage}>
          <FiAlertCircle />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};

export default CommentAttachmentsUploader;