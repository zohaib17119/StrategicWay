import Styles from "./styles.module.scss"
const review = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/environmentalpolicies.png"
const brand = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/socialequity.png"
const version = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/governancestructures.png"

const EnvironmentalSocialDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.StrategicMaterialityDD} ${Styles.EnvironmentalSocialDD} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{border:'0.3cqw solid black'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={review} alt="review" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Environmental Impact:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Carbon_Emissions_Energy_Or_Sourcing_Policy}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{border:'0.3cqw solid #1e70a0'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={brand} alt="brand" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>Social Impact:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Workforce_Diversity_Or_Community_Engagement}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{border:'0.3cqw solid var(--primary)'}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={version} alt="version" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Governance Quality:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Board_Composition_Ethics_Policies}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapFull} w-100`}>
                    <div className={`${Styles.ChildBox} w-100`}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>ESG Risks: </h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Reputational_Or_Compliance_Exposure}</li>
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
export default EnvironmentalSocialDD;