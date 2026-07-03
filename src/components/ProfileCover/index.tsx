import { lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from 'react-router-dom';
import Button from "../../components/common/Button";
import PageSkeletonLoader from "src/components/SkeltonLoaders/PageSkeletonLoader";
import ProfileCount from "../../components/ProfileCount";
import Styles from "./styles.module.scss";
import { CommunityProfileBasicInfo } from "../CommunityProfileBasicInfo";
import { useCommunity } from "src/hooks/form/useCommunity";
import ProfileServices from "../../Services/profile.service";
import MediaSelector from "src/components/MediaSelector";
import CropperModal from "../CommunityProfileBasicInfo/CropperModal";
import getCroppedImg from "../CommunityProfileBasicInfo/cropImage";
import { toast } from "react-toastify";
import { LuPencil } from "react-icons/lu";
import { useAuth } from "src/hooks/useAuth";
import { GoCreditCard, GoGoal } from "react-icons/go";
import { SlLocationPin } from "react-icons/sl";
import { PiShareFatLight } from "react-icons/pi";
import { useMessages } from "src/hooks/form/useMessages";
import ShareModal from "../Modals/ShareProfileModal";
const SkeletonLoading = lazy(() => import("../SkeletonLoading"));
const coverImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/video5.png";

const ProfileCover = (props: { setIsLoading }) => {

  const { store: { profile }, isSelf, followUserProfile } = useCommunity(null)
  const navigate = useNavigate();
  const {getDirectChatIdUsingUserIds} = useMessages(null)
  // new code 
  const [showModal, setShowModal] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [cropImage, setCropImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [showShareModal, setShowShareModal] = useState(false);

  const [selectedCover, setSelectedCover] = useState(null)
  const coverPickerRef = useRef(null)
  const { user: authUser } = useAuth()

  const shareLink = `${window.location.origin}/community/profile/${profile._id}`;

  const handleSelectedCoverChange = (event) => {
    setSelectedCover(event.target.files[0]);
    handleShowModal()
  };

  useEffect(() => {
    if (selectedCover) {
      const getCroppedImageAsync = async () => {
        const croppedImageBlob = await getCroppedImg(selectedCover, crop, 1);
        if (croppedImageBlob instanceof Blob) {
          setCroppedImage(URL.createObjectURL(croppedImageBlob));
        } else {
          console.error("Unexpected error: Cropped image is not a Blob");
        }
      };
      getCroppedImageAsync();
    }
  }, [selectedCover, crop]);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleShowResult = (image) => {
    setCroppedImage(image);
    handleCloseModal();
  };

  useEffect(() => {
    if (cropImage) {
      ProfileServices.updateProfileByEmail(authUser?.email, {
        email: authUser?.email,
        coverPicUrl: cropImage
      })
      toast.success("Cover changed successfully")
    }
  }, [cropImage])

  const navigateToDirectChat = async (chatMateId: string) => {
    const getDirectChatData = await getDirectChatIdUsingUserIds({
      chatCreatorId: authUser?._id,
      chatRecipientId: chatMateId,
      businessId: authUser?.businessId,
    });
    if (!getDirectChatData) return
    navigate(`/messages/direct/${getDirectChatData.id}`, {
      state: {
        chatType: "direct-chat",
        to: chatMateId,
        isChatInfoAvailable: true,
        currentDirectChat: getDirectChatData,
      },
    });
  }
  const handleConfirm = () => {
    navigateToDirectChat(profile._id)
  }

  return (
    <SkeletonLoading
      loaded={Object.keys(profile).length !== 0 ? true : false}
      loader={<PageSkeletonLoader />}
    >
      <div className={Styles.coverMain}>
        <div className={Styles.coverImg}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={croppedImage || profile.coverPicUrl || coverImg} alt="cover" />
          {authUser._id == profile._id ?
            <Button
              icon={<LuPencil />}
              size="changeProfileBtn"
              onClick={() => coverPickerRef?.current?.click()}
            /> : <></>}
        </div>
        <div style={{ display: "none" }}>
          <MediaSelector
            handleRef={coverPickerRef}
            handleAttachedMediaChange={handleSelectedCoverChange}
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
              uploadedImg={selectedCover}
              setCropImage={setCropImage}
              cropImage={cropImage}
              cropShape="rectangle"
              aspectRatio={8 / 3}
            />
          )}
        </div>

        <div className={Styles.userInfoMain}>
          <CommunityProfileBasicInfo setIsLoading={props.setIsLoading} />
          <div style={{ width: "75%" }}>
            <div className={Styles.profileCounts}>
              <ProfileCount count={(profile as any)?.reward?.points || 0} text="Points Balance" variant="primary" />
              <ProfileCount count={(profile as any)?.reward?.pointsToSend || 0} text="Points to Award" variant="dark-primary" />
              <ProfileCount count={profile.totalFollowers} text="Followers" variant="secondary" onClick={() => navigate('/followers')} />
              <ProfileCount count={profile.totalFollowing} text="Following" variant="gray" onClick={() => navigate('/following')} />
            </div>
            <div className={Styles.profileActionBtns}>
              <Button
                label={(authUser?.business as any)?.industry || "NOT FOUND"}
                icon={<GoCreditCard />}
                variant="transparent"
                color="gray"
                size="sizeAuto"
                customClasses="profileBtn"
              />
              <Button
                label={(profile as any).location?.city.toUpperCase() || "NOT FOUND"}
                icon={<SlLocationPin />}
                variant="transparent"
                color="gray"
                size="sizeAuto"
                customClasses="profileBtn"
              />
              <Button
                label="SHARE"
                icon={<PiShareFatLight />}
                variant="transparent"
                color="gray"
                size="sizeAuto"
                customClasses="ActiveProfileBtn"
                onClick={() => setShowShareModal(true)}
              />
              <Button
                label="PERFORMANCE"
                icon={<GoGoal />}
                variant="transparent"
                color="gray"
                size="sizeAuto"
                customClasses="ActiveProfileBtn"
                onClick={() => navigate(`/performance-review/dashboard/${profile?._id}`)}
              />
              {isSelf() ? <Button
                label='Edit Profile'
                variant='filled'
                color='primary'
                iconLocation="before"
                size="medium"
                style={{ marginLeft: "auto", fontSize: '12px' }}
                onClick={() => navigate("/setting/")}
                customClasses="adjustTheWidthOfTheEditButton"
              /> :
              <>
                <Button
                  label='Message'
                  variant='filled'
                  color='primary'
                  iconLocation="before"
                  size="medium"
                  style={{ marginLeft: "auto", fontSize: '12px' }}
                  onClick={() => handleConfirm()}
                  customClasses="adjustTheWidthOfTheEditButton"
                />
                <Button
                  label={profile.isFollowed ? 'Unfollow' : 'Follow'}
                  variant='outlined'
                  color='primary'
                  onClick={() => followUserProfile(profile._id)}
                />
              </> 
              }
            </div>
          </div>
        </div>
        {showShareModal && (
          <ShareModal
            link={shareLink}
            onClose={() => setShowShareModal(false)}
          />
        )}
      </div>
    </SkeletonLoading>
  );
}

export default ProfileCover;
