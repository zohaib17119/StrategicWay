import { Col, Row } from 'react-bootstrap';
import Styles from './styles.module.scss';
import global from 'src/global.module.scss';
import Heading from '../common/Heading';
import { useNavigate } from 'react-router-dom';
import RenderAvatar from '../common/RenderAvatar';
import { useCommunity } from "src/hooks/form/useCommunity";
import { useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';
const defaultBgImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/video5.png"


interface IProfileCardProps {
    profileCoverImage: string;
    profileImage: string;
    name: string;
    designation: string;
    mentorshipStatus: string;
    profileViews: number;
    pointsToRedeem: number;
    pointsToAward: number;
}

const ProfileCard = ({ profileCoverImage, profileImage, name, designation, mentorshipStatus, profileViews, pointsToRedeem, pointsToAward }: IProfileCardProps) => {
    const navigate = useNavigate();
    const { store: { profile }, isSelf } = useCommunity(null);
    const { permission, user, } = useAuth();

    return (
        <Row>
            <Col>
                <div className={`${Styles.profileCardMain} p-0 ${global.cardboxshadowqa}`}>
                    <div className={`${Styles.profileCardImg}`} onClick={() => navigate("/community")}>
                        <img fetchPriority="high" decoding="async"loading="lazy" src={profileCoverImage || defaultBgImg} alt="profile cover" />
                        <div className={`${Styles.profileImgCircle}`}>
                            {/* <img fetchPriority="high" decoding="async"loading="lazy" src={profileImage} alt="profile image" /> */}
                            <RenderAvatar
                                image={profileImage || profile.profilePicUrl}
                                name={profile.firstName + " " + profile.lastName}
                                varaint="round"
                                size="small"
                            />
                        </div>
                    </div>
                    <div className={`${Styles.profileHeading} mt-5`} onClick={() => navigate("/community")}>
                        <Heading label={name} />
                        <p className={`${Styles.designation}`}>
                            {designation}
                        </p>
                        <p className={`${Styles.status}`}>
                            {mentorshipStatus}
                        </p>
                    </div>
                    <div className={`${Styles.profileDataContent} pt-0 p-4`}>
                        <div className={`${Styles.profileData} ${Styles.profileViewData}`}>
                            <p>Profile Views</p>
                            <p><span>{profileViews}</span></p>
                        </div>
                        {permission["rewardsAdmin"] ? <div className={`${Styles.profileData}`}>
                            <p>Points</p>
                            <p><span>{pointsToRedeem}</span></p>
                        </div> : <><div className={`${Styles.profileData}`}>
                            <p>Points to Redeem</p>
                            <p><span>{pointsToRedeem}</span></p>
                        </div>
                            <div className={`${Styles.profileData}`}>
                                <p>Points to Award</p>
                                <p><span>{pointsToAward}</span></p>
                            </div></>}
                    </div>
                </div>
            </Col>
        </Row>
    );
}

export default ProfileCard;
