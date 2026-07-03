// src/components/PlayerDetailsForm.tsx

import { useState } from "react";
import Styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import StatusDropdown from "./Components/StatusDropdown";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { toast } from "react-toastify"; // Import toast
import { useNavigate } from "react-router-dom";

interface IPlayerDetailsForm {
  playerData?: any;
}

const PlayerDetailsForm = ({ playerData }: IPlayerDetailsForm) => {
  const navigate = useNavigate();
  const [selectedStatus, setSelectedStatus] = useState(
    playerData?.data?.status || ""
  );
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    league: playerData?.data?.league || "",
    email: playerData?.data?.email || "",
    location: playerData?.data?.location || "",
    phone: playerData?.data?.phone || "",
    status: playerData?.data?.status || ""
  });

  const { updatePlayerContact } = useSportsRecruitment();

  const currentStatus = {
    applied: "var(--gray)",
    potentialcandidate: "var(--black)",
    interviewed: "var(--yellow)",
    hired: "var(--primary)",
    rejected: "var(--secondary)",
  };

  const getStatusBackgroundColor = (status: string) => {
    return currentStatus[String(status)?.split(" ").join("").toLowerCase()];
  };

  const currentlySelectedStatus = (status: string) => {
    setSelectedStatus(status);
    setEditedData({ ...editedData, status });
  };


  const handleEditToggle = () => {
    // Populate editedData with the latest values from playerData if entering edit mode
    setEditedData({
      league: playerData?.data?.league || "",
      email: playerData?.data?.email || "",
      location: playerData?.data?.location || "",
      phone: playerData?.data?.phone || "",
      status: playerData?.data?.status || ""
      
    });
    setIsEditing(true);
  };
  const handleInputChange = (field: string, value: string) => {
    setEditedData({ ...editedData, [field]: value });
  };

  const handleConfirmEdit = async () => {
    if (playerData?.data?._id) {
      try {
        await updatePlayerContact(playerData.data._id, editedData);
        toast.success("Player details updated successfully!");
        setIsEditing(false); // Exit editing mode on success
        navigate(-1)
      } catch (error) {
        toast.error("Failed to update player details. Please try again.");
      }
    } else {
      toast.error("Player ID not found.");
    }
  };

  const handleCancelEdit = () => {
    // Reset edited data to initial playerData and exit editing mode
    setEditedData({
      league: playerData?.data?.league || "",
      email: playerData?.data?.email || "",
      location: playerData?.data?.location || "",
      phone: playerData?.data?.phone || "",
      status: playerData?.data?.status || ""
    });
    setIsEditing(false);
  };

  return (
    <div>
      <div className={Styles.editButton}>
        {isEditing ? (
          <>
            <Button
              variant="outlined"
              label="Confirm Edit"
              color="primary"
              size="small"
              type="button"
              onClick={handleConfirmEdit}
            />
            <Button
              variant="outlined"
              label="Cancel"
              color="secondary"
              size="small"
              type="button"
              onClick={handleCancelEdit}
              className={Styles.cancelButton} // Optional: Add styles for spacing
            />
          </>
        ) : (
          <Button
            variant="outlined"
            label="Edit"
            color="primary"
            size="small"
            type="button"
            onClick={handleEditToggle}
          />
        )}
      </div>
      <div className={Styles.container}>
      {/* Edit/Confirm and Cancel Buttons */}
      

      {/* Display Player Data */}
      {[
        { label: "Current League", field: "league", value: editedData.league },
        { label: "Email", field: "email", value: editedData.email },
        { label: "Location", field: "location", value: editedData.location },
        { label: "Phone Number", field: "phone", value: editedData.phone }
      ].map((item, index) => (
        <div key={index} className={Styles.formGroup}>
          <label>{item.label ? item.label : "--"}</label>
          {isEditing ? (
            <input
              type="text"
              className={`${Styles.infoText} f20 graphik-reg`}
              value={item.value}
              onChange={(e) => handleInputChange(item.field, e.target.value)}
            />
          ) : (
            <div className={`${Styles.infoText} f20 graphik-reg`}>
              {item.value || "Data Not Found"}
            </div>
          )}
        </div>
      ))}

      {/* Status Dropdown */}
      <div className={Styles.formGroup}>
        <label>Status</label>
        <div className={`${Styles.infoText} ${Styles.PlayerStatusBtn}`}>
          <StatusDropdown
            selectedStatus={selectedStatus}
            currentlySelectedStatus={currentlySelectedStatus}
            getStatusBackgroundColor={getStatusBackgroundColor}
          />
        </div>
      </div>

      {/* Prospect Meeting Button */}
      <div className={Styles.formGroup}>
        <label>Prospect Meeting</label>
        <div className={`${Styles.infoText}`}>
          <Button
            variant="outlined"
            label="Schedule Interview"
            color="primary"
            size="medium"
            type="button"
          />
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default PlayerDetailsForm;
