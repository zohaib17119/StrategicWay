import { useState, useEffect } from "react";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import RenderAvatar from "../common/RenderAvatar";
import Styles from "./styles.module.scss";
import { FileStorage } from "src/Services/FileStorage.service"
import { Dropdown } from "react-bootstrap";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
const profileimage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/profileImage.png"

import moment from "moment";
interface ISpaceCard {
  id?: string;
  spaceImage?: string;
  lastMessage?: string;
  spaceTitle?: string;
  onClick?: Function;
  startDate?: Date;
  participants?: string[];
  businessId?: string;
  description?: string;
}

const SpaceCard = ({ id, spaceImage, spaceTitle, lastMessage, onClick, participants, businessId, startDate, description }: ISpaceCard) => {
  const { getUnReadMessages } = useInboxChat();
  const [unReadMessageCount, setUnReadMessageCount] = useState(0);
  const [unReadMessageCountNavigate, setUnReadMessageCountNavigate] = useState(0);

  const getUnReadMessageCount = async () => {
    const unReadMessagesCount = await getUnReadMessages(id);
    setUnReadMessageCount(unReadMessagesCount?.length);
    setUnReadMessageCountNavigate(unReadMessagesCount?.length);
  };

  useEffect(() => {
    getUnReadMessageCount();
  }, [lastMessage]);

  const handleRemainingParticipantsCount = (participants) => {
    const remainingParticipants = participants.slice(4)
    return `+${remainingParticipants.length}` || "0"
  }

  const handleDeleteModal = () => {
  }

  const handleEditModal = () => {
  }
  return (
    <div className={Styles.SubspaceCardMainWrapper} onClick={(e) => onClick(e, unReadMessageCountNavigate)}>
      <RenderAvatar image={spaceImage} name={spaceTitle} size="large" />
      <div className="d-flex justify-content-between w-100">
        <div>
          <div className={Styles.SubspaceHeading}>SUBSPACE</div>
          <div className={Styles.SubspaceName}>{spaceTitle}</div>
          <div className={Styles.SubspaceDescription}>{description}</div>
          <div className="flex-wrap d-flex align-items-center">
            {participants?.slice(0, 4)?.map((participantId) => {
              const userImage = FileStorage?.userProfileGet(businessId, participantId);
              return (
                <RenderAvatar
                  key={participantId}
                  image={userImage ?? profileimage}
                  name={spaceTitle}
                  varaint="round"
                  size="xx-small"
                />
              );
            })}
            {participants.length > 4 && (
              <span>{handleRemainingParticipantsCount(participants)}</span>
            )}
          </div>
        </div>
        <div className="d-flex flex-column align-items-end">
          <div className="mb-2">
            <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
              <Dropdown.Toggle className={Styles.dotIcon}>
                <HiOutlineDotsHorizontal />
              </Dropdown.Toggle>
              <Dropdown.Menu className={Styles.dropdownMenu}>
                <Dropdown.Item onClick={() => handleEditModal()}>
                  Edit Workspace
                </Dropdown.Item>
                <Dropdown.Item onClick={() => handleDeleteModal()} >
                  Delete Workspace
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div className={Styles.SubspaceTime}>{startDate ? moment(startDate)?.format("MMM D, YYYY") : null}</div>
        </div>
      </div>
    </div>
  );
};

export default SpaceCard;