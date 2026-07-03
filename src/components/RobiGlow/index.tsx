import styles from './styles.module.scss';
import { useRobiAi } from 'src/hooks/useRobiAi';
import TooltipCustom from '../common/TooltipCustom';
import { FaLock } from 'react-icons/fa6';
import IconButton from '../common/IconButton';
import { checkpermissionFunction } from 'src/utils/checkpermissionFunction';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'src/hooks/useAuth';

const RobiGlowIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png"
const RobiGlow = () => {
    const navigate = useNavigate()
    const { RobiConnection } = useRobiAi()
    const { permission, user, } = useAuth();


    // Define permission modifier for Robi button
    const robiPermission = checkpermissionFunction(permission, 'robiAi', user?.role_code);

    // Hide the component if permission is "hide"
    if (robiPermission === 'hide') return null;

    return (
        <ul className='my-3'>
            {robiPermission === 'lock' ? (
                <li id="cursor-not-allowed" className={`${styles.robiglow} ${styles.disabled}`}>
                    <img
                        src={RobiGlowIcon}
                        alt=""
                        id="logo"
                        className={styles.disabledIcon}
                    />
                    <IconButton
                        icon={<FaLock className={`${styles.sideBarLockIcon} mx-2 f15 c-gray`} />}
                        content="Upgrade to get access"
                        customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                        tooltipPlacement="auto"
                    />
                </li>
            ) : (
                <TooltipCustom
                    content={"Robi"}
                    icon={
                        <li className={`${styles.robiglow} ${RobiConnection ? styles.ToggleOn : ""}`}
                            onClick={() => navigate("/robi-ai")}
                        >
                            <img
                                src={RobiGlowIcon}
                                alt=""
                                id="logo"
                            />
                        </li>
                    }
                    customClass={""}
                    key="Robi-ToolTip"
                />
            )}
        </ul>
    )
}

export default RobiGlow;