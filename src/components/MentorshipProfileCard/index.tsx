import { useState } from 'react'
import EditMentorshipPreferences from '../EditMentorshipPreferences';
import { BsPencilSquare } from "react-icons/bs";
import RenderAvatar from '../common/RenderAvatar';
import professionalSkillsIcon from 'src/assets/icons/professional-skill.svg'
import globeIcon from 'src/assets/icons/globe.svg'
import cultureGroupIcon from 'src/assets/icons/culture-group.svg'
import Styles from './styles.module.scss'
import globalStyles from 'src/global.module.scss'
import MentorshipSkillsList from './MentorshipSkillsList';
import { useAuth } from 'src/hooks/useAuth';

interface IMentorshipProfileCard {
    page?: "mentorship" | "socialFeed"
}

const MentorshipProfileCard = ({ page = "mentorship" }: IMentorshipProfileCard) => {
    const [editMentorshipVisible, setEditMentorshipVisible] = useState(false);
  const { user } = useAuth();


    return (
        <div className={`${globalStyles.cardboxshadowqa} ${Styles.mentorshipCardMain}`}>
            <div className='dflexCenter gap-2 justify-content-between'>
                <h3 className='f24'>Mentorship {page === "mentorship" ? 'Profile' : ''}</h3>
                <span className='c-primary f24'>
                    <BsPencilSquare className='c-primary' onClick={() => setEditMentorshipVisible(true)} />
                </span>
            </div>

            {editMentorshipVisible && (
                <EditMentorshipPreferences
                    show={editMentorshipVisible}
                    setShow={setEditMentorshipVisible}
                    openToMentorship={true}
                />
            )}
            {
                page === "mentorship" ?
                    <div className={`${Styles.infoAndProfileMain} dflexCenter my-3`}>
                        <RenderAvatar name={`${user?.firstName} ${user?.lastName}`} image={user?.profilePicUrl} size='large' varaint='round' />
                        <div className={Styles.personInfo}>
                            <h3 className='f26 graphik-semibold text-capitalize'>{user?.firstName} {user?.lastName}</h3>
                            <p className='f16 graphik-reg c-gray'>{user?.position}</p>
                            {
                                user?.mentorship?.isOpenToMentorship ?
                                    <p className='f16 graphik-reg c-primary'> Open to Mentorship </p>
                                    : ''
                            }
                            {
                                !user?.mentorship?.isOpenToMentorship && user?.mentorship?.isLookingForMentorship ?
                                    <p className='f16 graphik-reg c-yellow'> Seeking Mentorship </p>
                                    : ''
                            }
                        </div>
                    </div>
                    : ''
            }
            <p className='graphik-reg f16 my-3'>
                {user?.bio}
            </p>
            <div className={Styles.skillsListMain}>
                <h3 className={`${Styles.headingMain} f18 graphik-semibold my-3`}>Professional Skills </h3>
                <MentorshipSkillsList optionsArr={user?.skills} icon={professionalSkillsIcon} />
            </div>
            <div className={Styles.skillsListMain}>
                <h3 className={`${Styles.headingMain} f18 graphik-semibold my-3`}>Life Experiences </h3>
                <MentorshipSkillsList optionsArr={user?.lifeExperience} icon={globeIcon} />
            </div>
            <div className={Styles.skillsListMain}>
                <h3 className={`${Styles.headingMain} f18 graphik-semibold my-3`}>Culture Groups </h3>
                <MentorshipSkillsList optionsArr={user?.cultureGroup} icon={cultureGroupIcon} />
            </div>
        </div>
    )
}

export default MentorshipProfileCard