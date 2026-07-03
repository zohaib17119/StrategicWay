import { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { RgbaColorPicker } from "react-colorful";
import { toast } from "react-toastify";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";
import { useAppSelector } from "src/store";
import "./style.css";

interface IAddColorModal {
  show: boolean;
  setShow: (param: boolean) => void;
  categoryData?: any;
  isEdit?: boolean;
  isAddingToCategory?: boolean;
  colorToEdit?: { color: string; index: number };
}

const AddColorModal = ({ 
  show, 
  setShow, 
  categoryData, 
  isEdit = false, 
  isAddingToCategory = false,
  colorToEdit 
}) => {
  const { addBrandAssets, getBrandAssets, updateBrandAssets } = useWorkspace();
  const { user } = useAuth();
  const status = useAppSelector((state) => state.Workspace.status);

  const [colorName, setColorName] = useState("Black");
  const [color, setColor] = useState({ r: 0, g: 0, b: 0, a: 1 });

  const rgbToHex = ({ r, g, b }) =>
    `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`.toUpperCase();

  const getCMYK = ({ r, g, b }) => {
    if (r === 0 && g === 0 && b === 0) return { c: 0, m: 0, y: 0, k: 100 };
    const r1 = r / 255, g1 = g / 255, b1 = b / 255;
    const k = 1 - Math.max(r1, g1, b1);
    const c = ((1 - r1 - k) / (1 - k)) * 100;
    const m = ((1 - g1 - k) / (1 - k)) * 100;
    const y = ((1 - b1 - k) / (1 - k)) * 100;
    return { c: Math.round(c), m: Math.round(m), y: Math.round(y), k: Math.round(k * 100) };
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
      a: 1
    } : { r: 0, g: 0, b: 0, a: 1 };
  };

  const resetState = () => {
    setColorName("Black");
    setColor({ r: 0, g: 0, b: 0, a: 1 });
  };

  const handleClose = () => {
    setShow(false);
    resetState();
  };

  const hex = rgbToHex(color);
  const cmyk = getCMYK(color);

  const handleSubmit = async () => {
    if (!colorName) {
      toast.error("Please enter a color name");
      return;
    }

    try {
      if (isAddingToCategory && categoryData) {
        // Add color to existing category
        const updatedValues = [...categoryData.values, hex];
        const data = {
          businessId: user.businessId,
          category: categoryData.category,
          values: updatedValues,
          type: "color",
          isDeleted: false,
          createdBy: user._id,
          updatedBy: user._id,
        };
        
        await updateBrandAssets(categoryData._id, data);
        toast.success("Color added to category!");
      } else if (isEdit && colorToEdit && categoryData) {
        // Edit specific color in category
        const updatedValues = [...categoryData.values];
        updatedValues[colorToEdit.index] = hex;
        
        const data = {
          businessId: user.businessId,
          category: categoryData.category,
          values: updatedValues,
          type: "color",
          isDeleted: false,
          createdBy: user._id,
          updatedBy: user._id,
        };
        
        await updateBrandAssets(categoryData._id, data);
        toast.success("Color updated successfully!");
      }
      
      handleClose();
      getBrandAssets();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async () => {
    if (!isEdit || !colorToEdit || !categoryData) return;

    try {
      const updatedValues = [...categoryData.values];
      updatedValues.splice(colorToEdit.index, 1);

      if (updatedValues.length === 0) {
        // If no colors left, you might want to delete the entire category
        // or handle this case differently based on your requirements
        toast.error("Cannot delete the last color. Category needs at least one color.");
        return;
      }

      const data = {
        businessId: user.businessId,
        category: categoryData.category,
        values: updatedValues,
        type: "color",
        isDeleted: false,
        createdBy: user._id,
        updatedBy: user._id,
      };

      await updateBrandAssets(categoryData._id, data);
      toast.success("Color deleted successfully!");
      handleClose();
      getBrandAssets();
    } catch (error) {
      toast.error("Failed to delete color");
    }
  };

  useEffect(() => {
    if (show) {
      if (colorToEdit) {
        // Editing specific color
        const rgbColor = hexToRgb(colorToEdit.color);
        setColor(rgbColor);
        setColorName(`Color ${colorToEdit.index + 1}`);
      } else {
        // Adding new color or default
        resetState();
      }
    }
  }, [show, colorToEdit]);

  return (
    <Modal centered show={show} onHide={handleClose}>
      <Modal.Body className="color-modal-body">
        <div className="header-row">
          <div className="color-circle" style={{ backgroundColor: hex }}></div>
          <span className="close-icon" onClick={handleClose}>✕</span>
        </div>

        <div className="field-label">Color Name</div>
        <input
          className="name-input"
          type="text"
          value={colorName}
          onChange={(e) => setColorName(e.target.value)}
          placeholder="Enter color name"
        />

        <div className="color-picker-wrapper">
          <RgbaColorPicker style={{ width: '100%' }} color={color} onChange={setColor} />
        </div>

        <div className="value-section">
          <div>
            <div className="field-label">Hex</div>
            <div className="pill">{hex}</div>
          </div>

          <div>
            <div className="field-label">RGB</div>
            <div className="d-flex gap-2">
              <div>
                <span>R</span>
                <span className="pill">{color.r}</span>
              </div>
              <div>
                <span>G</span>
                <span className="pill">{color.g}</span>
              </div>
              <div>
                <span>B</span>
                <span className="pill">{color.b}</span>
              </div>
            </div>
          </div>

          <div>
            <div className="field-label">CMYK</div>
            <div className="d-flex gap-2">
              <div>
                <span>C</span>
                <span className="pill">{cmyk.c}%</span>
              </div>
              <div>
                <span>M</span>
                <span className="pill">{cmyk.m}%</span>
              </div>
              <div>
                <span>Y</span>
                <span className="pill">{cmyk.y}%</span>
              </div>
              <div>
                <span>K</span>
                <span className="pill">{cmyk.k}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-actions">
          {isEdit && colorToEdit && (
            <button className="text-danger me-3" onClick={handleDelete}>
              Delete
            </button>
          )}
          <button 
            className="c-primary" 
            onClick={handleSubmit}
            disabled={status === "pending"}
          >
            {status === "pending" ? "Saving..." : "Save"}
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default AddColorModal;