import Styles from "./styles.module.scss"
const most = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/most.png"
const high = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/high.png"
const reputation = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/reputation.png"

const BrandPerceptionCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.RegulatoryAndLegal} ${Styles.MarketingStrategy} ${Styles.StrengtheningFinancialSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={most} alt="most" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Most Mentioned Brand</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Most_Mentioned_Brand}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={high} alt="high" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Highest Trust Brand</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Highest_Trust_Brand}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:"white"}}>
                        <div className={Styles.ChildBoximg} >
                            <img fetchPriority="high" decoding="async"src={reputation} alt="reputation" />
                        </div>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Reputation Gap</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Reputation_Gap}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxFull}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} >
                            <h3 className={Styles.ChildBoxTitle}>Opportunity Insight:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.Opportunity_Insight}</li>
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
export default BrandPerceptionCM;