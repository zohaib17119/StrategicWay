import Styles from "./styles.module.scss"
const review = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/environmentalimpacts.png"
const brand = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/socialmatrics.png"
const version = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/governance.png"

const NonFinancialDD = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.StrategicMaterialityDD} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} rounded-0 pt-0`} style={{ backgroundColor:'var(--white)'}}>
                        <div className={`${Styles.ChildBoximg} position-static`} >
                            <img fetchPriority="high" decoding="async"src={review} alt="review" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Environmental Impact:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Carbon_Footprint_Or_Waste_Management}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} rounded-0 pt-0`} style={{ backgroundColor:'var(--white)',borderLeft:'0.1cqw solid var(--gray)'}}>
                        <div className={`${Styles.ChildBoximg} position-static`} >
                            <img fetchPriority="high" decoding="async"src={brand} alt="brand" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'#1e70a0'}}>Social Metrics:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Diversity_Equity_And_Employee_Sentiment}</li>
                            </ul>
                        </div>

                    </div>
                    <div className={`${Styles.ChildBox} rounded-0 pt-0`} style={{ backgroundColor:'var(--white)',borderLeft:'0.1cqw solid var(--gray)'}}>
                        <div className={`${Styles.ChildBoximg} position-static`} >
                            <img fetchPriority="high" decoding="async"src={version} alt="version" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle} style={{color:'var(--primary)'}}>Governance:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Board_Composition_And_Ethics_Compliance}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} ${Styles.ChildBoxWrapFull} w-100`}>
                    <div className={`${Styles.ChildBox} w-100`}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>ESG Disclosure:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Public_Reporting_Or_Sustainability_Score}</li>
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
export default NonFinancialDD;