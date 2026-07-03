import { useState, useEffect } from "react";
import { Modal, Form } from "react-bootstrap";
import Button from "src/components/common/Button";
import FileUploader from "src/components/common/Form/FileUploader";
import { toast } from "react-toastify";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";
import { useAppSelector } from "src/store";
import uploadToCloudinary from "src/utils/cloudinary";

interface IAddFileModal {
  show: boolean;
  setShow: (param: boolean) => void;
  categoryData?: any;
  isAddingToCategory?: boolean;
  fileToEdit?: { url: string; index: number };
}

const AddFileModal = ({ 
  show, 
  setShow, 
  categoryData, 
  isAddingToCategory = false,
  fileToEdit 
}) => {
  const { addBrandAssets, getBrandAssets, updateBrandAssets } = useWorkspace();
  const { user } = useAuth();
  const status = useAppSelector((state) => state.Workspace.status);

  const [selectedFile, setSelectedFile] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const resetState = () => {
    setSelectedFile(null);
    setFileInputKey(Date.now());
  };

  const handleClose = () => {
    setShow(false);
    resetState();
  };

  const getFileExtensions = () => {
    if (!categoryData) return ".png,.jpg,.jpeg,.svg,.webp";
    
    switch (categoryData.category?.toLowerCase()) {
      case "font":
      case "fonts":
        return ".ttf,.woff,.woff2,.otf";
      case "logo":
      case "logos":
      case "imagery":
      case "images":
      default:
        return ".png,.jpg,.jpeg,.svg,.webp";
    }
  };

  const validateFile = (file) => {
    if (!categoryData) return true;
    
    const category = categoryData.category?.toLowerCase();
    
    if (category === "font" || category === "fonts") {
      const validExtensions = ['.ttf', '.woff', '.woff2', '.otf'];
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      if (!validExtensions.includes(fileExtension)) {
        toast.error("Only TTF, WOFF, WOFF2, or OTF fonts allowed");
        return false;
      }
    } else {
      const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"];
      if (!validTypes.includes(file.type)) {
        toast.error("Only PNG, JPG, SVG, or WEBP files allowed");
        return false;
      }
    }
    return true;
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!validateFile(file)) {
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async (event) => {
    if (event) event.preventDefault();
    
    if (!selectedFile) {
      toast.error("Please select a file");
      return;
    }

    if (!categoryData) {
      toast.error("No category selected");
      return;
    }

    try {
      // Upload file to cloudinary
      const response = await uploadToCloudinary(selectedFile);
      const fileURL = response.url;

      if (isAddingToCategory) {
        // Add file to existing category
        const updatedValues = [...categoryData.values, fileURL];
        const data = {
          businessId: user.businessId,
          category: categoryData.category,
          values: updatedValues,
          type: "file",
          isDeleted: false,
          createdBy: user._id,
          updatedBy: user._id,
        };
        
        await updateBrandAssets(categoryData._id, data);
        toast.success(`File added to ${categoryData.category}!`);
      } else if (fileToEdit) {
        // Replace specific file in category
        const updatedValues = [...categoryData.values];
        updatedValues[fileToEdit.index] = fileURL;
        
        const data = {
          businessId: user.businessId,
          category: categoryData.category,
          values: updatedValues,
          type: "file",
          isDeleted: false,
          createdBy: user._id,
          updatedBy: user._id,
        };
        
        await updateBrandAssets(categoryData._id, data);
        toast.success("File updated successfully!");
      }
      
      handleClose();
      getBrandAssets();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Something went wrong during upload");
    }
  };

  const handleDelete = async () => {
    if (!fileToEdit || !categoryData) return;

    try {
      const updatedValues = [...categoryData.values];
      updatedValues.splice(fileToEdit.index, 1);

      if (updatedValues.length === 0) {
        toast.error("Cannot delete the last file. Category needs at least one file.");
        return;
      }

      const data = {
        businessId: user.businessId,
        category: categoryData.category,
        values: updatedValues,
        type: "file",
        isDeleted: false,
        createdBy: user._id,
        updatedBy: user._id,
      };

      await updateBrandAssets(categoryData._id, data);
      toast.success("File deleted successfully!");
      handleClose();
      getBrandAssets();
    } catch (error) {
      toast.error("Failed to delete file");
    }
  };

  useEffect(() => {
    if (!show) {
      resetState();
    }
  }, [show]);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`800px`}
      contentClassName={`p-2`}
    >
      <Modal.Header className="pb-0" closeButton>
        <Modal.Title>
          {fileToEdit ? "Edit" : "Add"} {categoryData?.category || "File"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <div className="py-3 px-2">
            <Form.Label className="fw-medium mb-2">
              {fileToEdit ? "Replace File" : "Select File"}
            </Form.Label>
            
            {fileToEdit && (
              <div className="mb-3 p-2 border rounded">
                <small className="text-muted">Current file:</small>
                <div className="d-flex align-items-center mt-1">
                  {!categoryData?.category?.toLowerCase().includes('font') && (
                    <img
                      src={fileToEdit.url}
                      alt="current"
                      style={{ 
                        width: "40px", 
                        height: "40px", 
                        objectFit: "cover", 
                        marginRight: "10px",
                        borderRadius: "4px"
                      }}
                    />
                  )}
                  <span className="small">File {fileToEdit.index + 1}</span>
                </div>
              </div>
            )}
            
            <FileUploader
              key={fileInputKey}
              multiple={false}
              acceptExtension={getFileExtensions()}
              getUploadedFile={handleFileSelect}
            />

            {selectedFile && (
              <div className="mt-3 p-2 border rounded">
                <small className="text-muted">Selected file:</small>
                <div className="d-flex align-items-center mt-1">
                  {!categoryData?.category?.toLowerCase().includes('font') && (
                    <img
                      src={URL.createObjectURL(selectedFile)}
                      alt="preview"
                      style={{ 
                        width: "40px", 
                        height: "40px", 
                        objectFit: "cover", 
                        marginRight: "10px",
                        borderRadius: "4px"
                      }}
                    />
                  )}
                  <span className="small">{selectedFile.name}</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="d-flex align-items-center justify-content-between mt-3">
            <div>
              {fileToEdit && (
                <Button
                  label="Delete"
                  onClick={handleDelete}
                  customClasses="red-btn"
                  disable={status === "pending"}
                />
              )}
            </div>
            <Button
              label={fileToEdit ? "Update" : "Add"}
              type="submit"
              isLoading={status === "pending"}
              disable={!selectedFile}
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default AddFileModal;