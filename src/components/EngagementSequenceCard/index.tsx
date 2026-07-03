import Styles from './styles.module.scss'
import RenderAvatar from 'src/components/common/RenderAvatar'
import moment from 'moment'
import { RxCross2, RxPause } from 'react-icons/rx'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from 'src/hooks/useAuth';
import CommonModal from '../Modals/CommonModal';
import DeleteModalComponent from "src/components/common/DeleteModal/DeleteModal";
import ArchiveModalComponent from '../ArchiveModalComponent';
import { IoPlayOutline } from 'react-icons/io5';
const userPlaceholder = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2";

interface ITaskCard {
    id: string
    sequenceName: string
    sequenceDescription: any
    createdAt: string
    status: string
    contacts: any,
    HandleStatusChange: any
    HandleSequenceDelete: any
}

const EngagementSequenceCard = ({ id, sequenceName, sequenceDescription, createdAt, status, contacts, HandleStatusChange, HandleSequenceDelete, ...el }: ITaskCard) => {
    const navigate = useNavigate()
    const [imageStatus, setImageStatus] = useState<Record<number, boolean>>({});
    const { permission, user } = useAuth();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [pendingDeleteData, setPendingDeleteData] = useState(null);
    const [pendingStatusData, setPendingStatusData] = useState(null);

    useEffect(() => {
        const validateImages = async () => {
            const newImageStatus: Record<number, boolean> = {};

            for (let index = 0; index < contacts?.length || 0; index++) {
                const profilePicUrl = contacts[index]?.contact?.profilePicUrl;

                if (!profilePicUrl) {
                    newImageStatus[index] = false;
                    continue;
                }

                newImageStatus[index] = await new Promise((resolve) => {
                    const img = new Image();
                    img.src = profilePicUrl;
                    img.onload = () => resolve(true);
                    img.onerror = () => resolve(false);
                });
            }

            setImageStatus(newImageStatus);
        };

        validateImages();
    }, [contacts]);

    const handleDeleteClick = (e, data) => {
        e.stopPropagation();
        setPendingDeleteData({ event: e, data: data });
        setShowDeleteModal(true);
    }

    const handleStatusClick = (e) => {
        e.stopPropagation();
        setPendingStatusData({ event: e, data: el, status: status });
        setShowStatusModal(true);
    }

    const confirmDelete = () => {
        if (pendingDeleteData) {
            HandleSequenceDelete(pendingDeleteData.event, pendingDeleteData.data);
            setShowDeleteModal(false);
            setPendingDeleteData(null);
        }
    }

    const confirmStatusChange = () => {
        if (pendingStatusData) {
            HandleStatusChange(pendingStatusData.event, { ...pendingStatusData.data, status: pendingStatusData.status });
            setShowStatusModal(false);
            setPendingStatusData(null);
        }
    }

    const handleCardClick = () => {
        if (!showDeleteModal && !showStatusModal) {
            navigate(`/sequence/edit-sequence?id=${id}`);
        }
    }

    return (
    <>
        <div className={`${status === 'PAUSED' ? Styles.taskPaused : status === 'COMPLETED' ? Styles.taskCard : Styles.taskCard }`} onClick={handleCardClick}>
            <div>
                <div className={`${Styles.SequenceStatus} ${status === 'PAUSED' ? 'c-gray' : status === 'COMPLETED' ? '' : '' }`}>{status}</div>
                <div className={Styles.SequenceName}>{sequenceName}</div>
                <div className={Styles.SequenceDescription}>
                    {Array.isArray(sequenceDescription) && sequenceDescription?.filter(Boolean)?.length > 0
                        ? [...new Set(sequenceDescription?.filter(Boolean))]?.join(", ")
                        : "No Contacts Or Companies"}
                </div>

                <div className="flex-wrap d-flex align-items-center">
                    <div className="flex-wrap d-flex align-items-center">
                        {contacts?.map((el, index) => {
                            if (!el?.contact) return ""
                            const { profilePicUrl } = el?.contact;
                            const isImageValid = imageStatus[index] ?? true;
                            return (
                                <div key={index}>
                                    <RenderAvatar
                                        image={isImageValid && profilePicUrl ? profilePicUrl : userPlaceholder}
                                        size="x-small"
                                        varaint="round"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div className="d-flex flex-column align-items-end">
                <div className="d-flex gap-3 mb-2">
                    {permission["sequencesAdmin"] ?
                        <>
                            <div className={Styles.PauseIcon} onClick={handleStatusClick}>
                                {status === "PAUSED" || status === "COMPLETED" ? <IoPlayOutline size={20} /> : <RxPause size={20} />}
                            </div>
                            <div className={Styles.CrossIcon} onClick={(e) => handleDeleteClick(e, el)}>
                                <RxCross2 />
                            </div>
                        </>
                        : null}
                </div>
                <div className={Styles.SequenceTime}>{createdAt ? moment(createdAt)?.format("MMM D, YYYY") : null}</div>
            </div>
        </div>
            
        <CommonModal
            show={showDeleteModal}
            setShow={setShowDeleteModal}
            Component={<DeleteModalComponent setShow={setShowDeleteModal} onSubmit={confirmDelete} deleteValueKey="Sequence" deleteValueTitle={sequenceName} />}
        />
        
        <CommonModal
            setShow={setShowStatusModal}
            show={showStatusModal}
            Component={
                <ArchiveModalComponent
                    buttonText={status==="PAUSED" || status==="COMPLETED" ? "Resume Sequence" : "Pause Sequence"} 
                    seqStatus={status==="PAUSED" || status==="COMPLETED" ? "resumimg" : "pausing"}
                    setShow={setShowStatusModal} 
                    title={sequenceName} 
                    onSubmit={confirmStatusChange} 
                />
            }
        />
    </>
    )
}
export default EngagementSequenceCard