import TooltipCustom from '../common/TooltipCustom';
import { Link, useNavigate } from 'react-router';
import Styles from './styles.module.scss';
import { useAuth } from 'src/hooks/useAuth';
import { checkpermissionFunction } from 'src/utils/checkpermissionFunction';
import { FaLock } from 'react-icons/fa';
import { useRobiAi } from 'src/hooks/useRobiAi';

const homeIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/homeIcon.svg";
const chessIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/chessIcon.svg";
const settingIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/settingIcon.svg";

const AppSidebarNavigation = () => {
    const { ThemeSettings, permission, user } = useAuth()
    const navigate = useNavigate()
    // Permission checking
    const checkStrategysPermission = checkpermissionFunction(permission, "cultureCheckEmployerFacing", user?.role_code) &&
        checkpermissionFunction(permission, "cultureCheck", user?.role_code) || checkpermissionFunction(permission, "cultureCheckCustomerFacing", user?.role_code) && checkpermissionFunction(permission, "cultureCheck", user?.role_code) ||
        checkpermissionFunction(permission, "personalCultureCheck", user?.role_code) && checkpermissionFunction(permission, "cultureCheck", user?.role_code) && !checkpermissionFunction(permission, "BCSAdmin", user?.role_code);

    const checkSettingsPermission = checkpermissionFunction(permission, 'settings', user?.role_code);
    function NavIcon({ iconSrc, label }) {
        return (
            <button className={Styles.navIcon}>
                <div className={Styles.navIconImage}>
                    <img src={iconSrc} alt={label} />
                </div>
            </button>
        );
    }
    function RobiGlowNav() {
        const navigate = useNavigate();
        const { permission, user } = useAuth();
        const { RobiConnection } = useRobiAi();
        const RobiGlowIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

        // Define permission modifier for Robi button
        const robiPermission = checkpermissionFunction(permission, 'robiAi', user?.role_code);

        // Hide the component if permission is "hide"
        if (robiPermission === 'hide') return null;

        return (
            <div
                className={`${ThemeSettings?.ai_detail?.name === "Booker" ? Styles.tuskenavcontainer : ''} ${Styles.robiNavContainer} ${RobiConnection ? Styles.robiToggleOn : ''} ${robiPermission === 'lock' ? Styles.robiDisabled : ''}`}
                onClick={() => {
                    if (robiPermission !== 'lock') {
                        navigate("/robi-ai");
                    }
                }}
            >
                <img
                    src={RobiGlowIcon}
                    alt="RobiGlow"
                    className={robiPermission === 'lock' ? Styles.robiDisabledIcon : ''}
                />
            </div>
        );
    }
    return (
        <nav
            className={`${Styles.navigation} ${Styles.navigationDesktop}`}
            style={{
                backgroundImage: `${ThemeSettings?.ai_detail?.name === "Booker" ? "linear-gradient(0deg, var(--secondary), var(--secondary))," : ""} url("https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sidebarImage.png")`,
                backgroundBlendMode: ThemeSettings?.ai_detail?.name === "Booker" ? "color, normal" : "normal",
            }}
        >
            <TooltipCustom
                content="Home"
                icon={
                    <Link to="/" className={Styles.homeLink}>
                        <NavIcon iconSrc={homeIcon} label="Home" />
                    </Link>
                }
                customClass=""
                key="Home-ToolTip"
            />
            <TooltipCustom
                content={`${ThemeSettings?.ai_detail?.name || 'Robi'}`}
                icon={<div className={`${Styles.robiMainWrapper} ${Styles.navIcon}`}><div className={Styles.robiWrapper}><RobiGlowNav /></div></div>}
                customClass=""
                key="Robi-ToolTip"
            />
            <TooltipCustom
                content={checkStrategysPermission === "show" ? "Strategy" : "Upgrade to get access"}
                icon={
                    <Link to={checkStrategysPermission === "show" ? "/brand-culture-strategy" : "#"}
                        onClick={(e) => {
                            if (checkStrategysPermission !== "show") {
                                e.preventDefault();
                            } else {
                                navigate("/brand-culture-strategy");
                            }
                        }}
                        style={{
                            pointerEvents: checkStrategysPermission === "show" ? "auto" : "none",
                            opacity: checkStrategysPermission === "show" ? 1 : 0.7,
                            cursor: checkStrategysPermission === "show" ? "pointer" : "not-allowed",
                        }}
                        className={Styles.strategyLink}
                    >
                        {checkStrategysPermission !== "show" && (
                            <FaLock className={Styles.permissionLockIcon} />
                        )}
                        <NavIcon iconSrc={chessIcon} label="Strategy" />
                    </Link>
                }
                customClass={`${checkStrategysPermission === "show" ? " " : "cultureditbtn lockGlobalBtn"}`}
                key="Strategy-ToolTip"
            />
            <TooltipCustom
                content={checkSettingsPermission === "show" ? "Settings" : "Upgrade to get access"}
                icon={
                    <Link to={checkSettingsPermission === "show" ? "/setting" : "#"}
                        onClick={(e) => {
                            if (checkSettingsPermission !== "show") {
                                e.preventDefault();
                            } else {
                                navigate("/settings");
                            }
                        }}
                        style={{
                            pointerEvents: checkSettingsPermission === "show" ? "auto" : "none",
                            opacity: checkSettingsPermission === "show" ? 1 : 0.7,
                            cursor: checkSettingsPermission === "show" ? "pointer" : "not-allowed",
                        }}
                        className={Styles.settingsLink}
                    >
                        {checkSettingsPermission !== "show" && (
                            <FaLock className={Styles.permissionLockIcon} />
                        )}
                        <NavIcon iconSrc={settingIcon} label="Settings" />
                    </Link>
                }
                customClass={`${checkSettingsPermission === "show" ? " " : "cultureditbtn lockGlobalBtn"}`}
                key="Settings-ToolTip"
            />
        </nav>
    )
}

export default AppSidebarNavigation