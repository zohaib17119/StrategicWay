import { Spinner, Modal } from "react-bootstrap";
import { useEffect, useMemo, useState } from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import Button from 'src/components/common/Button'

interface TaskAttachmentsFilePreviewModalProps {
  show: boolean;
  onClose: () => void;
  fileUrl: string | null;          // Azure blob SAS URL after upload
  fileName?: string;
  fileExtension?: string;          // optional hint like "pdf"
}

const TaskAttachmentsFilePreviewModal = ({
  show,
  onClose,
  fileUrl,
  fileName,
  fileExtension
}: TaskAttachmentsFilePreviewModalProps) => {
  const [previewError, setPreviewError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ---------- Helpers ----------
  const getFileExtension = (url: string | null): string => {
    if (fileExtension) return fileExtension.toLowerCase();
    if (!url) return "";
    return url.split(/[#?]/)[0].split(".").pop()?.trim().toLowerCase() || "";
  };

  const getFileType = (ext: string): string => {
    const imageTypes = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "svg"];
    const docTypes = ["doc", "docx"];
    const excelTypes = ["xls", "xlsx"];
    const pptTypes = ["ppt", "pptx"];
    if (imageTypes.includes(ext)) return "image";
    if (ext === "pdf") return "pdf";
    if (docTypes.includes(ext)) return "docx";
    if (excelTypes.includes(ext)) return "xlsx";
    if (pptTypes.includes(ext)) return "pptx";
    if (ext === "txt") return "txt";
    if (ext === "csv") return "csv";
    return ext;
  };

  const withAzureResponseOverrides = (
    url: string,
    {
      disposition, // "inline" | "attachment"
      filename,
      contentType
    }: { disposition: "inline" | "attachment"; filename?: string; contentType?: string }
  ) => {
    try {
      const u = new URL(url);
      if (disposition) {
        // Important: disposition must not be URL-encoded as a whole; only the filename
        const value = filename ? `${disposition}; filename="${encodeURIComponent(filename)}"` : disposition;
        u.searchParams.set("rscd", value); // Content-Disposition
      }
      if (contentType) u.searchParams.set("rsct", contentType); // Content-Type
      return u.toString();
    } catch {
      // Fallback if URL parsing fails (unlikely)
      const sep = url.includes("?") ? "&" : "?";
      const parts: string[] = [];
      if (disposition) {
        const value = filename
          ? `${disposition}%3B%20filename%3D${encodeURIComponent(filename)}`
          : disposition;
        parts.push(`rscd=${value}`);
      }
      if (contentType) parts.push(`rsct=${encodeURIComponent(contentType)}`);
      return url + sep + parts.join("&");
    }
  };

  // Build the preview URL (force inline for PDFs)
  const previewUrl = useMemo(() => {
    if (!fileUrl) return null;
    const ext = getFileExtension(fileUrl);
    const type = getFileType(ext);
    if (type === "pdf") {
      return withAzureResponseOverrides(fileUrl, {
        disposition: "inline",
        filename: fileName || "preview.pdf",
        contentType: "application/pdf"
      });
    }
    return fileUrl;
  }, [fileUrl, fileName, fileExtension]);

  // Build the download URL (force attachment for PDFs)
  const downloadUrl = useMemo(() => {
    if (!fileUrl) return null;
    const ext = getFileExtension(fileUrl);
    const type = getFileType(ext);
    if (type === "pdf") {
      return withAzureResponseOverrides(fileUrl, {
        disposition: "attachment",
        filename: fileName || "download.pdf",
        contentType: "application/pdf"
      });
    }
    return fileUrl;
  }, [fileUrl, fileName, fileExtension]);

  // Build the open in new tab URL (force inline for images, PDFs, and DOC files)
  const openInNewTabUrl = useMemo(() => {
    if (!fileUrl) return null;
    const ext = getFileExtension(fileUrl);
    const type = getFileType(ext);
    
    // For images, force inline disposition
    if (type === "image") {
      const imageContentTypes: { [key: string]: string } = {
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        png: "image/png",
        gif: "image/gif",
        bmp: "image/bmp",
        webp: "image/webp",
        svg: "image/svg+xml"
      };
      return withAzureResponseOverrides(fileUrl, {
        disposition: "inline",
        filename: fileName || `image.${ext}`,
        contentType: imageContentTypes[ext] || "image/jpeg"
      });
    }
    
    // For PDFs, force inline disposition
    if (type === "pdf") {
      return withAzureResponseOverrides(fileUrl, {
        disposition: "inline",
        filename: fileName || "preview.pdf",
        contentType: "application/pdf"
      });
    }
    
    // For DOC/DOCX files, force inline disposition
    if (type === "docx") {
      return withAzureResponseOverrides(fileUrl, {
        disposition: "inline",
        filename: fileName || `document.${ext}`,
        contentType: ext === "doc" ? "application/msword" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      });
    }
    return fileUrl;
  }, [fileUrl, fileName, fileExtension]);

  // Reset state on open/file change
  useEffect(() => {
    if (show && fileUrl) {
      setPreviewError(false);
      setIsLoading(true);
    }
  }, [show, fileUrl]);

  useEffect(() => {
  if (!previewUrl) return;

  const ext = getFileExtension(previewUrl);
  const type = getFileType(ext);

  // DocViewer types: docx/xlsx/pptx/csv/etc.
  if (type !== "pdf" && type !== "image" && type !== "txt") {
    const t = setTimeout(() => setIsLoading(false), 400); 
    return () => clearTimeout(t);
  }
}, [previewUrl]);


  const handleLoadComplete = () => setIsLoading(false);
  const handleLoadError = () => {
    setIsLoading(false);
    setPreviewError(true);
  };

  // ---------- Renderers ----------
  const renderPreview = () => {
    if (!previewUrl) return <p>No file selected.</p>;
    if (previewError) {
      return (
        <div style={{ textAlign: "center", padding: 40 }}>
          <p>Unable to preview this file type.</p>
          <p className="text-muted">Please download the file to view it.</p>
        </div>
      );
    }

    const ext = getFileExtension(previewUrl);
    const fileType = getFileType(ext);

    // Images (responsive, capped height)
    if (fileType === "image") {
      return (
        <div
          style={{
            textAlign: "center",
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            maxHeight: "70vh",     // responsive cap based on viewport
            overflow: "auto",
          }}
        >
          {isLoading && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 10,
              }}
            >
              <Spinner animation="border" variant="primary" />
            </div>
          )}
          <img
            src={previewUrl}
            alt={fileName || "Preview"}
            style={{
              width: "100%",
              maxWidth: "100%",
              height: "auto",
              maxHeight: "70vh",
              objectFit: "contain",
              display: isLoading ? "none" : "block",
            }}
            onLoad={handleLoadComplete}
            onError={handleLoadError}
          />
        </div>
      );
    }

    // PDFs — <object> with iframe fallback
    if (fileType === "pdf") {
      return (
        <div style={{ position: "relative", height: "100vh", minHeight: 360 }}>
          {isLoading && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 10,
                textAlign: "center",
              }}
            >
              <Spinner animation="border" variant="primary" />
              <p className="mt-2">Loading PDF...</p>
            </div>
          )}
          <object
            data={`${previewUrl}#view=FitH&toolbar=1`}
            type="application/pdf"
            width="100%"
            height="100%"
            onLoad={handleLoadComplete as any}
          >
            <iframe
             key={previewUrl} 
              src={`${previewUrl}#view=FitH&toolbar=1`}
              title="PDF Preview"
              style={{ width: "100%", height: "100%", border: "none" }}
              onLoad={handleLoadComplete}
            />
          </object>
        </div>
      );
    }

    // Plain text
    if (fileType === "txt") {
      return (
        <div style={{ position: "relative", height: "70vh", minHeight: 360 }}>
          {isLoading && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 10,
              }}
            >
              <Spinner animation="border" variant="primary" />
            </div>
          )}
          <iframe
            src={previewUrl}
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              display: isLoading ? "none" : "block",
            }}
            title="Text Preview"
            onLoad={handleLoadComplete}
            onError={handleLoadError}
          />
        </div>
      );
    }

    // Office/CSV via DocViewer
    return (
      <div style={{ position: "relative", height: "70vh", minHeight: 360 }}>
        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: 250,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10,
              textAlign: "center",
            }}
          >
            <Spinner animation="border" variant="primary" />
            <p className="mt-2">Loading document...</p>
          </div>
        )}
        <DocViewer
        key={previewUrl}
          pluginRenderers={DocViewerRenderers}
          documents={[{ uri: previewUrl, fileType, fileName }]}
          style={{ height: "100%" }}
          config={{
            header: { disableFileName: false, disableHeader: false },
            csvDelimiter: ",",
            pdfZoom: { defaultZoom: 1.0, zoomJump: 0.2 },
          }}
        />
      </div>
    );
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  };

  const handleOpenInNewTab = () => {
    if (!openInNewTabUrl) return;
    window.open(openInNewTabUrl, "_blank", "noopener,noreferrer");
  };

  const handleClose = () => {
    setPreviewError(false);
    setIsLoading(true);
    onClose();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "80%",
          }}
          title={fileName || "File Preview"} // full title on hover
        >
          {fileName || "File Preview"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body
        style={{
          minHeight: "60vh",   // responsive modal body
          position: "relative",
          padding: 0,          // optional: gives more room to the preview
        }}
      >
        {renderPreview()}
      </Modal.Body>

      <Modal.Footer>
        <button
          onClick={handleDownload}
          disabled={!downloadUrl}
          style={{
            marginRight: "auto",
            background: "none",
            border: "none",
            color: "var(--primary)",
            textDecoration: "none",
            cursor: downloadUrl ? "pointer" : "not-allowed",
            padding: 0,
            fontSize: "inherit",
          }}
        >
          Download File
        </button>
        <button
          onClick={handleOpenInNewTab}
          disabled={!openInNewTabUrl}
          style={{
            marginRight: "10px",
            background: "none",
            border: "none",
            color: "var(--primary)",
            textDecoration: "none",
            cursor: openInNewTabUrl ? "pointer" : "not-allowed",
            padding: 0,
            fontSize: "inherit",
          }}
        >
          Open in new tab
        </button>
        <Button variant="secondary" onClick={handleClose} label="Close" />
      </Modal.Footer>
    </Modal>
  );
};

export default TaskAttachmentsFilePreviewModal;
