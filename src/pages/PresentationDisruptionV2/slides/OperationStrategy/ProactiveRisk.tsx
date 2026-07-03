import Styles from "./styles.module.scss"

const ProactiveRisk = ({Variables}) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BulletContainerMB}`}>     
                <div>
                    <ul className="mb-1">
                        <li><b> Key Risk Areas:</b> {Variables?.RegulatoryRisks}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Compliance Protocols Automated:</b> {Variables?.ComplianceProtocols}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Preventive Actions:</b> {Variables?.RobiRiskPrevention}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Audit & Oversight:</b> {Variables?.AuditVisibilityTools}</li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b> Real-Time Notifications:</b> {Variables?.RealTimeAlerts}</li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ProactiveRisk;