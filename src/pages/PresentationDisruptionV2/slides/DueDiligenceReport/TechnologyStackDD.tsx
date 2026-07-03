import Styles from "./styles.module.scss"
const core = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/coresystems.png"
const securityprotocols = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/securityprotocols.png"
const dataarchitecture = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/dataarchitecture.png"
const scalabilityrisks = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/scalabilityrisks.png"

const TechnologyStackDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.AppendixAndReferenceCM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <img style={{width:'5cqw'}} src={core} alt="core" />
                                    <ul>
                                        <li>Core Systems: {Variables?.ERP_CRM_And_Cloud_Assets}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <img style={{width:'5cqw'}} src={securityprotocols} alt="securityprotocols" />
                                    <ul>
                                        <li>Security Protocols:  {Variables?.Cybersecurity_Standards_Compliance}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <img style={{width:'5cqw'}} src={dataarchitecture} alt="dataarchitecture" />
                                    <ul>
                                        <li>Data Architecture: {Variables?.Data_Storage_Structures_And_Access_Rights}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <img style={{width:'5cqw'}} src={scalabilityrisks} alt="scalabilityrisks" />
                                    <ul>
                                        <li> Scalability Risks: {Variables?.Infrastructure_Limitations}</li>
                                    </ul>
                                </div>
                            </div>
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
export default TechnologyStackDD