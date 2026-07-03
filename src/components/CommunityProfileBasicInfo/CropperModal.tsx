import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import Cropper from 'react-easy-crop';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import Styles from './styles.module.scss';
import getCroppedImg from './cropImage';
import uploadToCloudinary from 'src/utils/cloudinary';
import Button from "src/components/common/Button";
import { useAuth } from "src/hooks/useAuth";
const CropperModal = ({ onClose, onShowResult, uploadedImg, setCropImage, cropShape, aspectRatio, cropImage }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  useEffect(() => {
    if (uploadedImg) {
      const loadImage = async () => {
        try {
          const url = URL.createObjectURL(uploadedImg);
          setImageUrl(url);
        } catch (error) {
          console.error('Error creating object URL:', error);
        }
      };

      loadImage();
    }
  }, [uploadedImg]);
  const { user: authUser } = useAuth()
  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const showCroppedImage = async () => {
    try {
      if (!imageUrl) {
        console.error('Image URL is not available.');
        return;
      }
      const croppedBlob = await getCroppedImg(imageUrl, croppedAreaPixels, rotation, { horizontal: false, vertical: false }, cropShape);

      onShowResult(URL.createObjectURL(croppedBlob));

      if (croppedBlob) {
        const response = await uploadToCloudinary(croppedBlob, cropShape == 'circle' ? `business/${authUser.businessId}/user/${authUser._id}/profile` : `business/${authUser.businessId}/user/${authUser._id}/cover`);
        if (!response) return;
        setCropImage(response.url)
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleZoomChange = (e, newZoom) => setZoom(newZoom);
  const handleRotationChange = (e, newRotation) => setRotation(newRotation);

  return (
    <Modal show={true} onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Crop Image</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className={`${Styles.cropContainer} ${cropShape === 'circle' ? Styles.circleCrop : Styles.rectangle}`}>
          <Cropper
            image={imageUrl}
            crop={crop}
            rotation={rotation}
            zoom={zoom}
            aspect={aspectRatio}
            onCropChange={setCrop}
            onRotationChange={setRotation}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
          />
        </div>
        <div className={Styles.controls}>
          <div className={Styles.sliderContainer}>
            <Typography variant="overline" className={Styles.sliderLabel}>
              Zoom
            </Typography>
            <Slider
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-labelledby="Zoom"
              className={Styles.slider}
              onChange={handleZoomChange}
            />
          </div>
          <div className={Styles.sliderContainer}>
            <Typography variant="overline" className={Styles.sliderLabel}>
              Rotation
            </Typography>
            <Slider
              value={rotation}
              min={0}
              max={360}
              step={1}
              aria-labelledby="Rotation"
              className={Styles.slider}
              onChange={handleRotationChange}
            />
          </div>
          <Button
            onClick={showCroppedImage}
            className={Styles.cropButton}
            label='Save Changes'
          />
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CropperModal;
