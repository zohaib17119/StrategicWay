import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Enabling Partners Through stretegic
// Layout: Pie chart on LEFT, 4 info boxes on RIGHT
// (was showing chart on wrong side or broken)

const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/enabling.png"

const EnablingPartnersME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.EnablingPartnersME_Layout}`}>
                {/* LEFT: Pie chart */}
                <div className={Styles.EnablingLeft}>
                    <p className={Styles.EnablingChartTitle}>Potential Partner Types by Strategic Value</p>
                    <img fetchPriority="high" decoding="async" src={who} alt="Partner pie chart" />
                </div>
                {/* RIGHT: 4 info boxes */}
                <div className={Styles.EnablingRight}>
                    <div className={Styles.EnablingBox}>
                        <h3>Partner Profile:</h3>
                        <h4><TooltipCustom content={Variables?.Partner_Profile} icon={<span>{Variables?.Partner_Profile}</span>} /></h4>
                    </div>
                    <div className={Styles.EnablingBox}>
                        <h3>Engagement Flow:</h3>
                        <h4><TooltipCustom content={Variables?.Engagement_Flow} icon={<span>{Variables?.Engagement_Flow}</span>} /></h4>
                    </div>
                    <div className={Styles.EnablingBox}>
                        <h3>Strategic Role:</h3>
                        <h4><TooltipCustom content={Variables?.Strategic_Role} icon={<span>{Variables?.Strategic_Role}</span>} /></h4>
                    </div>
                    <div className={Styles.EnablingBox}>
                        <h3>Tracking Cadence:</h3>
                        <h4><TooltipCustom content={Variables?.Tracking_Cadence} icon={<span>{Variables?.Tracking_Cadence}</span>} /></h4>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default EnablingPartnersME;