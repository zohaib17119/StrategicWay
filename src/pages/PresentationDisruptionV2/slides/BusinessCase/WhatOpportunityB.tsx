import Styles from "./styles.module.scss"
const oppur = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/oppur.png"
const strat = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/strat.png"
const mark = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/mark.png"
const WhatOpportunityB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatOpportunityB} ${Styles.AppendixAndReferenceCM } ${Styles.TranslatingStrategySM} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={oppur} alt="oppur" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Opportunity Areas</h3>
                                    <ul>
                                        <li>{Variables?.Growth_Cost_Savings_Competitive_Advantage}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={strat} alt="strat" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Strategic Alignment</h3>
                                    <ul>
                                        <li> {Variables?.How_It_Supports_Key_Initiatives}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <img fetchPriority="high" decoding="async"src={mark} alt="mark" />
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Market Signal or Benchmark</h3>
                                    <ul>
                                        <li> {Variables?.Comparable_Success_Or_Industry_Benchmark}</li>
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
export default WhatOpportunityB;