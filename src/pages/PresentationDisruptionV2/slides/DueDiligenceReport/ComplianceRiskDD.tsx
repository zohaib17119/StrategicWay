import Styles from "./styles.module.scss"
const review = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/facilityimpact.png"
const brand = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/regulatorygaps.png"
const version = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cleanupremediation.png"
const forwardrisk = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/forwardrisk.png"

const ComplianceRiskDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.StrategicMaterialityDD} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'16/6'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={review} alt="review" style={{borderRadius:'10cqw',overflow:'hidden'}} />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Facility Impact</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Site_Specific_Environmental_Risk}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={brand} alt="brand" style={{borderRadius:'10cqw',overflow:'hidden'}} />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Regulatory Gaps</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Non_Compliance_Or_Pending_Issues}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={version} alt="version" style={{borderRadius:'10cqw',overflow:'hidden'}} />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Cleanup/Remediation</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Environmental_Liability_Or_Fines}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={forwardrisk} alt="forwardrisk" style={{borderRadius:'10cqw',overflow:'hidden'}} />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Forward Risk</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Expected_Regulatory_Shift}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default ComplianceRiskDD;