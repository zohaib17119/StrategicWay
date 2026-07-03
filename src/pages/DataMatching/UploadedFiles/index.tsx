// Month filter state

// Handle file type filter change

// Pagination state

// Updated Responsive & Polished UploadedFiles.tsx
// — fully rewritten with cleaner layout, better spacing, and mobile‑first responsiveness

import React, { useEffect, useState } from "react";
import {
  Dropdown,
  Row,
  Col,
  Card,
  Form,
  Modal,
  Spinner,
  Container,
} from "react-bootstrap";
import { FaEye, FaSync } from "react-icons/fa";
import { Document, Page } from "react-pdf";
import * as XLSX from "xlsx";
import styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import UploadFileToVendorData from "src/components/Modals/UploadFileToVendorData";
import { useGds } from "src/hooks/form/useGds";
import { FirebaseServiceInstance } from "src/Services/firebase.service";
import PaginationComponent from "src/components/Pagination";
import ItemsPerPageSelect from "src/pages/Admin/AdminHome/Components/VendorsLog/ItemsPerPageSelect";
import FileCardLoader from "src/components/SkeltonLoaders/FileCardLoader";
import { toast } from "react-toastify";
import SearchableSelect from "src/pages/Admin/AdminHome/Components/SearchableSelect";

const SHEET_ICON =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";

type FileType = {
  _id: string;
  name: string;
  location: string;
  type: "PACS" | "GDS";
  status: boolean;
  processingStatus?: string; // e.g. 'processing', 'completed', etc.
  processingProgress?: number; // 0-100
  currentAction?: 'upload' | 'approve' | 'reject' | 'delete' | null; // New field for action-specific tracking
  actionProgress?: {
    upload?: ActionProgress;
    approve?: ActionProgress;
    reject?: ActionProgress;
    delete?: ActionProgress;
  }; // New field for detailed action progress
  uploadedBy?: {
    firstName?: string;
    lastName?: string;
  } | null;
  markedBy?: {
    firstName?: string;
    lastName?: string;
  } | null;
};

// Interface for individual action progress
interface ActionProgress {
  status: 'idle' | 'processing' | 'completed' | 'error';
  progress: number;
  timestamp: string;
  error?: string;
}

const UploadedFiles: React.FC = () => {
  /* ------------------------------------------------------------------ */
  /*                              STATE                                 */
  /* ------------------------------------------------------------------ */
  const [filter, setFilter] = useState<"All" | "PACS" | "GDS">("All");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Approved" | "Unapproved"
  >("All");
  const [search, setSearch] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    "approve" | "reject" | "delete" | null
  >(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<
    "pdf" | "excel" | "word" | null
  >(null);
  const [excelData, setExcelData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDataUpload, setShowDataUpload] = useState(false);
  const [fileAttachments, setFileAttachments] = useState<any[]>([]);
  const [clearAttachmentModal, setClearAttachmentModal] = useState(false);

  const {
    store: { files, status, approveFileStatus, allBusinessMail },
    getFiles,
    approveFile,
    deleteFile,
    updateIndividualFile,
    removeIndividualFile,
    fetchAllBusinessMails,
  } = useGds();
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [monthInput, setMonthInput] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string | undefined>(
    undefined
  );
  // Sort state: undefined | 'asc' | 'desc'
  const [sortOrder, setSortOrder] = useState<undefined | "asc" | "desc">(
    undefined
  );
  // Uploader filter state
  const [selectedUploader, setSelectedUploader] = useState<string | undefined>(
    undefined
  );
  const [selectedUploaderItem, setSelectedUploaderItem] = useState<{
    id: string;
    label: string;
    value: string;
  } | null>(null);

  useEffect(() => {
    fetchAllBusinessMails();
  }, []);

  const handleMonthFilter = () => {
    if (monthInput) {
      setCurrentPage(1);
      setSelectedMonth(monthInput);
    }
  };
  // Reset month filter and clear search/status filter
  const handleResetMonth = () => {
    setMonthInput("");
    setSelectedMonth(undefined);
    setCurrentPage(1);
    setSearch("");
    setStatusFilter("All");
  };
  // Handle limit change for ItemsPerPageSelect
  const handleLimitChange = (newLimit: number) => {
    setItemsPerPage(newLimit);
    setCurrentPage(1);
  };
  /* ------------------------------------------------------------------ */
  /*                          INITIAL FETCH                             */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    getFiles({
      page: currentPage,
      limit: itemsPerPage,
      fileType: filter === "All" ? undefined : filter,
      month: selectedMonth,
      sort: sortOrder,
      uploadedBy: selectedUploader ? selectedUploader : undefined,
    } as any);
  }, [
    currentPage,
    itemsPerPage,
    filter,
    selectedMonth,
    sortOrder,
    selectedUploader,
  ]);

  /* ------------------------------------------------------------------ */
  /*                         FIREBASE LISTENER                          */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    // Create a reference to the gdsFile collection
    const gdsFileCollectionRef = FirebaseServiceInstance.collection(
      FirebaseServiceInstance.firestore,
      "gdsFile"
    );

    // Track Firebase files count (not API files count)
    let firebaseInitialCount = 0;
    let isRefreshing = false;
    let isInitialLoad = true; // Flag to track initial load
    let refreshTimeout: NodeJS.Timeout;
    
    const debouncedRefresh = () => {
      if (isRefreshing) {
        return;
      }
      
      clearTimeout(refreshTimeout);
      refreshTimeout = setTimeout(async () => {
        isRefreshing = true;
        
        try {
          await getFiles({
            page: currentPage,
            limit: itemsPerPage,
            fileType: filter === "All" ? undefined : filter,
            month: selectedMonth ? selectedMonth : undefined,
            sort: sortOrder,
            uploadedBy: selectedUploader ? selectedUploader : undefined,
          });
        } catch (error) {
          // do nothing
        } finally {
          isRefreshing = false;
        }
      }, 3000); // Increased to 3 seconds to prevent spam
    };

    // Function to update individual file
    const updateFileFromFirebase = (firebaseDocData: any) => {
      const firebaseFileId = firebaseDocData._id;
      
      // Find the file in current files array
      const fileIndex = files?.data?.findIndex(
        (file: FileType) => file._id === firebaseFileId
      );

      if (fileIndex !== -1) {
        
        // Update the file with new data from Firebase
        const updatedFile = {
          processingStatus: firebaseDocData.processingStatus,
          processingProgress: firebaseDocData.processingProgress,
          currentAction: firebaseDocData.currentAction,
          actionProgress: firebaseDocData.actionProgress,
          status: firebaseDocData.status,
          updatedAt: firebaseDocData.updatedAt,
        };
        
        // Use Redux action to update individual file
        updateIndividualFile(firebaseFileId, updatedFile);
        
      } else {
        // If file not found, it might be on a different page, so refresh
        if (!isRefreshing) {
          debouncedRefresh();
        }
      }
    };

    // Set up real-time listener
    const unsubscribe = FirebaseServiceInstance.onSnapshot(
      gdsFileCollectionRef,
      (snapshot) => {
        
        // Set initial Firebase count on first load
        if (isInitialLoad) {
          firebaseInitialCount = snapshot.size;
          isInitialLoad = false;
          return;
        }
        
        // Compare with Firebase initial count (not API count)
        if (snapshot.size > firebaseInitialCount) {
          
          if (!isRefreshing) {
            debouncedRefresh();
            // Update the initial count after refresh
            firebaseInitialCount = snapshot.size;
          } else {
            // do nothing
          }
        } else {
          
          snapshot.docChanges().forEach((change) => {
            const docData = change.doc.data();
            const docId = change.doc.id;
            
            if (change.type === "modified") {
              // Update individual file instead of refreshing entire list
              updateFileFromFirebase(docData);
              
            } else if (change.type === "removed") {
              
              // Remove file from frontend state
              const removedFileId = docData?._id;
              if (removedFileId) {
                
                // Find the file in current files array
                const fileIndex = files?.data?.findIndex(
                  (file: FileType) => file._id === removedFileId
                );
                
                if (fileIndex !== -1) {
                  
                  // Use Redux action to remove file from state
                  removeIndividualFile(removedFileId);
                  
                } else {
                  // do nothing
                }
              }
              
              // Update initial count if file was removed
              firebaseInitialCount = Math.max(0, firebaseInitialCount - 1);
            }
          });
        }
        
      },
      (error) => {
        // do nothing
      }
    );

    // Cleanup function
    return () => {
      clearTimeout(refreshTimeout);
      isRefreshing = false;
      unsubscribe();
    };
  }, [getFiles, files?.data?.length, currentPage, itemsPerPage, filter, selectedMonth, sortOrder, selectedUploader]); // Added all dependencies

  /* ------------------------------------------------------------------ */
  /*                         HELPER FUNCTIONS                           */
  /* ------------------------------------------------------------------ */
  
  // Helper function to get action-specific progress info
  const getActionProgressInfo = (file: FileType) => {
    if (!file?.currentAction || !file?.actionProgress?.[file.currentAction]) {
      return null;
    }
    
    const actionProgress = file.actionProgress[file.currentAction];
    const action = file.currentAction;
    
    
    return {
      progress: actionProgress.progress || 0,
      status: actionProgress.status,
      error: actionProgress.error,
      label: action === 'upload' ? 'Uploading...' :
             action === 'approve' ? 'Approving...' :
             action === 'reject' ? 'Rejecting...' :
             action === 'delete' ? 'Deleting...' : 'Processing...',
      color: action === 'upload' ? 'bg-info' :
             action === 'approve' ? 'bg-success' :
             action === 'reject' ? 'bg-danger' :
             action === 'delete' ? 'bg-danger' : 'bg-info'
    };
  };

  const splitIntoRows = <T,>(arr: T[], size: number): T[][] => {
    return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );
  };

  // Defensive: files.data may be undefined on first load
  const allFiles: FileType[] = Array.isArray(files?.data) ? files.data : [];
  // Only filter by status and search, fileType is now handled by API
  const filteredFiles: FileType[] = allFiles.filter((file: FileType) => {
    const matchesStatusFilter =
      statusFilter === "All" ||
      (statusFilter === "Approved" && file.status) ||
      (statusFilter === "Unapproved" && !file.status);
    const matchesSearch = file.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesStatusFilter && matchesSearch;
  });
  const rows = splitIntoRows(filteredFiles, 3);

  const openConfirm = (fileId: string, action: "approve" | "reject" | "delete") => {
    setSelectedFileId(fileId);
    setConfirmAction(action);
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    if (!selectedFileId || !confirmAction) return;
    setShowConfirm(false);

    // Show immediate feedback
    const actionText = confirmAction === "approve" ? "approval" : 
                      confirmAction === "reject" ? "rejection" : "deletion";
    toast.info(`${actionText.charAt(0).toUpperCase() + actionText.slice(1)} started. You will be notified when complete.`);

    if (confirmAction === "approve") {
      await approveFile(selectedFileId);
    } else if (confirmAction === "reject") {
      await deleteFile(selectedFileId);
      // Add delay to ensure server-side deletion is complete before refreshing
      setTimeout(async () => {
        await getFiles({
          page: currentPage,
          limit: itemsPerPage,
          fileType: filter === "All" ? undefined : filter,
          month: selectedMonth ? selectedMonth : undefined,
          sort: sortOrder,
          uploadedBy: selectedUploader ? selectedUploader : undefined,
        });
      }, 2000); // 2 second delay
    } else if (confirmAction === "delete") {
      await deleteFile(selectedFileId);
      // Add delay to ensure server-side deletion is complete before refreshing
      setTimeout(async () => {
        await getFiles({
          page: currentPage,
          limit: itemsPerPage,
          fileType: filter === "All" ? undefined : filter,
          month: selectedMonth ? selectedMonth : undefined,
          sort: sortOrder,
          uploadedBy: selectedUploader ? selectedUploader : undefined,
        });
      }, 2000); // 2 second delay
    }

    setSelectedFileId(null);
    setConfirmAction(null);
  };

  const handlePreview = async (file: FileType) => {
    setLoading(true);
    const fileType = file.name
      .split(".")
      .pop()
      ?.toLowerCase();
    setPreviewFile(file.location);

    try {
      if (fileType === "pdf") {
        setPreviewType("pdf");
      } else if (["xlsx", "xls"].includes(fileType || "")) {
        setPreviewType("excel");
        const response = await fetch(file.location);
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        setExcelData(XLSX.utils.sheet_to_json(sheet));
      } else if (fileType === "docx") {
        setPreviewType("word");
      } else {
        setPreviewType(null);
      }
    } catch (err) {
      console.error("Preview error", err);
      setPreviewType(null);
    } finally {
      setLoading(false);
    }
  };

  const renderUserInfo = (file: FileType) => (
    <div className={styles.userInfo}>
      <small className="d-block">
        <strong>Uploaded by:</strong> {file.uploadedBy?.firstName}{" "}
        {file.uploadedBy?.lastName}
      </small>
      {file.markedBy && (
        <small className="d-block">
          <strong>Marked by:</strong> {file.markedBy.firstName}{" "}
          {file.markedBy.lastName}
        </small>
      )}
    </div>
  );

  const handleRefresh = async () => {
    await getFiles({
      page: currentPage,
      limit: itemsPerPage,
      fileType: filter === "All" ? undefined : filter,
      month: selectedMonth ? selectedMonth : undefined,
      sort: sortOrder,
      uploadedBy: selectedUploader ? selectedUploader : undefined,
    });
  };
  const handleFileTypeChange = (opt: "All" | "PACS" | "GDS") => {
    setFilter(opt);
    setCurrentPage(1);
    // No direct getFiles call here; useEffect will handle it
  };

  // Compute loading state
  const isLoading = status === "pending" || approveFileStatus === "pending";

  return (
    <Container fluid className={styles.container}>
      <Row
        className="align-items-center g-3 mb-4 flex-column flex-lg-row"
        style={
          isLoading
            ? { pointerEvents: "none", cursor: "not-allowed", opacity: 0.3 }
            : {}
        }
      >
        {/* Month/Year Selector */}

        <Col xs="auto">
          <div className="d-flex gap-3 align-items-center">
            {/* Uploader Filter */}

            <small className="text-primary mb-1">File Type</small>
            <Dropdown>
              <Dropdown.Toggle variant="outline-primary">
                {filter === "GDS" ? "Vendor" : filter}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {(["All", "PACS", "GDS"] as const).map((opt) => (
                  <Dropdown.Item
                    key={opt}
                    onClick={() => handleFileTypeChange(opt)}
                  >
                    {opt === "GDS" ? "Vendor" : opt}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Col>

        <Col xs="auto">
          <div className="d-flex gap-3 align-items-center">
            <small className="text-muted mb-1">Status</small>
            <Dropdown>
              <Dropdown.Toggle variant="outline-secondary">
                {statusFilter}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {(["All", "Approved", "Unapproved"] as const).map((opt) => (
                  <Dropdown.Item key={opt} onClick={() => setStatusFilter(opt)}>
                    {opt}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Col>
        <Col xs="auto" className="d-flex gap-2">
          <Button
            label="Refresh"
            variant="outline-secondary"
            size="smallBtn"
            onClick={handleRefresh}
            icon={<FaSync />}
          />
        </Col>
        <Col className="text-center">
          <h4 className="m-0">Uploaded Files</h4>
        </Col>

        <Col xs="auto" className="ms-lg-auto d-flex gap-2">
          <Form.Control
            type="search"
            placeholder="Search by file name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-100 w-sm-auto"
            style={{ maxWidth: 260 }}
          />
          <Button
            label="Upload Vendor File"
            size="large"
            variant="primary"
            onClick={() => setShowDataUpload(true)}
          />
        </Col>
      </Row>
      <div
        className="d-flex justify-content-between mb-3"
        style={
          isLoading
            ? { pointerEvents: "none", cursor: "not-allowed", opacity: 0.3 }
            : {}
        }
      >
        <div className="d-flex gap-3 align-items-center">
          <ItemsPerPageSelect
            options={[5, 10, 25, 50]}
            selectedOption={itemsPerPage}
            setSelectedOption={handleLimitChange}
          />
          <Form.Control
            type="month"
            value={monthInput}
            onChange={(e) => setMonthInput(e.target.value)}
            style={{ maxWidth: 160 }}
          />
          <Button
            label="Apply "
            size="smallBtn"
            variant="primary"
            onClick={handleMonthFilter}
            disabled={!monthInput}
          />
          <Button
            label="Reset"
            size="smallBtn"
            variant="secondary"
            onClick={handleResetMonth}
            disabled={!selectedMonth && !monthInput}
          />
        </div>

        <div className="d-flex gap-3 align-items-center">
          {/* Month Filter */}

          {/* Sort Order Custom Select */}
          <SearchableSelect
            selectedItem={selectedUploaderItem}
            setSelectedItem={(item) => {
              setSelectedUploaderItem(item);
              setSelectedUploader(item?.value || undefined);
              setCurrentPage(1);
            }}
            select_list={[
              { id: "", label: "All Uploaders", value: "", _id: "" },
              ...(Array.isArray(allBusinessMail) ? allBusinessMail.map((u: any) => ({
                id: u._id,
                label: u.email,
                value: u._id,
                _id: u._id
              })) : [])
            ]}
            placeholder="All Uploaders"
            customClass="uploaderSelect"
            enableSearch={true}
            searchPlaceholder="Search uploaders..."
          />
          <Form.Select
            style={{ maxWidth: 140 }}
            value={sortOrder || ""}
            onChange={(e) => {
              const val = e.target.value;
              setSortOrder(val === "" ? undefined : (val as "asc" | "desc"));
              setCurrentPage(1);
            }}
          >
            <option value="">Sort: None</option>
            <option value="asc">Ascend</option>
            <option value="desc">Descend</option>
          </Form.Select>
        </div>
      </div>

      {/* File Cards */}
      {status === "pending" || approveFileStatus === "pending" ? (
        <FileCardLoader />
      ) : (
        <div className={styles.fileCardsContainer}>
          {rows.map((row, idx) => (
            <Row key={idx} className="g-4 mb-3">
              {row.map((file) => (
                <Col key={file._id} xs={12} sm={6} lg={4}>
                  <Card
                    className={`${styles.card} h-100 position-relative shadow-sm`}
                  >
                    {/* Preview Icon */}
                    <FaEye
                      className="position-absolute end-0 mt-2 me-2 text-muted cursor-pointer"
                      size={18}
                      onClick={() => handlePreview(file)}
                    />

                    {/* Icon */}
                    <Card.Img
                      variant="top"
                      src={SHEET_ICON}
                      className="mx-auto mt-3"
                      style={{ width: 60 }}
                    />

                    <Card.Body
                      className="d-flex flex-column justify-content-between text-center px-3 pb-4"
                      title={file.name}
                    >
                      {/* File Name */}
                      <div className="fw-medium mb-2">
                        {file.name.length > 25
                          ? `${file.name.slice(0, 22)}...`
                          : file.name}
                      </div>

                      {/* Uploader / Marker */}
                      {renderUserInfo(file)}

                      {/* Actions */}
                      {/* Show progress bar if processingStatus is 'processing' */}
                      {file?.processingStatus === "processing" ? (
                        <div className="d-flex flex-column align-items-center mt-3 w-100">
                          <div className="w-100" style={{ minWidth: 120 }}>
                            {/* Action-specific progress bar */}
                            {(() => {
                              const progressInfo = getActionProgressInfo(file);
                              if (progressInfo) {
                                return (
                                  <div>
                                    <div className="progress" style={{ height: 15 }}>
                                      <div
                                        className={`progress-bar progress-bar-striped progress-bar-animated ${progressInfo.color}`}
                                        role="progressbar"
                                        style={{
                                          width: `${progressInfo.progress}%`,
                                        }}
                                        aria-valuenow={progressInfo.progress}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                      >
                                        {progressInfo.progress}%
                                      </div>
                                    </div>
                                    <div className="small text-muted mt-1">
                                      {progressInfo.label}
                                    </div>
                                    {/* Show error if any */}
                                    {progressInfo.error && (
                                      <div className="small text-danger mt-1">
                                        Error: {progressInfo.error}
                                      </div>
                                    )}
                                  </div>
                                );
                              } else {
                                /* Fallback to old progress bar for backward compatibility */
                                return (
                                  <div>
                                    <div className="progress" style={{ height: 15 }}>
                                      <div
                                        className="progress-bar progress-bar-striped progress-bar-animated bg-info"
                                        role="progressbar"
                                        style={{
                                          width: `${file.processingProgress || 0}%`,
                                        }}
                                        aria-valuenow={file.processingProgress || 0}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                      >
                                        {file.processingProgress || 0}%
                                      </div>
                                    </div>
                                    <div className="small text-muted mt-1">
                                      Processing...
                                    </div>
                                  </div>
                                );
                              }
                            })()}
                          </div>
                        </div>
                      ) : file?.processingStatus === "completed" ? (
                        file?.status ? (
                          <div className="d-flex justify-content-center gap-2 mt-3">
                            <Button
                              label="Delete"
                              variant="secondary"
                              size="smallBtn"
                              onClick={() => openConfirm(file._id, "delete")}
                            />
                            <Button
                              label="Approved"
                              variant="outline-success"
                              size="smallBtn"
                              disable
                            />
                          </div>
                        ) : (
                          <div className="d-flex justify-content-center gap-2 mt-3">
                            <Button
                              label="Reject"
                              variant="secondary"
                              size="smallBtn"
                              onClick={() => openConfirm(file._id, "reject")}
                            />
                            <Button
                              label="Approve"
                              variant="outline-success"
                              size="smallBtn"
                              onClick={() => openConfirm(file._id, "approve")}
                            />
                          </div>
                        )
                      ) : null}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          ))}
        </div>
      )}

      {filteredFiles.length === 0 && (
        <p className="text-center text-muted py-5">No files found.</p>
      )}
      <div className="d-flex justify-content-center">
        <PaginationComponent
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={itemsPerPage}
          total={files?.total || 0}
        />
      </div>

      {/* Confirmation Modal */}
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm {confirmAction}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to {confirmAction} this file?
        </Modal.Body>
        <Modal.Footer>
          <Button
            label="Cancel"
            variant="secondary"
            onClick={() => setShowConfirm(false)}
          />
          <Button label="Yes" variant="primary" onClick={handleConfirm} />
        </Modal.Footer>
      </Modal>

      {/* Preview Modal */}
      <Modal
        show={!!previewFile}
        onHide={() => setPreviewFile(null)}
        size="xl"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>File Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
            </div>
          ) : previewType === "pdf" ? (
            <Document
              file={previewFile}
              className="d-flex justify-content-center"
            >
              <Page pageNumber={1} />
            </Document>
          ) : previewType === "excel" || previewType === "word" ? (
            <iframe
              src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
                previewFile ?? ""
              )}`}
              width="100%"
              height="520px"
              frameBorder={0}
              title="File Viewer"
            />
          ) : (
            <p className="text-center">Unsupported file type.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            label="Close"
            variant="secondary"
            onClick={() => setPreviewFile(null)}
          />
        </Modal.Footer>
      </Modal>

      {/* Upload Modal */}
      <UploadFileToVendorData
        show={showDataUpload}
        setShow={setShowDataUpload}
        varient="messagesScreenFileUploader"
        setFileAttachments={setFileAttachments}
        clearAttachmentModal={clearAttachmentModal}
        setClearAttachmentModal={setClearAttachmentModal}
        fileType="GDS"
        currentFilter={filter}
      />
    </Container>
  );
};

export default UploadedFiles;
