import { useEffect, useRef, useState } from "react";
import { useCommunity } from "src/hooks/form/useCommunity";
import Styles from "./styles.module.scss";
import CropperModal from "./CropperModal";
import getCroppedImg from './cropImage';
import { useProfile } from "src/hooks/form/useProfile";
import RenderAvatar from "../common/RenderAvatar";
import { FiEdit } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import Button from "../common/Button";

export const CommunityProfileBasicInfo = ({ setIsLoading }) => {
  const { updateProfilePic } = useProfile(null);
  const { store: { profile }, isSelf } = useCommunity(null);
  const avatarPickerRef = useRef<any>(null);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [cropImage, setCropImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [showModal, setShowModal] = useState(false);
  const { user: authUser } = useAuth()


  useEffect(() => {
    if (selectedAvatar) {
      const getCroppedImageAsync = async () => {
        const croppedImageBlob = await getCroppedImg(selectedAvatar, crop, 1);
        if (croppedImageBlob instanceof Blob) {
          setCroppedImage(URL.createObjectURL(croppedImageBlob));
        } else {
          console.error("Unexpected error: Cropped image is not a Blob");
        }
      };
      getCroppedImageAsync();
    }
  }, [selectedAvatar, crop]);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleSelectedAvatarChange = (event) => {
    setSelectedAvatar(event.target.files[0]);
    handleShowModal();
  };

  const handleShowResult = (image) => {
    setCroppedImage(image);
    handleCloseModal();
  };

  useEffect(() => {
    if (cropImage) {
      updateProfilePic({
        profilePicUrl: cropImage
      });
    }
  }, [cropImage])

  return (
    <>
      <div className={Styles.userBasicInfo}>
        <div style={{ display: "none" }}>
          <input
            type="file"
            id="media-input"
            accept="image/*"
            onChange={handleSelectedAvatarChange}
            ref={avatarPickerRef}
          />
        </div>

        <div className={Styles.userProfileImg}>
          {profile._id === authUser._id ? (
            <>
              <Button
                icon={<FiEdit />}
                size="changeProfileBtn"
                onClick={() => avatarPickerRef?.current?.click()}
              />
            </>
          ) : (
            <></>
          )}
          <RenderAvatar
            image={croppedImage || profile.profilePicUrl}
            name={profile.firstName + " " + profile.lastName}
            varaint="round"
            size="xlarge"
            customClass="avatar-cover"
          />
        </div>

        <div>
          {showModal && (
            <CropperModal
              onClose={() => {
                handleCloseModal();
                setSelectedAvatar(null);
              }}
              onShowResult={handleShowResult}
              uploadedImg={selectedAvatar}
              setCropImage={setCropImage}
              cropImage={cropImage}
              cropShape="circle" // or "rectangle"
              aspectRatio={4 / 3}

            />
          )}
        </div>

        <h3 className={Styles.username}>
          {profile.firstName + " " + profile.lastName}
        </h3>
        <h4 className={Styles.userDesignation}>{profile.position}</h4>
        {profile.isMentor === true ? (
          <p className={Styles.openToText}>Open to Mentorship</p>
        ) : isSelf() ? (
          <Button variant="transparent" label="Open to Mentorship" className="f14" />
        ) : (
          <Button variant="transparent" label="Seeking Mentor" className="f14 c-yellow" />
        )}
      </div>
    </>
  );
};
