import Styles from "./styles.module.scss";
import { FaLinkedin, FaInstagram, FaXTwitter, FaFacebook, FaTiktok, FaYoutube, FaPinterest } from "react-icons/fa6";
import { useState } from "react";
import EditChannelStrategyModal from "src/components/Modals/EditChannelStrategy";
import { FiEdit } from "react-icons/fi";
import { useSocialStrategy } from "src/hooks/form/useSocialStrategy";
import GlobalTooltip from "../GlobalTooltipComponent";

const ChannelStrategyCard = ({ data }: any) => {
    const [showEditModal, setShowEditModal] = useState(false);
    const { updateChannelStrategy, fetchConnectedSocialAccounts, store: {status} } = useSocialStrategy(null);

    const getPlatformIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case "linkedin":
                return <FaLinkedin style={{ color: '#0077B5' }} />;
            case "instagram":
                return <FaInstagram style={{ color: '#E4405F' }} />;
            case "facebook":
                return <FaFacebook style={{ color: '#1877F2' }} />;
            case "tiktok":
                return <FaTiktok style={{ color: '#000000' }} />;
            case "youtube":
                return <FaYoutube style={{ color: '#FF0000' }} />;
            case "pinterest":
                return <FaPinterest style={{ color: '#BD081C' }} />;
            case "x":
            case "twitter":
                return <FaXTwitter style={{ color: '#000000' }} />;
            case "threads":
                return <span style={{ color: '#000000', fontSize: '22px', fontWeight: 'bold' }}>@</span>;
            default:
                return null;
        }
    };

    const handleEditModal = () => {
        setShowEditModal(true)
    }

    // Get channel strategy data or provide default values
    const channelStrategy = data?.channelStrategy || {};
    const primaryAudience = channelStrategy.primaryAudience || 'Not set';
    const contentFocus = channelStrategy.contentFocus || channelStrategy.currentFocus || 'Not set';
    const postingFrequency = channelStrategy.postingFrequency || 'Not set';
    const primaryGoal = channelStrategy.primaryGoal || 'Not set';
    
    // Get platform display name
    const platformDisplayName = data?.displayName || data?.platform || 'Unknown Platform';
    
    // Handle channel strategy update
    const handleUpdateChannelStrategy = async (values) => {
        try {
            const body = {
                platformKey: data.platform,
                values: {
                    primaryAudience: values.primaryAudience,
                    currentFocus: values.contentFocus || values.currentFocus,
                    postingFrequency: values.postingFrequency,
                    primaryGoal: values.primaryGoal
                }
            };
            
            await updateChannelStrategy(body);
            fetchConnectedSocialAccounts();
            setShowEditModal(false);
        } catch (error) {
            console.error('Error updating channel strategy:', error);
        }
    };

    return (
        
        <div className={`${Styles.mainCard}`}>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center gap-2">
                    <div className="f22">{getPlatformIcon(data.platform)}</div>
                    <div className="f20">{platformDisplayName}</div>
                </div>
                <div>
                    <FiEdit onClick={() => handleEditModal()} className="c-primary f18 cursor-pointer" />
                </div>
            </div>

            <div className="">
                <div className="d-flex justify-content-between flex-wrap mb-1">
                    <div className={`${Styles.label}`}>Primary Audience:</div>
                    <GlobalTooltip text={primaryAudience} placement="top">
                        <div className={`${Styles.value} twoLineText`}>{primaryAudience}</div>
                    </GlobalTooltip>
                </div>
                <div className="d-flex justify-content-between flex-wrap mb-1">
                    <div className={`${Styles.label}`}>Content Focus:</div>
                    <GlobalTooltip text={contentFocus} placement="top">
                        <div className={`${Styles.value} twoLineText`}>{contentFocus}</div>
                    </GlobalTooltip>
                </div>
                <div className="d-flex justify-content-between flex-wrap mb-1">
                    <div className={`${Styles.label}`}>Posting Frequency:</div>
                    <GlobalTooltip text={postingFrequency} placement="top">
                        <div className={`${Styles.value} twoLineText`}>{postingFrequency}</div>
                    </GlobalTooltip>
                </div>
                <div className="d-flex justify-content-between flex-wrap">
                    <div className={`${Styles.label}`}>Primary Goal:</div>
                    <GlobalTooltip text={primaryGoal} placement="top">
                        <div className={`${Styles.value} twoLineText`}>{primaryGoal}</div>
                    </GlobalTooltip>
                </div>
            </div>
            
            <EditChannelStrategyModal
                opendia={showEditModal}
                setOpendia={setShowEditModal}
                handleClosedia={() => setShowEditModal(false)}
                icon={getPlatformIcon(data.platform)}
                platform={platformDisplayName}
                currentData={channelStrategy}
                onSave={handleUpdateChannelStrategy}
            />
        </div>
    );
};

export default ChannelStrategyCard;