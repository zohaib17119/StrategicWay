import { lazy, useEffect, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";
import { HexColorPicker } from "react-colorful";
import uploadToCloudinary from "src/utils/cloudinary";
import { toast } from "react-toastify";
import Styles from "./styles.module.scss";
import { MdDelete } from "react-icons/md";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Button from 'src/components/common/Button'
import ListGroup from 'react-bootstrap/ListGroup';
import { useAppSelector } from "src/store";
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));

interface IaddCategoryModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: (data: object) => void;
  categoryData?: any;
}

const AddCategoryModal = ({ show, setShow, handleClick, categoryData, }: IaddCategoryModal) => {
  const { addBrandAssets, getBrandAssets, updateBrandAssets } = useWorkspace();
    const { permission, user } = useAuth();
  const status = useAppSelector((state) => state.Workspace.status);

  const [categoryName, setCategoryName] = useState("");
  const [categoryType, setCategoryType] = useState("");
  const [values, setValues] = useState([]);
  const [valueItem, setValueItem] = useState(null);
  const [color, setColor] = useState("");

  const resetState = () => {
    setCategoryName("");
    setCategoryType("");
    setValues([]);
    setValueItem("");
    setColor("");
  }

  const handleClose = () => {
    setShow(false);
    resetState();
  };

  const checkFieldValidation = () => {
    if (!categoryName || !categoryType || !values.length) {
      toast.error("Please fill all fields");
      return false;
    }

    if (categoryType === "file" && !values.length) {
      toast.error("Please upload file");
      return false;
    }
    return true;
  }

  const onSubmit = async (event?: any) => {
    if (event) event.preventDefault();
    checkFieldValidation()
    const fileURLs = []
    if (categoryType === 'file' && values?.length) {
      for (let index = 0; index < values.length; index++) {
        const file = values[index];
        const response = await uploadToCloudinary(file);
        const url = response.url;
        fileURLs.push(url)
      }
      if (fileURLs?.length) {
        setValues(fileURLs)
      }
    }

    const data = {
      businessId: user.businessId,
      category: categoryName,
      values: categoryType === 'file' ? fileURLs : [...values],
      type: categoryType,
      isDeleted: false,
      createdBy: user._id,
      updatedBy: user._id,
    };

    await addBrandAssets(data)
      .then(() => {
        handleClose();
        resetState();
        getBrandAssets();
      })

  };

  const updateCategory = async (event?: any) => {
    if (event) event.preventDefault();
    const fileURLs = []
    if (categoryType === 'file' && values?.length) {
      for (let index = 0; index < values.length; index++) {
        const file = values[index];
        if (file?.name) {
          const response = await uploadToCloudinary(file);
          const url = response.url;
          fileURLs.push(url)
        }
      }

      if (fileURLs?.length) {
        setValues([...values, ...fileURLs])
      }
    }

    const data = {
      businessId: user.businessId,
      category: categoryName,
      values: [...values],
      type: categoryType,
      isDeleted: false,
      createdBy: user._id,
      updatedBy: user._id,
    };

    await updateBrandAssets(categoryData._id, data)
      .then(() => {
        handleClose();
        resetState();
      })
  };

  useEffect(() => {
    if (categoryData) {
      setCategoryName(categoryData.category);
      setCategoryType(categoryData.type);
      setValues(categoryData.values);
    }
  }, [categoryData])

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`p-2`}
    >
      <Modal.Header className="pb-0" closeButton>
        <Modal.Title>
          {categoryData?._id ? "Edit" : "Add New"} Category
        </Modal.Title>
      </Modal.Header>
      <Modal.Body onSubmit={onSubmit}>
        <form>
          <div>
            <Form.Label className="fw-medium" htmlFor="name">
              Category Name
            </Form.Label>
            <Form.Control
              onChange={(e) => setCategoryName(e.target.value)}
              value={categoryName}
              type="text"
              aria-describedby="name"
              className="fw-medium"
            />

            <Form.Label className="fw-medium my-1 mt-3" htmlFor="folder_name">
              Choose Type
            </Form.Label>
            <Form.Select
              value={categoryType}
              onChange={(e) => {
                setCategoryType(e.target.value);
                setValues([]);
                setValueItem("");
              }}
              aria-label="type select"
            >
              <option>Select Type</option>
              <option value="text">Text</option>
              <option value="file">File</option>
              <option value="color">Colors</option>
            </Form.Select>

            {categoryType === "file" && (
              <div className="py-3 px-2">
                <p>Attach Files</p>
                <FileUploader
                  multiple={true}
                  getUploadedFile={(e) => {
                    setValueItem(e.target.files[0]); // for adding file name to values
                    setValues([...values, e.target.files[0]]);
                  }}
                />
              </div>
            )}

            {categoryType === "color" && (
              <section className="py-3 px-2">
                <HexColorPicker
                  color={color}
                  onChange={(colorCode) => {
                    setColor(colorCode);
                    setValueItem(colorCode); // for adding color to values
                  }}
                />

                {color && (
                  <div
                    className="value my-1"
                    style={{ borderLeftColor: color }}
                  >
                    Color: {color}
                  </div>
                )}
              </section>
            )}

            {categoryType != "file" && (
              <Form.Label className="fw-medium my-1 mt-3" htmlFor="folder_name">
                Add Value
              </Form.Label>
            )}

            {categoryType === "file" ? (
              ""
            ) : (
              <div className="d-flex align-items-center">
                <Form.Control
                  onChange={(e) => setValueItem(e.target.value)}
                  type="text"
                  value={valueItem}
                  aria-describedby="name"
                  className=""
                  placeholder="..."
                />
                <Button
                  label="Add"
                  disable={valueItem === "" || !valueItem}
                  style={{
                    width: "25px",
                    height: "38px",
                    marginLeft: "10px",
                    borderRadius: ".25rem",
                  }}
                  onClick={() => {
                    setValues([...values, valueItem]);
                    setValueItem("");
                  }}
                  className="me-0"
                />
              </div>
            )}

            {values?.length > 0 && (
              <div className="mt-3">
                <Form.Label
                  className="fw-medium my-1 mt-3"
                  htmlFor="folder_name"
                >
                  Values
                </Form.Label>
                <section style={{ overflow: "auto", maxHeight: "200px" }}>
                  <ListGroup>
                    {values?.map((item, index) => (
                      <ListGroup.Item
                        key={index}
                        className="d-flex justify-content-between align-items-center"
                      >
                        {categoryData?._id ? (
                          <span style={{ maxWidth: "150px" }} className="d-inline text-truncate">
                            {item?.name || item}
                          </span>
                        ) : (
                          <span style={{ maxWidth: "150px" }} className="d-inline text-truncate">
                            {categoryType === "file" ? item?.name : item}
                          </span>
                        )}
                        <MdDelete
                          className="c-secondary cursor-pointer"
                          onClick={() => {
                            const newValues = [...values];
                            newValues.splice(index, 1);
                            setValues(newValues);
                          }}
                        />
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </section>
              </div>
            )}
          </div>
          <div className="d-flex align-items--center justify-content-end mt-3">
            {categoryData?._id ? (
              <Button
                label="Update"
                onClick={updateCategory}
                isLoading={status === "pending" ? true : false}
                disable={
                  !categoryName || !categoryType || !values.length
                    ? true
                    : false
                }
                style={{
                  width: "100px",
                  height: "38px",
                  borderRadius: ".25rem",
                }}
                customClasses={`${Styles.postBtn}`}
              />
            ) : (
              <Button
                label="Save"
                type="submit"
                isLoading={status === "pending" ? true : false}
                disable={
                  !categoryName || !categoryType || !values.length
                    ? true
                    : false
                }
                style={{
                  width: "100px",
                  height: "38px",
                  borderRadius: ".25rem",
                }}
                customClasses={`${Styles.postBtn}`}
              />
            )}
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default AddCategoryModal;
