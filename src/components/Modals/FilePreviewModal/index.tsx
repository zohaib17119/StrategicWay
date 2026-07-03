import FileViewer from "react-file-viewer";
import { Modal } from "react-bootstrap";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

import Button from 'src/components/common/Button'

const FilePreviewModal = ({ show, onClose, fileUrl }) => {
  const getUrlExtension = (url) => url.split(/[#?]/)[0].split(".").pop().trim();

  const handleError = (error) => {
    console.error("FileViewer Error:", error);
    alert("Unable to preview the file. Try downloading it instead.");
  };

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>File Preview</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {fileUrl ? (
          <>
            {getUrlExtension(fileUrl) == "pdf" ?
              <FileViewer
                fileType={getUrlExtension(fileUrl)}
                filePath={fileUrl}
                onError={handleError}
              />
              :
              <DocViewer
                pluginRenderers={DocViewerRenderers}
                documents={[{uri: fileUrl, fileType: getUrlExtension(fileUrl)}]}
                style={{height: 500}}
                config={{
                  header: {
                    disableFileName: true
                  }
                }}
              />
            }
          </>
        ) : (
          <p>No file selected.</p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <a 
          href={fileUrl} 
          download
          style={{ 
            marginRight: 'auto',
            color: 'var(--primary)', 
            textDecoration: 'none',
            cursor: 'pointer'
          }}
        >
          Download File
        </a>
        <Button variant="secondary" onClick={onClose} label="Close" />
      </Modal.Footer>
    </Modal>
  );
};

export default FilePreviewModal;
