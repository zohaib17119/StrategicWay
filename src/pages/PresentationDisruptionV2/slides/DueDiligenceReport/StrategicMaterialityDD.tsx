import Styles from "./styles.module.scss"
const review = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/environmentalpolicies.png"
const brand = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/socialequity.png"
const version = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/governancestructures.png"

const StrategicMaterialityDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.StrategicMaterialityDD} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid black'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={review} alt="review" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Environmental Policies</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Emission_Controls_Or_Supply_Sustainability}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid #1e70a0'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={brand} alt="brand" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>Social Equity</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Workplace_Inclusion_And_Community_Impact}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox} style={{ backgroundColor:'var(--white)',border:'0.2cqw solid var(--primary)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={version} alt="version" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Governance Structures</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Board_Oversight_Risk_Monitoring}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapFull} w-100`}>
                    <div className={`${Styles.ChildBox} w-100`}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Materiality Risks</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Litigation_Compliance_Reputation_Exposure}</li>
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
export default StrategicMaterialityDD;