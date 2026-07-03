import Styles from "./styles.module.scss"
const expanding = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/expandinga.png"
const ExpandingMarketFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ExpandingMarketFP} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:"10/4"}}>
                    <div className={Styles.image}>
                        <img fetchPriority="high" decoding="async"src={expanding} alt="expanding" />
                    </div>
                    <div className={Styles.ChildBoxRight}>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Growth Strategies:</h4>
                            <div className={Styles.ChildBox} style={{backgroundColor:"var(--white)"}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.GrowthArea1}</li>
                                        <li>{Variables?.GrowthArea2}</li>
                                        <li>{Variables?.GrowthArea3}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Projected Revenue Target:</h4>
                            <div className={Styles.ChildBox} style={{backgroundColor:"var(--white)"}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.ProjectedRevenueTarget}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxRight}>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Current Revenue Baseline:</h4>
                            <div className={Styles.ChildBox} style={{backgroundColor:"var(--white)"}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.CurrentRevenueStatus}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Revenue Shift Narrative:</h4>
                            <div className={Styles.ChildBox} style={{backgroundColor:"var(--white)"}}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.RevenueChangeExplanation}</li>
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
export default ExpandingMarketFP;