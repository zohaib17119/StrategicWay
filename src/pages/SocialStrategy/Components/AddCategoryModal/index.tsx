import { useState } from "react";
import { Modal, Form, ListGroup } from "react-bootstrap";
import Button from "src/components/common/Button";
import FileUploader from "src/components/common/Form/FileUploader";
import { HexColorPicker } from "react-colorful";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";
import { useAppSelector } from "src/store";
import uploadToCloudinary from "src/utils/cloudinary";

interface IAddCategoryModal {
  show: boolean;
  setShow: (param: boolean) => void;
}

const AddCategoryModal = ({ show, setShow }) => {
  const { addBrandAssets, getBrandAssets } = useWorkspace();
  const { user } = useAuth();
  const status = useAppSelector((state) => state.Workspace.status);

  const [categoryName, setCategoryName] = useState("");
  const [categoryType, setCategoryType] = useState("");
  const [values, setValues] = useState([]);
  const [currentColor, setCurrentColor] = useState("#000000");
  const [textValue, setTextValue] = useState("");
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const resetState = () => {
    setCategoryName("");
    setCategoryType("");
    setValues([]);
    setCurrentColor("#000000");
    setTextValue("");
    setFileInputKey(Date.now());
  };

  const handleClose = () => {
    setShow(false);
    resetState();
  };

  const getFileExtensions = () => {
    switch (categoryType) {
      case "font":
        return ".ttf,.woff,.woff2,.otf";
      default:
        return ".png,.jpg,.jpeg,.svg,.webp";
    }
  };

  const validateFile = (file) => {
    if (categoryType === "font") {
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
    const selectedFiles = Array.from(e.target.files);
    
    for (const file of selectedFiles) {
      if (!validateFile(file)) {
        return;
      }
    }

    setValues([...values, ...selectedFiles]);
  };

  const addColorValue = () => {
    if (!currentColor) {
      toast.error("Please select a color");
      return;
    }
    setValues([...values, currentColor]);
    setCurrentColor("#000000");
  };

  const addTextValue = () => {
    if (!textValue.trim()) {
      toast.error("Please enter a text value");
      return;
    }
    setValues([...values, textValue.trim()]);
    setTextValue("");
  };

  const removeValue = (index) => {
    const newValues = [...values];
    newValues.splice(index, 1);
    setValues(newValues);
    if (categoryType === "file") {
      setFileInputKey(Date.now());
    }
  };

  const onSubmit = async (event) => {
    if (event) event.preventDefault();
    
    if (!categoryName || !categoryType || !values.length) {
      toast.error("Please fill all fields and add at least one item");
      return;
    }

    try {
      let finalValues = values;

      if (categoryType === "file") {
        // Upload files to cloudinary
        const fileURLs = [];
        for (let index = 0; index < values.length; index++) {
          const file = values[index];
          const response = await uploadToCloudinary(file);
          fileURLs.push(response.url);
        }
        finalValues = fileURLs;
      }

      const data = {
        businessId: user.businessId,
        category: categoryName,
        values: finalValues,
        type: categoryType,
        isDeleted: false,
        createdBy: user._id,
        updatedBy: user._id,
      };

      await addBrandAssets(data);
      toast.success(`${categoryName} category created successfully!`);
      handleClose();
      getBrandAssets();
    } catch (error) {
      console.error("Create category error:", error);
      toast.error("Something went wrong");
    }
  };

  const renderValueInput = () => {
    switch (categoryType) {
      case "color":
        return (
          <div className="py-3 px-2">
            <Form.Label className="fw-medium mb-2">Select Colors</Form.Label>
            <HexColorPicker
              color={currentColor}
              onChange={setCurrentColor}
            />
            {currentColor && (
              <div className="my-3">
                <div
                  className="d-inline-block me-2"
                  style={{
                    width: "30px",
                    height: "30px",
                    backgroundColor: currentColor,
                    border: "1px solid #ccc",
                    borderRadius: "4px"
                  }}
                />
                <span className="fw-medium">{currentColor}</span>
              </div>
            )}
            <Button
              label="Add Color"
              onClick={addColorValue}
              type="button"
              disabled={!currentColor}
              style={{
                height: "38px",
                borderRadius: ".25rem",
                marginTop: "10px"
              }}
            />
          </div>
        );

      case "file":
        return (
          <div className="py-3 px-2">
            <Form.Label className="fw-medium mb-2">Upload Files</Form.Label>
            <FileUploader
              key={fileInputKey}
              multiple={true}
              acceptExtension={getFileExtensions()}
              getUploadedFile={handleFileSelect}
            />
          </div>
        );

      case "text":
        return (
          <div className="py-3 px-2">
            <Form.Label className="fw-medium mb-2">Add Text Values</Form.Label>
            <div className="d-flex align-items-center">
              <Form.Control
                type="text"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
                placeholder="Enter text value"
              />
              <Button
                label="Add"
                onClick={addTextValue}
                type="button"
                disabled={!textValue.trim()}
                style={{
                  width: "60px",
                  height: "38px",
                  marginLeft: "10px",
                  borderRadius: ".25rem",
                }}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderValuesList = () => {
    if (values.length === 0) return null;

    return (
      <div className="mt-3">
        <Form.Label className="fw-medium my-1">
          Added Items ({values.length})
        </Form.Label>
        <section style={{ overflow: "auto", maxHeight: "200px" }}>
          <ListGroup>
            {values.map((item, index) => (
              <ListGroup.Item
                key={index}
                className="d-flex justify-content-between align-items-center"
              >
                <div className="d-flex align-items-center" style={{ maxWidth: "70%" }}>
                  {categoryType === "color" && (
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        backgroundColor: item,
                        border: "1px solid #ccc",
                        borderRadius: "3px",
                        marginRight: "10px"
                      }}
                    />
                  )}
                  {categoryType === "file" && (
                    <img
                      src={URL.createObjectURL(item)}
                      alt="preview"
                      style={{ 
                        width: "30px", 
                        height: "30px", 
                        objectFit: "cover", 
                        marginRight: "10px",
                        borderRadius: "4px"
                      }}
                    />
                  )}
                  <span className="text-truncate">
                    {categoryType === "file" ? item.name : item}
                  </span>
                </div>
                <MdDelete
                  className="c-secondary cursor-pointer"
                  onClick={() => removeValue(index)}
                  style={{ fontSize: "18px" }}
                />
              </ListGroup.Item>
            ))}
          </ListGroup>
        </section>
      </div>
    );
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`800px`}
      contentClassName={`p-2`}
    >
      <Modal.Header className="pb-0" closeButton>
        <Modal.Title>Add New Category</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={onSubmit}>
          <div>
            <Form.Label className="fw-medium" htmlFor="categoryName">
              Category Name
            </Form.Label>
            <Form.Control
              onChange={(e) => setCategoryName(e.target.value)}
              value={categoryName}
              type="text"
              aria-describedby="categoryName"
              className="fw-medium"
              placeholder="Enter category name"
            />

            <Form.Label className="fw-medium my-1 mt-3" htmlFor="categoryType">
              Category Type
            </Form.Label>
            <Form.Select
              value={categoryType}
              onChange={(e) => {
                setCategoryType(e.target.value);
                setValues([]);
                setCurrentColor("#000000");
                setTextValue("");
                setFileInputKey(Date.now());
              }}
              aria-label="type select"
            >
              <option value="">Select Type</option>
              <option value="color">Colors</option>
              <option value="file">Files (Images/Fonts)</option>
              <option value="text">Text</option>
            </Form.Select>

            {categoryType && renderValueInput()}
            {renderValuesList()}
          </div>
          
          <div className="d-flex align-items-center justify-content-end mt-3">
            <Button
              label="Create Category"
              type="submit"
              isLoading={status === "pending"}
              disable={!categoryName || !categoryType || !values.length}
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default AddCategoryModal;