import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Compliance & Legal Alignment
// Layout: 4 clean horizontal rows on LEFT (label left + content right), chart on RIGHT
const complience = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/complience.png"

const ComplianceAlignmentME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.ComplianceME_Layout}`}>
                {/* LEFT: 4 clean rows */}
                <div className={Styles.ComplianceLeft}>
                    <div className={Styles.ComplianceRow}>
                        <div className={Styles.ComplianceLabel}>
                            <span>Check Requirement</span>
                        </div>
                        <div className={Styles.ComplianceContent}>
                            <ul><li><TooltipCustom content={Variables?.Check_Requirement} icon={<span>{Variables?.Check_Requirement}</span>} /></li></ul>
                        </div>
                    </div>
                    <div className={Styles.ComplianceRow}>
                        <div className={Styles.ComplianceLabel}>
                            <span>Assigned Reviewer</span>
                        </div>
                        <div className={Styles.ComplianceContent}>
                            <ul><li><TooltipCustom content={Variables?.Assigned_Reviewer} icon={<span>{Variables?.Assigned_Reviewer}</span>} /></li></ul>
                        </div>
                    </div>
                    <div className={Styles.ComplianceRow}>
                        <div className={Styles.ComplianceLabel}>
                            <span>Review Schedule</span>
                        </div>
                        <div className={Styles.ComplianceContent}>
                            <ul><li><TooltipCustom content={Variables?.Review_Schedule} icon={<span>{Variables?.Review_Schedule}</span>} /></li></ul>
                        </div>
                    </div>
                    <div className={Styles.ComplianceRow}>
                        <div className={Styles.ComplianceLabel}>
                            <span>Escalation Path</span>
                        </div>
                        <div className={Styles.ComplianceContent}>
                            <ul><li><TooltipCustom content={Variables?.Escalation_Path} icon={<span>{Variables?.Escalation_Path}</span>} /></li></ul>
                        </div>
                    </div>
                </div>
                {/* RIGHT: chart */}
                <div className={Styles.ComplianceRight}>
                    <img fetchPriority="high" decoding="async" src={complience} alt="compliance chart" />
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default ComplianceAlignmentME;