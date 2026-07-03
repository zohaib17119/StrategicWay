import Styles from './styles.module.scss';
import global from 'src/global.module.scss';
import Heading from '../common/Heading';
import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from "src/hooks/useAuth";
import { useState } from 'react';
import CommonModal from '../Modals/CommonModal';
import ResourceGrpDelModal from '../ResourceGrpDelModal/indext';
import { useResourceGroup } from 'src/hooks/form/useResourceGroup';
interface IResourceInfoCard {
    resourceImg?: string,
    groupInfo?: any
    varient?: string,
}

const ResourceInfoCard = ({ resourceImg, varient, groupInfo }: IResourceInfoCard) => {
    const [showDeletetModal, setShowDeletetModal] = useState(false);
    const navigate = useNavigate()
  const { user } = useAuth();

    const { leaveGroup, joinGroup, store: { members } } = useResourceGroup()







    const onDelete = () => {
        setShowDeletetModal(true)
    };
    return (
        <>
            <div className={`${global.cardboxshadowqa} ${Styles.resourceInfoCardMain} ${Styles[varient]}`}>
                <div className={Styles.resourceImg} >
                    <img fetchPriority="high" decoding="async"loading="lazy" src={groupInfo?.icon} alt="Resource Image" />
                </div>
                <div className={Styles.resourceDiscription}>
                    <Heading label={groupInfo?.name} variant='heading4' className='graphik-semibold f20' />
                    <p>{groupInfo?.description}
                    </p>
                </div>
                <div className={`d-flex align-items-center mb-4`}>
                    <div className={Styles.reosurceMember}>
                        <h5>{members?.length > 100 ? "100+" : members?.length}</h5>
                    </div>
                    <Heading label="Members" variant='heading5' />
                </div>
                <hr />
                <div className={`${Styles.leaveGroupBtn}`}>
                    {members?.find((a) => a?._id == user?._id) ?
                        <Button label='Leave the Group' onClick={() => leaveGroup()} />
                        :
                        (
                            <>
                                <Button label='Join the Group' onClick={() => joinGroup(null)} />
                            </>
                        )
                    }
                    {varient == "large" ? (
                        <>
                            <Button label='Edit Group' onClick={() => navigate(`/create-resource-group/${groupInfo?._id}`)} />
                            <Button label='Delete Group'
                                onClick={onDelete}
                            />
                        </>
                    ) : null
                    }

                </div>
                <CommonModal
                    show={showDeletetModal}
                    setShow={(e) => setShowDeletetModal(e)}
                    Component={
                        <ResourceGrpDelModal
                            onHide={() => setShowDeletetModal(false)}
                            departmentId="id"
                        />
                    }
                />
            </div>
        </>
    )
}

export default ResourceInfoCard;