import { lazy, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from 'src/components/common/Button'
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import { useAuth } from "src/hooks/useAuth";
import { useProfile } from "src/hooks/form/useProfile";
import { FiUpload } from "react-icons/fi";
import uploadToCloudinary from "src/utils/cloudinary"
import Styles from "./styles.module.scss";
import { FileStorage } from "src/Services/FileStorage.service"
interface IUserProfilePicModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
}

const UserProfilePicModal = ({
  show,
  setShow,
  handleClick,
}: IUserProfilePicModal) => {

    const { permission, user } = useAuth();
  const { updateProfilePic } = useProfile(null);

  const [selecetdPic, setSelectedPic] = useState(null)

  const handleClose = () => {
    setShow(false);
  };

  const onSubmit = (event: any) => {
    event.preventDefault();

    handleClick();
    handleClose();
  };

  const onChange = async (e: any) => {
    if (e.target.files[0].name) {
      setSelectedPic(e.target.files[0])
    }
  }
  const resetProfile = async () => {
    const response = await FileStorage.userProfileDelete(
      user.businessId,
      user._id
    )
    updateProfilePic({
      profilePicUrl: ''
    })
  }



  const onSave = async () => {
    if (selecetdPic.name) {
      const response = await FileStorage.userProfileUpload(
        selecetdPic,
        user.businessId,
        user._id
      )
      if (!response) return
      updateProfilePic({
        profilePicUrl: response[0]?.url
      })
    }
  }


  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header closeButton>
      </Modal.Header>
      <Modal.Body onSubmit={onSubmit}>

        <section className={Styles.BackgroundOfProfilePic}>
          <div className={Styles.userProfilePic}>
            <RenderAvatar
              image={selecetdPic?.name ? URL?.createObjectURL(selecetdPic) : user?.profilePicUrl}
              name={`${user?.firstName} ${user?.lastName}`}
              varaint="round"
              size="large"
              customClass="userPic"
            />
          </div>
          <label htmlFor="profileChange">
            <input
              type="file" id="profileChange" className="hidden-inp"
              onChange={onChange}
              accept="image/*"
            />
            <span><FiUpload /></span>
          </label>
        </section>

        <section
          className={`${Styles.DelectProfileText} my-3`}
        >
          <h5 onClick={resetProfile}>Reset Profile Picture</h5>
        </section>

        <form>
          <div className={Styles.uploadPostBtn}>
            <Button
              label="Save Changes"
              type="button"
              customClasses={`${Styles.postBtn}`}
              onClick={onSave}
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default UserProfilePicModal;
