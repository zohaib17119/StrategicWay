import Styles from './styles.module.scss'
import RenderAvatar from 'src/components/common/RenderAvatar'
import moment from 'moment'
import { RxCross2, RxPause, RxTriangleRight } from 'react-icons/rx'
import { useEffect, useState } from 'react';
const userPlaceholder = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2";

interface ITaskCard {
    id: string
    sequenceName: string
    sequenceDescription: any
    createdAt: string
    status: string
    contacts: any,
    HandleStatusChange?: any
    HandleSequenceDelete?: any
    HandleSubmit?: any
}

const EngagementSequenceCardForModal = ({ id, sequenceName, sequenceDescription, createdAt, status, contacts, HandleStatusChange, HandleSequenceDelete, HandleSubmit, ...el }: ITaskCard) => {
    const [imageStatus, setImageStatus] = useState<Record<number, boolean>>({});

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

    return (
        <div className={`${Styles.taskCard}`} onClick={() => HandleSubmit(id)} >
            <div>
                <div className={Styles.SequenceStatus}>{status}</div>
                <div className={Styles.SequenceName}>{sequenceName}</div>
                <div className={Styles.SequenceDescription}>{sequenceDescription?.map((el) => el + ",")}</div>
                <div className="flex-wrap d-flex align-items-center">
                    {contacts?.map((el, index) => {
                        const profilePicUrl = el?.contact?.profilePicUrl;
                        const isImageValid = imageStatus[index] ?? true;
                        return (
                            <RenderAvatar
                                key={index}
                                image={isImageValid && profilePicUrl ? profilePicUrl : userPlaceholder}
                                size='x-small'
                                varaint='round'
                            />
                        )
                    })}
                </div>
            </div>
            <div className="d-flex flex-column align-items-end">
                <div className="d-flex gap-3 mb-2">
                    <div className={Styles.PauseIcon} onClick={(e) => HandleStatusChange(e, { ...el, status })}>
                        {status === "PAUSED" || status === "COMPLETED" ? <RxTriangleRight size={20} /> : <RxPause size={20} />}
                    </div>
                    <div className={Styles.CrossIcon} onClick={(e) => HandleSequenceDelete(e, el)}> <RxCross2 /></div>
                </div>
                <div className={Styles.SequenceTime}>{createdAt ? moment(createdAt)?.format("MMM D, YYYY") : null}</div>
            </div>
        </div>
    )
}
export default EngagementSequenceCardForModal