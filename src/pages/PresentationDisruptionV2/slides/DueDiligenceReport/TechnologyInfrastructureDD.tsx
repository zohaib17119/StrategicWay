import Styles from "./styles.module.scss"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/topcustomer.png"
const cost = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/customerchurn.png"
const margin = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/newlogo.png"
const time = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/riskrating.png"

const TechnologyInfrastructureDD = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.UnlockingSuccessSB} ${Styles.CustomerBaseDD} ${Styles.TechnologyInfrastructureDD} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Core Systems Inventory:</h3>
                            <ul>
                                <li>{Variables?.ERP_CRM_Data_Platforms}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`} style={{borderColor:'var(--primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Scalability Assessment:</h3>
                            <ul>
                                <li>{Variables?.System_Age_and_Integration_Readiness}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`} style={{borderColor:'var(--dark-primary)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Security Risks:</h3>
                            <ul>
                                <li>{Variables?.Data_Privacy_Compliance_Or_Breach_History}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Tech Debt Exposure:</h3>
                            <ul>
                                <li>{Variables?.Legacy_Issues_Or_Upgrade_Requirements}</li>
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
export default TechnologyInfrastructureDD;